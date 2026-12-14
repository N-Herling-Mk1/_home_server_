<p align="center"><img src="site/img/hero.jpg" width="360" alt="_home_server_"></p>

# _home_server_

**Live site:** https://n-herling-mk1.github.io/_home_server_/

Self-hosted AI + web server: an AM5 desktop platform, a used RTX A6000 48GB (lean) or dual RTX 3090, Ubuntu Server 24.04, and a custom front-panel UI with lights, gauges and a touchscreen you build yourself.

**Status:** planning · build window: Christmas break 2026 · price snapshot: **2026-12-13**

---

## Repo layout

```
_home_server_/
├── README.md                          ← you are here
├── docs/
│   ├── 00_decision_log.md             dated decisions, Jul → Dec 2026
│   ├── 01_gpu_options.md              A6000 vs dual 3090 vs others (Dec prices)
│   ├── 02_bom.md                      bill of materials + totals
│   ├── 03_used_gpu_buying_and_burnin.md   pre-purchase + 30-day return-window checks
│   ├── 04_enclosure.md                the box: case options, look, airflow
│   ├── 05_touch_panel.md              touchscreen architectures + stats-API contract
│   ├── 06_lights_and_widgets.md       LEDs, analog gauges, switches — wiring + math
│   ├── 07_software_stack.md           OS, containers, access, security
│   ├── 08_roadmap.md                  phased build checklist
│   └── sources.md                     links behind the prices/specs
├── hardware/
│   └── bom.csv                        one item per row (no merged cells)
├── scripts/
│   └── gpu_verify.sh                  on-arrival GPU identity + burn-in check
└── site/                              static front end (no build step to view)
    ├── index.html                     dashboard
    ├── parts.html                     parts catalog: links, photos, review notes, live total
    ├── docs.html                      markdown + LaTeX viewer over docs/
    ├── data/parts.js                  part data (edit here)
    ├── data/docs.js                   generated from docs/ by build_docs.py
    ├── build_docs.py                  re-bundle docs after editing
    ├── css/ js/                       TRON Ares styling + page logic
    └── vendor/                        marked + KaTeX (offline copies, MIT)
```

## Front end

- **Open locally:** double-click `site/index.html` (works from disk), or `python -m http.server -d site 8000` → http://localhost:8000
- **After editing a doc:** `python site/build_docs.py`
- **GitHub Pages (branch deploy, current setup):** the root `index.html` redirects to `site/index.html`, and `.nojekyll` stops Jekyll from rendering this README instead.
- **GitHub Pages (Actions, alternative):** `.github/workflows/pages.yml` publishes `site/` on every push to `main`. Enable it once: repo Settings → Pages → Source: **GitHub Actions**. Leave it disabled to keep the site local-only.
- Part photos are hotlinked from maker/retailer pages; if a site blocks hotlinking the card shows a NO PHOTO tile with the links intact.

## Decision state

| Area | State |
|---|---|
| Platform | **Locked:** AM5 self-built (Aug 2026) |
| GPU | **Open:** used A6000 48GB (lean) vs dual 3090 |
| Budget | **Open:** original $2–4K cap vs ~$6.0–6.4K A6000 reality |
| Case / look | **Open:** see `docs/04_enclosure.md` |
| Touch panel | **Open:** see `docs/05_touch_panel.md` |
| Lights / widgets | **Open:** see `docs/06_lights_and_widgets.md` |
| Software stack | **Locked in outline:** see `docs/07_software_stack.md` |

## Next three actions

1. Decide the GPU and budget. If it's the A6000, buy the GPU **first**, then run `scripts/gpu_verify.sh` inside the return window.
2. Pick the case path (A: HYTE Y70 Touch, B: showcase case + DIY panels). Path A rules out a second A6000 (see `docs/04`).
3. Order the platform parts after the GPU passes burn-in.

## Conventions

- Prices carry a status: `verified` (seen in a dated listing or tracker), `est` (carried over or estimated, re-check before buying).
- Nothing in this repo uses synthetic data. The scripts read real hardware only.
