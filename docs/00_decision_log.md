# 00 · Decision log

Newest last. Each entry: what was decided, why, and what stayed open.

## 2026-07-27 · Scope and first spec
- **Roles:** host several sites with backends (DBs, APIs); act as the primary personal server with a secure login; run local AI inference.
- **Budget:** $2–4K for a new standalone machine plus a strong GPU. Start from server-class GPUs.
- **Key principle:** VRAM bandwidth beats system RAM for inference. Token rate scales roughly as bandwidth ÷ model size. Ruled out the big-RAM EPYC/ECC path.
- **First spec (~$3,850):** used RTX A6000 48GB (~$2,400 then), Ryzen 9 7900X, ASUS ProArt B650-Creator (x8/x8 for a 2nd GPU + NVLink), 32GB DDR5, 2TB NVMe, 1000W ATX 3.x, airflow mid-tower.
- **Alternative noted:** A100 40GB PCIe (HBM2, MIG, passive → needs ducted fan).
- **RAM strategy:** 32GB now, two DIMM slots left empty until the DRAM shortage eases.

## 2026-08-14 · Build path + BOM mk1
- **Chosen:** self-assembled modern AM5 (over barebones or a refurb Dell 7920 / HP Z8 / Lenovo P920).
- CPU updated to **Ryzen 9 9900X**; board to **ProArt X870E-Creator** (price never verified).
- BOM mk1 produced. Advice: buy and burn in the GPU **before** ordering the rest.
- **Open threads:** (1) first-boot command sequence, (2) stats-API + canvas dashboard skeleton, (3) secured-access design.

## 2026-10-21 · Price shock + access design
- Used A6000 roughly doubled (~$4,400–5,000). Dual 3090 became the value pick.
- A6000 has **no MIG**: memory can be capped per process, compute is shared.
- **Access plan:** Tailscale SSH (key-only), XFCE via xrdp over Tailscale, Tailscale subnet router for home-LAN reach, optional exit node.
- **Gap found:** none of that works if the OS is down. Add an **IP-KVM** (JetKVM / PiKVM) for BIOS-level recovery.
- **Security:** keep public services (Cloudflare Tunnel) apart from home-LAN access: VLAN, Docker network isolation, tight Tailscale ACLs.

## 2026-11-04 · Photo review of an existing dual-GPU box
- Reviewed a photo of a box with two MSI GeForce RTX cards in an older full tower. Flagged tight card spacing, weak front intake and limited rear clearance.
- **Open:** whether those cards are available to this build (could zero out the GPU line).

## 2026-12-13 · Re-price + scope expansion
- Repriced (see `01_gpu_options.md`, `02_bom.md`). A6000 build is now ~$6.0–6.4K all-in. Dual 3090 ~$5.1–5.3K.
- **Leaning A6000:** one card, 300W, 2-slot blower, ECC, clean 96GB NVLink upgrade path.
- **New scope:** custom look, front-panel touchscreen, lights and physical widgets. Hardware bought separately; wiring and code done by Steve.
- Repo created: `_home_server_`.
