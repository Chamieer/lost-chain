/* BLIME — montador LOST CHAIN embutido na página do produto (Nuvemshop) */
(function () {
  if (window.__blmLC) return; window.__blmLC = true;
  if (!/\/produtos\/colar-lost/.test(location.pathname)) return;

  var BASE = "https://chamieer.github.io/lost-chain/";
  var COLORS = ["prata", "rosa", "azul", "verde"];
  var CAP = { prata: "Prata", rosa: "Rosa", azul: "Azul", verde: "Verde" };
  var ABBR = { prata: "PT", rosa: "RS", azul: "AZ", verde: "VD" };
  var PRICE = 79.99, ADD = 10;
  var fmt = function (n) { return "R$ " + n.toFixed(2).replace(".", ","); };
  var ORDER = []; COLORS.forEach(function (c) { COLORS.forEach(function (k) { ORDER.push([c, k]); }); });

  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

  var CSS = '\
#blm-lc{--bg:#0c0c0c;--stage:#161616;--ink:#ededed;--mute:#8a8a8a;--line:#2a2a2a;--pink:#f72b7e;\
--head:"Roc Grotesk Wide","Helvetica Neue",Helvetica,Arial,sans-serif;--body:"Helvetica Neue",Helvetica,Arial,sans-serif;\
--mono:ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;background:var(--bg);color:var(--ink);font-family:var(--body);\
-webkit-font-smoothing:antialiased;margin:0 0 32px;text-align:left}\
#blm-lc *{box-sizing:border-box;margin:0;padding:0}\
#blm-lc button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;border-radius:0;box-shadow:none;text-transform:none;letter-spacing:normal}\
#blm-lc .w{max-width:1180px;margin:0 auto;padding:20px 16px 40px;display:grid;gap:20px}\
@media(min-width:900px){#blm-lc .w{grid-template-columns:1.1fr 1fr;gap:40px;padding:40px 32px 56px;align-items:start}#blm-lc .stage{position:sticky;top:24px}}\
#blm-lc .top{grid-column:1/-1;display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--line);padding-bottom:14px}\
#blm-lc .top h1{font-family:var(--head);font-weight:900;font-size:clamp(26px,5vw,44px);letter-spacing:-.02em;text-transform:uppercase;line-height:.95;color:var(--ink)}\
#blm-lc .top .meta{font-family:var(--mono);font-size:11px;color:var(--mute);text-align:right;line-height:1.5;text-transform:uppercase}\
#blm-lc .stage{position:relative;aspect-ratio:4/5;background:var(--stage);overflow:hidden;border:1px solid var(--line)}\
#blm-lc .stage::after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 1px,transparent 1px 3px)}\
#blm-lc .hud{position:absolute;left:12px;right:12px;font-family:var(--mono);font-size:10.5px;color:var(--mute);display:flex;justify-content:space-between;text-transform:uppercase;letter-spacing:.04em;z-index:3}\
#blm-lc .hud.t{top:10px}#blm-lc .hud.b{bottom:10px}\
#blm-lc .rec::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--pink);margin-right:6px;vertical-align:1px;animation:blmblink 1.2s steps(2) infinite}\
@keyframes blmblink{50%{opacity:0}}\
#blm-lc .piece{position:absolute;left:50%;top:6%;height:88%;transform:translateX(-50%);transform-origin:50% 0;animation:blmsway 6s ease-in-out infinite}\
@keyframes blmsway{0%,100%{transform:translateX(-50%) rotate(-1.2deg)}50%{transform:translateX(-50%) rotate(1.2deg)}}\
#blm-lc .piece img{position:absolute;left:50%;transform:translateX(-50%);user-select:none;-webkit-user-drag:none;pointer-events:none;max-width:none;width:auto}\
#blm-lc .piece .chain{top:0;height:66%;z-index:2}#blm-lc .piece .cross{height:33%;z-index:1}\
#blm-lc .glitch .piece{animation:none}#blm-lc .glitch .piece img{animation:blmgl .32s steps(3) 1}\
@keyframes blmgl{0%{clip-path:inset(10% 0 60% 0);filter:drop-shadow(6px 0 0 rgba(247,43,126,.8)) drop-shadow(-6px 0 0 rgba(1,67,255,.8));translate:6px 0}\
33%{clip-path:inset(55% 0 12% 0);filter:drop-shadow(-4px 0 0 rgba(196,255,54,.8));translate:-8px 0}66%{clip-path:inset(0 0 0 0);filter:contrast(1.6) saturate(1.4);translate:3px 0}100%{clip-path:inset(0 0 0 0);filter:none;translate:0 0}}\
#blm-lc .panel{display:grid;gap:22px}#blm-lc .step{display:grid;gap:10px}\
#blm-lc h2,#blm-lc .h{font-family:var(--mono);font-weight:400;font-size:11px;color:var(--mute);text-transform:uppercase;letter-spacing:.08em;display:flex;justify-content:space-between;line-height:1.4}\
#blm-lc .opts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}\
#blm-lc .opt{border:1px solid var(--line);padding:10px 6px 9px;display:grid;justify-items:center;gap:7px;font-size:12px;text-transform:lowercase;position:relative;color:var(--ink)}\
#blm-lc .opt:hover{border-color:#555}#blm-lc .opt[aria-pressed="true"]{border-color:var(--ink);background:#1b1b1b}\
#blm-lc .sw{width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}\
#blm-lc .add{position:absolute;top:4px;right:5px;font-family:var(--mono);font-size:9px;color:var(--mute)}\
#blm-lc .sw.azul{background:#27b9e0}#blm-lc .sw.rosa{background:#d1306b}#blm-lc .sw.verde{background:#22c55e}#blm-lc .sw.prata{background:linear-gradient(135deg,#f2f2f2,#8d8d8d 60%,#d6d6d6)}\
#blm-lc .read{border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:14px 0;display:grid;gap:6px}\
#blm-lc .code{font-family:var(--mono);font-size:11px;color:var(--mute);text-transform:uppercase;letter-spacing:.06em}\
#blm-lc .name{font-family:var(--head);font-weight:800;font-size:18px;text-transform:uppercase;letter-spacing:-.01em;color:var(--ink)}\
#blm-lc .price{display:flex;justify-content:space-between;align-items:baseline}\
#blm-lc .price b{font-family:var(--head);font-size:26px;font-weight:900;color:var(--ink)}\
#blm-lc .price span{font-family:var(--mono);font-size:11px;color:var(--mute);text-transform:uppercase}\
#blm-lc .actions{display:grid;grid-template-columns:auto 1fr;gap:8px}\
#blm-lc .btn{padding:16px 18px;font-family:var(--mono);font-size:12px;text-transform:uppercase;letter-spacing:.08em;border:1px solid var(--ink);color:var(--ink)}\
#blm-lc .btn.buy{background:var(--ink);color:#000;font-weight:700;text-align:center}#blm-lc .btn.buy:hover{background:#fff}\
#blm-lc .btn.rand:hover{background:#1b1b1b}#blm-lc .btn[disabled]{opacity:.5;cursor:wait}\
#blm-lc .qty{display:flex;align-items:center;gap:0;border:1px solid var(--line);width:max-content}\
#blm-lc .qty button{width:38px;height:38px;font-family:var(--mono);font-size:16px;color:var(--ink)}\
#blm-lc .qty span{min-width:28px;text-align:center;font-family:var(--mono);font-size:13px}\
#blm-lc .msg{font-family:var(--mono);font-size:11px;color:var(--mute);text-transform:uppercase;min-height:14px}\
#blm-lc .grid{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;margin-top:10px}\
@media(max-width:520px){#blm-lc .grid{grid-template-columns:repeat(4,1fr)}}\
#blm-lc .cell{aspect-ratio:3/5;background:var(--stage);border:1px solid var(--line);position:relative;overflow:hidden;width:100%}\
#blm-lc .cell canvas{width:100%;height:100%;display:block}#blm-lc .cell[aria-current="true"]{border-color:var(--ink)}\
#blm-lc .cell span{position:absolute;left:3px;bottom:2px;font-family:var(--mono);font-size:8px;color:var(--mute)}\
#blm-lc .note{font-family:var(--mono);font-size:10.5px;color:var(--mute);line-height:1.6;text-transform:uppercase}\
.blm-lc-hide{display:none!important}';

  var HTML = '\
<div class="w">\
 <header class="top"><h1>Lost chain</h1><div class="meta">monte a sua<br>4 cruzes · 4 correntes · 16 combinações</div></header>\
 <section class="stage" data-r="stage" aria-label="Visualização da combinação">\
  <div class="hud t"><span class="rec" data-r="hudCode">LC</span><span data-r="hudIdx">01/16</span></div>\
  <div class="piece" data-r="piece"><img class="chain" data-r="imgChain" alt=""><img class="cross" data-r="imgCross" alt=""></div>\
  <div class="hud b"><span>blime · born lost in my era</span><span data-r="hudDate"></span></div>\
 </section>\
 <section class="panel">\
  <div class="step"><h2><span>01 — cruz</span><span data-r="lblCruz"></span></h2><div class="opts" data-r="optCruz"></div></div>\
  <div class="step"><h2><span>02 — corrente</span><span data-r="lblCorr"></span></h2><div class="opts" data-r="optCorr"></div></div>\
  <div class="read"><div class="code" data-r="code"></div><div class="name" data-r="name"></div>\
   <div class="price"><b data-r="price"></b><span>sob pedido</span></div></div>\
  <div class="step"><div class="h"><span>quantidade</span></div><div class="qty"><button type="button" data-r="minus" aria-label="menos">−</button><span data-r="q">1</span><button type="button" data-r="plus" aria-label="mais">+</button></div></div>\
  <div class="actions"><button class="btn rand" type="button" data-r="rand">aleatório</button><button class="btn buy" type="button" data-r="buy">comprar essa combinação</button></div>\
  <div class="msg" data-r="msg"></div>\
  <div><div class="h"><span>arquivo — todas as combinações</span><span>toque para abrir</span></div><div class="grid" data-r="grid"></div></div>\
  <p class="note">cruz em acrílico com verso espelhado · corrente de esferas (ball chain) · produzido depois da compra.</p>\
 </section>\
</div>';

  function boot() {
    var section = document.querySelector("#single-product .section-single-product");
    var form = document.querySelector("#product_form.js-product-form");
    var s1 = document.getElementById("variation_1"), s2 = document.getElementById("variation_2");
    var buyBtn = form && form.querySelector(".js-addtocart");
    var qtyInput = form && form.querySelector('input[name="quantity"]');
    if (!section || !form || !s1 || !s2 || !buyBtn) return; // layout mudou: mantém a página original

    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var root = document.createElement("div"); root.id = "blm-lc"; root.innerHTML = HTML;
    section.parentNode.insertBefore(root, section);
    var R = {}; root.querySelectorAll("[data-r]").forEach(function (e) { R[e.dataset.r] = e; });

    // esconde galeria e compra nativas; mantém descrição visível abaixo do montador
    var desc = document.getElementById("product-description");
    if (desc) { var holder = document.createElement("div"); holder.className = "container-fluid"; holder.style.maxWidth = "1180px"; holder.appendChild(desc); root.parentNode.insertBefore(holder, section); }
    section.classList.add("blm-lc-hide");

    var imgs = {};
    function src(t, c) { return BASE + t + "_" + c + ".webp"; }
    function load(t, c) { var k = t + c; if (!imgs[k]) { var i = new Image(); i.crossOrigin = "anonymous"; i.src = src(t, c); imgs[k] = i; } return imgs[k]; }
    COLORS.forEach(function (c) { load("cruz", c); load("corrente", c); });

    var state = { cruz: "prata", corr: "prata" };
    var c0 = (s1.value || "").toLowerCase(), k0 = (s2.value || "").toLowerCase();
    if (COLORS.indexOf(c0) > -1) state.cruz = c0; if (COLORS.indexOf(k0) > -1) state.corr = k0;
    var qty = 1;

    function opts(el, kind) {
      COLORS.forEach(function (c) {
        var b = document.createElement("button"); b.type = "button"; b.className = "opt"; b.dataset.c = c;
        b.innerHTML = '<span class="sw ' + c + '"></span><span>' + c + "</span>" + (kind === "corr" && c !== "prata" ? '<span class="add">+10</span>' : "");
        b.onclick = function () { set(kind === "cruz" ? { cruz: c } : { corr: c }); };
        el.appendChild(b);
      });
    }
    opts(R.optCruz, "cruz"); opts(R.optCorr, "corr");

    var cells = [];
    ORDER.forEach(function (ck, i) {
      var d = document.createElement("button"); d.type = "button"; d.className = "cell"; d.title = "cruz " + ck[0] + " · corrente " + ck[1];
      var cv = document.createElement("canvas"); cv.width = 120; cv.height = 200; d.appendChild(cv);
      var s = document.createElement("span"); s.textContent = String(i + 1).padStart(2, "0"); d.appendChild(s);
      d.onclick = function () { set({ cruz: ck[0], corr: ck[1] }); R.stage.scrollIntoView({ behavior: "smooth", block: "start" }); };
      R.grid.appendChild(d); cells.push({ d: d, cv: cv, c: ck[0], k: ck[1] });
    });
    function thumb(x) {
      var ch = load("corrente", x.k), cr = load("cruz", x.c);
      if (!ch.complete || !cr.complete || !ch.naturalWidth || !cr.naturalWidth) { setTimeout(function () { thumb(x); }, 120); return; }
      var g = x.cv.getContext("2d"), H = x.cv.height * .92, top = x.cv.height * .04, chH = H * .66, crH = H * .33;
      var chW = ch.naturalWidth * chH / ch.naturalHeight, crW = cr.naturalWidth * crH / cr.naturalHeight;
      g.clearRect(0, 0, x.cv.width, x.cv.height);
      g.drawImage(cr, (x.cv.width - crW) / 2, top + chH - crH * .05, crW, crH);
      g.drawImage(ch, (x.cv.width - chW) / 2, top, chW, chH);
    }
    cells.forEach(thumb);

    function layout() {
      var cr = load("cruz", state.cruz), H = R.piece.clientHeight, chH = H * .66, crH = H * .33;
      R.imgCross.style.top = (chH - crH * .05) + "px";
      var crW = cr.naturalWidth ? cr.naturalWidth * crH / cr.naturalHeight : crH * .68;
      R.piece.style.width = Math.max(crW, 40) + "px";
    }
    function syncNative() {
      var changed = false;
      [[s1, CAP[state.cruz]], [s2, CAP[state.corr]]].forEach(function (p) {
        if (p[0].value !== p[1]) { p[0].value = p[1]; changed = true; p[0].dispatchEvent(new Event("change", { bubbles: true })); if (window.jQuery) { try { window.jQuery(p[0]).trigger("change"); } catch (e) {} } }
      });
      return changed;
    }
    function set(p, quiet) {
      var prev = { cruz: state.cruz, corr: state.corr }; for (var k in p) state[k] = p[k];
      var c = state.cruz, k2 = state.corr;
      R.imgChain.src = src("corrente", k2); R.imgCross.src = src("cruz", c);
      R.imgChain.alt = "corrente " + k2; R.imgCross.alt = "cruz " + c;
      R.optCruz.querySelectorAll(".opt").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.c === c); });
      R.optCorr.querySelectorAll(".opt").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.c === k2); });
      var idx = ORDER.findIndex(function (x) { return x[0] === c && x[1] === k2; });
      cells.forEach(function (x, i) { x.d.setAttribute("aria-current", i === idx); });
      var code = "LC-" + ABBR[c] + "/" + ABBR[k2], price = PRICE + (k2 === "prata" ? 0 : ADD);
      R.hudCode.textContent = code; R.hudIdx.textContent = String(idx + 1).padStart(2, "0") + "/16";
      R.code.textContent = code + " · arquivo " + String(idx + 1).padStart(2, "0") + " de 16";
      R.name.textContent = "cruz " + c + " · corrente " + k2;
      R.price.textContent = fmt(price * qty);
      R.lblCruz.textContent = c; R.lblCorr.textContent = k2 + (k2 === "prata" ? "" : " · +R$ 10");
      R.msg.textContent = "";
      syncNative(); layout();
      if (!quiet && (prev.cruz !== c || prev.corr !== k2)) { R.stage.classList.remove("glitch"); void R.stage.offsetWidth; R.stage.classList.add("glitch"); setTimeout(function () { R.stage.classList.remove("glitch"); }, 360); }
    }
    R.rand.onclick = function () { var c, k; do { c = COLORS[Math.random() * 4 | 0]; k = COLORS[Math.random() * 4 | 0]; } while (c === state.cruz && k === state.corr); set({ cruz: c, corr: k }); };
    function setQty(n) { qty = Math.max(1, Math.min(10, n)); R.q.textContent = qty; if (qtyInput) { qtyInput.value = qty; qtyInput.dispatchEvent(new Event("change", { bubbles: true })); } set({}, true); }
    R.minus.onclick = function () { setQty(qty - 1); }; R.plus.onclick = function () { setQty(qty + 1); };
    R.buy.onclick = function () {
      syncNative(); if (qtyInput) qtyInput.value = qty;
      R.msg.textContent = "adicionando ao carrinho…";
      setTimeout(function () { buyBtn.click(); setTimeout(function () { R.msg.textContent = "no carrinho · " + R.name.textContent; }, 1200); }, 150);
    };
    var d = new Date(); R.hudDate.textContent = String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0") + "." + String(d.getFullYear()).slice(2);
    window.addEventListener("resize", layout);
    load("cruz", state.cruz).addEventListener("load", layout);
    set({}, true);
  }
  ready(boot);
})();
