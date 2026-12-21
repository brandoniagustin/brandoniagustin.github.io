/* Barra de navegación común a todas las páginas de brandoniagustin.github.io.
   También maneja el modo día / noche: lo guarda en el navegador (vale para todas las páginas)
   y lo marca en <html data-tema="dia|noche">; cada página define sus colores para los dos modos.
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
    { ruta: "/Tasas/",                 txt: "Tasas",            ico: "📊" },
    { ruta: "/Bonos/",                 txt: "Bonos",            ico: "📜" },
    { ruta: "/ONs/",                   txt: "ONs",              ico: "🏢" },
    { ruta: "/CEDEARS/",               txt: "CEDEARs",          ico: "🌎" },
    { ruta: "/FCI/",                   txt: "FCI",              ico: "💼" }
  ];
  if (document.getElementById("bnav")) return;
  var raiz = document.documentElement;
  function temaGuardado() { try { return localStorage.getItem("tema") || "noche"; } catch (e) { return "noche"; } }
  function ponerTema(t) {
    raiz.setAttribute("data-tema", t);
    raiz.setAttribute("data-theme", t === "dia" ? "light" : "dark");   // páginas que ya traían su propio modo oscuro
    try { localStorage.setItem("tema", t); } catch (e) {}
    var b = document.getElementById("bnav-tema");
    if (b) { b.innerHTML = t === "dia" ? "🌙 <span>Noche</span>" : "☀️ <span>Día</span>"; b.title = t === "dia" ? "Pasar a modo noche" : "Pasar a modo día"; }
    try { window.dispatchEvent(new CustomEvent("tema", { detail: t })); } catch (e) {}
  }
  if (!raiz.getAttribute("data-tema")) raiz.setAttribute("data-tema", temaGuardado());
  raiz.setAttribute("data-theme", raiz.getAttribute("data-tema") === "dia" ? "light" : "dark");
  var aqui = location.pathname.toLowerCase();
  var actual = PAGINAS.slice().sort(function (a, b) { return b.ruta.length - a.ruta.length; })
    .find(function (p) { return aqui.indexOf(p.ruta.toLowerCase()) === 0; });
  var css = document.createElement("style");
  css.textContent =
    ":root{--nv-bg:#0b0f14f2;--nv-line:#2a333f;--nv-marca:#8b97a6;--nv-txt:#c9d1d9;--nv-hover:#1b222c}" +
    ":root[data-tema=dia]{--nv-bg:#ffffffee;--nv-line:#d9dee5;--nv-marca:#5d6878;--nv-txt:#2b3440;--nv-hover:#eef1f5}" +
    "#bnav{position:sticky;top:0;z-index:60;display:flex;align-items:center;gap:4px;overflow-x:auto;scrollbar-width:none;" +
    "padding:7px 22px;background:var(--nv-bg);border-bottom:1px solid var(--nv-line);backdrop-filter:blur(6px);" +
    "font:600 13px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
    "#bnav::-webkit-scrollbar{display:none}" +
    "#bnav .marca{color:var(--nv-marca);font-weight:700;letter-spacing:.3px;margin-right:10px;white-space:nowrap;text-decoration:none}" +
    "#bnav a.pg{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:7px;color:var(--nv-txt);text-decoration:none;white-space:nowrap;border:1px solid transparent}" +
    "#bnav a.pg:hover{background:var(--nv-hover);border-color:var(--nv-line)}" +
    "#bnav a.pg.on{background:#d6a84b;color:#0b1220}" +
    "#bnav-tema{margin-left:auto;flex:none;display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:999px;border:1px solid var(--nv-line);background:transparent;color:var(--nv-txt);font:inherit;font-weight:600;cursor:pointer;white-space:nowrap}" +
    "#bnav-tema:hover{background:var(--nv-hover)}" +
    /* con 10 solapas la barra tiene que entrar entera: se achica de a pasos según el ancho */
    "@media (max-width:1400px){#bnav{gap:2px;padding:7px 14px}#bnav a.pg{padding:6px 9px;gap:5px}#bnav .marca{margin-right:6px}}" +
    "@media (max-width:1200px){#bnav .marca{display:none}#bnav a.pg>span{display:none}#bnav-tema span{display:none}}" +
    "@media (max-width:820px){#bnav{font-size:12px;padding:6px 8px}#bnav a.pg{padding:5px 7px}}" +
    "@media (max-width:700px){#bnav{padding:6px 10px}#bnav a.pg>span{display:inline}#bnav a.pg{padding:6px 10px}}" +
    "@media print{#bnav{display:none}}";
  document.head.appendChild(css);
  var nav = document.createElement("nav");
  nav.id = "bnav";
  nav.innerHTML = '<a class="marca" href="/">@brandoniagustin</a>' + PAGINAS.map(function (p) {
    return '<a class="pg' + (p === actual ? ' on' : '') + '" href="' + p.ruta + '"><span>' + p.ico + '</span>' + p.txt + '</a>';
  }).join("") + '<button id="bnav-tema" type="button"></button>';
  document.body.insertBefore(nav, document.body.firstChild);
  document.getElementById("bnav-tema").onclick = function () { ponerTema(raiz.getAttribute("data-tema") === "dia" ? "noche" : "dia"); };
  ponerTema(raiz.getAttribute("data-tema"));
})();

/* Contador de visitas (Google Analytics 4) para todo el sitio.
   Cuenta solo en mercadocontado.com.ar, no en pruebas ni vistas previas. */
(function () {
  var ID = "G-P20M19WHZN";
  if (!/^G-[A-Z0-9]+$/.test(ID) || ID === "G-XXXXXXXXXX") return;
  if (!/(^|\.)mercadocontado\.com\.ar$/i.test(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", ID);
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.appendChild(s);
})();
