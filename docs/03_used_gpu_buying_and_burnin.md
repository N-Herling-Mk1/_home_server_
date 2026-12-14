# 03 · Buying a used GPU + 30-day burn-in

## Before paying
- [ ] Seller offers **30-day returns** (ideally seller-paid return shipping).
- [ ] Ask for `nvidia-smi -q` output (or at least a screenshot of `nvidia-smi`).
- [ ] Name says **RTX A6000** and memory ≈ **48GB GDDR6**. Common mix-ups: Quadro RTX 6000 (24GB), RTX 6000 Ada (different card, higher price), **A40** (looks almost identical but is **passive**, so it won't cool itself in a desktop case).
- [ ] Power adapter included? The A6000 takes an **EPS-12V 8-pin**. Workstation pulls often ship without the dual-PCIe → EPS adapter.
- [ ] Price sanity: well below market usually means years of render-farm duty, damage or a scam.

## On arrival (do it the same day)
1. Visual: shroud label, PCB, power connector pins, no burn marks, fan spins freely.
2. Install in the **target** machine, or any test box with a PSU that can supply it.
   - Wrong cable symptom: system boots but `nvidia-smi` shows nothing, or the card drops off the bus under load.
3. Run the check script:

```bash
# one-time: build gpu-burn (github.com/wilicc/gpu-burn), then
export GPU_BURN=/path/to/gpu-burn/gpu_burn
chmod +x scripts/gpu_verify.sh
./scripts/gpu_verify.sh 1200            # 20-minute burn
EXPECT_NAME="RTX 3090" EXPECT_MIN_MEM_MIB=23000 ./scripts/gpu_verify.sh 1200   # for a 3090
```

The script logs to `./gpu_verify_logs/`. It checks:
- identity (name, memory, serial, VBIOS)
- PCIe link generation/width (under load)
- ECC mode, uncorrected ECC errors, row-remapper status (Ampere)
- kernel `Xid` errors before and after
- a timed stress run with a live progress bar and temperature, power and clock readouts
- gpu-burn's own OK/FAULTY verdict

## Pass / fail
| Check | Pass | Return it |
|---|---|---|
| Identity | name + memory match | mismatch |
| gpu-burn | `OK` | `FAULTY` or computation errors |
| Xid | no new Xid lines | any new Xid during burn |
| ECC (A6000) | 0 uncorrected; no pending remaps | uncorrected errors or remap failure |
| Thermals | stabilizes < ~88 °C with clocks steady | climbs past ~90 °C or clocks collapse |
| PCIe | Gen4 x16 (or x8 if in x8 slot) under load | stuck at Gen1 / x1 under load |

Repeat a long run (2–4 h) once more before day 25 of the return window.
