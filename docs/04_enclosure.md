# 04 · The box

## Requirements the case must meet
1. **Fit the A6000:** 267 mm long, 2-slot blower that exhausts out the rear bracket. Leave a gap (≥ 2–3 cm) in front of its intake fan.
2. **Keep the 96GB path:** a future second A6000 + NVLink needs **two horizontal, full-height slots** lined up with the board's x8/x8 slots. Vertical-only GPU mounting kills this.
3. **Front intake:** mesh or a real intake path, not a solid glass front with side slits.
4. **Panel real estate:** somewhere to mount a touchscreen, gauges and switches.
5. **Server duty:** runs 24/7, so dust filters and fans you can actually service.

## Path A: HYTE Y70 Touch Infinite (~$400, turnkey screen)
- Integrated **14.5" 688×2560** touchscreen. It's an ordinary DisplayPort monitor plus USB-2 touch, with SATA power.
- HYTE's Nexus control software is Windows-only. On Linux the screen should behave as a plain display + touch device (a buyer reports it "simply works as a touch display" without Nexus). That suits you: you write the UI anyway. **Verify touch on Linux in the return window.**
- **Problem: one GPU only.** The spec lists a 4-slot *vertical* GPU mount via riser and 7 *half-height* slots. A full-height A6000 has to go vertical, and a second A6000 + NVLink can't be fitted. Choosing Y70 means giving up the 96GB path.
- The screen needs a DP source. Drive it from the **iGPU** (rear USB-C/USB4 with DisplayPort alt-mode → DP cable back into the case) so the A6000 stays compute-only. Confirm DP-alt on the board's rear USB-C in the manual.
- Known complaints: some owners report touch input landing on the wrong monitor under Windows. Irrelevant if this is the only display.

## Path B: showcase/airflow case + your own panels (recommended)
- Any mid-tower with a glass side, a mesh front and **standard horizontal slots** (e.g. Lian Li O11 Dynamic EVO / Lancool 216 / Fractal Meshify 2 class; prices `est`).
- Add **8.8" 1920×480 bar display** (HDMI + USB touch, ~$79): mount behind the glass or on a 3D-printed front bracket. Driven from the iGPU's HDMI.
- Add the **ESP32-S3 7" panel** as a desk console. It keeps working even when the host's display stack doesn't.
- Add an **edge-lit acrylic panel** and analog gauges (see `06_lights_and_widgets.md`).
- Keeps the dual-A6000 path and decent airflow, and it's more yours.

## Path C: custom front plate (add-on to B)
- Laser-cut 3 mm acrylic or 2 mm aluminium plate replacing or overlaying the case front.
- Cut-outs: bar display window, 3 meter holes, covered toggle, button, encoder.
- Edge-lit grid lines: engrave the pattern on the back face and light the acrylic edge with a WS2812B segment.

## Look: TRON Ares mapping
| Element | Colour | Meaning |
|---|---|---|
| Base lighting | cyan | idle / healthy |
| Load ramp | cyan → amber | GPU utilisation rising |
| Hot / alert | Ares red-orange (~#e8230a) | over temp, site down, intrusion |
| Inference active | sweeping amber scanner | a model is generating |
| Host lost | slow amber pulse | controller lost heartbeat from host |

Panel UI fonts: Orbitron (headers), Share Tech Mono (values), on black.
