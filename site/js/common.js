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
    '<div class="brand">HOME<span>_</span>SERVER</div>' +
    '<nav class="nav">' +
    pages.map(([href, label]) =>
      `<a href="${href}" class="${here === href ? "active" : ""}">${label}</a>`).join("") +
    "</nav>" +
    `<div class="stamp">PRICE SNAPSHOT ${window.SNAPSHOT_DATE || ""}</div>`;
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
