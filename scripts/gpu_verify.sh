#!/usr/bin/env bash
# gpu_verify.sh: on-arrival check for a used GPU (default: RTX A6000 48GB)
#
# Usage:
#   ./scripts/gpu_verify.sh [BURN_SECONDS]          # default 1200 (20 min)
#
# Environment overrides:
#   GPU_IDX=0                    which GPU to test
#   EXPECT_NAME="A6000"          substring the reported name must contain
#   EXPECT_MIN_MEM_MIB=45000     minimum reported memory (A6000 ~49140; 3090: use 23000)
#   WARN_TEMP_C=88               peak temp that triggers a WARN
#   GPU_BURN=/path/to/gpu_burn   gpu-burn binary (github.com/wilicc/gpu-burn)
#   LOG_DIR=./gpu_verify_logs
#
# Exit codes: 0 = PASS, 1 = WARN (review log), 2 = FAIL (consider returning the card)
#
# Reads real hardware only. No synthetic data.

set -uo pipefail

BURN_S="${1:-1200}"
GPU_IDX="${GPU_IDX:-0}"
EXPECT_NAME="${EXPECT_NAME:-A6000}"
EXPECT_MIN_MEM_MIB="${EXPECT_MIN_MEM_MIB:-45000}"
WARN_TEMP_C="${WARN_TEMP_C:-88}"
GPU_BURN="${GPU_BURN:-$(command -v gpu_burn || true)}"
LOG_DIR="${LOG_DIR:-./gpu_verify_logs}"
POLL_S=5

mkdir -p "$LOG_DIR"
STAMP="$(date +%Y%m%d_%H%M%S)"
LOG="$LOG_DIR/verify_${STAMP}.log"
METRICS="$LOG_DIR/metrics_${STAMP}.csv"
BURN_LOG="$LOG_DIR/gpuburn_${STAMP}.log"

VERDICT=0   # 0 pass, 1 warn, 2 fail
warn() { echo "  [WARN] $*" | tee -a "$LOG"; (( VERDICT < 1 )) && VERDICT=1; }
fail() { echo "  [FAIL] $*" | tee -a "$LOG"; VERDICT=2; }
ok()   { echo "  [ OK ] $*" | tee -a "$LOG"; }
step() { echo | tee -a "$LOG"; echo "[$1/7] $2" | tee -a "$LOG"; }

q() {  # q <fields>  -> csv, no header, no units, for GPU_IDX
  nvidia-smi -i "$GPU_IDX" --query-gpu="$1" --format=csv,noheader,nounits 2>/dev/null | head -n1
}

progress() {  # progress <cur> <total> <msg>
  local cur=$1 tot=$2 msg=$3 w=40 n i bar="" pct
  (( tot <= 0 )) && tot=1
  pct=$(( cur * 100 / tot )); (( pct > 100 )) && pct=100
  n=$(( pct * w / 100 ))
  for (( i = 0; i < n; i++ )); do bar+="#"; done
  printf "\r  [%-*s] %3d%%  %s   " "$w" "$bar" "$pct" "$msg"
}

xid_count() {
  local out
  if out="$(dmesg 2>/dev/null)"; then :
  elif out="$(sudo -n dmesg 2>/dev/null)"; then :
  else echo "NA"; return; fi
  grep -c "NVRM: Xid" <<<"$out" || true
}

echo "gpu_verify.sh  ${STAMP}  gpu=${GPU_IDX}  burn=${BURN_S}s" | tee "$LOG"

# ---------------------------------------------------------------- 1. driver
step 1 "Driver present"
if ! command -v nvidia-smi >/dev/null 2>&1; then
  fail "nvidia-smi not found: install the NVIDIA driver first"; exit 2
fi
if ! nvidia-smi -i "$GPU_IDX" >/dev/null 2>&1; then
  fail "GPU $GPU_IDX not visible to the driver (check EPS-12V power cable, slot, BIOS)"; exit 2
fi
ok "driver $(q driver_version)"

