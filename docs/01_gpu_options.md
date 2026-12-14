# 01 · GPU options (snapshot 2026-12-13)

Everything is priced high because of the 2026 memory shortage. Re-check live trackers on the day you buy (see `sources.md`).

## Shortlist

| Option | VRAM | Bandwidth | Board power | Slots | Used/street price | Status |
|---|---|---|---|---|---|---|
| **RTX A6000 (used)** | 48GB GDDR6 ECC | 768 GB/s | 300W | 2, blower | $4,150–4,400 | verified |
| RTX 3090 (used), ×2 | 24 + 24GB | 936 GB/s each | ~350W each | ~3 each | ~$1,640 each → ~$3,300 | verified |
| A100 40GB PCIe (used) | 40GB HBM2 | high (HBM2) | 250W | 2, **passive** | $3,790–4,500 (US sellers) | verified |
| RTX PRO 5000 Blackwell (new) | 48GB GDDR7 ECC | 1,344 GB/s | 300W | 2 | $6,900+ street | verified |
| RTX 5090 | 32GB GDDR7 | 1,792 GB/s | 575W | 3+ | $4,300–7,000 | verified |
| Radeon AI PRO R9700 | 32GB GDDR6 | 640 GB/s | — | 2 | $1,299 MSRP | street **not** checked; ROCm, not CUDA |
| 2× Tesla P40 | 24 + 24GB | low | 250W each | passive | ~$690 pair | verified; Pascal, weak FP16 → **skip** |

## Head to head: A6000 vs dual 3090

| | 1× A6000 | 2× 3090 |
|---|---|---|
| Price | ~$4,150–4,400 | ~$3,300 |
| VRAM | 48GB on one card | 24 + 24GB, split |
| Llama-3-70B Q4_K_M | ~14.6 tok/s, fully resident | 7–10 tok/s (layer split); tensor parallel narrows this |
| 8B Q4 | ~102 tok/s | ~112 tok/s on one card |
| PSU needed | 1000W fine | ~1,200W |
| Physical fit | 2-slot blower, exhausts out the rear | 3-slot open-air; the pair needs 4–6 slots |
| ECC | yes (toggle off for inference: `nvidia-smi -e 0`, reboot) | no |
| Upgrade path | 2nd A6000 + NVLink → 96GB pooled | none |
| Noise | loud under sustained load | quieter, but heats the case |

Benchmark figures from runaihome.com (Aug 2026 article); prices from the Dec 2026 trackers.

## What 48GB holds
- Llama 3.3 70B Q4_K_M (≈42.5GB weights) with ~8K context.
- A ~30B-class assistant always loaded, leaving ~20GB for ML jobs.
- **Not:** ~60GB+ models (e.g. gpt-oss-120b). Those need 96GB (2× A6000 NVLink).

## Verdict
- **A6000** if the workload is an always-on assistant + ML + sites, and you want the 96GB path later.
- **Dual 3090** only if you mostly run ≤24GB models, want ~$1K back, or want two jobs pinned one per card.

## Physical consequences of the choice
- Dual 3090: 1,200W PSU, and confirm that two 3-slot cards fit the board's x8/x8 slot spacing (likely needs blower 3090s or a riser).
- A6000 needs an **EPS-12V 8-pin** (CPU-style), not a PCIe 8-pin. Used workstation pulls often lack the dual-PCIe → EPS adapter.
