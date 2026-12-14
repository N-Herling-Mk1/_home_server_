# 06 · Lights and physical widgets

Design choice: **use your own controller** (RP2040 or ESP32) instead of the motherboard's ARGB headers. Motherboard RGB control on Linux goes through OpenRGB, and support for specific ASUS AM5 boards is inconsistent: it works on some and not others. Your own MCU is deterministic and fully yours.

```
host daemon (reads stats API) ──USB serial──► MCU ──► WS2812B strips
                                                ├──► 3× analog meters (PWM)
                                                ◄──── ARM toggle, ACTION button, encoder
```

## 1. Signal map

| Telemetry | Output |
|---|---|
| GPU util % | strip brightness / meter 1 |
| GPU VRAM used % | meter 2 |
| GPU power W / limit | meter 3 |
| GPU temp | colour: cyan → amber → red-orange |
| `infer.active` | amber scanner sweep along the top strip |
| net rx/tx | short white pulses travelling the strip, rate ∝ traffic |
| any `sites[].up == false` | red-orange double-blink on the front |
| no heartbeat from host for 5 s | MCU falls back to slow amber "HOST LOST" pulse |

Animations run **on the MCU**. The host only sends state, so lights stay smooth and the fallback works if the host daemon dies.

## 2. Serial protocol v0 (spec)
Line-based ASCII, 115200 baud, `\n` terminated.

| Host → MCU | Meaning |
|---|---|
| `HB` | heartbeat (send ≥ 1 Hz) |
| `S <util> <vram> <powpct> <temp_c> <infer> <alert>` | state frame, integers; `infer`/`alert` ∈ {0,1} |
| `B <0-255>` | global brightness cap |
| `M <mode>` | override mode (`auto`, `off`, `party`, `test`) |

| MCU → Host | Meaning |
|---|---|
| `EV ARM <0/1>` | arm toggle state changed |
| `EV ACT` | action button pressed |
| `EV ENC <+1/-1>` | encoder step |
| `EV PUSH` | encoder pushed |
| `OK` / `ERR <msg>` | ack |

## 3. LED wiring + power math

Per WS2812B pixel at full white ≈ 60 mA, so for $N$ pixels:

$$
I_{\max} = N \cdot 60\ \text{mA}, \qquad N = 120 \;\Rightarrow\; I_{\max} = 7.2\ \text{A}
$$

Cap global brightness in firmware so the realistic draw stays within budget:

$$
I_{\text{cap}} \approx I_{\max} \cdot \frac{B_{\text{cap}}}{255}, \qquad B_{\text{cap}} = 80 \;\Rightarrow\; I_{\text{cap}} \approx 2.3\ \text{A}
$$

- **5 V source:** PSU via a SATA or Molex lead. A SATA power connector is commonly rated about 1.5 A per 5 V pin (3 pins), so stay under ~4 A per connector. Fuse the strip feed (5 A blade).
- **Common ground** between PSU 5 V rail, strip and MCU.
- **Data level:** MCU is 3.3 V and WS2812B wants ~0.7·VDD, so put a 74AHCT125 in the data line.
- **330 Ω** series resistor at the strip's DIN; **1000 µF** across 5 V/GND at the strip input.
- Inject power at both ends for runs over ~1 m.

## 4. Analog gauges (moving-coil 0–1 mA meters)
Drive each meter from an MCU PWM pin through a series resistor. At full scale:

$$
R_s = \frac{V_{\text{pin}}}{I_{\text{fs}}} - R_m \approx \frac{3.3\ \text{V}}{1\ \text{mA}} - R_m \approx 3.3\ \text{k}\Omega
$$

- Use a 2.7 kΩ fixed + 1 kΩ trim pot for calibration ($R_m$ = coil resistance, often 50–200 Ω).
- PWM at ≥ 1 kHz: the coil's mechanical inertia averages it. Add a small cap across the meter if the needle jitters.
- Needle position ∝ duty cycle $D$: $I = D \cdot I_{\text{fs}}$ after calibration.
- Print custom faces (GPU %, VRAM %, POWER) in Orbitron, back-light with 2–3 pixels of the strip.

## 5. Switches with consequences
- **ARM** (covered toggle) + **ACTION** (momentary). Any action that changes the system (restart a container, take the public tunnel down, graceful shutdown) needs ARM up **and** ACTION pressed, and the panel shows a confirmation.
- Log every physical action with a timestamp on the host.
- Encoder: pages on the panel; push to select.

## 6. More ideas, ranked by fun ÷ effort
1. **Inference scanner:** amber sweep while a model generates. Easy, very satisfying.
2. **Analog gauges.** Moderate; looks fantastic.
3. **Edge-lit acrylic grid** on the front. Moderate, needs laser cutting.
4. **E-ink status tag** (hostname, Tailscale IP, last boot). Keeps showing after power-off.
5. **VFD readout** for tok/s. VFD tubes need a filament supply plus a higher grid/anode voltage; use a ready driver board.
6. **Nixie tubes:** need ~170 V DC. Only with an isolated, enclosed HV module, and never inside the PC case unshielded.
