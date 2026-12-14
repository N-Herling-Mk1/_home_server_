/* docs.js: markdown + LaTeX viewer over window.DOCS */
(function () {
  const list = document.getElementById("doclist");
  const view = document.getElementById("doc");
  const docs = window.DOCS || [];

  list.innerHTML = docs.map(d =>
    `<a href="#${esc(d.id)}" data-id="${esc(d.id)}">${esc(d.title)}</a>`).join("");

  /* Protect math from the markdown parser, then render it with KaTeX.
     Display: $$...$$ (may span lines).
     Inline:  $...$ on one line, only if it looks like math (\, _ or ^, or a single letter),
              so prices like "$4,150 ... $1,640" are left alone. */
  function renderMath(md) {
    const store = [];
    const keep = (tex, display) => { store.push({ tex, display }); return `@@MATH${store.length - 1}@@`; };
    md = md.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => keep(tex.trim(), true));
    md = md.replace(/\$([^\s$](?:[^$\n]*?[^\s$])?)\$/g, (m, tex) =>
      (/[\\_^]/.test(tex) || /^[A-Za-z]$/.test(tex)) ? keep(tex, false) : m);
    let html = marked.parse(md);
    html = html.replace(/@@MATH(\d+)@@/g, (_, i) => {
      const { tex, display } = store[+i];
      try { return katex.renderToString(tex, { displayMode: display, throwOnError: false }); }
      catch (e) { return `<code>${esc(tex)}</code>`; }
    });
    return html;
  }

  function show() {
    const id = decodeURIComponent(location.hash.slice(1)) || "README";
    const d = docs.find(x => x.id === id) || docs[0];
    if (!d) { view.innerHTML = "<p>No docs bundled. Run <code>python site/build_docs.py</code>.</p>"; return; }
    view.innerHTML = `<div class="sec" style="color:var(--muted);font-size:12px;letter-spacing:2px">${esc(d.file)}</div>` + renderMath(d.md);
    view.querySelectorAll("a[href^='http']").forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
    list.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.dataset.id === d.id));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", show);
  show();
})();
