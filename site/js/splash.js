/* splash.js: KPIs, rotating part spotlight, photo mosaic */
(function () {
  const secLabel = id => (SECTIONS.find(s => s.id === id) || { label: id }).label;
  const priceOf = p => (p.low === p.high ? fmt$(p.low) : `${fmt$(p.low)}-${fmt$(p.high)}`) + (p.qty > 1 ? ` ×${p.qty}` : "");

  /* ---------- KPIs ---------- */
  const core = PARTS.filter(p => p.section === "core");
  const fun = PARTS.filter(p => ["panel", "lights", "widgets"].includes(p.section));
  const [cl, ch] = sumParts(core), [fl, fh] = sumParts(fun);
  document.getElementById("k-core").textContent = `${fmt$(cl)}-${fmt$(ch)}`;
  document.getElementById("k-fun").textContent = `${fmt$(fl)}-${fmt$(fh)}`;
  document.getElementById("k-count").textContent = PARTS.length;

  /* ---------- boot line ---------- */
  const boot = document.getElementById("boot");
  const lines = [
    `> init home_server :: ${PARTS.length} parts loaded`,
    `> price snapshot ${SNAPSHOT_DATE} :: core ${fmt$(cl)}-${fmt$(ch)}`,
    "> gpu :: RTX A6000 48GB :: status OPEN",
    "> link :: tailscale + cloudflare tunnel :: zero open ports"
  ];
  let li = 0;
  setInterval(() => { li = (li + 1) % lines.length; boot.textContent = lines[li]; }, 3200);
  boot.textContent = lines[0];

  /* ---------- mosaic ---------- */
  const mosaic = document.getElementById("mosaic");
  const order = ["core", "panel", "lights", "widgets", "alt"];
  const sorted = [...PARTS].sort((a, b) => order.indexOf(a.section) - order.indexOf(b.section));
  mosaic.innerHTML = sorted.map(p => `
    <a class="mtile" href="parts.html#p-${esc(p.id)}">
      ${p.img
        ? `<div class="mi"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer"
             onerror="this.parentNode.className='mi none';this.parentNode.textContent='NO PHOTO'"></div>`
        : `<div class="mi none">NO PHOTO</div>`}
      <div class="ml"><div class="mn">${esc(p.name)}</div><div class="mp">${priceOf(p)}</div><div class="ms">${esc(secLabel(p.section))}</div></div>
    </a>`).join("");
  const withImg = PARTS.filter(p => p.img).length;
  document.getElementById("mosaic-count").textContent = `${PARTS.length} parts · ${withImg} with photos · click any tile`;

  /* ---------- spotlight: only parts whose photo actually loads ---------- */
  const box = document.getElementById("spot-img");
  const spot = document.getElementById("spot");
  const dots = document.getElementById("dots");
  const live = [];      // [{p, img}]
  let cur = -1, timer = null, pending = PARTS.filter(p => p.img).length;

  function show(i) {
    if (!live.length) return;
    cur = (i + live.length) % live.length;
    live.forEach((x, k) => x.img.classList.toggle("on", k === cur));
    const p = live[cur].p;
    document.getElementById("spot-sec").textContent = `${secLabel(p.section)} · ${p.role}`;
    document.getElementById("spot-name").textContent = p.name;
    document.getElementById("spot-price").textContent = priceOf(p);
    spot.href = `parts.html#p-${p.id}`;
    dots.querySelectorAll("button").forEach((d, k) => d.classList.toggle("on", k === cur));
  }
  function restart() { clearInterval(timer); timer = setInterval(() => show(cur + 1), 3800); }
  function settle() {
    if (--pending > 0) return;
    if (!live.length) {               // no retailer photo loaded: show the project art instead
      const wait = box.querySelector(".spot-wait"); if (wait) wait.remove();
      box.classList.add("fallback");
      box.innerHTML = '<img class="on" src="img/hero.webp" alt="_home_server_">';
      document.getElementById("spot-sec").textContent = "RETAILER PHOTOS BLOCKED IN THIS BROWSER";
      document.getElementById("spot-name").textContent = "Open the parts catalog for every link";
      document.getElementById("spot-price").textContent = `${PARTS.length} PARTS ›`;
    }
  }

  // Preferred spotlight order: the headline parts first.
  const pref = ["gpu-a6000", "case-y70", "esp32-7", "psu-1000", "kvm-jet", "cooler-pa120", "meter", "arm-switch"];
  const cands = PARTS.filter(p => p.img).sort((a, b) => {
    const ia = pref.indexOf(a.id), ib = pref.indexOf(b.id);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  cands.forEach(p => {
    const img = new Image();
    img.alt = p.name; img.referrerPolicy = "no-referrer";
    img.onload = () => {
      const wait = box.querySelector(".spot-wait"); if (wait) wait.remove();
      box.appendChild(img);
      live.push({ p, img });
      const d = document.createElement("button");
      d.title = p.name;
      const idx = live.length - 1;
      d.onclick = e => { e.preventDefault(); show(idx); restart(); };
      dots.appendChild(d);
      if (cur < 0) { show(0); restart(); }
      settle();
    };
    img.onerror = settle;
    img.src = p.img;
  });
  spot.addEventListener("mouseenter", () => clearInterval(timer));
  spot.addEventListener("mouseleave", restart);
})();
