/* Barra de navegación común a todas las páginas de brandoniagustin.github.io.
   Se agrega en cada página con una sola línea antes de </body>:
     <script src="/nav.js"></script>
   Para sumar o cambiar una página, se edita solo este archivo. */
(function () {
  var PAGINAS = [
    { ruta: "/",                       txt: "Panel",            ico: "🏠" },
    { ruta: "/dolar-mep-ccl/",         txt: "Dólar MEP y CCL",  ico: "💵" },
    { ruta: "/Merval-Rofex20/indices/", txt: "Merval & Rofex 20", ico: "📈" },
    { ruta: "/Spot-Futuros/",          txt: "Spot & Futuros",   ico: "🏦" },
    { ruta: "/Licitaciones/",          txt: "Licitaciones",     ico: "🏛️" },
    { ruta: "/FCI/",                   txt: "FCI",              ico: "💼" }
  ];
  if (document.getElementById("bnav")) return;
  var aqui = location.pathname.toLowerCase();
  var actual = PAGINAS.slice().sort(function (a, b) { return b.ruta.length - a.ruta.length; })
    .find(function (p) { return aqui.indexOf(p.ruta.toLowerCase()) === 0; });
  var css = document.createElement("style");
  css.textContent =
    "#bnav{position:sticky;top:0;z-index:60;display:flex;align-items:center;gap:4px;overflow-x:auto;scrollbar-width:none;" +
    "padding:7px 22px;background:#0b0f14f2;border-bottom:1px solid #2a333f;backdrop-filter:blur(6px);" +
    "font:600 13px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
    "#bnav::-webkit-scrollbar{display:none}" +
    "#bnav .marca{color:#8b97a6;font-weight:700;letter-spacing:.3px;margin-right:10px;white-space:nowrap;text-decoration:none}" +
    "#bnav a.pg{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:7px;color:#c9d1d9;text-decoration:none;white-space:nowrap;border:1px solid transparent}" +
    "#bnav a.pg:hover{background:#1b222c;border-color:#2a333f}" +
    "#bnav a.pg.on{background:#d6a84b;color:#0b1220}" +
    "@media (max-width:700px){#bnav{padding:6px 10px}#bnav .marca{display:none}#bnav a.pg{padding:6px 10px}}" +
    "@media print{#bnav{display:none}}";
  document.head.appendChild(css);
  var nav = document.createElement("nav");
  nav.id = "bnav";
  nav.innerHTML = '<a class="marca" href="/">@brandoniagustin</a>' + PAGINAS.map(function (p) {
    return '<a class="pg' + (p === actual ? ' on' : '') + '" href="' + p.ruta + '"><span>' + p.ico + '</span>' + p.txt + '</a>';
  }).join("");
  document.body.insertBefore(nav, document.body.firstChild);
})();