# ---------------------------------------------------------------- 2. identity
step 2 "Identity"
IFS=',' read -r NAME MEM_TOTAL SERIAL VBIOS UUID <<<"$(q name,memory.total,serial,vbios_version,uuid)"
NAME="$(echo "$NAME" | xargs)"; MEM_TOTAL="$(echo "$MEM_TOTAL" | xargs)"
echo "  name=$NAME  mem=${MEM_TOTAL}MiB  serial=$(echo "$SERIAL" | xargs)  vbios=$(echo "$VBIOS" | xargs)" | tee -a "$LOG"
echo "  uuid=$(echo "$UUID" | xargs)" | tee -a "$LOG"
[[ "$NAME" == *"$EXPECT_NAME"* ]] && ok "name contains '$EXPECT_NAME'" || fail "name '$NAME' does not contain '$EXPECT_NAME'"
if [[ "$MEM_TOTAL" =~ ^[0-9]+$ ]] && (( MEM_TOTAL >= EXPECT_MIN_MEM_MIB )); then
  ok "memory ${MEM_TOTAL}MiB >= ${EXPECT_MIN_MEM_MIB}MiB"
else
  fail "memory '${MEM_TOTAL}' below expected ${EXPECT_MIN_MEM_MIB}MiB"
fi

# ---------------------------------------------------------------- 3. ECC / remap
step 3 "ECC and row remapping"
IFS=',' read -r ECC_MODE ECC_UNC0 <<<"$(q ecc.mode.current,ecc.errors.uncorrected.volatile.total)"
ECC_MODE="$(echo "$ECC_MODE" | xargs)"; ECC_UNC0="$(echo "$ECC_UNC0" | xargs)"
echo "  ecc.mode=$ECC_MODE  uncorrected(volatile)=$ECC_UNC0" | tee -a "$LOG"
if [[ "$ECC_UNC0" =~ ^[0-9]+$ ]]; then
  (( ECC_UNC0 == 0 )) && ok "no uncorrected ECC errors" || fail "uncorrected ECC errors present: $ECC_UNC0"
else
  warn "ECC counters not available (normal for GeForce cards / ECC off)"
fi
nvidia-smi -i "$GPU_IDX" -q -d ROW_REMAPPER 2>/dev/null | sed 's/^/  /' | tee -a "$LOG" >/dev/null
if nvidia-smi -i "$GPU_IDX" -q -d ROW_REMAPPER 2>/dev/null | grep -qiE "Remapping Failure Occurred\s*:\s*Yes"; then
  fail "row remapping failure reported"
elif nvidia-smi -i "$GPU_IDX" -q -d ROW_REMAPPER 2>/dev/null | grep -qiE "Pending\s*:\s*Yes"; then
  warn "row remap pending: reboot, then re-run"
else
  ok "row remapper clean (or not applicable)"
fi

# ---------------------------------------------------------------- 4. Xid baseline
step 4 "Kernel Xid baseline"
XID0="$(xid_count)"
if [[ "$XID0" == "NA" ]]; then warn "cannot read dmesg: run with sudo for the Xid check"
else ok "Xid lines before burn: $XID0"; fi

# ---------------------------------------------------------------- 5. burn
step 5 "Stress run (${BURN_S}s)"
MAX_T=0; MIN_GEN=99; MIN_W=99; BURN_DONE=0
if [[ -z "$GPU_BURN" || ! -x "$GPU_BURN" ]]; then
  warn "gpu_burn not found: set GPU_BURN=/path/to/gpu_burn. Skipping stress run."
