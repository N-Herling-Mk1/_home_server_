# 07 · Software stack

All free. Outline locked; first-boot command sequence is still an open thread (see `08_roadmap.md`).

## Base
- **Ubuntu Server 24.04 LTS**, boots without a desktop (`multi-user.target`), admin over SSH.
- NVIDIA driver + CUDA. ECC off for inference on the A6000 (`nvidia-smi -e 0`, reboot) if you want the extra memory/bandwidth.
- Docker + NVIDIA Container Toolkit. Everything hosted runs in containers.

## Serving
- **nginx** reverse proxy for the sites; Postgres etc. in containers.
- **Inference:** vLLM or Ollama in a container; cap its VRAM so ML jobs fit alongside (no MIG on the A6000).

## Access (zero open ports)
- **Public sites:** Cloudflare Tunnel (outbound only).
- **Admin:** Tailscale: SSH over Tailscale, key-only auth, password login disabled.
- **Home LAN reach:** Tailscale subnet router; optional exit node.
- **Desktop on demand:** XFCE + xrdp over Tailscale only, software-rendered so the A6000 stays CUDA-only.
- **Out-of-band:** IP-KVM (JetKVM / PiKVM) for BIOS-level recovery when the OS is down.

## Isolation
- Public-facing containers on their own Docker network; no route to the home LAN.
- Consider a VLAN for the server if your router supports it.
- Tailscale ACLs: only your devices reach SSH, xrdp, the stats API and the IP-KVM.

## Your layer
- **Stats API** (FastAPI + WebSocket) reading `/proc`, `/sys`, NVML (`pynvml`) and the Docker socket. Contract in `05_touch_panel.md`.
- **Panels:** P1 kiosk page on the iGPU display; P2 ESP32 desk console.
- **LED/gauge daemon:** reads the stats API and speaks serial protocol v0 (`06_lights_and_widgets.md`).
- **Alerting:** tie `sites[]` into your existing uptime alerting so a down site lights the front panel too.
