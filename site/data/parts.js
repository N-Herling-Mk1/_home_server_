/* parts.js: catalog data for the _home_server_ static front end.
 * Snapshot 2026-12-13. Real listings only; nothing here is synthetic.
 * status: "verified" = price seen in a dated listing/tracker; "est" = re-check before buying.
 * img: hotlinked from the retailer/maker page (may break if they block hotlinking; the
 *      page then shows a "no photo" tile). imgNote explains representative images.
 * notes: paraphrased from the named source; open the link for the original.
 */
window.SNAPSHOT_DATE = "2026-12-13";

window.SECTIONS = [
  { id: "core",     label: "CORE BUILD",        hint: "A6000 path" },
  { id: "alt",      label: "ALTERNATES",        hint: "swap-ins" },
  { id: "panel",    label: "TOUCH PANELS",      hint: "front + desk" },
  { id: "lights",   label: "LIGHTS",            hint: "LED controller" },
  { id: "widgets",  label: "WIDGETS",           hint: "gauges + switches" }
];

window.PARTS = [
  /* ------------------------------------------------------------------ CORE */
  {
    id: "gpu-a6000", section: "core", inBuild: true,
    name: "NVIDIA RTX A6000 48GB (used)", role: "GPU: inference + ML",
    qty: 1, low: 4150, high: 4400, status: "verified",
    img: "https://i.ebayimg.com/images/g/7WgAAOSwQ7haxTU1/s-l1600.jpg",
    imgNote: "eBay catalog photo",
    links: [
      { label: "eBay: RTX A6000 listings", url: "https://www.ebay.com/shop/rtx-a6000" },
      { label: "GPUDojo: A6000 price tracker", url: "https://gpudojo.com/a6000" },
      { label: "runaihome: A6000 vs dual 3090", url: "https://runaihome.com/blog/used-rtx-a6000-local-ai-worth-it-2026/" }
    ],
    notes: [
      { src: "runaihome", text: "Holds Llama 3.3 70B Q4 fully on one card at ~14.6 tok/s." },
      { src: "runaihome", text: "Slower than a single 3090 on models that fit in 24GB." },
      { src: "runaihome", text: "Blower is loud under sustained load; exhausts out the rear." },
      { src: "runaihome", text: "Ask the seller for nvidia-smi -q output; watch for Quadro RTX 6000 / A40 mix-ups." }
    ]
  },
  {
    id: "cpu-9900x", section: "core", inBuild: true,
    name: "AMD Ryzen 9 9900X", role: "CPU (12c/24t, iGPU drives the panel)",
    qty: 1, low: 300, high: 390, status: "verified",
    img: "https://www.amd.com/content/dam/amd/en/images/products/processors/ryzen/2613900-ryzen-9-9950x-og.jpg",
    imgNote: "AMD's shared Ryzen 9000 image (shows 9950X box)",
    links: [
      { label: "AMD product page", url: "https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-9-9900x.html" },
      { label: "B&H", url: "https://www.bhphotovideo.com/c/product/1834126-REG/amd_100_100000662wof_ryzen_9_9900x.html" },
      { label: "Best Buy", url: "https://www.bestbuy.com/product/amd-ryzen-9-9900x-12-core-24-thread-4-4-ghz-5-6-ghz-max-boost-socket-am5-unlocked-desktop-processor-silver/JXKQHH5XS4" }
    ],
    notes: [
      { src: "Wccftech", text: "Holiday sale: $299.99 at Micro Center; ~$331 at Amazon." },
      { src: "Best Buy", text: "Buyers rate it 5.0 (17 reviews), mostly praising speed." },
      { src: "AMD", text: "iGPU supports USB-C DisplayPort alt mode, which is the route for a DP touch panel." }
    ]
  },
  {
    id: "mb-proart", section: "core", inBuild: true,
    name: "ASUS ProArt X870E-Creator WiFi", role: "Motherboard (x8/x8 for a 2nd GPU)",
    qty: 1, low: 505, high: 525, status: "verified",
    img: "", imgNote: "",
    links: [
      { label: "Best Buy ($523.99)", url: "https://www.bestbuy.com/product/asus-proart-x870e-creator-wifi-gaming-desktop-motherboard/JJGGLQHK8X" },
      { label: "B&H", url: "https://www.bhphotovideo.com/c/product/1855749-REG/asus_proart_x870e_creator_wifi_am5.html" },
      { label: "TechPowerUp review", url: "https://techpowerup.com/review/asus-proart-x870e-creator-wi-fi" },
      { label: "APH Networks review", url: "https://aphnetworks.com/reviews/asus-proart-x870e-creator-wifi/12" }
    ],
    notes: [
      { src: "Best Buy", text: "4.57/5 from 23 reviews (syndicated from asus.com)." },
      { src: "Techtest", text: "92%: calls it arguably the best X870E board." },
      { src: "APH Networks", text: "Stable and dependable; only wish was an optical audio out." },
      { src: "Tweakers", text: "Only board in their test with a DisplayPort input." }
    ]
  },
  {
    id: "ram-32", section: "core", inBuild: true,
    name: "Patriot Viper Venom 32GB (2x16) DDR5-6000 CL30", role: "RAM (32GB now, slots free)",
    qty: 1, low: 410, high: 440, status: "verified",
    img: "https://c1.neweggimages.com/productimage/nb640/20-225-310-01.jpg",
    imgNote: "Viper Venom kit photo (representative variant)",
    links: [
      { label: "Newegg", url: "https://www.newegg.com/patriot-memory-viper-venom-rgb-32gb-ddr5-6000-cas-latency-cl30-desktop-memory-matte-black/p/0RN-002U-004U6" },
      { label: "Best Buy ($439.99)", url: "https://www.bestbuy.com/product/patriot-viper-venom-rgb-ddr5-32gb-2x16gb-6000mt-s-cl30-gaming-ram-amd-intel-gen14-black/C345Z2KP2Y" }
    ],
    notes: [
      { src: "Newegg", text: "4.6 stars across 164 ratings on the CL30 listing." },
      { src: "Newegg", text: "Flagged as not compatible with Intel Arrow Lake. Irrelevant on AM5." },
      { src: "Notebookcheck", text: "Dec 2026: cheapest 32GB DDR5-6000 kits sit around $430-460; buy first-party only." }
    ]
  },
  {
    id: "nvme-990", section: "core", inBuild: true,
    name: "Samsung 990 PRO 2TB (MZ-V9P2T0B/AM)", role: "Boot + container storage",
    qty: 1, low: 280, high: 390, status: "verified",
    img: "", imgNote: "",
    links: [
      { label: "Samsung", url: "https://www.samsung.com/us/computing/memory-storage/solid-state-drives/990-pro-pcie-4-0-nvme-ssd-2tb-mz-v9p2t0b-am.html" },
      { label: "B&H", url: "https://www.bhphotovideo.com/c/product/1726548-REG/samsung_mz_v9p2t0b_am_2tb_990_pro_pcie.html" },
      { label: "Best Buy", url: "https://www.bestbuy.com/site/6523595.p?skuId=6523595" }
    ],
    notes: [
      { src: "Samsung", text: "4.9 rating, 98% of customers recommend; reviewers stress speed." },
      { src: "Adorama", text: "One buyer runs two in RAID 1 for reliability." },
      { src: "Lowpi", text: "Cheaper alternative: Crucial P310 2TB around $279." }
    ]
  },
  {
    id: "psu-1000", section: "core", inBuild: true,
    name: "Corsair RM1000e (ATX 3.1)", role: "PSU 1000W, fully modular",
    qty: 1, low: 140, high: 190, status: "verified",
    img: "https://assets.corsair.com/image/upload/c_scale%2Cq_auto%2Cw_600/products/rme-series-2025/Gallery/CP-9020297-NA_01.png",
    imgNote: "Corsair product photo",
    links: [
      { label: "Corsair ($139.99 sale)", url: "https://www.corsair.com/us/en/p/psu/cp-9020297-na/rme-series-rm1000e-fully-modular-low-noise-atx-power-supply-cp-9020297-na" },
      { label: "Newegg", url: "https://www.newegg.com/corsair-rmx-series-atx-3-1-compatible-1000-w-cybenetics-gold-power-supply-black-rm1000e/p/N82E16817139337" },
      { label: "Tom's Hardware review", url: "https://www.tomshardware.com/pc-components/power-supplies/corsair-rm1000e-atx-3-1-power-supply-review" }
    ],
    notes: [
      { src: "Tom's Hardware", text: "Tight regulation, low ripple, compact 140mm body, quiet at typical loads." },
      { src: "Tom's Hardware", text: "Downsides: mid-tier parts, some thermal stress, limited connectors." },
      { src: "Tom's Hardware", text: "Ships 3x PCIe 8-pin. Two feed the A6000's EPS adapter." }
    ]
  },
  {
    id: "cooler-pa120", section: "core", inBuild: true,
    name: "Thermalright Peerless Assassin 120 SE", role: "CPU air cooler (155mm tall)",
    qty: 1, low: 50, high: 60, status: "verified",
    img: "https://c1.neweggimages.com/productimage/nb640/BVHXS24052407UOFQB8.jpg",
    imgNote: "Newegg listing photo (ARGB variant)",
    links: [
      { label: "Newegg", url: "https://www.newegg.com/p/13C-000Y-000J3" },
      { label: "Tom's Hardware review", url: "https://www.tomshardware.com/reviews/thermalright-peerless-assassin-120-se" },
      { label: "PC Gamer review", url: "https://www.pcgamer.com/hardware/cooling/thermalright-peerless-assassin-120-se-review" }
    ],
    notes: [
      { src: "Tom's Hardware", text: "Best air cooler they had tested at the time: handles 200W+, very quiet, ~$36 MSRP." },
      { src: "PC Gamer", text: "V2 ran cool, but measured louder than the Arctic Freezer 36 and Dark Rock 5." },
      { src: "Newegg", text: "Listing has 4.4 stars across ~8,500 ratings." }
    ]
  },
  {
    id: "case-216", section: "core", inBuild: true,
    name: "Lian Li Lancool 216", role: "Case: airflow, horizontal slots (keeps NVLink path)",
    qty: 1, low: 100, high: 125, status: "est",
    img: "", imgNote: "",
    links: [
      { label: "Tom's Hardware review", url: "https://www.tomshardware.com/reviews/lian-li-lancool-216-review" },
      { label: "TechPowerUp review", url: "https://techpowerup.com/review/lian-li-lancool-216-rgb/9.html" },
      { label: "B&H", url: "https://www.bhphotovideo.com/c/product/1745543-REG/lian_li_lancool_216r_x_lancool_216_rgb_atx.html" }
    ],
    notes: [
      { src: "Tom's Hardware", text: "Two 160mm front fans, GPU fan bracket, good cable management." },
      { src: "TechPowerUp", text: "Editor's Choice + Budget award; fans not quiet at idle." },
      { src: "B&H buyers", text: "Stock fans loud, airflow great." }
    ]
  },
  {
    id: "kvm-jet", section: "core", inBuild: true,
    name: "JetKVM", role: "IP-KVM: BIOS-level remote recovery",
    qty: 1, low: 103, high: 103, status: "verified",
    img: "https://jetkvm.com/assets/jetkvm-DxPWUPOO.jpeg",
    imgNote: "JetKVM product photo",
    links: [
      { label: "JetKVM store (from $103)", url: "https://jetkvm.com/products/jetkvm" },
      { label: "Homelab IP-KVM roundup", url: "https://computingforgeeks.com/best-ip-kvm-homelab/" },
      { label: "Jeff Geerling review", url: "https://www.jeffgeerling.com/blog/2024/jetkvm-tiny-ip-kvm-thats-not-apple-watch/" }
    ],
    notes: [
      { src: "ComputingForGeeks", text: "2026 revision: full-size HDMI, 32GB microSD, price $89 -> $103, official Tailscale package." },
      { src: "Jeff Geerling", text: "Its 100 Mbit Ethernet may not negotiate cleanly with some newer switches." },
      { src: "ComputingForGeeks", text: "Alternative: GL.iNet Comet (~$100) with Tailscale in the UI." }
    ]
  },
  {
    id: "eps-adapter", section: "core", inBuild: true,
    name: "NVIDIA dual PCIe 8-pin -> EPS-12V 8-pin (030-1233-000)", role: "A6000 power adapter",
    qty: 1, low: 25, high: 30, status: "verified",
    img: "", imgNote: "",
    links: [
      { label: "Newegg: 030-1233-000 cable", url: "https://www.newegg.com/p/1W7-00W1-006K2" },
      { label: "PNY: why the A6000 needs EPS", url: "https://blog.pny.com/blogpnycom/protip23_eps" },
      { label: "NVIDIA forum thread", url: "https://forums.developer.nvidia.com/t/rtx-a6000-power-connection/254814" }
    ],
    notes: [
      { src: "PNY", text: "Retail A6000s include this adapter; used pulls often don't." },
      { src: "NVIDIA forum", text: "NVIDIA only endorses its certified adapter, so prefer the genuine part number." }
    ]
  },

  /* ------------------------------------------------------------------ ALTERNATES */
  {
    id: "gpu-3090", section: "alt", inBuild: false,
    name: "NVIDIA RTX 3090 24GB (used) x2", role: "Alternate GPU path (dual)",
    qty: 2, low: 1600, high: 1670, status: "verified",
    img: "", imgNote: "",
    links: [
      { label: "GPU Poet: 3090 Dec 2026", url: "https://gpupoet.com/gpu/learn/price/december-2026/nvidia-geforce-rtx-3090" },
      { label: "OpenClaw DC: used 3090 price", url: "https://openclawdc.com/gear/rtx-3090/" }
    ],
    notes: [
      { src: "OpenClaw DC", text: "Nov average ~$1,626, above its launch price; buy only if you need 24GB CUDA." },
      { src: "runaihome", text: "Pair: 7-10 tok/s on 70B with layer split; needs ~1,200W PSU." }
    ]
  },
  {
    id: "psu-1200", section: "alt", inBuild: false,
    name: "Corsair RM1200e (ATX 3.1)", role: "PSU if dual 3090",
    qty: 1, low: 205, high: 235, status: "verified",
    img: "", imgNote: "",
    links: [
      { label: "Corsair ($234.99)", url: "https://www.corsair.com/us/en/p/psu/cp-9020258-na/rme-series-rm1200e-fully-modular-low-noise-atx-power-supply-cp-9020258-na" },
      { label: "Newegg", url: "https://www.newegg.com/p/N82E16817139315" },
      { label: "HWBusters review", url: "https://hwbusters.com/psus/corsair-rm1200e-2026-1200w-atx-v3-1-psu-review/" }
    ],
    notes: [
      { src: "HWBusters", text: "Quiet, strong light-load efficiency, 10-year warranty." },
      { src: "HWBusters", text: "No fan-failure protection; be quiet! Pure Power 13 M 1200W (~$163) tested better." }
    ]
  },
  {
    id: "case-y70", section: "alt", inBuild: false,
    name: "HYTE Y70 Touch Infinite", role: "Case with built-in 14.5\" 688x2560 touchscreen",
    qty: 1, low: 400, high: 400, status: "verified",
    img: "https://cdn11.bigcommerce.com/s-k28u1tc9ki/product_images/attribute_rule_images/114_source_1716506163.jpg",
    imgNote: "HYTE product photo",
    links: [
      { label: "HYTE ($399.99)", url: "https://hyte.com/y70touch" },
      { label: "Display spec sheet", url: "https://hyte.com/store/y70-ti-display-upgrade" },
      { label: "Linux buyer Q&A", url: "https://www.digitec.ch/en/s1/questionandanswer/how-is-the-display-operated-is-it-natively-compatible-with-linux-876954" }
    ],
    notes: [
      { src: "Digitec buyer", text: "Without HYTE's Windows-only software it simply acts as a touch display." },
      { src: "Owner petition", text: "Some owners report touch not working or landing on the wrong monitor under Nexus." },
      { src: "Spec", text: "Vertical GPU mount + half-height slots: one GPU only, no 2nd A6000 / NVLink." }
    ]
  },

  /* ------------------------------------------------------------------ PANELS */
  {
    id: "bar-88", section: "panel", inBuild: true,
    name: "8.8\" 1920x480 IPS touch bar (HDMI + USB)", role: "Front panel, iGPU-driven",
    qty: 1, low: 79, high: 79, status: "verified",
    img: "", imgNote: "",
    links: [
      { label: "Newegg ($78.99)", url: "https://www.newegg.com/p/3D0-0053-00049" },
      { label: "Waveshare 8.8\" side monitor", url: "https://www.waveshare.com/8.8inch-Side-Monitor.htm" },
      { label: "DFRobot 8.8\" DSI version", url: "https://www.dfrobot.com/product-2828.html" }
    ],
    notes: [
      { src: "Newegg listings", text: "Driverless: HDMI for video, one USB cable for power + touch." },
      { src: "LESOWN listing", text: "Most docks/adapters can't output 480x1920; plug straight into the board." },
      { src: "Listing", text: "Ubuntu listed as supported." }
    ]
  },
  {
    id: "esp32-7", section: "panel", inBuild: true,
    name: "Waveshare ESP32-S3-Touch-LCD-7", role: "Desk console (800x480, Wi-Fi, LVGL)",
    qty: 1, low: 37, high: 50, status: "verified",
    img: "https://docs.waveshare.com/assets/images/ESP32-S3-Touch-LCD-7-1-75916f2f56374e5a1216bbaad0a7ea53.webp",
    imgNote: "Waveshare docs photo",
    links: [
      { label: "Waveshare docs / wiki", url: "https://docs.waveshare.com/ESP32-S3-Touch-LCD-7" },
      { label: "The Pi Hut", url: "https://thepihut.com/products/esp32-s3-development-board-with-7-capacitive-touch-display-800-x-480" },
      { label: "CNX Software write-up", url: "https://cnx-software.com/?p=131239" }
    ],
    notes: [
      { src: "CNX Software", text: "$36.99 direct from Waveshare, ~$50 on Amazon; RS485/CAN/I2C/UART headers." },
      { src: "Waveshare FAQ", text: "Arduino demo won't compile until their library bundle is installed." },
      { src: "Waveshare docs", text: "Supports both Arduino IDE and ESP-IDF." }
    ]
  },

  /* ------------------------------------------------------------------ LIGHTS */
  {
    id: "mcu-pico", section: "lights", inBuild: true,
    name: "Raspberry Pi Pico (RP2040)", role: "LED + gauge + switch controller",
    qty: 1, low: 4, high: 5, status: "verified",
    img: "https://www.adafruit.com/images/480x360/4864-00.jpg",
    imgNote: "Adafruit product photo",
    links: [
      { label: "Adafruit ($4)", url: "https://www.adafruit.com/product/4864" },
      { label: "Raspberry Pi product page", url: "https://raspberrypi.com/products/raspberry-pi-pico" }
    ],
    notes: [
      { src: "Adafruit FAQ", text: "GPIO is 3.3V only, so a level shifter is needed for LED data." },
      { src: "Adafruit FAQ", text: "No true DAC pins: gauges run off PWM (16 PWM channels)." }
    ]
  },
  {
    id: "led-strip", section: "lights", inBuild: true,
    name: "WS2812B strip, 60 LED/m, 5V", role: "Case lighting",
    qty: 2, low: 5, high: 15, status: "est",
    img: "https://a.pololu-files.com/picture/0J4992.600x480.jpg?a82dc26372d553f1bb7e46b4af03602f",
    imgNote: "Pololu WS2812B strip photo (representative)",
    links: [
      { label: "BTF-LIGHTING 5m reel (Newegg)", url: "https://www.newegg.com/p/0VV-0272-000M8" },
      { label: "Waveshare 1m ($4.99)", url: "https://waveshare.com/product/modules/others/rgb-5050-5v-ip65-60d-1m.htm" },
      { label: "Pololu specs", url: "https://pololu.com/product/2547/specs" }
    ],
    notes: [
      { src: "Amazon (via listing)", text: "BTF-LIGHTING reel: 4.5 stars, ~4,500 ratings." },
      { src: "The Pi Hut", text: "Feed only from a regulated 5V supply; anything higher kills the strip." }
    ]
  },
  {
    id: "lvl-shift", section: "lights", inBuild: true,
    name: "74AHCT125 quad level shifter", role: "3.3V -> 5V LED data",
    qty: 1, low: 1.5, high: 2, status: "verified",
    img: "https://www.adafruit.com/images/480x360/1787-02.jpg",
    imgNote: "Adafruit product photo",
    links: [
      { label: "Adafruit ($1.50)", url: "https://www.adafruit.com/products/1787" },
      { label: "Adafruit level-shifting guide", url: "https://learn.adafruit.com/neopixel-levelshifter" }
    ],
    notes: [
      { src: "Adafruit", text: "Power it at 5V and it reads 3V logic correctly." },
      { src: "Adafruit guide", text: "Tie every ground together; picky pixels flicker without 5V data." }
    ]
  },
  {
    id: "passives", section: "lights", inBuild: true,
    name: "1000uF cap + 330R resistor + 5A blade fuse/holder", role: "LED power hygiene",
    qty: 1, low: 10, high: 10, status: "est",
    img: "", imgNote: "",
    links: [],
    notes: [
      { src: "docs/06", text: "Cap across 5V/GND at strip input; resistor in series with DIN; fuse on the 5V feed." }
    ]
  },

  /* ------------------------------------------------------------------ WIDGETS */
  {
    id: "meter", section: "widgets", inBuild: true,
    name: "0-1 mA DC moving-coil panel meter", role: "Analog gauges: GPU %, VRAM, power",
    qty: 3, low: 10, high: 28, status: "verified",
    img: "https://media.rs-online.com/f_auto,q_auto,bo_1.5px_solid_white,b_auto,c_pad,dpr_2,h_399,w_710/c_pad,h_399,w_710/R1862487-01?pgw=1",
    imgNote: "RS PRO 1mA meter photo",
    links: [
      { label: "RS PRO 1mA, 1% (~GBP 22)", url: "https://uk.rs-online.com/web/p/ammeters/1862487" },
      { label: "Farnell SD60 0-1mA", url: "https://il.farnell.com/multicomp-pro/sd60-0-1ma/meter-60x60mm-0-1ma/dp/4433828" },
      { label: "Cheap 85C1 style (Newegg)", url: "https://www.newegg.com/p/0AF-001M-00FW0" }
    ],
    notes: [
      { src: "RS", text: "1% accuracy, 68x68mm cut-out, moving coil." },
      { src: "Listings", text: "85C1 meters are cheap but Class 2.5; pick the 0-1mA range, not 0-5mA." }
    ]
  },
  {
    id: "arm-switch", section: "widgets", inBuild: true,
    name: "SparkFun illuminated toggle + missile cover (red)", role: "ARM switch",
    qty: 1, low: 4.75, high: 7.25, status: "verified",
    img: "https://www.sparkfun.com/media/catalog/product/1/1/11310-01b.jpg?optimize=low&bg-color=255,255,255&fit=bounds&height=265&width=265&canvas=265:265",
    imgNote: "SparkFun product photo",
    links: [
      { label: "SparkFun COM-11310 ($4.75)", url: "https://www.sparkfun.com/toggle-switch-and-cover-illuminated-red.html" },
      { label: "Cover only COM-09278 ($2.50)", url: "https://www.sparkfun.com/missile-switch-cover-red.html" }
    ],
    notes: [
      { src: "SparkFun buyers", text: "Very strong spring on the cover; feels durable." },
      { src: "Core Electronics", text: "Closing the cover forces the switch off: slapping it shut disarms." },
      { src: "SparkFun", text: "LED lights from 3.3V; one buyer published the internal wiring." }
    ]
  },
  {
    id: "encoder", section: "widgets", inBuild: true,
    name: "Adafruit rotary encoder + push (24-detent)", role: "Panel page select",
    qty: 1, low: 4.5, high: 4.5, status: "verified",
    img: "https://www.adafruit.com/images/480x360/377-02.jpg",
    imgNote: "Adafruit product photo",
    links: [
      { label: "Adafruit #377 ($4.50)", url: "https://www.adafruit.com/products/377" }
    ],
    notes: [
      { src: "Adafruit", text: "24-pulse with detents and a built-in normally-open push switch; panel mount." },
      { src: "Core Electronics", text: "Customer rating 93%." }
    ]
  },
  {
    id: "acrylic", section: "widgets", inBuild: true,
    name: "Laser-cut clear acrylic front plate (3 mm)", role: "Edge-lit TRON panel",
    qty: 1, low: 20, high: 40, status: "est",
    img: "https://sendcutsend.com/wp-content/uploads/2021/08/acrylic-surface.jpg",
    imgNote: "SendCutSend material photo",
    links: [
      { label: "SendCutSend acrylic", url: "https://sendcutsend.com/acrylic" },
      { label: "Pololu laser-cutting service", url: "https://www.pololu.com/product/749/faqs" }
    ],
    notes: [
      { src: "SendCutSend", text: "Cast acrylic only; clear comes in 6 thicknesses incl. 3.00 mm; 2-4 day production." },
      { src: "SendCutSend", text: "Engraving extruded acrylic gives a weak mark, so cast is better for the back-engraved grid." }
    ]
  }
];
