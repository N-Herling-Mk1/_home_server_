# 05 · Touchscreen front panel

Yes, you can add one, and there are two ways to wire it. Use both: a big panel on the box and a small independent one on the desk.

## P1: direct-attached panel (on the box)
```
iGPU (HDMI / USB-C DP-alt) ──► panel video
panel USB (touch, HID)     ──► host USB
host: kiosk compositor ──► browser ──► http://127.0.0.1:<port>/panel  (your stats UI)
```
- **Drive it from the Ryzen iGPU, not the A6000.** In BIOS: primary display = iGPU, keep the iGPU enabled when a dGPU is present. Afterwards check that `nvidia-smi` shows no compositor/Xorg process on the A6000.
- Panel candidates: 8.8" 1920×480 bar (HDMI + USB touch, ~$79), or the HYTE Y70's 14.5" (DP).
- Kiosk stack options on Ubuntu Server 24.04 (pick one, verify on hardware):
  - **Canonical route:** `ubuntu-frame` + `wpe-webkit-mir-kiosk` snaps (`snap set wpe-webkit-mir-kiosk url=…`). Built for touch kiosks.
  - **Minimal route:** `cage` (Wayland kiosk compositor, single fullscreen app) + a browser in kiosk mode, started by a systemd unit on a dedicated `panel` user/TTY.
- Touch: the USB touch controller shows up as a HID input device; check it with `libinput list-devices`. Rotation/mapping is set in the compositor's output config.
- The panel UI is just another web front end (your TRON Ares HTML/canvas), served by the stats API on localhost.
- Weak point: if the host's display stack or the API dies, the panel goes dark. That's why P2 exists.

## P2: independent panel (on the desk)
```
ESP32-S3-Touch-LCD-7 ──Wi-Fi──► ws://server:<port>/ws/v0/stream   (Tailscale or LAN)
```
- Waveshare ESP32-S3-Touch-LCD-7: 800×480, 5-point capacitive touch, Wi-Fi, 8MB PSRAM; Arduino or ESP-IDF; LVGL for the UI.
- It still shows **"HOST LOST"** when the server is down, which P1 can't do.
- Same data contract as P1 (below), rendered natively in LVGL.

## Data contract: stats API v0 (spec, you implement)
One source for both panels and the LED controller.

`GET /api/v0/snapshot` → JSON; `WS /ws/v0/stream` → the same object pushed at 2 Hz.

| Field | Type | Source |
|---|---|---|
| `ts` | float (unix s) | host clock |
| `host.uptime_s` | int | `/proc/uptime` |
| `cpu.util_pct` | float | `/proc/stat` delta |
| `cpu.temp_c` | float | `/sys/class/hwmon/*` (k10temp `Tctl`) |
| `mem.used_mib`, `mem.total_mib` | int | `/proc/meminfo` |
| `gpu[i].name` | str | NVML |
| `gpu[i].util_pct` | int | NVML |
| `gpu[i].mem_used_mib`, `gpu[i].mem_total_mib` | int | NVML |
| `gpu[i].temp_c` | int | NVML |
| `gpu[i].power_w`, `gpu[i].power_limit_w` | float | NVML |
| `gpu[i].ecc_uncorrected` | int | NVML (A6000) |
| `net.rx_bps`, `net.tx_bps` | int | `/proc/net/dev` delta |
| `disk[i].used_pct` | float | `statvfs` |
| `containers[]` | `{name, state, health}` | Docker socket |
| `sites[]` | `{name, up, latency_ms}` | your uptime checker |
| `infer.active` | bool | inference server metrics / process check |
| `alerts[]` | `{level, msg}` | derived |

Rules: version the path (`/v0/`), never fake a value (missing sensor → `null`), and bind the API to localhost + the Tailscale interface only.

## Interaction ideas for the touch UI
- Swipe pages: **SYSTEM**, **GPU**, **SITES**, **CONTAINERS**, **NETWORK**.
- Tap a container → restart (requires the physical ARM switch to be up; see `06`).
- Long-press the GPU page → live VRAM map per process.
- Idle → slow TRON grid screensaver that dims after N minutes (panels on 24/7 burn in).
