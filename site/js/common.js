/* common.js: shared top bar + helpers */
(function () {
  const pages = [
    ["index.html", "DASHBOARD"],
    ["parts.html", "PARTS"],
    ["docs.html", "DOCS"]
  ];
  const here = (location.pathname.split("/").pop() || "index.html");
  const bar = document.createElement("header");
  bar.className = "topbar";
  bar.innerHTML =
    '<a class="brand" href="index.html"><img src="img/icon-64.png" alt="">HOME<span>_</span>SERVER</a>' +
    '<nav class="nav">' +
    pages.map(([href, label]) =>
      `<a href="${href}" class="${here === href ? "active" : ""}">${label}</a>`).join("") +
    "</nav>" +
    `<div class="stamp">PRICE SNAPSHOT ${window.SNAPSHOT_DATE || ""}</div>` +
    '<a class="repo" href="https://github.com/N-Herling-Mk1/_home_server_" target="_blank" rel="noopener" title="Source repo on GitHub">REPO ↗</a>';
  document.body.prepend(bar);
})();

window.fmt$ = function (n) {
  return "$" + Math.round(n).toLocaleString("en-US");
};

window.esc = function (s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
};

/* sum of a part list: [low, high] */
window.sumParts = function (list) {
  return list.reduce((acc, p) => [acc[0] + p.low * p.qty, acc[1] + p.high * p.qty], [0, 0]);
};
