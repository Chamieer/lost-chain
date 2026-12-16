/* BLIME \u2014 LOST FILES: arquivo de bastidores (p\u00e1gina da Nuvemshop, via GTM) */
(function () {
  if (window.__blmLF) return; window.__blmLF = true;
  if (!/\/lost-files\/?$/.test(location.pathname)) return;

  var BASE = "https://chamieer.github.io/lost-chain/lostfiles/";
  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  function pad(n, w) { n = String(n); while (n.length < (w || 2)) n = "0" + n; return n; }
  function dur(s) { s = Math.round(s || 0); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); }

  var CSS = '\
html.blm-lf-on,html.blm-lf-on body{background:#0a0a0a!important}\
.blm-lf-hide{display:none!important}\
#blm-lf{--ink:#e6e6e6;--mute:#6f6f6f;--line:#1f1f1f;--mono:ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;\
--head:"Roc Grotesk Wide","Helvetica Neue",Helvetica,Arial,sans-serif;background:#0a0a0a;color:var(--ink);font-family:var(--mono);\
font-size:11px;letter-spacing:.04em;text-transform:uppercase;-webkit-font-smoothing:antialiased;position:relative;min-height:100vh;text-align:left}\
#blm-lf *{box-sizing:border-box;margin:0;padding:0;font:inherit;color:inherit;letter-spacing:inherit;text-transform:inherit}\
#blm-lf button{background:none;border:0;cursor:pointer;border-radius:0;box-shadow:none;line-height:1;height:auto;width:auto;min-width:0}\
#blm-lf::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:3;opacity:.5;\
background:repeating-linear-gradient(0deg,rgba(255,255,255,.018) 0 1px,transparent 1px 3px)}\
#blm-lf .w{max-width:1400px;margin:0 auto;padding:28px 14px 80px}\
#blm-lf .top{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;border-bottom:1px solid var(--line);padding-bottom:18px}\
#blm-lf h1{font-family:var(--head);font-weight:900;font-size:clamp(34px,8vw,88px);line-height:.86;letter-spacing:-.03em;color:#f2f2f2}\
#blm-lf h1 span{display:block;color:transparent;-webkit-text-stroke:1px #3a3a3a}\
#blm-lf .meta{color:var(--mute);text-align:right;line-height:1.7;font-size:10px}\
#blm-lf .meta b{color:var(--ink);font-weight:400}\
#blm-lf .intro{color:var(--mute);max-width:520px;line-height:1.7;padding:18px 0 4px;text-transform:none;letter-spacing:.02em;font-size:12px}\
#blm-lf .tabs{display:flex;gap:0;margin:22px 0 0;border:1px solid var(--line);width:max-content;max-width:100%}\
#blm-lf .tabs button{padding:11px 14px;color:var(--mute);border-right:1px solid var(--line)}\
#blm-lf .tabs button:last-child{border-right:0}\
#blm-lf .tabs button.on{color:#0a0a0a;background:var(--ink)}\
#blm-lf .tabs i{font-style:normal;opacity:.6;margin-left:6px}\
#blm-lf .roll{display:flex;justify-content:space-between;color:var(--mute);font-size:10px;padding:16px 0 10px}\
#blm-lf .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:4px}\
@media(min-width:700px){#blm-lf .grid{grid-template-columns:repeat(4,1fr)}#blm-lf .w{padding:44px 28px 100px}}\
@media(min-width:1100px){#blm-lf .grid{grid-template-columns:repeat(6,1fr)}}\
#blm-lf .it{position:relative;aspect-ratio:3/4;background:#121212;overflow:hidden;cursor:pointer;outline:1px solid transparent}\
#blm-lf .it img{width:100%;height:100%;object-fit:cover;display:block;filter:grayscale(.55) contrast(1.05) brightness(.82);transition:filter .3s,transform .6s;opacity:0}\
#blm-lf .it img.ld{opacity:1}\
#blm-lf .it:hover img{filter:none;transform:scale(1.02)}\
#blm-lf .it:hover{outline-color:#3a3a3a}\
#blm-lf .it .lb{position:absolute;left:0;right:0;bottom:0;padding:18px 7px 6px;font-size:9px;color:#cfcfcf;display:flex;justify-content:space-between;\
background:linear-gradient(transparent,rgba(0,0,0,.75));pointer-events:none}\
#blm-lf .it .v{position:absolute;top:6px;left:6px;font-size:9px;background:rgba(10,10,10,.8);padding:4px 6px;color:#fff;pointer-events:none}\
#blm-lf .end{color:var(--mute);text-align:center;padding:40px 0 0;font-size:10px}\
#blm-lfx{position:fixed;inset:0;z-index:2147483100;background:rgba(6,6,6,.97);display:none;flex-direction:column;font:11px ui-monospace,Menlo,Consolas,monospace;\
letter-spacing:.04em;text-transform:uppercase;color:#e6e6e6}\
#blm-lfx.on{display:flex}\
#blm-lfx *{box-sizing:border-box}\
#blm-lfx button{background:none;border:0;color:#e6e6e6;cursor:pointer;font:inherit;letter-spacing:inherit;text-transform:inherit;padding:12px;border-radius:0;box-shadow:none;height:auto;width:auto}\
#blm-lfx .bar{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-bottom:1px solid #1f1f1f;gap:10px}\
#blm-lfx .bar span{color:#8a8a8a;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\
#blm-lfx .st{flex:1;display:flex;align-items:center;justify-content:center;position:relative;min-height:0;padding:10px}\
#blm-lfx .st img,#blm-lfx .st video{max-width:100%;max-height:100%;object-fit:contain;display:block;background:#000}\
#blm-lfx .nv{position:absolute;top:0;bottom:0;width:30%;display:flex;align-items:center;font-size:20px;opacity:.5}\
#blm-lfx .nv:hover{opacity:1}\
#blm-lfx .pv{left:0;justify-content:flex-start}\
#blm-lfx .nx{right:0;justify-content:flex-end}\
#blm-lfx .vw{position:relative;max-width:100%;max-height:100%;height:100%;display:flex;align-items:center;justify-content:center}\
#blm-lfx .vw video{max-height:100%;max-width:100%;cursor:pointer}\
#blm-lfx .vc{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);width:min(420px,88%);display:flex;align-items:center;gap:12px;\
background:rgba(6,6,6,.78);border:1px solid #262626;padding:0 8px 0 2px;transition:opacity .3s}\
#blm-lfx .vw.pl .vc{opacity:0}#blm-lfx .vw.pl:hover .vc,#blm-lfx .vw.pl:active .vc{opacity:1}\
#blm-lfx .vc button{padding:10px;display:flex;align-items:center}\
#blm-lfx .vc svg{width:13px;height:13px;fill:#e6e6e6}\
#blm-lfx .vb{flex:1;height:14px;cursor:pointer;position:relative;display:block}\
#blm-lfx .vb::before{content:"";position:absolute;left:0;right:0;top:7px;height:1px;background:#333}\
#blm-lfx .vb i{position:absolute;left:0;top:7px;height:1px;background:#e6e6e6;width:0}\
#blm-lfx .vt{color:#8a8a8a;font-size:10px;white-space:nowrap}\
#blm-lfx .vm{color:#8a8a8a;font-size:10px}\
#blm-lfx .rc{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(6,6,6,.82);border:1px solid #262626;padding:10px 14px;font-size:10px;color:#8a8a8a;white-space:nowrap}\
#blm-lfx .rc b{color:#e6e6e6;font-weight:400}\
#blm-lfx .vw ~ .nv{top:10%;bottom:20%}\
';

  ready(function () {
    var host = document.querySelector("section.user-content, .user-content, .page-content, .js-page-content, [data-store='page-content']");
    if (!host) { host = document.createElement("section"); var ft = document.querySelector("footer"); if (ft) ft.parentNode.insertBefore(host, ft); else document.body.appendChild(host); }
    var crumbs = document.querySelectorAll(".breadcrumbs, .breadcrumb, .page-header, h1.h1, .page-title");
    fetch(BASE + "manifest.json?v=" + Math.floor(Date.now() / 36e5)).then(function (r) { return r.json(); }).then(function (M) {
      var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
      document.documentElement.classList.add("blm-lf-on");
      [].forEach.call(crumbs, function (e) { e.classList.add("blm-lf-hide"); });
      var root = document.createElement("div"); root.id = "blm-lf";
      var S = M.sections;
      root.innerHTML = '<div class="w"><div class="top"><h1>LOST<span>FILES</span></h1><div class="meta">' +
        'arquivo recuperado<br><b>BLIMEMUSIK</b><br>' + S.reduce(function (n, s) { return n + s.items.length; }, 0) + ' arquivos</div></div>' +
        '<p class="intro">' + M.intro + '</p>' +
        '<div class="tabs">' + S.map(function (s, k) { return '<button data-k="' + k + '">' + pad(k + 1) + ' \u2014 ' + s.title + '<i>[' + s.items.length + ']</i></button>'; }).join("") + '</div>' +
        '<div class="roll"></div><div class="grid"></div><div class="end">\u2014 fim do arquivo \u2014</div></div>';
      host.innerHTML = ""; host.appendChild(root);
      var grid = root.querySelector(".grid"), roll = root.querySelector(".roll"), cur = 0;

      var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { var im = e.target; im.src = im.dataset.src; io.unobserve(im); } });
      }, { rootMargin: "600px" }) : null;

      function show(k) {
        cur = k; var s = S[k];
        [].forEach.call(root.querySelectorAll(".tabs button"), function (b) { b.classList.toggle("on", +b.dataset.k === k); });
        roll.innerHTML = '<span>' + s.place + '</span><span>' + s.date + '</span>';
        grid.innerHTML = s.items.map(function (it, i) {
          return '<div class="it" data-i="' + i + '"><img alt="" data-src="' + BASE + it.th + '">' +
            (it.t === "v" ? '<span class="v">\u25b6 ' + dur(it.d) + '</span>' : '') +
            '<span class="lb"><span>' + it.n + '</span><span>' + it.h + '</span></span></div>';
        }).join("");
        [].forEach.call(grid.querySelectorAll("img"), function (im) {
          im.onload = function () { im.classList.add("ld"); };
          if (io) io.observe(im); else im.src = im.dataset.src;
        });
        try { history.replaceState(null, "", "#" + s.id); } catch (e) {}
      }
      root.querySelector(".tabs").onclick = function (e) { var b = e.target.closest("button"); if (b) show(+b.dataset.k); };

      /* visualizador */
      var x = document.createElement("div"); x.id = "blm-lfx";
      x.innerHTML = '<div class="bar"><span class="cap"></span><button class="cl">fechar \u2715</button></div><div class="st"></div>';
      document.body.appendChild(x);
      var stg = x.querySelector(".st"), cap = x.querySelector(".cap"), idx = 0;
      var IC = { play: '<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>', pause: '<svg viewBox="0 0 16 16"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/></svg>' };
      function fmt(t) { t = Math.max(0, Math.floor(t || 0)); return pad(Math.floor(t / 60)) + ":" + pad(t % 60); }
      function open(i) {
        var s = S[cur]; idx = (i + s.items.length) % s.items.length; var it = s.items[idx];
        stg.innerHTML = (it.t === "v" ?
          '<div class="vw"><video poster="' + BASE + (it.p || it.th) + '" playsinline preload="metadata"></video>' +
          '<div class="vc"><button class="vp" aria-label="Tocar">' + IC.play + '</button><span class="vb"><i></i></span>' +
          '<span class="vt">00:00 / ' + fmt(it.d) + '</span><button class="vm" aria-label="Som">som</button></div><div class="rc">recuperando arquivo <b>0%</b></div></div>' :
          '<img src="' + BASE + it.f + '" alt="">') +
          '<button class="nv pv" aria-label="Anterior">\u2039</button><button class="nv nx" aria-label="Pr\u00f3ximo">\u203a</button>';
        cap.textContent = it.n + " \u00b7 " + s.title + " \u00b7 " + it.h + " \u00b7 " + pad(idx + 1, 3) + "/" + pad(s.items.length, 3);
        stg.querySelector(".pv").onclick = function () { open(idx - 1); };
        stg.querySelector(".nx").onclick = function () { open(idx + 1); };
        x.classList.add("on"); document.documentElement.style.overflow = "hidden";
        if (it.t === "v") {
          var v = stg.querySelector("video"), vp = stg.querySelector(".vp"), vb = stg.querySelector(".vb"), vi = vb.querySelector("i"), vt = stg.querySelector(".vt"), vm = stg.querySelector(".vm");
          var bp = window.__blmPLaudio;
          var tog = function () { if (v.paused) { if (bp && !bp.paused) bp.pause(); v.play().catch(function () {}); } else v.pause(); };
          vp.onclick = tog; v.onclick = tog;
          v.onplay = function () { vp.innerHTML = IC.pause; stg.querySelector(".vw").classList.add("pl"); };
          v.onpause = function () { vp.innerHTML = IC.play; stg.querySelector(".vw").classList.remove("pl"); };
          v.ontimeupdate = function () { var d = v.duration || it.d; vi.style.width = (v.currentTime / d * 100) + "%"; vt.textContent = fmt(v.currentTime) + " / " + fmt(d); };
          v.onended = function () { vi.style.width = "100%"; };
          vb.onclick = function (e) { var r = vb.getBoundingClientRect(); var d = v.duration || it.d; v.currentTime = (e.clientX - r.left) / r.width * d; };
          vm.onclick = function () { v.muted = !v.muted; vm.textContent = v.muted ? "mudo" : "som"; };
          var rc = stg.querySelector(".rc"), myIdx = idx, myCur = cur;
          loadVid(it, function (p) { if (rc) rc.querySelector("b").textContent = Math.round(p * 100) + "%"; }).then(function (url) {
            if (myIdx !== idx || myCur !== cur || !x.classList.contains("on")) return;
            v.src = url; if (rc) rc.remove(); tog();
          }).catch(function () { if (rc) rc.innerHTML = "arquivo corrompido — tente de novo"; });
        }
      }
      var VC = {};
      function loadVid(it, onp) {
        if (VC[it.f]) return Promise.resolve(VC[it.f]);
        var got = 0, bufs = [];
        function part(k) {
          if (k >= it.n_p) { var u = URL.createObjectURL(new Blob(bufs, { type: "video/mp4" })); VC[it.f] = u; return Promise.resolve(u); }
          return fetch(BASE + it.f + ".p" + k).then(function (r) {
            if (!r.ok) throw 0;
            if (!r.body || !r.body.getReader) return r.arrayBuffer().then(function (b) { bufs.push(b); got += b.byteLength; onp(got / it.sz); return part(k + 1); });
            var rd = r.body.getReader(), chunks = [];
            return (function pump() { return rd.read().then(function (o) {
              if (o.done) { bufs.push(new Blob(chunks)); return part(k + 1); }
              chunks.push(o.value); got += o.value.length; onp(Math.min(1, got / it.sz)); return pump(); }); })();
          });
        }
        return part(0);
      }
      function close() { stg.innerHTML = ""; x.classList.remove("on"); document.documentElement.style.overflow = ""; }
      x.querySelector(".cl").onclick = close;
      grid.onclick = function (e) { var t = e.target.closest(".it"); if (t) open(+t.dataset.i); };
      document.addEventListener("keydown", function (e) {
        if (!x.classList.contains("on")) return;
        if (e.key === "Escape") close(); else if (e.key === "ArrowRight") open(idx + 1); else if (e.key === "ArrowLeft") open(idx - 1);
      });
      var sx = 0; stg.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
      stg.addEventListener("touchend", function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60 && !e.target.closest("video")) open(idx + (dx < 0 ? 1 : -1)); });

      var h = location.hash.slice(1), k0 = 0; S.forEach(function (s, k) { if (s.id === h) k0 = k; });
      show(k0);
    }).catch(function () {});
  });
})();
