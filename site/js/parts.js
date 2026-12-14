/* parts.js (app): renders the parts catalog from window.PARTS */
(function () {
  const STORE_KEY = "home_server_inbuild_v1";
  let selected = new Set(PARTS.filter(p => p.inBuild).map(p => p.id));
  try {                                   // remember ticks per browser (best effort)
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (Array.isArray(saved)) selected = new Set(saved);
  } catch (e) { /* storage unavailable: use defaults */ }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify([...selected])); } catch (e) {} };

  let activeSection = "all";
  let query = "";

  /* ---------- toolbar ---------- */
  const tb = document.getElementById("toolbar");
  const chips = [{ id: "all", label: "ALL" }, ...SECTIONS];
  tb.innerHTML = chips.map(c => `<button class="chip" data-s="${c.id}">${c.label}</button>`).join("") +
    `<button class="chip" id="reset">RESET TICKS</button>` +
    `<input class="search" id="q" placeholder="filter: name, role, source...">`;
  tb.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    if (b.id === "reset") {
      selected = new Set(PARTS.filter(p => p.inBuild).map(p => p.id)); save(); render(); return;
    }
    activeSection = b.dataset.s; render();
  });
  document.getElementById("q").addEventListener("input", e => { query = e.target.value.toLowerCase(); render(); });

  /* ---------- card ---------- */
  function media(p) {
    if (!p.img) return `<div class="media none">NO PHOTO<small>open a link below</small></div>`;
    return `<div class="media"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" referrerpolicy="no-referrer"
      onerror="this.parentNode.className='media none';this.parentNode.innerHTML='NO PHOTO<small>site blocked hotlink. Open a link below</small>'"></div>`;
  }
  function card(p) {
    const sec = SECTIONS.find(s => s.id === p.section);
    const price = p.low === p.high ? fmt$(p.low) : `${fmt$(p.low)}-${fmt$(p.high)}`;
    const on = selected.has(p.id);
    return `<article class="panel card ${on ? "" : "out"}" id="p-${p.id}" data-id="${p.id}">
      ${media(p)}
      <div class="body">
        <div class="sec">${esc(sec ? sec.label : p.section)}</div>
        <div class="name">${esc(p.name)}</div>
        <div class="role">${esc(p.role)}</div>
        <div class="price"><span class="p">${price}</span>${p.qty > 1 ? `<span>× ${p.qty}</span>` : ""}
          <span class="tag ${p.status}">${p.status.toUpperCase()}</span></div>
        ${p.imgNote ? `<div class="imgnote">photo: ${esc(p.imgNote)}</div>` : ""}
        ${p.links.length ? `<h4>LINKS</h4><ul class="links">${p.links.map(l =>
          `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}</ul>` : ""}
        ${p.notes.length ? `<h4>WHAT PEOPLE SAY</h4><ul class="notes">${p.notes.map(n =>
          `<li><span class="src">[${esc(n.src)}]</span> ${esc(n.text)}</li>`).join("")}</ul>` : ""}
        <label class="incl"><input type="checkbox" data-tick="${p.id}" ${on ? "checked" : ""}> include in build total</label>
      </div>
    </article>`;
  }

  /* ---------- totals ---------- */
  function totals() {
    const inb = PARTS.filter(p => selected.has(p.id));
    const [lo, hi] = sumParts(inb);
    const bySec = SECTIONS.map(s => {
      const [a, b] = sumParts(inb.filter(p => p.section === s.id));
      return a || b ? `<div><div class="l">${s.label}</div><div class="t">${fmt$(a)}-${fmt$(b)}</div></div>` : "";
    }).join("");
    document.getElementById("totals").innerHTML =
      `<div><div class="l">TICKED TOTAL</div><div class="t" style="color:var(--amber)">${fmt$(lo)}-${fmt$(hi)}</div></div>` +
      bySec + `<div class="hint">${inb.length}/${PARTS.length} parts ticked</div>`;
  }

  /* ---------- render ---------- */
  function render() {
    tb.querySelectorAll(".chip[data-s]").forEach(c => c.classList.toggle("on", c.dataset.s === activeSection));
    const list = PARTS.filter(p =>
      (activeSection === "all" || p.section === activeSection) &&
      (!query || JSON.stringify([p.name, p.role, p.notes, p.links.map(l => l.label)]).toLowerCase().includes(query)));
    document.getElementById("cards").innerHTML = list.map(card).join("") ||
      `<div class="panel">No parts match.</div>`;
    totals();
  }
  function jumpToHash() {                 // parts.html#p-<id> from the dashboard mosaic
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 2200);
  }
  window.addEventListener("hashchange", jumpToHash);
  document.getElementById("cards").addEventListener("change", e => {
    const id = e.target.dataset.tick; if (!id) return;
    e.target.checked ? selected.add(id) : selected.delete(id);
    save();
    e.target.closest(".card").classList.toggle("out", !e.target.checked);
    totals();
  });

  render();
  setTimeout(jumpToHash, 60);
})();
