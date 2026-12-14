# 08 · Roadmap

## Phase 0: decide (now)
- [ ] GPU: A6000 vs dual 3090 (`01_gpu_options.md`)
- [ ] Budget ceiling
- [ ] Case path A (HYTE Y70, single GPU) or B (showcase + DIY panels)
- [ ] Are the two MSI RTX cards from the Nov 4 photo available? If yes, re-plan

## Phase 1: GPU first
- [ ] Buy used GPU with 30-day returns
- [ ] `scripts/gpu_verify.sh 1200` on arrival; log saved
- [ ] Long run (2–4 h) before day 25

## Phase 2: platform
- [ ] Re-price `est` rows in `hardware/bom.csv`
- [ ] Order CPU, board, RAM, NVMe, PSU, cooler, case, IP-KVM
- [ ] Assemble; BIOS: update, EXPO on, iGPU enabled + primary display

## Phase 3: first boot (open thread #1)
- [ ] Ubuntu Server 24.04, users, SSH keys, firewall default-deny
- [ ] NVIDIA driver + CUDA, Docker + NVIDIA Container Toolkit
- [ ] XFCE + xrdp (on demand)

## Phase 4: secure access (open thread #3)
- [ ] Tailscale (SSH, ACLs, subnet router)
- [ ] Cloudflare Tunnel for public sites
- [ ] Docker network / VLAN isolation
- [ ] IP-KVM reachable over Tailscale only

## Phase 5: stats API (open thread #2)
- [ ] `/api/v0/snapshot` + `/ws/v0/stream` per contract
- [ ] TRON Ares dashboard page

## Phase 6: panels
- [ ] P1: bar display on iGPU + kiosk compositor + touch mapping
- [ ] P2: ESP32-S3 7" LVGL console + HOST LOST state

## Phase 7: lights + widgets
- [ ] LED controller firmware (protocol v0) + host daemon
- [ ] Power wiring per `06` (fuse, level shifter, cap, resistor)
- [ ] Analog gauges calibrated
- [ ] ARM + ACTION switch flow, actions logged
- [ ] Inference scanner
