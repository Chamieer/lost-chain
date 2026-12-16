/* BLIME \u2014 player BLIMEMUSIK fixo no rodap\u00e9 (todas as p\u00e1ginas, via GTM) */
(function () {
  if (window.__blmPL) return; window.__blmPL = true;
  if (/\/(checkout|admin)\b/.test(location.pathname)) return;

  var BASE = "https://chamieer.github.io/lost-chain/audio/";
  var COVER = "https://i.scdn.co/image/ab67616d00001e026bef40fa3f2a3ea191cf9666";
  var SPOTIFY = "https://open.spotify.com/album/3UTvR6v6535gmePZjXWn4f";
  var T = [
    ["V\u00cdCIOS IL\u00cdCITOS", ""], ["BURN", "kouth"], ["INVERNO", ""], ["GIRL", ""],
    ["BLIMESEASON", "DESSIIIK"], ["MELHOR VERS\u00c3O", ""], ["MADNESS", ""], ["OUTONO", ""],
    ["SOULJA", "okie"], ["BLIMEWISHES", "nastyy"], ["BRINGMEFLOWERS", ""],
    ["MEDICINE", "mavyrmldy"], ["2036", "niner"]
  ];
  var KEY = "blm-player";
  function load() { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(s) { try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tm(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + pad(s % 60); }
  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

  var CSS = '\
#blm-pl{--bg:#0b0b0b;--ink:#ededed;--mute:#7d7d7d;--line:#262626;--mono:ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;\
position:fixed;left:0;right:0;bottom:0;z-index:2147483000;background:var(--bg);color:var(--ink);font-family:var(--mono);\
font-size:11px;letter-spacing:.04em;text-transform:uppercase;-webkit-font-smoothing:antialiased;border-top:1px solid var(--line);\
padding-bottom:env(safe-area-inset-bottom);transition:transform .35s ease}\
#blm-pl *{box-sizing:border-box;margin:0;padding:0;font:inherit;color:inherit;letter-spacing:inherit;text-transform:inherit}\
#blm-pl button{background:none;border:0;cursor:pointer;border-radius:0;box-shadow:none;line-height:1;min-width:0;height:auto;width:auto}\
#blm-pl a{text-decoration:none}\
#blm-pl .bar{display:flex;align-items:center;gap:12px;height:56px;padding:0 12px;max-width:1280px;margin:0 auto;position:relative}\
#blm-pl .prog{position:absolute;left:0;right:0;top:-1px;height:3px;cursor:pointer;background:transparent}\
#blm-pl .prog i{display:block;height:1px;margin-top:1px;background:var(--ink);width:0;pointer-events:none}\
#blm-pl .cv{width:36px;height:36px;flex:none;background:#1a1a1a center/cover;filter:grayscale(.2) contrast(1.05);position:relative;overflow:hidden}\
#blm-pl .cv::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 1px,transparent 1px 3px)}\
#blm-pl .meta{flex:1;min-width:0;cursor:pointer;line-height:1.45}\
#blm-pl .t{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink)}\
#blm-pl .s{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--mute);font-size:10px}\
#blm-pl .ctl{display:flex;align-items:center;gap:2px;flex:none}\
#blm-pl .ctl button{width:34px;height:34px;display:flex;align-items:center;justify-content:center;opacity:.85}\
#blm-pl .ctl button:hover{opacity:1}\
#blm-pl .ctl svg{width:14px;height:14px;fill:var(--ink)}\
#blm-pl .ctl .pp svg{width:16px;height:16px}\
#blm-pl .time{color:var(--mute);flex:none;font-size:10px;min-width:72px;text-align:right}\
#blm-pl .sp{flex:none;border:1px solid var(--line);padding:6px 8px;font-size:10px;color:var(--ink);white-space:nowrap}\
#blm-pl .sp:hover{border-color:var(--ink)}\
#blm-pl .x{flex:none;color:var(--mute);width:28px;height:34px;font-size:14px!important}\
#blm-pl .list{max-height:0;overflow:auto;transition:max-height .35s ease;border-bottom:1px solid transparent;max-width:1280px;margin:0 auto}\
#blm-pl.open .list{max-height:min(60vh,520px);border-bottom-color:var(--line)}\
#blm-pl .hd{display:flex;justify-content:space-between;padding:16px 12px 10px;color:var(--mute);font-size:10px}\
#blm-pl ol{list-style:none;padding:0 0 8px}\
#blm-pl li{display:flex;gap:14px;align-items:baseline;padding:10px 12px;cursor:pointer;border-top:1px solid #151515}\
#blm-pl li:hover{background:#121212}\
#blm-pl li .n{color:var(--mute);width:18px;flex:none}\
#blm-pl li .nm{flex:1}\
#blm-pl li .ft{color:var(--mute);font-size:10px}\
#blm-pl li.on .nm{color:#fff}\
#blm-pl li.on .n::before{content:"\u25b8";color:#fff}\
#blm-pl li.on .n span{display:none}\
#blm-pl.min{transform:translateY(calc(100% - 0px))}\
#blm-pl-tab{position:fixed;right:12px;bottom:12px;z-index:2147483000;background:#0b0b0b;color:#ededed;border:1px solid #262626;\
font:10px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.06em;text-transform:uppercase;padding:9px 11px;cursor:pointer;display:none;border-radius:0}\
#blm-pl-tab.on{display:block}\
@media(max-width:640px){#blm-pl .time,#blm-pl .sp .l{display:none}#blm-pl .bar{gap:8px;padding:0 6px 0 10px}#blm-pl .ctl .pv{display:none}}\
';

  var IC = {
    play: '<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>',
    pause: '<svg viewBox="0 0 16 16"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/></svg>',
    prev: '<svg viewBox="0 0 16 16"><path d="M3 3h2v10H3zM14 3v10L6 8z"/></svg>',
    next: '<svg viewBox="0 0 16 16"><path d="M11 3h2v10h-2zM2 3v10l8-5z"/></svg>',
    list: '<svg viewBox="0 0 16 16"><path d="M2 4h12v1.2H2zM2 7.4h12v1.2H2zM2 10.8h8v1.2H2z"/></svg>'
  };

  ready(function () {
    var st = load(); var i = Math.min(Math.max(st.i | 0, 0), T.length - 1);
    var st0 = document.createElement("style"); st0.textContent = CSS; document.head.appendChild(st0);
    var el = document.createElement("div"); el.id = "blm-pl";
    var rows = T.map(function (t, k) {
      return '<li data-k="' + k + '"><span class="n"><span>' + pad(k + 1) + '</span></span><span class="nm">' + t[0] +
        (t[1] ? ' <span class="ft">ft. ' + t[1] + '</span>' : '') + '</span></li>';
    }).join("");
    el.innerHTML = '<div class="list"><div class="hd"><span>BLIMEMUSIK \u2014 Chamier &amp; ht !</span><span>13 faixas \u00b7 2026</span></div><ol>' + rows + '</ol></div>' +
      '<div class="bar"><div class="prog"><i></i></div>' +
      '<div class="cv" style="background-image:url(' + COVER + ')"></div>' +
      '<div class="meta"><div class="t"></div><div class="s"></div></div>' +
      '<div class="ctl"><button class="pv" aria-label="Anterior">' + IC.prev + '</button><button class="pp" aria-label="Tocar">' + IC.play +
      '</button><button class="nx" aria-label="Pr\u00f3xima">' + IC.next + '</button><button class="ls" aria-label="Faixas">' + IC.list + '</button></div>' +
      '<div class="time">0:00 / 0:00</div>' +
      '<a class="sp" href="' + SPOTIFY + '" target="_blank" rel="noopener">\u2197<span class="l"> Spotify</span></a>' +
      '<button class="x" aria-label="Minimizar">\u2013</button></div>';
    document.body.appendChild(el);
    var tab = document.createElement("button"); tab.id = "blm-pl-tab"; tab.textContent = "\u25b8 BLIMEMUSIK"; document.body.appendChild(tab);

    var pad0 = document.body.style.paddingBottom;
    function setPad() { document.body.style.paddingBottom = el.classList.contains("min") ? pad0 : (el.querySelector(".bar").offsetHeight + 1) + "px"; }

    var a = new Audio(); a.preload = "metadata"; window.__blmPLaudio = a;
    var $ = function (s) { return el.querySelector(s); };
    var pp = $(".pp"), bar = $(".prog i"), time = $(".time");

    function paint() {
      $(".t").textContent = pad(i + 1) + " \u2014 " + T[i][0];
      $(".s").textContent = "BLIMEMUSIK" + (T[i][1] ? " \u00b7 ft. " + T[i][1] : "");
      [].forEach.call(el.querySelectorAll("li"), function (li) { li.classList.toggle("on", +li.dataset.k === i); });
    }
    function setTrack(k, t, play) {
      i = (k + T.length) % T.length; a.src = BASE + pad(i + 1) + ".mp3"; paint();
      if (t) { var once = function () { a.currentTime = t; a.removeEventListener("loadedmetadata", once); }; a.addEventListener("loadedmetadata", once); }
      if (play) a.play().catch(function () {});
      persist();
    }
    function persist() { save({ i: i, t: a.currentTime || 0, p: !a.paused, min: el.classList.contains("min"), open: false }); }

    a.addEventListener("play", function () { pp.innerHTML = IC.pause; pp.setAttribute("aria-label", "Pausar"); persist(); });
    a.addEventListener("pause", function () { pp.innerHTML = IC.play; pp.setAttribute("aria-label", "Tocar"); persist(); });
    a.addEventListener("ended", function () { setTrack(i + 1, 0, true); });
    var last = 0;
    a.addEventListener("timeupdate", function () {
      var d = a.duration || 0; bar.style.width = d ? (a.currentTime / d * 100) + "%" : 0;
      time.textContent = tm(a.currentTime) + " / " + tm(d);
      if (Date.now() - last > 1500) { last = Date.now(); persist(); }
    });
    window.addEventListener("pagehide", persist);

    pp.onclick = function () { if (a.paused) a.play().catch(function () {}); else a.pause(); };
    $(".pv").onclick = function () { if (a.currentTime > 3) a.currentTime = 0; else setTrack(i - 1, 0, !a.paused); };
    $(".nx").onclick = function () { setTrack(i + 1, 0, !a.paused); };
    $(".ls").onclick = $(".meta").onclick = function () { el.classList.toggle("open"); };
    el.querySelector("ol").onclick = function (e) { var li = e.target.closest("li"); if (li) setTrack(+li.dataset.k, 0, true); };
    $(".prog").onclick = function (e) { var r = this.getBoundingClientRect(); if (a.duration) a.currentTime = (e.clientX - r.left) / r.width * a.duration; };
    $(".x").onclick = function () { el.classList.remove("open"); el.classList.add("min"); tab.classList.add("on"); setPad(); persist(); };
    tab.onclick = function () { el.classList.remove("min"); tab.classList.remove("on"); setPad(); persist(); };

    if (st.min) { el.classList.add("min"); tab.classList.add("on"); }
    setTrack(i, st.t || 0, false);
    /* continua de onde parou; se o navegador bloquear o autoplay, fica pausado no mesmo ponto */
    if (st.p) a.play().catch(function () {});
    setPad(); window.addEventListener("resize", setPad);
  });
})();
