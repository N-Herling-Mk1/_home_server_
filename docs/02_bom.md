# 02 · Bill of materials (snapshot 2026-12-13)

Machine-readable copy: `hardware/bom.csv`. `verified` = seen in a dated listing/tracker. `est` = re-check before buying.

## A. Core build: used RTX A6000 path

| # | Part | Pick | Price (USD) | Status |
|---|---|---|---|---|
| 1 | GPU | RTX A6000 48GB, used, 30-day returns | 4,150–4,400 | verified |
| 2 | CPU | Ryzen 9 9900X (12c/24t, has iGPU) | 300–390 | verified |
| 3 | Motherboard | ASUS ProArt X870E-Creator WiFi (x8/x8) | 505–525 | verified |
| 4 | RAM | 32GB (2×16) DDR5-6000, first-party retailer only | 445–460 | verified |
| 5 | Storage | 2TB NVMe Gen4 (990 Pro / SN850X / P310 class) | 280–390 | verified |
| 6 | PSU | Corsair RM1000e, ATX 3.1, fully modular | 140–190 | verified |
| 7 | Cooler | Thermalright Peerless Assassin 120 SE | 50–60 | verified |
| 8 | Case | see `04_enclosure.md` (airflow ~$100–170 / HYTE Y70 Touch $400) | 100–400 | mixed |
| 9 | IP-KVM | JetKVM | 103 | verified |
| 10 | A6000 power adapter | NVIDIA 030-1233-000 dual PCIe 8-pin → EPS-12V (if not included) | 25–30 | verified |

**Core total: ≈ $6,000–6,800** depending on the case and how good a GPU deal you land. Links, photos and review notes for every part: `site/parts.html`.

## B. Delta: dual 3090 path instead
- GPU: 2× RTX 3090 used, ≈ $3,300 (−$850 to −$1,100 vs A6000)
- PSU: Corsair RM1200e (+$65–95 over the 1000W unit, verified)
- Possibly blower 3090s or a riser for slot spacing (cost unknown)
- **Total: ≈ $5,100–5,300**

## C. Front panel, lights and widgets (Steve builds/wires/codes)

| Part | Use | Price (USD) | Status |
|---|---|---|---|
| 8.8" 1920×480 IPS bar, HDMI + USB touch | in-case / front stat bar | ~79 | verified |
| Waveshare ESP32-S3-Touch-LCD-7 (800×480, 5-pt touch, Wi-Fi) | remote desk panel, LVGL | ~37–50 | verified |
| RP2040 (Pi Pico) or ESP32 dev board | LED + gauge + switch controller | 5–15 | est |
| WS2812B strip, 60 LED/m, 2 m | case lighting | 15–30 | est |
| 74AHCT125 level shifter | 3.3 V → 5 V LED data | 2 | est |
| 1000 µF / 10 V cap, 330 Ω resistor, 5 A blade fuse + holder | LED power hygiene | 10 | est |
| 3× analog panel meters (0–1 mA moving-coil) | GPU %, VRAM, power gauges | 30–60 | est |
| Covered toggle ("missile") switch + momentary button | ARM / ACTION | 10–20 | est |
| Rotary encoder with push | page select on panel | 3–5 | est |
| Laser-cut acrylic (3 mm, clear) | edge-lit TRON panel | 20–40 | est |

**Fun-parts total: ≈ $220–350** (excluding the HYTE route).

## Notes
- DDR5 is at an all-time high. Don't buy more than 32GB now; TrendForce expects stabilization late 2027.
- Buy RAM from first-party retailers. Counterfeit DDR5 has been reported on marketplaces.
- Order sequence: GPU → burn-in passes → everything else.