else
  echo "elapsed_s,temp_c,power_w,sm_mhz,util_pct,fan_pct,mem_used_mib,pcie_gen,pcie_width" > "$METRICS"
  ( cd "$(dirname "$GPU_BURN")" && "./$(basename "$GPU_BURN")" -i "$GPU_IDX" "$BURN_S" ) >"$BURN_LOG" 2>&1 &
  BPID=$!
  START=$(date +%s)
  while kill -0 "$BPID" 2>/dev/null; do
    sleep "$POLL_S"
    EL=$(( $(date +%s) - START ))
    LINE="$(q temperature.gpu,power.draw,clocks.sm,utilization.gpu,fan.speed,memory.used,pcie.link.gen.current,pcie.link.width.current)"
    [[ -z "$LINE" ]] && { warn "nvidia-smi stopped answering at ${EL}s"; continue; }
    IFS=',' read -r T P SM U F MU G W <<<"$LINE"
    T="$(echo "$T" | xargs)"; P="$(echo "$P" | xargs)"; SM="$(echo "$SM" | xargs)"; U="$(echo "$U" | xargs)"
    G="$(echo "$G" | xargs)"; W="$(echo "$W" | xargs)"
    echo "$EL,$T,$P,$SM,$U,$(echo "$F" | xargs),$(echo "$MU" | xargs),$G,$W" >> "$METRICS"
    [[ "$T" =~ ^[0-9]+$ ]] && (( T > MAX_T )) && MAX_T=$T
    if (( EL > 30 )); then   # link trains down at idle; judge under load only
      [[ "$G" =~ ^[0-9]+$ ]] && (( G < MIN_GEN )) && MIN_GEN=$G
      [[ "$W" =~ ^[0-9]+$ ]] && (( W < MIN_W )) && MIN_W=$W
    fi
    progress "$EL" "$BURN_S" "T=${T}C max=${MAX_T}C P=${P}W SM=${SM}MHz util=${U}% PCIe=Gen${G}x${W}"
  done
  wait "$BPID"; BRC=$?
  echo
  BURN_DONE=1
  echo "  gpu_burn exit code: $BRC  (full output: $BURN_LOG)" | tee -a "$LOG"
fi

# ---------------------------------------------------------------- 6. post checks
step 6 "Post-run checks"
if (( BURN_DONE )); then
  if grep -q "FAULTY" "$BURN_LOG"; then fail "gpu_burn reported FAULTY"
  elif grep -qE "GPU ${GPU_IDX}: OK|: OK" "$BURN_LOG"; then ok "gpu_burn reported OK"
  else warn "could not find an OK/FAULTY verdict in $BURN_LOG"; fi
  (( MAX_T >= WARN_TEMP_C )) && warn "peak temp ${MAX_T}C >= ${WARN_TEMP_C}C (check airflow/intake gap)" || ok "peak temp ${MAX_T}C"
  if (( MIN_GEN < 99 )); then
    (( MIN_GEN >= 3 )) && ok "PCIe under load: min Gen${MIN_GEN} x${MIN_W}" || warn "PCIe dropped to Gen${MIN_GEN} x${MIN_W} under load (reseat card / check slot)"
  fi
fi
ECC_UNC1="$(q ecc.errors.uncorrected.volatile.total | xargs)"
if [[ "$ECC_UNC0" =~ ^[0-9]+$ && "$ECC_UNC1" =~ ^[0-9]+$ ]]; then
  (( ECC_UNC1 > ECC_UNC0 )) && fail "new uncorrected ECC errors during run: $ECC_UNC0 -> $ECC_UNC1" || ok "no new uncorrected ECC errors"
fi
XID1="$(xid_count)"
if [[ "$XID0" != "NA" && "$XID1" != "NA" ]]; then
  (( XID1 > XID0 )) && fail "new Xid errors during run: $XID0 -> $XID1 (see dmesg)" || ok "no new Xid errors"
fi

# ---------------------------------------------------------------- 7. verdict
step 7 "Verdict"
case $VERDICT in
  0) echo "  PASS" | tee -a "$LOG" ;;
  1) echo "  WARN: review $LOG" | tee -a "$LOG" ;;
  2) echo "  FAIL: consider returning the card. Log: $LOG" | tee -a "$LOG" ;;
esac
if (( BURN_DONE )); then echo "  logs: $LOG  $METRICS  $BURN_LOG"; else echo "  log: $LOG"; fi
exit "$VERDICT"
