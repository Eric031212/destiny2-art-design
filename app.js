(function () {
  "use strict";
  var root = document.documentElement;
  var lang = "en";
  try { lang = localStorage.getItem("ls-lang") || (navigator.language || "").toLowerCase().indexOf("zh") === 0 && "zh" || "en"; } catch (e) {}
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg";
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function T(o) { return o[lang]; }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }

  /* ================= language ================= */
  var renderers = [];
  function setLang(l) {
    lang = l;
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l === "zh" ? "zh-CN" : "en");
    $$("[data-set-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.setLang === l)); });
    try { localStorage.setItem("ls-lang", l); } catch (e) {}
    renderers.forEach(function (fn) { fn(); });
  }
  $$("[data-set-lang]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.setLang); }); });

  /* ================= starfield ================= */
  (function stars() {
    var c = $("#stars"); if (!c) return;
    var ctx = c.getContext("2d"), pts = [], w, h, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = []; var n = Math.round(w * h / 5000);
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.2 + .2, a: Math.random(), s: Math.random() * .02 + .003 });
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.a += p.s; var al = .25 + .55 * Math.abs(Math.sin(p.a));
        ctx.fillStyle = "rgba(244,239,226," + al + ")"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      if (!reduce) requestAnimationFrame(draw);
    }
    size(); draw(); window.addEventListener("resize", size);
  })();

  /* ================= reveal + progress ================= */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .08 }) : null;
  $$(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
  var bar = $("#progress");
  window.addEventListener("scroll", function () {
    var m = document.body.scrollHeight - innerHeight; bar.style.width = (m > 0 ? scrollY / m * 100 : 0) + "%";
    var cur = null;
    if (root.classList.contains("routed")) return;
    $$("section[id]").forEach(function (s) { if (s.getBoundingClientRect().top < innerHeight * .35) cur = s.id; });
    $$(".nav-links a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + cur); });
  }, { passive: true });

  /* ================= shape sandbox ================= */
  (function bang() {
    var svg = $("#bangSvg"); if (!svg) return;
    function val(n) { var r = $('input[name="' + n + '"]:checked'); return r ? r.value : null; }
    function draw() {
      var s = { or: val("b-or"), ed: val("b-ed"), pl: val("b-pl"), gr: val("b-gr"), sc: val("b-sc") };
      var bg = s.gr === "light" ? "#ece7dc" : "#0b0c10";
      var fg = s.gr === "light" ? "#1a1712" : "#e9e3d4";
      var cy = s.pl === "hi" ? 85 : s.pl === "lo" ? 225 : 150;
      var k = s.sc === "l" ? 1.9 : 1;
      var wdt = 90 * k, hgt = 34 * k;
      if (s.or === "v") { var t = wdt; wdt = hgt; hgt = t; }
      var rot = s.or === "d" ? -35 : 0;
      var shape;
      if (s.ed === "r") {
        shape = '<rect x="' + (-wdt / 2) + '" y="' + (-hgt / 2) + '" width="' + wdt + '" height="' + hgt + '" rx="' + Math.min(wdt, hgt) / 2 + '" fill="#c0392b"/>';
      } else {
        var pts = s.or === "h" ? [[-wdt / 2, hgt / 2], [wdt / 2, hgt / 2], [0, -hgt / 2]] :
          [[-wdt / 2, hgt / 2], [wdt / 2, hgt / 2], [0, -hgt / 2]];
        if (s.or !== "h") pts = [[-wdt / 2, hgt / 2], [wdt / 2, hgt / 2], [0, -hgt / 2]];
        shape = '<polygon points="' + pts.map(function (p) { return p.join(","); }).join(" ") + '" fill="#c0392b"/>';
      }
      svg.innerHTML =
        '<rect width="400" height="300" fill="' + bg + '"/>' +
        '<line x1="0" y1="262" x2="400" y2="262" stroke="' + fg + '" stroke-opacity=".25"/>' +
        '<g transform="translate(200 ' + cy + ') rotate(' + rot + ')">' + shape + '</g>' +
        '<circle cx="46" cy="250" r="5" fill="' + fg + '" opacity=".7"/>';
      var b = D.bang;
      var txt = lang === "zh"
        ? "这个形状读起来" + b.or[s.or].zh + "，" + b.ed[s.ed].zh + "；位置让它" + b.pl[s.pl].zh + "；它" + b.gr[s.gr].zh + "，" + b.sc[s.sc].zh + "。"
        : "This shape reads as " + b.or[s.or].en + ", " + b.ed[s.ed].en + "; its placement makes it " + b.pl[s.pl].en + "; it sits " + b.gr[s.gr].en + ", " + b.sc[s.sc].en + ".";
      var ref = b.ref.filter(function (r) { return Object.keys(r.when).every(function (k) { return s[k] === r.when[k]; }); })[0];
      $("#bangRead").innerHTML = "<p>" + esc(txt) + "</p>" + (ref ? '<p class="bang-ref">◆ ' + esc(ref[lang]) + "</p>" : "");
    }
    $$(".bang-controls input").forEach(function (i) { i.addEventListener("change", draw); });
    renderers.push(draw);

    function principles() {
      $("#principles").innerHTML = D.principles.map(function (p, i) {
        var t = p[lang];
        return '<div class="pr"><span class="n">' + String(i + 1).padStart(2, "0") + "</span><h4>" + esc(t[0]) + "</h4><p>" + esc(t[1]) + '</p><p class="ex">' + (lang === "zh" ? "在《命运》中：" : "In Destiny: ") + esc(t[2]) + "</p></div>";
      }).join("");
    }
    renderers.push(principles);
  })();

  /* ================= organic ↔ geometric ================= */
  (function dual() {
    var svg = $("#dualSvg"), range = $("#dualRange"); if (!svg) return;
    var N = 120, cx = 200, cy = 210;
    var g = document.createElementNS(NS, "g"); svg.innerHTML =
      '<defs><radialGradient id="dg" cx="50%" cy="45%" r="60%"><stop offset="0" id="dg0" stop-color="#e8c77a" stop-opacity=".35"/><stop offset="1" stop-color="#050507" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="400" height="400" fill="#050507"/><rect width="400" height="400" fill="url(#dg)"/>' +
      '<g id="vines"></g><path id="dShape"/><path id="dEdge" fill="none"/><g id="shards"></g>';
    var vines = $("#vines", svg), shapeP = $("#dShape", svg), edge = $("#dEdge", svg), shards = $("#shards", svg), dg0 = $("#dg0", svg);
    // triangle (pyramid) point for angle
    var tri = [[200, 70], [330, 300], [70, 300]];
    function triPoint(t) { // t in [0,1) along perimeter
      var seg = Math.floor(t * 3), f = t * 3 - seg, a = tri[seg], b = tri[(seg + 1) % 3];
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    }
    // vine strokes
    var vineData = [];
    for (var v = 0; v < 9; v++) {
      var a0 = Math.random() * 6.283, len = 60 + Math.random() * 70, d = "", x = cx + Math.cos(a0) * 90, y = cy + Math.sin(a0) * 90;
      d = "M" + x.toFixed(1) + " " + y.toFixed(1);
      for (var s = 0; s < 5; s++) { a0 += (Math.random() - .5) * 1.1; x += Math.cos(a0) * len / 5; y += Math.sin(a0) * len / 5; d += " L" + x.toFixed(1) + " " + y.toFixed(1); }
      vineData.push(d);
    }
    vines.innerHTML = vineData.map(function (d) { return '<path d="' + d + '" fill="none" stroke="#7fbf6a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'; }).join("");
    var time = 0, k = 0;
    function lerp(a, b, t) { return a + (b - a) * t; }
    function mix(c1, c2, t) {
      var a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
      var r = Math.round(lerp(a >> 16, b >> 16, t)), gg = Math.round(lerp(a >> 8 & 255, b >> 8 & 255, t)), bb = Math.round(lerp(a & 255, b & 255, t));
      return "#" + ((1 << 24) + (r << 16) + (gg << 8) + bb).toString(16).slice(1);
    }
    function frame() {
      k = range.value / 100; time += reduce ? 0 : .012;
      var d = "";
      for (var i = 0; i < N; i++) {
        var t = i / N, ang = -Math.PI / 2 + t * 6.283;
        var wob = 1 + (1 - k) * (.1 * Math.sin(3 * ang + time) + .06 * Math.sin(7 * ang - time * 1.4) + .03 * Math.sin(13 * ang + time * 2));
        var ox = cx + Math.cos(ang) * 105 * wob, oy = cy - 20 + Math.sin(ang) * 105 * wob;
        var tp = triPoint(t);
        var e = k * k * (3 - 2 * k);
        var x = lerp(ox, tp[0], e), y = lerp(oy, tp[1], e);
        d += (i ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      }
      d += " Z";
      shapeP.setAttribute("d", d);
      shapeP.setAttribute("fill", mix("#e9e3d4", "#0d0c14", k));
      edge.setAttribute("d", d);
      edge.setAttribute("stroke", mix("#e8c77a", "#8f86ff", k));
      edge.setAttribute("stroke-width", lerp(1, 1.6, k));
      vines.setAttribute("opacity", Math.max(0, 1 - k * 1.6).toFixed(2));
      dg0.setAttribute("stop-color", mix("#e8c77a", "#3a2d6b", k));
      // shards: clean geometric fragments appear past middle
      var sh = "";
      if (k > .35) {
        var o = Math.min(1, (k - .35) / .4);
        sh += '<rect x="40" y="320" width="320" height="3" fill="#8f86ff" opacity="' + (o * .6) + '"/>';
        sh += '<polygon points="318,120 352,120 335,90" fill="none" stroke="#8f86ff" opacity="' + o + '"/>';
        sh += '<polygon points="56,150 84,150 70,126" fill="none" stroke="#8f86ff" opacity="' + o * .7 + '"/>';
      }
      if (k > .2 && k < .85) {
        var m = 1 - Math.abs(k - .52) / .33;
        sh += '<path d="M200 60 V340" stroke="#f4efe2" stroke-width="1" opacity="' + (m * .5) + '"/>';
      }
      shards.innerHTML = sh;
      if (!reduce) requestAnimationFrame(frame);
    }
    function side() {
      var v = +range.value, idx = v < 34 ? 0 : v < 70 ? 1 : 2;
      $$(".duality-text .side").forEach(function (s) { s.classList.toggle("on", +s.dataset.side === idx); });
      if (reduce) frame();
    }
    range.addEventListener("input", side);
    frame(); side();
  })();

  /* ================= context demo ================= */
  (function ctxDemo() {
    var svg = $("#ctxSvg"); if (!svg) return;
    var cur = "city";
    var sphere = '<g><circle cx="400" cy="CY" r="R" fill="url(#cs)"/><path d="M400 TOP L394 CY2 L404 BOT" stroke="#2a2822" stroke-width="1.6" fill="none"/></g>';
    function orb(cy, r) {
      return sphere.replace(/CY2/g, cy + r * .1).replace(/CY/g, cy).replace(/R/g, r).replace("TOP", cy - r).replace("BOT", cy + r);
    }
    var defs = '<defs><radialGradient id="cs" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e3dccb"/><stop offset="1" stop-color="#8f8a7d"/></radialGradient>' +
      '<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2140"/><stop offset="1" stop-color="#c77a4a"/></linearGradient>' +
      '<linearGradient id="redsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0605"/><stop offset="1" stop-color="#5a140e"/></linearGradient></defs>';
    function city() {
      var b = "";
      for (var i = 0; i < 40; i++) { var w = 10 + (i * 37 % 23), h = 20 + (i * 53 % 70), x = i * 20; b += '<rect x="' + x + '" y="' + (360 - h) + '" width="' + w + '" height="' + h + '" fill="#0d0f18"/>'; if (i % 3 === 0) b += '<rect x="' + (x + 3) + '" y="' + (366 - h + 8) + '" width="3" height="3" fill="#ffd28a"/>'; }
      return defs + '<rect width="800" height="360" fill="url(#dusk)"/>' + '<circle cx="400" cy="110" r="120" fill="#f4efe2" opacity=".08"/>' + orb(110, 70) + '<rect x="0" y="300" width="800" height="8" fill="#0d0f18"/>' + b;
    }
    function cage() {
      var c = "";
      for (var i = 0; i < 9; i++) { var a = -Math.PI / 2 + (i - 4) * .38; var x1 = 400 + Math.cos(a) * 160, y1 = 170 + Math.sin(a) * 160; c += '<path d="M' + x1.toFixed(0) + " " + y1.toFixed(0) + " L" + (400 + Math.cos(a) * 80).toFixed(0) + " " + (170 + Math.sin(a) * 80).toFixed(0) + ' L' + (400 + Math.cos(a + .12) * 62).toFixed(0) + " " + (170 + Math.sin(a + .12) * 62).toFixed(0) + '" stroke="#d9442b" stroke-width="6" fill="none" stroke-linejoin="miter"/>'; }
      for (var j = 0; j < 9; j++) { var b2 = Math.PI / 2 + (j - 4) * .38; c += '<path d="M' + (400 + Math.cos(b2) * 160).toFixed(0) + " " + (170 + Math.sin(b2) * 160).toFixed(0) + " L" + (400 + Math.cos(b2) * 80).toFixed(0) + " " + (170 + Math.sin(b2) * 80).toFixed(0) + '" stroke="#8e2a1c" stroke-width="6"/>'; }
      return defs + '<rect width="800" height="360" fill="url(#redsky)"/>' + orb(170, 70) + c + '<path d="M0 360 L120 300 L220 330 L330 290 L470 335 L600 295 L800 340 V360Z" fill="#0e0504"/>';
    }
    function voidS() {
      var p = '<polygon points="80,330 200,40 320,330" fill="#08070d" stroke="#8f86ff" stroke-opacity=".5"/>' +
        '<polygon points="500,350 660,20 820,350" fill="#08070d" stroke="#8f86ff" stroke-opacity=".5"/>' +
        '<polygon points="300,360 380,170 460,360" fill="#0c0b14" stroke="#8f86ff" stroke-opacity=".35"/>';
      return defs + '<rect width="800" height="360" fill="#030305"/>' + p + '<g opacity=".85">' + orb(285, 28) + '</g>';
    }
    function draw() {
      svg.innerHTML = cur === "city" ? city() : cur === "cage" ? cage() : voidS();
      var t = D.ctx[cur][lang];
      $("#ctxRead").innerHTML = "<h3>" + esc(t[0]) + "</h3><p>" + esc(t[1]) + "</p>";
      $$(".ctx-buttons button").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.ctx === cur)); });
    }
    $$(".ctx-buttons button").forEach(function (b) { b.addEventListener("click", function () { cur = b.dataset.ctx; draw(); }); });
    renderers.push(draw);
  })();

  /* ================= lab drawing ================= */
  (function lab() {
    var svg = $("#labSvg"); if (!svg) return;
    var s = '<defs><linearGradient id="lw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7f8"/><stop offset="1" stop-color="#c9d3d8"/></linearGradient>' +
      '<linearGradient id="ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe9f7"/><stop offset="1" stop-color="#4f86a8"/></linearGradient></defs>' +
      '<rect width="480" height="320" fill="url(#lw)"/>' +
      // perspective corridor
      '<polygon points="0,0 480,0 330,110 150,110" fill="#e9eef0"/>' +
      '<polygon points="0,320 480,320 330,210 150,210" fill="#d4dde1"/>' +
      '<polygon points="0,0 150,110 150,210 0,320" fill="#eef2f3"/>' +
      '<polygon points="480,0 330,110 330,210 480,320" fill="#e2e9ec"/>' +
      '<rect x="150" y="110" width="180" height="100" fill="#f9fbfb"/>' +
      // window to Europa
      '<rect x="196" y="128" width="88" height="64" fill="url(#ice)"/>' +
      '<path d="M196 178 L222 160 L240 170 L262 150 L284 166 V192 H196Z" fill="#e8f4fa" opacity=".9"/>' +
      '<rect x="196" y="128" width="88" height="64" fill="none" stroke="#9fb1ba" stroke-width="2"/>' +
      // ceiling light strips
      '<path d="M60 22 L190 92 M420 22 L290 92 M240 0 V100" stroke="#ffffff" stroke-width="3" opacity=".95"/>' +
      // seams
      '<path d="M40 30 V290 M90 66 V254 M440 30 V290 M390 66 V254" stroke="#b9c5cb" stroke-width="1"/>' +
      // one small object: a stool / console
      '<rect x="224" y="226" width="32" height="18" fill="#b9c5cb"/><rect x="236" y="244" width="8" height="30" fill="#9fb1ba"/>' +
      '<circle cx="240" cy="235" r="2.5" fill="#4f7cff"/>';
    svg.innerHTML = s;
  })();

  /* ================= gallery (real concept art) ================= */
  var LB = { list: [], i: 0 };
  function artistLink(a) {
    if (!a.handle) return L("Official in-game image · Bungie", "官方游戏内图片 · Bungie") + (a.type ? " · " + esc(a.type[lang]) : "");
    var role = (window.ROLES && ROLES[a.handle]) || "";
    return '<a href="https://www.artstation.com/' + a.handle + '" target="_blank" rel="noopener">' + esc(a.artist) + "</a>" + (role && role !== "Bungie" ? ' <span class="role">· ' + esc(role) + "</span>" : "");
  }
  function chapterOf(a) { return ART.concat(window.XCH || []).filter(function (c) { return c.id === a.chapter; })[0] || { name: { en: "", zh: "" }, year: "", blast: "#" }; }
  function L(en, zh) { return lang === "zh" ? zh : en; }

  function openLB(list, i) {
    LB.list = list; LB.i = i; var lb = $("#lb");
    lb.hidden = false; document.body.classList.add("lb-open"); drawLB(); $(".lb-x", lb).focus();
  }
  function closeLB() { $("#lb").hidden = true; document.body.classList.remove("lb-open"); }
  function drawLB() {
    if (!LB.list.length) return;
    var a = ART_INDEX[LB.list[LB.i]], c = chapterOf(a);
    var img = $("#lbImg"); img.src = a.img; img.alt = a.title.en + " by " + a.artist;
    $("#lbCap").innerHTML = '<p class="lb-meta">' + esc(c.name[lang]) + " · " + c.year + " · " + a.id + " · " + (LB.i + 1) + " / " + LB.list.length + "</p><h3>" + esc(a.title[lang]) + '</h3><p class="by">' + artistLink(a) + "</p>" +
      (a.flavor ? '<blockquote class="flavor">' + esc(a.flavor[lang]) + "</blockquote>" : "") + "<h4>" + L("How it is designed", "设计手法") + "</h4><p>" + esc(a.how[lang]) + "</p><h4>" + L("How it echoes the story", "与故事的呼应") + "</h4><p>" + esc(a.story[lang]) + "</p>" +
      '<p class="src"><a href="' + a.img + '" target="_blank" rel="noopener">' + L("Open image", "打开图片") + "</a>" + (a.handle ? ' · <a href="https://www.artstation.com/' + a.handle + '" target="_blank" rel="noopener">ArtStation</a> · <a href="' + c.blast + '" target="_blank" rel="noopener">' + L("Art blast", "作品专题") + "</a>" : ' · <a href="https://www.bungie.net/7/en/Destiny" target="_blank" rel="noopener">Bungie.net</a>') + "</p>";
  }
  (function lbWire() {
    var lb = $("#lb"); if (!lb) return;
    $(".lb-x", lb).addEventListener("click", closeLB);
    $(".lb-prev", lb).addEventListener("click", function () { LB.i = (LB.i - 1 + LB.list.length) % LB.list.length; drawLB(); });
    $(".lb-next", lb).addEventListener("click", function () { LB.i = (LB.i + 1) % LB.list.length; drawLB(); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLB(); });
    renderers.push(function () { if (!lb.hidden) drawLB(); });
  })();

  function card(a, i) {
    return '<article class="art-card"><button type="button" class="art-img" data-open="' + i + '" aria-label="' + esc(a.title.en) + '"><img loading="lazy" draggable="false" src="' + a.img + '" alt="' + esc(a.title.en) + " by " + esc(a.artist) + '"><span class="art-id">' + a.id + "</span></button>" +
      '<div class="art-body"><h3>' + esc(a.title[lang]) + '</h3><p class="by">' + artistLink(a) + "</p>" +
      "<h4>" + L("How it is designed", "设计手法") + '</h4><p class="clamp">' + esc(a.how[lang]) + "</p>" +
      '<button type="button" class="more" data-open="' + i + '">' + L("Read the full analysis →", "阅读完整解读 →") + "</button></div></article>";
  }
  function trackBtns(c) {
    return c.ost.map(function (t) { return '<button type="button" class="trk" data-v="' + t.v + '" data-t="' + esc(c.name.en + " · " + t.t) + '"><span>▶</span>' + esc(t.t) + "</button>"; }).join("");
  }

  (function gallery() {
    var rail = $("#galRail"), head = $("#galHead"), grid = $("#galGrid"); if (!rail || !window.ART) return;
    var cur = ART.findIndex(function (c) { return c.id === "finalshape"; });
    function ids() { return ART[cur].art.map(function (a) { return a.id; }); }
    function draw() {
      rail.innerHTML = ART.map(function (c, i) {
        return '<button role="tab" aria-selected="' + (i === cur) + '" data-i="' + i + '" style="--c:' + c.pal[0] + '"><span class="y">' + c.year + " · " + c.art.length + "</span>" + esc(c.name[lang]) + "</button>";
      }).join("");
      var c = ART[cur];
      head.style.setProperty("--c", c.pal[0]);
      head.innerHTML = '<div class="gh-top"><div><p class="tagline">' + c.year + " · " + c.art.length + L(" pieces", " 张作品") + "</p><h3>" + esc(c.name[lang]) + '</h3></div><div class="swatches">' + c.pal.map(function (p) { return '<i style="background:' + p + '"></i>'; }).join("") + "</div></div>" +
        '<p class="gh-intro">' + c.intro[lang] + "</p>" +
        '<div class="gh-ost">' + (c.ost.length ? '<span class="lbl">' + L("Soundtrack", "原声") + "</span>" + trackBtns(c) : "") + '<a class="blast" href="' + c.blast + '" target="_blank" rel="noopener">' + L("ArtStation art blast ↗", "ArtStation 作品专题 ↗") + "</a></div>";
      grid.innerHTML = c.art.map(function (a, i) { return card(a, i); }).join("");
      grid.classList.toggle("one-row", c.art.length <= 4);
      grid.scrollLeft = 0; bar();
      $("#galCount").textContent = (cur + 1) + " / " + ART.length;
    }
    function step(d) {
      cur = (cur + d + ART.length) % ART.length; draw();
      var sel = rail.querySelector('[aria-selected="true"]'); if (sel && sel.scrollIntoView) sel.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" });
    }
    function bar() {
      var max = grid.scrollWidth - grid.clientWidth, f = max > 0 ? grid.scrollLeft / max : 1;
      var w = max > 0 ? grid.clientWidth / grid.scrollWidth : 1;
      $("#gsBar").style.width = (w * 100) + "%"; $("#gsBar").style.marginLeft = (f * (1 - w) * 100) + "%";
      $(".gs-prev").disabled = grid.scrollLeft < 4; $(".gs-next").disabled = grid.scrollLeft > max - 4;
    }
    function page(d) {
      var col = grid.querySelector(".art-card"); var w = col ? col.getBoundingClientRect().width + 22 : 340;
      grid.scrollBy({ left: d * Math.max(w, Math.floor(grid.clientWidth / w) * w), behavior: reduce ? "auto" : "smooth" });
    }
    grid.addEventListener("scroll", bar, { passive: true });
    window.addEventListener("resize", bar);
    $(".gal-scroller").addEventListener("click", function (e) { var b = e.target.closest("[data-gs]"); if (b) page(+b.dataset.gs); });
    /* mouse drag-to-scroll; touch and trackpads scroll natively */
    var drag = null, moved = false;
    grid.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button !== 0) return; drag = { x: e.clientX, l: grid.scrollLeft }; moved = false; });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return; var dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) > 6) { moved = true; grid.classList.add("dragging"); }
      if (moved) grid.scrollLeft = drag.l - dx;
    });
    window.addEventListener("pointerup", function () { if (drag) { drag = null; grid.classList.remove("dragging"); } });
    rail.addEventListener("click", function (e) { var b = e.target.closest("button[data-i]"); if (b) { cur = +b.dataset.i; draw(); } });
    grid.addEventListener("click", function (e) {
      if (moved) { moved = false; e.preventDefault(); return; }
      var b = e.target.closest("[data-open]"); if (b) openLB(ids(), +b.dataset.open);
    }, true);
    $(".gal-nav").addEventListener("click", function (e) { var b = e.target.closest("[data-gstep]"); if (b) { step(+b.dataset.gstep); $("#gallery").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); } });
    window.__xpStep = step;
    renderers.push(draw);
  })();

  /* evidence strips inside the thematic sections */
  (function evidence() {
    var els = $$(".evidence"); if (!els.length || !window.ART_INDEX) return;
    function draw() {
      els.forEach(function (el) {
        var list = el.dataset.ids.split(",");
        el.innerHTML = list.map(function (id, i) {
          var a = ART_INDEX[id]; if (!a) return "";
          return '<figure><button type="button" data-open="' + i + '" aria-label="' + esc(a.title.en) + '"><img loading="lazy" src="' + a.img + '" alt="' + esc(a.title.en) + " by " + esc(a.artist) + '"></button><figcaption><b>' + esc(a.title[lang]) + "</b>" + esc(a.artist) + " · " + esc(chapterOf(a).name[lang]) + "</figcaption></figure>";
        }).join("");
      });
    }
    els.forEach(function (el) { el.addEventListener("click", function (e) { var b = e.target.closest("[data-open]"); if (b) openLB(el.dataset.ids.split(","), +b.dataset.open); }); });
    renderers.push(draw);
  })();

  /* soundtrack: list + persistent mini player */
  (function soundtrack() {
    var grid = $("#ostGrid"), player = $("#player"); if (!player || !window.ART) return;
    function play(v, t) {
      $("#plFrame").innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v + '?autoplay=1&rel=0" title="' + esc(t) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      $("#plTitle").textContent = t; player.hidden = false; player.classList.remove("min");
    }
    document.addEventListener("click", function (e) { var b = e.target.closest(".trk"); if (b) play(b.dataset.v, b.dataset.t); });
    $("#plClose").addEventListener("click", function () { player.hidden = true; $("#plFrame").innerHTML = ""; });
    $("#plMin").addEventListener("click", function () { player.classList.toggle("min"); });
    if (grid) renderers.push(function () {
      grid.innerHTML = ART.filter(function (c) { return c.ost.length; }).map(function (c) {
        return '<div class="ost-ch" style="--c:' + c.pal[0] + '"><p class="y">' + c.year + "</p><h3>" + esc(c.name[lang]) + '</h3><div class="trks">' + trackBtns(c) + "</div></div>";
      }).join("");
    });
  })();

  /* ================= factions ================= */
  (function factions() {
    var tabs = $("#facTabs"), panels = $("#facPanels"); if (!tabs) return;
    var cur = 0;
    var glyph = {
      fallen: '<g fill="none" stroke="C" stroke-width="3"><path d="M100 40 L80 70 H120 Z"/><path d="M80 70 L50 100 M80 70 L60 120 M120 70 L150 100 M120 70 L140 120"/><path d="M70 75 C60 130 70 160 60 180 H140 C130 160 140 130 130 75" stroke-dasharray="6 4"/><circle cx="92" cy="58" r="3" fill="C"/><circle cx="108" cy="58" r="3" fill="C"/></g>',
      hive: '<g fill="none" stroke="C" stroke-width="3"><path d="M100 20 L110 70 L100 180 L90 70 Z"/><path d="M60 50 L75 110 L68 180 M140 50 L125 110 L132 180"/><path d="M40 90 L60 120 M160 90 L140 120"/><circle cx="100" cy="80" r="5" fill="C"/></g>',
      vex: '<g fill="none" stroke="C" stroke-width="3"><circle cx="100" cy="60" r="22"/><circle cx="100" cy="60" r="7" fill="C"/><path d="M78 82 H122 L132 130 H68 Z"/><path d="M80 130 L70 180 M120 130 L130 180"/><path d="M60 100 H140" stroke-dasharray="3 5"/></g>',
      cabal: '<g fill="none" stroke="C" stroke-width="3"><rect x="45" y="60" width="110" height="80" rx="18"/><rect x="72" y="30" width="56" height="36" rx="10"/><path d="M60 140 V180 M140 140 V180"/><path d="M45 90 H155"/></g>',
      taken: '<g><path d="M100 30 C130 60 150 90 130 130 C120 150 140 170 120 180 H80 C60 170 80 150 70 130 C50 90 70 60 100 30Z" fill="#000" stroke="C" stroke-width="3"/><circle cx="100" cy="80" r="6" fill="C"/></g>',
      scorn: '<g fill="none" stroke="C" stroke-width="3"><path d="M100 40 L84 72 H116 Z" transform="rotate(-12 100 60)"/><path d="M84 74 L56 96 L48 130 M116 74 L148 92 L140 140"/><path d="M76 80 C66 130 80 150 66 182 M124 80 C140 130 118 150 136 182" stroke-dasharray="2 6 10 4"/><circle cx="96" cy="58" r="3" fill="C"/></g>',
      dread: '<g><path d="M100 18 L140 182 H60 Z" fill="#000" stroke="C" stroke-width="2.5"/><path d="M100 70 L112 120 H88 Z" fill="C"/></g>'
    };
    function draw() {
      tabs.innerHTML = D.fac.map(function (f, i) { return '<button role="tab" aria-selected="' + (i === cur) + '" data-i="' + i + '" style="--c:' + f.c + '"><span class="dot"></span>' + esc(f[lang].name) + "</button>"; }).join("");
      var f = D.fac[cur], t = f[lang];
      var L = lang === "zh" ? ["形状", "感受", "故事"] : ["Shape", "Feeling", "Story"];
      panels.innerHTML = '<div class="panel active" role="tabpanel" style="--c:' + f.c + '"><div><div class="glyph"><svg viewBox="0 0 200 200" aria-hidden="true">' + glyph[f.id].replace(/"C"/g, '"' + f.c + '"') + '</svg></div><div class="swatches">' + f.sw.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("") + '</div></div><div><h3>' + esc(t.name) + '</h3><p class="tagline">' + esc(t.tag) + "</p><dl><dt>" + L[0] + "</dt><dd>" + esc(t.shape) + "</dd><dt>" + L[1] + "</dt><dd>" + esc(t.feel) + "</dd><dt>" + L[2] + "</dt><dd>" + esc(t.arc) + "</dd></dl></div></div>";
    }
    tabs.addEventListener("click", function (e) { var b = e.target.closest("button[data-i]"); if (b) { cur = +b.dataset.i; draw(); tabs.querySelector('[data-i="' + cur + '"]').focus(); } });
    tabs.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault(); e.stopPropagation(); var d = (e.key === "ArrowDown" || e.key === "ArrowRight") ? 1 : -1;
        cur = (cur + d + D.fac.length) % D.fac.length; draw(); tabs.querySelector('[data-i="' + cur + '"]').focus();
      }
    });
    renderers.push(draw);
  })();

  /* ================= elements ================= */
  (function elements() {
    var grid = $("#elGrid"), det = $("#elDetail"); if (!grid) return;
    var cur = 0;
    var icon = {
      solar: '<circle cx="50" cy="50" r="20" fill="none" stroke="#fff" stroke-width="3"/><g stroke="#fff" stroke-width="3">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<line x1="50" y1="14" x2="50" y2="24" transform="rotate(' + a + ' 50 50)"/>'; }).join("") + "</g>",
      arc: '<path d="M56 10 L34 52 H52 L42 90 L70 44 H52 Z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>',
      void: '<circle cx="50" cy="50" r="30" fill="none" stroke="#fff" stroke-width="3"/><circle cx="50" cy="50" r="14" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/><circle cx="50" cy="50" r="4" fill="#fff"/>',
      stasis: '<path d="M50 10 L64 40 L50 90 L36 40 Z M36 40 H64" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>',
      strand: '<path d="M20 30 C40 60 60 20 80 50 M20 50 C40 80 60 40 80 70 M20 70 C40 100 60 60 80 90" fill="none" stroke="#fff" stroke-width="3"/>',
      prism: '<path d="M50 14 L84 80 H16 Z" fill="none" stroke="#fff" stroke-width="3"/><path d="M4 56 L40 56" stroke="#fff" stroke-width="2"/><path d="M62 52 L96 40 M64 56 L96 56 M62 60 L96 72" stroke="#fff" stroke-width="2" opacity=".8"/>'
    };
    function draw() {
      grid.innerHTML = D.el.map(function (e, i) { return '<button class="el' + (e.id === "prism" ? " prism" : "") + '" aria-pressed="' + (i === cur) + '" data-i="' + i + '" style="--c:' + e.c + '"><svg viewBox="0 0 100 100" aria-hidden="true">' + icon[e.id] + "</svg><span>" + esc(e[lang].name) + "</span></button>"; }).join("");
      var e = D.el[cur], t = e[lang];
      det.style.setProperty("--c", e.c);
      var sideTxt = { light: { en: "A power of the Light", zh: "光之力" }, dark: { en: "A power of the Darkness", zh: "暗之力" }, both: { en: "Light and Darkness together", zh: "光与暗合一" } }[e.side][lang];
      det.innerHTML = "<h3>" + esc(t.name) + '</h3><p class="verb">' + esc(sideTxt) + " · " + esc(t.verb) + "</p><p>" + esc(t.text) + "</p>";
    }
    grid.addEventListener("click", function (ev) { var b = ev.target.closest("button[data-i]"); if (b) { cur = +b.dataset.i; draw(); grid.querySelector('[data-i="' + cur + '"]').focus(); } });
    renderers.push(draw);
  })();

  /* ================= timeline ================= */
  (function timeline() {
    var el = $("#timeline"); if (!el) return;
    function draw() {
      var open = $$("details", el).map(function (d) { return d.open; });
      el.innerHTML = D.tl.map(function (e, i) {
        var t = e[lang];
        return '<div class="era" style="--c:' + e.c + '"><details' + (open[i] ? " open" : "") + '><summary><span class="when">' + esc(t.when) + '</span><span class="what">' + esc(t.what) + '</span><span class="plus" aria-hidden="true">+</span></summary><div class="content"><p>' + esc(t.text) + '</p><p class="art"><b>' + (lang === "zh" ? "美术上" : "In the art") + "</b>" + esc(t.art) + "</p></div></details></div>";
      }).join("");
    }
    renderers.push(draw);
  })();

  /* ================= glossary ================= */
  renderers.push(function () {
    $("#gloss").innerHTML = D.gloss.map(function (g) { var t = g[lang]; return "<div><b>" + esc(t[0]) + "</b><span>" + esc(t[1]) + "</span></div>"; }).join("");
  });

  /* ================= presenter mode ================= */
  (function present() {
    var btn = $("#presentBtn"), hint = $("#hint");
    var slides = $$("[data-slide]");
    function idx() { var y = innerHeight * .4, best = 0; slides.forEach(function (s, i) { if (s.getBoundingClientRect().top <= y) best = i; }); return best; }
    function go(i) { i = Math.max(0, Math.min(slides.length - 1, i)); slides[i].scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }
    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      if (!$("#lb").hidden) {
        if (e.key === "Escape") closeLB();
        else if (e.key === "ArrowRight") $(".lb-next").click();
        else if (e.key === "ArrowLeft") $(".lb-prev").click();
        if (/Arrow|Escape/.test(e.key)) e.preventDefault();
        return;
      }
      var inXp = e.target.closest && e.target.closest("#gallery");
      if (inXp && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); window.__xpStep(e.key === "ArrowRight" ? 1 : -1); return; }
      if (e.key === "PageDown" || (e.key === "ArrowRight" && !e.altKey)) { e.preventDefault(); if (window.__viewStep) window.__viewStep(1); else go(idx() + 1); }
      else if (e.key === "PageUp" || (e.key === "ArrowLeft" && !e.altKey)) { e.preventDefault(); if (window.__viewStep) window.__viewStep(-1); else go(idx() - 1); }
      else if (e.key === "l" || e.key === "L") { setLang(lang === "en" ? "zh" : "en"); }
    });
    btn.addEventListener("click", function () {
      var d = document;
      if (!d.fullscreenElement && root.requestFullscreen) root.requestFullscreen().catch(function () {});
      else if (d.exitFullscreen) d.exitFullscreen().catch(function () {});
      hint.classList.add("show"); setTimeout(function () { hint.classList.remove("show"); }, 3500);
    });
  })();

  /* ================= shared: thumbnails that open the viewer ================= */
  function thumbs(ids, cls) {
    return '<div class="' + (cls || "thumbs") + '" data-ids="' + ids.join(",") + '">' + ids.map(function (id, i) {
      var a = ART_INDEX[id]; if (!a) return "";
      return '<figure><button type="button" data-open="' + i + '" aria-label="' + esc(a.title.en) + '"><img loading="lazy" src="' + a.img + '" alt="' + esc(a.title.en) + " by " + esc(a.artist) + '"></button><figcaption><b>' + esc(a.title[lang]) + "</b>" + esc(a.artist) + "</figcaption></figure>";
    }).join("") + "</div>";
  }
  function wireThumbs(container) {
    container.addEventListener("click", function (e) {
      var b = e.target.closest("[data-open]"), box = b && b.closest("[data-ids]");
      if (b && box) openLB(box.dataset.ids.split(","), +b.dataset.open);
    });
  }
  function scroller(wrap, grid) {
    var prev = $(".gs-prev", wrap), next = $(".gs-next", wrap);
    function upd() { var max = grid.scrollWidth - grid.clientWidth; prev.disabled = grid.scrollLeft < 4; next.disabled = grid.scrollLeft > max - 4; }
    wrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-gs]"); if (!b) return;
      var col = grid.firstElementChild; var w = col ? col.getBoundingClientRect().width + 20 : 320;
      grid.scrollBy({ left: +b.dataset.gs * Math.max(w, Math.floor(grid.clientWidth / w) * w), behavior: reduce ? "auto" : "smooth" });
    });
    grid.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd);
    var drag = null, moved = false;
    grid.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button !== 0) return; drag = { x: e.clientX, l: grid.scrollLeft }; moved = false; });
    window.addEventListener("pointermove", function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (!moved && Math.abs(dx) > 6) { moved = true; grid.classList.add("dragging"); } if (moved) grid.scrollLeft = drag.l - dx; });
    window.addEventListener("pointerup", function () { if (drag) { drag = null; grid.classList.remove("dragging"); } });
    grid.addEventListener("click", function (e) { if (moved) { moved = false; e.preventDefault(); e.stopPropagation(); } }, true);
    return upd;
  }

  /* ================= atlas ================= */
  (function atlas() {
    var tabs = $("#atlasTabs"), panel = $("#atlasPanel"); if (!tabs || !window.ATLAS) return;
    var cur = 0;
    function draw() {
      tabs.innerHTML = ATLAS.map(function (c, i) { return '<button role="tab" type="button" aria-selected="' + (i === cur) + '" data-i="' + i + '" style="--c:' + c.c + '">' + esc(c.name[lang]) + "</button>"; }).join("");
      var c = ATLAS[cur];
      panel.style.setProperty("--c", c.c);
      panel.innerHTML = '<div class="atlas-text"><h3>' + esc(c.name[lang]) + '</h3><dl><dt>' + L("Shape", "形状") + "</dt><dd>" + esc(c.shape[lang]) + "</dd><dt>" + L("Light", "光") + "</dt><dd>" + esc(c.light[lang]) + "</dd></dl><p>" + esc(c.read[lang]) + "</p></div>" + thumbs(c.ids, "thumbs atlas-thumbs");
    }
    tabs.addEventListener("click", function (e) { var b = e.target.closest("[data-i]"); if (b) { cur = +b.dataset.i; draw(); } });
    wireThumbs(panel);
    renderers.push(draw);
  })();

  /* ================= arsenal ================= */
  (function arsenal() {
    if (!window.ARMS) return;
    var A = ARMS, fEl = $("#foundries"), chips = $("#famChips"), grid = $("#armsGrid"), intro = $("#famIntro"), s2s = $("#s2s");
    var fam = "all", upd = scroller($(".arms-scroller"), grid);
    function dmg(d) { var x = A.DMG[d] || A.DMG[1]; return '<span class="dmg" style="--d:' + x.c + '">' + x[lang] + "</span>"; }
    function list() { return A.EXOTICS.filter(function (w) { return fam === "all" || w.fam === fam; }); }
    function draw() {
      fEl.innerHTML = A.FOUNDRIES.map(function (f) {
        return '<article class="foundry" style="--c:' + f.c + '"><header><h4>' + esc(f.name[lang]) + '</h4><p class="motto">' + esc(f.motto[lang]) + '</p></header><div class="f-guns">' +
          f.w.map(function (w) { return '<figure><img loading="lazy" src="' + A.SHOT + w.s + '" alt="' + esc(w.n) + '"><figcaption>' + esc(lang === "zh" ? w.zh : w.n) + " · " + esc(w.t[lang]) + "</figcaption></figure>"; }).join("") +
          "</div><p>" + esc(f.read[lang]) + "</p></article>";
      }).join("");
      chips.innerHTML = '<button type="button" role="tab" data-f="all" aria-selected="' + (fam === "all") + '">' + L("All", "全部") + " · " + A.EXOTICS.length + "</button>" +
        A.FAMILIES.map(function (f) { var n = A.EXOTICS.filter(function (w) { return w.fam === f.id; }).length; return '<button type="button" role="tab" data-f="' + f.id + '" aria-selected="' + (fam === f.id) + '" style="--c:' + f.c + '">' + esc(f.name[lang]) + " · " + n + "</button>"; }).join("");
      var F = A.FAMILIES.filter(function (f) { return f.id === fam; })[0];
      intro.textContent = F ? F.intro[lang] : L("Forty-three exotic weapons in nine families. Each family shares a material and a culture, the same way buildings do.", "九个家族，四十三把异域武器。每个家族共享一种材质与一种文化，就像建筑一样。");
      var ws = list();
      grid.innerHTML = ws.map(function (w, i) {
        var F = A.FAMILIES.filter(function (f) { return f.id === w.fam; })[0];
        return '<article class="art-card arm-card" style="--c:' + F.c + '"><button type="button" class="art-img arm-img" data-open="' + i + '" aria-label="' + esc(w.n) + '"><img loading="lazy" draggable="false" src="' + A.SHOT + w.s + '" alt="' + esc(w.n) + '"><span class="art-id">' + esc(F.name[lang]) + "</span></button>" +
          '<div class="art-body"><h3>' + esc(lang === "zh" ? w.zh : w.n) + '</h3><p class="by">' + esc(lang === "zh" ? w.n : w.zh) + " · " + esc(w.t[lang]) + " " + dmg(w.d) + '</p><blockquote class="flavor">' + esc(w.flavor[lang]) + "</blockquote>" +
          '<p class="clamp">' + esc(w.how[lang]) + '</p><button type="button" class="more" data-open="' + i + '">' + L("Read the full analysis →", "阅读完整解读 →") + "</button></div></article>";
      }).join("");
      grid.dataset.ids = ws.map(function (w) { return w.id; }).join(",");
      grid.scrollLeft = 0; upd();
      var pairs = [["UV28", "Euphony"], ["UV29", "Vexcalibur"], ["UV30", "Microcosm"], ["UV31", "Ergo Sum"], ["UV32", "Cloudstrike"]];
      s2s.innerHTML = pairs.map(function (p) {
        var a = ART_INDEX[p[0]], w = A.EXOTICS.filter(function (x) { return x.n === p[1]; })[0]; if (!a || !w) return "";
        return '<div class="pair" data-ids="' + a.id + "," + w.id + '"><figure><button type="button" data-open="0"><img loading="lazy" src="' + a.img + '" alt="' + esc(a.title.en) + '"></button><figcaption><b>' + L("Concept", "概念") + "</b>" + esc(a.artist) + '</figcaption></figure><span class="arrow" aria-hidden="true">→</span><figure><button type="button" data-open="1"><img loading="lazy" src="' + A.SHOT + w.s + '" alt="' + esc(w.n) + '"></button><figcaption><b>' + L("In game", "游戏中") + "</b>" + esc(lang === "zh" ? w.zh : w.n) + "</figcaption></figure></div>";
      }).join("");
    }
    chips.addEventListener("click", function (e) { var b = e.target.closest("[data-f]"); if (b) { fam = b.dataset.f; draw(); } });
    grid.addEventListener("click", function (e) { var b = e.target.closest("[data-open]"); if (b) openLB(grid.dataset.ids.split(","), +b.dataset.open); });
    wireThumbs(s2s);
    renderers.push(draw);
  })();

  /* ================= saga ================= */
  (function saga() {
    var el = $("#saga"), nav = $("#sagaNav"); if (!el || !window.SAGA) return;
    function weaponId(n) { var w = window.ARMS && ARMS.EXOTICS.filter(function (x) { return x.n === n; })[0]; return w && w.id; }
    function draw() {
      nav.innerHTML = SAGA.map(function (s, i) { return '<a href="#act-' + s.id + '" style="--c:' + s.c + '"><span>' + String(i + 1).padStart(2, "0") + "</span>" + esc(s.title[lang]) + "</a>"; }).join("");
      el.innerHTML = SAGA.map(function (s, i) {
        var wids = s.arms.map(weaponId).filter(Boolean);
        var arms = wids.length ? '<div class="act-arms" data-ids="' + wids.join(",") + '"><span class="lbl">' + L("Weapons of this act", "这一幕的武器") + "</span>" + wids.map(function (id, j) {
          var a = ART_INDEX[id]; return '<button type="button" data-open="' + j + '"><img loading="lazy" src="' + a.img + '" alt=""><span>' + esc(a.title[lang]) + "</span></button>";
        }).join("") + "</div>" : "";
        return '<article class="act" id="act-' + s.id + '" style="--c:' + s.c + '"><div class="act-num">' + String(i + 1).padStart(2, "0") + '</div><div class="act-body"><p class="act-era">' + esc(s.era[lang]) + "</p><h3>" + esc(s.title[lang]) + '</h3><p class="act-story">' + esc(s.story[lang]) + '</p><p class="act-design"><b>' + L("In the art", "美术上") + "</b>" + esc(s.design[lang]) + "</p>" + thumbs(s.art, "thumbs act-thumbs") + arms + "</div></article>";
      }).join("");
    }
    wireThumbs(el);
    renderers.push(draw);
  })();

  /* ================= cosmos: a Director-style destination map ================= */
  (function cosmos() {
    var svg = $("#cosmosSvg"), tiles = $("#cosmosTiles"), panel = $("#cosmosPanel"), list = $("#cosmosList"); if (!svg || !window.COSMOS) return;
    var W = 1100, H = 600, CX = -240, CY = 300, K = 1.1, cur = "earth";
    var RP = { paleheart: [300, 62], blackgarden: [432, 318], throneworld: [470, 548], eternity: [1020, 520] };
    var pos = {};
    COSMOS.forEach(function (d) { var t = d.a * Math.PI / 180; pos[d.id] = [CX + d.r * Math.cos(t), CY + d.r * K * Math.sin(t)]; });
    pos.moon = [pos.earth[0] + 66, pos.earth[1] - 58];
    REALMS.forEach(function (d) { pos[d.id] = RP[d.id]; });
    var all = COSMOS.concat(REALMS);
    function byId(id) { return all.filter(function (d) { return d.id === id; })[0]; }
    function size(d) { return d.id === "earth" ? 86 : d.id === "neptune" ? 80 : d.id === "moon" ? 46 : !d.r ? 62 : 66; }
    function bg() {
      var h = '<defs><radialGradient id="sunG"><stop offset="0" stop-color="#fff6d8"/><stop offset=".35" stop-color="#f3c96a" stop-opacity=".9"/><stop offset="1" stop-color="#f3c96a" stop-opacity="0"/></radialGradient></defs>';
      h += '<circle cx="' + CX + '" cy="' + CY + '" r="420" fill="url(#sunG)" opacity=".55"/>';
      h += '<text class="cz-sun" x="16" y="' + (CY + 4) + '">' + L("SUN", "太阳") + "</text>";
      var orbits = {}; COSMOS.forEach(function (d) { if (d.id !== "moon") orbits[Math.round(d.r / 10) * 10] = 1; });
      [805, 895].forEach(function (r) { orbits[r] = 1; });
      Object.keys(orbits).forEach(function (r) { h += '<ellipse class="cz-orbit" cx="' + CX + '" cy="' + CY + '" rx="' + r + '" ry="' + (r * K) + '"/>'; });
      h += '<ellipse class="cz-belt" cx="' + CX + '" cy="' + CY + '" rx="705" ry="' + (705 * K) + '"/>';
      h += '<text class="cz-ctx" x="' + (CX + 805) + '" y="' + (CY + 6) + '">' + L("Jupiter", "木星") + "</text>";
      h += '<text class="cz-ctx" x="' + (CX + 895) + '" y="' + (CY + 6) + '">' + L("Saturn", "土星") + "</text>";
      REALMS.forEach(function (d) { if (d.via) { var a = pos[d.via], b = pos[d.id]; h += '<line class="cz-via" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" style="--c:' + d.c + '"/>'; } });
      svg.innerHTML = h;
    }
    function draw() {
      bg();
      tiles.innerHTML = all.map(function (d) {
        var p = pos[d.id], s = size(d);
        return '<button type="button" class="cz-tile' + (d.r ? "" : " realm") + (d.id === cur ? " sel" : "") + '" data-id="' + d.id + '" style="--c:' + d.c + ";--s:" + s + "px;left:" + (p[0] / W * 100).toFixed(2) + "%;top:" + (p[1] / H * 100).toFixed(2) + '%" aria-pressed="' + (d.id === cur) + '"><span class="cz-orb"><img loading="lazy" draggable="false" src="' + PGCR + d.img + '.jpg" alt=""></span><span class="cz-name">' + esc(d.name[lang]) + "</span></button>";
      }).join("");
      list.innerHTML = all.map(function (d) { return '<button type="button" data-id="' + d.id + '" aria-pressed="' + (d.id === cur) + '" style="--c:' + d.c + '"><img loading="lazy" src="' + PGCR + d.img + '.jpg" alt=""><span>' + esc(d.name[lang]) + "</span></button>"; }).join("");
      var d = byId(cur);
      panel.style.setProperty("--c", d.c);
      var ost = (d.ost || []).length ? '<div class="cz-ost"><span class="lbl">' + L("Soundtrack", "原声") + "</span>" + d.ost.map(function (t) { return '<button type="button" class="trk" data-v="' + t.v + '" data-t="' + esc(d.name.en + " · " + t.t) + '"><span>▶</span>' + esc(t.t) + "</button>"; }).join("") + "</div>" : "";
      panel.innerHTML = '<figure class="cz-hero"><img src="' + PGCR + d.img + '.jpg" alt="' + esc(d.name.en) + '"><figcaption>' + L("In-game image · Bungie", "游戏内画面 · Bungie") + '</figcaption><div class="cz-hero-t"><p class="cz-kind">' + esc(d.kind[lang]) + "</p><h3>" + esc(d.name[lang]) + "</h3></div></figure>" +
        '<div class="cz-body"><div class="cz-text"><dl><dt>' + L("Who", "谁在这里") + "</dt><dd>" + esc(d.who[lang]) + "</dd><dt>" + L("When", "何时") + "</dt><dd>" + esc(d.when[lang]) + "</dd></dl>" + ost + "<p>" + esc(d.story[lang]) + '</p><p class="cz-see"><b>' + L("How to look", "怎么看") + "</b>" + esc(d.see[lang]) + '</p></div><div><p class="cz-art-lbl">' + L("Concept art of this place", "这里的概念原画") + "</p>" + thumbs(d.art, "thumbs cz-thumbs") + "</div></div>";
    }
    function go(id) { if (!byId(id)) return; cur = id; draw(); }
    tiles.addEventListener("click", function (e) { var b = e.target.closest("[data-id]"); if (b) go(b.dataset.id); });
    list.addEventListener("click", function (e) { var b = e.target.closest("[data-id]"); if (b) { go(b.dataset.id); panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); } });
    wireThumbs(panel);
    renderers.push(draw);
  })();

  /* ================= toolbox ================= */
  (function toolbox() {
    var tabs = $$(".tool-tabs [data-tool]"); if (!tabs.length) return;
    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        tabs.forEach(function (x) { x.setAttribute("aria-selected", String(x === t)); });
        $$(".tool[data-pane]").forEach(function (p) { p.hidden = p.dataset.pane !== t.dataset.tool; });
      });
    });

    /* --- seeing lab --- */
    var MODES = [
      { id: "orig", en: "Original", zh: "原图", f: function () { return "none"; },
        r: { en: "Start here. Look for ten seconds and notice where your eye lands first, and where it goes next. Then try the other ways of looking and see whether the answer changes.", zh: "从这里开始。看十秒钟，注意你的视线最先落在哪里，接着又去了哪里。然后试试其他的观看方式，看看答案会不会改变。" } },
      { id: "squint", en: "Squint", zh: "眯眼看", range: { en: "How hard you squint", zh: "眯眼的程度" }, f: function (v) { return "blur(" + (v * 0.12).toFixed(1) + "px) contrast(1.15)"; },
        r: { en: "Painters squint to kill the detail. What survives is the composition: three to five big shapes. If a picture still reads when blurred, it was built on a strong idea, not on decoration.", zh: "画家眯起眼睛来消灭细节。留下来的就是构图：三到五个大形状。如果一幅画模糊之后仍然能读懂，说明它建立在一个强有力的想法上，而不是装饰上。" } },
      { id: "value", en: "Values only", zh: "只看明暗", range: { en: "Contrast", zh: "对比度" }, f: function (v) { return "grayscale(1) contrast(" + (0.7 + v / 80).toFixed(2) + ")"; },
        r: { en: "Take the colour away and see if the picture still works. Most of what we call mood is really light and dark: where the brightest spot is, how much of the frame is in shadow.", zh: "把颜色拿掉，看这幅画是否依然成立。我们所说的“氛围”，大多其实是明与暗：最亮的点在哪里，画面有多少落在阴影里。" } },
      { id: "notan", en: "Black & white", zh: "黑白二分", range: { en: "Threshold", zh: "阈值" }, f: function (v) { return "grayscale(1) brightness(" + (0.5 + v / 70).toFixed(2) + ") contrast(30)"; },
        r: { en: "Push every pixel to black or white. The Japanese call this notan. You see the silhouettes the artist planned, and how the light and dark shapes lock together like a puzzle.", zh: "把每个像素推到纯黑或纯白。日本人称之为“濃淡”（notan）。你会看到美术师规划的剪影，以及明暗形状如何像拼图一样咬合在一起。" } },
      { id: "mass", en: "Colour masses", zh: "色块", range: { en: "Blur", zh: "模糊" }, f: function (v) { return "blur(" + (6 + v * 0.3).toFixed(0) + "px) saturate(1.6)"; },
        r: { en: "Blur hard and only the colour plan is left. Count the colours: usually there is one big area of a quiet colour and one small spot of a loud one. The small spot is where the story is.", zh: "用力模糊，只剩下色彩规划。数一数颜色：通常有一大片安静的颜色，和一小块响亮的颜色。那一小块，就是故事所在。" } },
      { id: "mirror", en: "Mirror", zh: "镜像", f: function () { return "none"; }, flip: true,
        r: { en: "Artists flip their canvas to see it fresh. If the mirrored picture suddenly feels off balance or moves the other way, the original had a direction built into it: most of us read left to right.", zh: "画家会把画布翻过来，用新鲜的眼睛看它。如果镜像后的画突然失去平衡，或者向另一个方向移动，说明原图内置了方向：我们大多习惯从左往右读。" } },
      { id: "grid", en: "Thirds & centre", zh: "三分线与中线", f: function () { return "none"; }, grid: true,
        r: { en: "Lay a grid over the picture. Where do the horizon and the main subject sit? Centred subjects feel still and important; subjects on a third feel like they are going somewhere.", zh: "在画面上铺一层网格。地平线和主体在哪里？居中的主体显得静止而重要；落在三分线上的主体，像是正要去往某处。" } }
    ];
    var picks = $("#labPicks"), img = $("#labImg"), stage = $("#labStage"), modes = $("#labModes"), range = $("#labRange"), read = $("#labRead");
    var pick = (window.LAB_PICKS || [])[0], mode = "squint";
    function labDraw() {
      if (!picks) return;
      picks.innerHTML = LAB_PICKS.map(function (id) { var a = ART_INDEX[id]; if (!a) return ""; return '<button type="button" data-pick="' + id + '" aria-pressed="' + (id === pick) + '" aria-label="' + esc(a.title.en) + '"><img loading="lazy" src="' + a.img + '" alt=""></button>'; }).join("");
      modes.innerHTML = MODES.map(function (m) { return '<button type="button" role="radio" data-mode="' + m.id + '" aria-checked="' + (m.id === mode) + '">' + m[lang] + "</button>"; }).join("");
      var a = ART_INDEX[pick]; if (a && img.getAttribute("src") !== a.img) { img.src = a.img; img.alt = a.title.en; }
      apply();
    }
    function apply() {
      var m = MODES.filter(function (x) { return x.id === mode; })[0], v = +range.value;
      img.style.filter = m.f(v); img.style.transform = m.flip ? "scaleX(-1)" : "";
      stage.classList.toggle("show-grid", !!m.grid);
      $("#labRangeWrap").hidden = !m.range; if (m.range) $("#labRangeLbl").textContent = m.range[lang];
      var a = ART_INDEX[pick];
      read.innerHTML = "<p>" + esc(m.r[lang]) + '</p><p class="lab-cap">' + (a ? esc(a.title[lang]) + " · " + esc(a.artist) : "") + "</p>";
    }
    if (picks) {
      picks.addEventListener("click", function (e) { var b = e.target.closest("[data-pick]"); if (b) { pick = b.dataset.pick; labDraw(); } });
      modes.addEventListener("click", function (e) { var b = e.target.closest("[data-mode]"); if (b) { mode = b.dataset.mode; range.value = 60; labDraw(); } });
      range.addEventListener("input", apply);
      img.addEventListener("click", function () { openLB(LAB_PICKS, LAB_PICKS.indexOf(pick)); });
      renderers.push(labDraw);
    }

    /* --- before / after --- */
    var cp = $("#cmpPicks"), ci = 0;
    function cmpDraw() {
      if (!cp || !window.PAIRS) return;
      cp.innerHTML = PAIRS.map(function (p, i) { return '<button type="button" data-ci="' + i + '" aria-pressed="' + (i === ci) + '">' + esc(p.t[lang]) + "</button>"; }).join("");
      var p = PAIRS[ci], A = ART_INDEX[p.a], B = ART_INDEX[p.b];
      $("#cmpA").src = A.img; $("#cmpA").alt = A.title.en; $("#cmpB").src = B.img; $("#cmpB").alt = B.title.en;
      $("#cmpNote").innerHTML = "<b>" + esc(A.title[lang]) + "</b> " + L("(left)", "（左）") + " · <b>" + esc(B.title[lang]) + "</b> " + L("(right)", "（右）") + " — " + esc(p.note[lang]);
      cmpSet();
    }
    function cmpSet() { var v = $("#cmpRange").value; $("#cmpBWrap").style.clipPath = "inset(0 0 0 " + v + "%)"; $("#cmpHandle").style.left = v + "%"; }
    if (cp) {
      cp.addEventListener("click", function (e) { var b = e.target.closest("[data-ci]"); if (b) { ci = +b.dataset.ci; cmpDraw(); } });
      $("#cmpRange").addEventListener("input", cmpSet);
      renderers.push(cmpDraw);
    }

    /* --- ten years of colour --- */
    var pt = $("#palTime");
    function palDraw() {
      if (!pt) return;
      pt.innerHTML = ART.map(function (c, i) {
        return '<button type="button" class="pal-row" data-ch="' + i + '"><span class="pal-y">' + esc(String(c.year)) + '</span><span class="pal-n">' + esc(c.name[lang]) + '</span><span class="pal-sw">' + c.pal.map(function (p) { return '<i style="background:' + p + '" title="' + p + '"></i>'; }).join("") + "</span></button>";
      }).join("");
    }
    if (pt) {
      pt.addEventListener("click", function (e) {
        var b = e.target.closest("[data-ch]"); if (!b) return;
        var r = $('#galRail [data-i="' + b.dataset.ch + '"]'); if (r) r.click();
        $("#gallery").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      });
      renderers.push(palDraw);
    }
  })();

  /* ================= cast ================= */
  (function cast() {
    var grid = $("#castGrid"), tabs = $("#castTabs"); if (!grid || !window.CAST) return;
    var side = "all", upd = scroller($(".cast-scroller"), grid);
    var SIDES = [["all", "All", "全部", "#e8c46a"], ["light", "Light", "光", "#f3e3b0"], ["between", "In between", "之间", "#b48cf0"], ["dark", "Darkness", "暗", "#9bd36a"]];
    function draw() {
      tabs.innerHTML = SIDES.map(function (s) { return '<button type="button" role="tab" data-side="' + s[0] + '" aria-selected="' + (s[0] === side) + '" style="--c:' + s[3] + '">' + (lang === "zh" ? s[2] : s[1]) + "</button>"; }).join("");
      var cs = CAST.filter(function (c) { return side === "all" || c.side === side; });
      grid.innerHTML = cs.map(function (c) {
        var a = c.img && ART_INDEX[c.img]; var col = SIDES.filter(function (s) { return s[0] === c.side; })[0][3];
        return '<div class="cast-card" style="--c:' + col + '"><button type="button" class="cast-inner" aria-label="' + esc(c.n.en) + '"><span class="cast-front"><img loading="lazy" draggable="false" src="' + (c.src || (a ? a.img : "")) + '" alt=""' + (c.pos ? ' style="object-position:' + c.pos + '"' : "") + '><span class="cast-name"><b>' + esc(c.n[lang]) + "</b>" + esc(c.role[lang]) + '</span><span class="cast-hint">' + L("Flip ↻", "翻转 ↻") + '</span></span><span class="cast-back"><b>' + esc(c.n[lang]) + "</b><span>" + esc(c.read[lang]) + '</span><span class="cast-src">' + (c.src ? L("Official image · Bungie", "官方图片 · Bungie") : a ? L("Art: ", "图：") + esc(a.title[lang]) + " · " + esc(a.artist) : "") + "</span>" + (a ? '<span class="cast-open" data-art="' + c.img + '">' + L("View the art →", "查看原画 →") + "</span>" : "") + "</span></button></div>";
      }).join("");
      grid.scrollLeft = 0; upd();
    }
    tabs.addEventListener("click", function (e) { var b = e.target.closest("[data-side]"); if (b) { side = b.dataset.side; draw(); } });
    grid.addEventListener("click", function (e) {
      var o = e.target.closest("[data-art]"); if (o) { e.stopPropagation(); openLB([o.dataset.art], 0); return; }
      var c = e.target.closest(".cast-card"); if (c) c.classList.toggle("flipped");
    });
    renderers.push(draw);
  })();

  /* ================= armour ================= */
  (function armour() {
    var tabs = $("#armTabs"), grid = $("#armGrid"), intro = $("#armIntro"), trio = $("#armTrio"); if (!tabs || !window.ARMOUR) return;
    var cls = 0;
    function card(a) {
      return '<article class="arm-piece"><div class="arm-pic"><img loading="lazy" src="' + SHOTS + a.s + '" alt="' + esc(a.n) + '"></div><div class="arm-txt"><h4>' + esc(lang === "zh" ? a.zh : a.n) + '</h4><p class="by">' + esc(lang === "zh" ? a.n : a.zh) + '</p><blockquote class="flavor">' + esc(a.f[lang]) + "</blockquote><p>" + esc(a.read[lang]) + "</p></div></article>";
    }
    function draw() {
      tabs.innerHTML = CLASSES.map(function (c) { return '<button type="button" role="tab" data-c="' + c.id + '" aria-selected="' + (c.id === cls) + '" style="--c:' + c.c + '">' + esc(c.n[lang]) + "</button>"; }).join("");
      var C = CLASSES[cls]; intro.textContent = C.intro[lang]; intro.style.setProperty("--c", C.c);
      grid.innerHTML = ARMOUR.filter(function (a) { return a.cls === cls; }).map(card).join("");
      var picks = ["Hallowfire Heart", "Gyrfalcon's Hauberk", "Starfire Protocol"];
      trio.innerHTML = picks.map(function (n, i) { var a = ARMOUR.filter(function (x) { return x.n === n; })[0]; return '<figure style="--c:' + CLASSES[i].c + '"><img loading="lazy" src="' + SHOTS + a.s + '" alt="' + esc(a.n) + '"><figcaption><b>' + esc(CLASSES[i].n[lang]) + "</b>" + esc(lang === "zh" ? a.zh : a.n) + "</figcaption></figure>"; }).join("");
    }
    tabs.addEventListener("click", function (e) { var b = e.target.closest("[data-c]"); if (b) { cls = +b.dataset.c; draw(); } });
    renderers.push(draw);
  })();

  /* ================= rides ================= */
  (function rides() {
    var tabs = $("#rideTabs"), grid = $("#rideGrid"), intro = $("#rideIntro"); if (!tabs || !window.RIDES) return;
    var g = "people", upd = scroller($(".ride-scroller"), grid);
    function draw() {
      tabs.innerHTML = RIDE_GROUPS.map(function (x) { return '<button type="button" role="tab" data-g="' + x.id + '" aria-selected="' + (x.id === g) + '" style="--c:' + x.c + '">' + esc(x.n[lang]) + "</button>"; }).join("");
      var G = RIDE_GROUPS.filter(function (x) { return x.id === g; })[0]; intro.textContent = G.intro[lang];
      grid.innerHTML = RIDES.filter(function (r) { return r.g === g; }).map(function (r) {
        return '<article class="ride-card" style="--c:' + G.c + '"><div class="ride-pic"><img loading="lazy" draggable="false" src="' + SHOTS + r.s + '" alt="' + esc(r.n) + '"></div><div class="ride-txt"><h4>' + esc(lang === "zh" ? r.zh : r.n) + '</h4><p class="by">' + esc(lang === "zh" ? r.n : r.zh) + '</p><blockquote class="flavor">' + esc(r.f[lang]) + "</blockquote><p>" + esc(r.read[lang]) + "</p></div></article>";
      }).join("");
      grid.scrollLeft = 0; upd();
    }
    tabs.addEventListener("click", function (e) { var b = e.target.closest("[data-g]"); if (b) { g = b.dataset.g; draw(); } });
    renderers.push(draw);
  })();

  /* ================= emblems & element icons ================= */
  (function emblems() {
    var wall = $("#embWall"), img = $("#embImg"), stage = $("#embStage"), read = $("#embRead"); if (!wall || !window.EMBLEMS) return;
    var cur = 0;
    function draw() {
      wall.innerHTML = EMBLEMS.map(function (e, i) { return '<button type="button" data-e="' + i + '" aria-pressed="' + (i === cur) + '" aria-label="' + esc(e.n) + '"><img loading="lazy" src="' + BICONS + e.s + '" alt=""></button>'; }).join("");
      var e = EMBLEMS[cur]; img.src = BICONS + e.s; img.alt = e.n;
      read.innerHTML = "<b>" + esc(lang === "zh" ? e.zh : e.n) + "</b> · " + esc(lang === "zh" ? e.n : e.zh) + " — " + esc(e.read[lang]);
      var eg = $("#elemGrid");
      eg.innerHTML = ELEMS.map(function (x) { return '<figure style="--c:' + x.c + '"><span class="elem-ic" style="-webkit-mask-image:url(https://www.bungie.net/img/destiny_content/damage_types/destiny2/' + x.i + ');mask-image:url(https://www.bungie.net/img/destiny_content/damage_types/destiny2/' + x.i + ')"></span><figcaption><b>' + esc(lang === "zh" ? x.zh : x.n) + "</b>" + esc(x.read[lang]) + "</figcaption></figure>"; }).join("");
    }
    function opts() { stage.classList.toggle("plate", $("#embPlate").checked); stage.classList.toggle("zones", $("#embZones").checked); stage.classList.toggle("squint", $("#embSquint").checked); }
    wall.addEventListener("click", function (ev) { var b = ev.target.closest("[data-e]"); if (b) { cur = +b.dataset.e; draw(); } });
    ["#embPlate", "#embZones", "#embSquint"].forEach(function (s) { $(s).addEventListener("change", opts); });
    $("#elemMono").addEventListener("change", function () { $("#elemGrid").classList.toggle("mono", this.checked); });
    opts();
    renderers.push(draw);
  })();

  /* ================= raids ================= */
  (function raids() {
    var rail = $("#rdRail"), panel = $("#rdPanel"), filt = $("#rdFilter"); if (!rail || !window.RAIDS) return;
    var cur = "lw", enc = 0, fac = "all";
    var FAC = {}, TAG = {};
    RAID_FACTIONS.forEach(function (f) { FAC[f.id] = f; });
    RAID_TAGS.forEach(function (t) { TAG[t.id] = t; });
    var upd = scroller($(".rd-scroller"), rail);
    function byId(id) { return RAIDS.filter(function (r) { return r.id === id; })[0]; }
    function other(o) { return lang === "zh" ? o.en : o.zh; }
    function chips(tags) { return tags.map(function (t) { return '<span class="rd-tag" style="--c:' + TAG[t].c + '">' + esc(TAG[t].n[lang]) + "</span>"; }).join(""); }
    function drawPanel() {
      var r = byId(cur), e = r.enc[enc], f = FAC[r.fac];
      panel.style.setProperty("--c", r.c);
      var shots = r.imgs.map(function (im) {
        return '<figure class="rd-shot ' + im.k + '"><a href="' + im.u + '" target="_blank" rel="noopener"><img loading="lazy" src="' + im.u + '" alt="' + esc(im.c.en) + '"></a><figcaption>' + esc(im.c[lang]) + "</figcaption></figure>";
      }).join("");
      var trailer = r.yt ? '<button type="button" class="trk rd-trailer" data-v="' + r.yt + '" data-t="' + esc(r.n.en + " · Official trailer") + '"><span>▶</span>' + L("Official trailer", "官方预告片") + "</button>" : "";
      panel.innerHTML =
        '<figure class="rd-hero"><img src="' + r.hero + '" alt="' + esc(r.n.en) + '"><figcaption>' + L("In-game image · Bungie", "游戏内画面 · Bungie") + '</figcaption><div class="rd-hero-t"><p class="rd-meta">' + r.y + " · " + esc(r.exp[lang]) + '</p><h3>' + esc(r.n[lang]) + '</h3><p class="rd-other">' + esc(other(r.n)) + '</p><p class="rd-q">' + esc(r.q[lang]) + "</p></div></figure>" +
        '<div class="rd-body"><div class="rd-text"><dl><dt>' + L("Where", "地点") + "</dt><dd>" + esc(r.where[lang]) + "</dd><dt>" + L("Enemy", "敌人") + '</dt><dd><span class="rd-fac" style="--f:' + f.c + '">' + esc(f.n[lang]) + "</span> " + esc(r.foe[lang]) + "</dd></dl>" +
        '<h4>' + L("The art concept", "美术概念") + "</h4><p>" + esc(r.concept[lang]) + '</p><div class="rd-pal" aria-label="Palette">' + r.pal.map(function (p) { return '<i style="background:' + p + '" title="' + p + '"></i>'; }).join("") + '<span>' + L("Key colours", "主色") + "</span></div>" +
        '<p class="cz-see"><b>' + L("How to look", "怎么看") + "</b>" + esc(r.look[lang]) + "</p>" + trailer + "</div>" +
        '<div class="rd-side"><p class="cz-art-lbl">' + L("Bosses and gear · official images", "首领与装备 · 官方图") + '</p><div class="rd-shots">' + shots + "</div>" +
        (r.art.length ? '<p class="cz-art-lbl rd-gap">' + L("Concept art", "概念原画") + "</p>" + thumbs(r.art, "thumbs rd-thumbs") : "") + "</div></div>" +
        '<div class="rd-enc"><p class="cz-art-lbl">' + L("Encounters", "遭遇战") + " · " + r.enc.length + '</p><ol class="rd-steps">' +
        r.enc.map(function (x, i) { return '<li><button type="button" data-enc="' + i + '" aria-pressed="' + (i === enc) + '"><span class="no">' + String(i + 1).padStart(2, "0") + "</span>" + esc(x.n[lang]) + "</button></li>"; }).join("") + "</ol>" +
        '<div class="rd-card"><div class="rd-card-h"><div><p class="rd-meta">' + L("Encounter", "遭遇战") + " " + (enc + 1) + " / " + r.enc.length + "</p><h4>" + esc(e.n[lang]) + ' <small>' + esc(other(e.n)) + '</small></h4></div><div class="rd-tags">' + chips(e.tags) + "</div></div>" +
        '<div class="rd-two"><div><b>' + L("What you do", "机制：你要做什么") + "</b><p>" + esc(e.m[lang]) + "</p></div><div><b>" + L("Why it means something", "剧情：为什么这样设计") + "</b><p>" + esc(e.s[lang]) + "</p></div></div>" +
        '<div class="rd-nav"><button type="button" data-step="-1"' + (enc === 0 ? " disabled" : "") + ">← " + L("Previous", "上一场") + '</button><button type="button" data-step="1"' + (enc === r.enc.length - 1 ? " disabled" : "") + ">" + L("Next", "下一场") + " →</button></div></div></div>";
    }
    function draw() {
      filt.innerHTML = [{ id: "all", n: { en: "All raids", zh: "全部突袭" }, c: "#e8c46a" }].concat(RAID_FACTIONS).map(function (x) {
        var n = x.id === "all" ? RAIDS.length : RAIDS.filter(function (r) { return r.fac === x.id; }).length;
        return '<button type="button" data-f="' + x.id + '" aria-pressed="' + (x.id === fac) + '" style="--c:' + x.c + '">' + esc(x.n[lang]) + " <span>" + n + "</span></button>";
      }).join("");
      rail.innerHTML = RAIDS.map(function (r) {
        if (fac !== "all" && r.fac !== fac) return "";
        return '<button type="button" class="rd-tile" data-id="' + r.id + '" aria-pressed="' + (r.id === cur) + '" style="--c:' + r.c + '"><span class="rd-img"><img loading="lazy" draggable="false" src="' + r.hero + '" alt=""></span><span class="rd-y">' + r.y + " · " + esc(FAC[r.fac].n[lang]) + '</span><span class="rd-n">' + esc(r.n[lang]) + "</span></button>";
      }).join("");
      drawPanel(); upd();
    }
    function go(id, i) { if (!byId(id)) return; cur = id; enc = i || 0; if (fac !== "all" && byId(id).fac !== fac) fac = "all"; draw(); var t = $('.rd-tile[data-id="' + id + '"]', rail); if (t) rail.scrollTo({ left: t.offsetLeft - 40, behavior: reduce ? "auto" : "smooth" }); }
    window.__goRaid = go;
    rail.addEventListener("click", function (ev) { var b = ev.target.closest("[data-id]"); if (b) { cur = b.dataset.id; enc = 0; draw(); } });
    filt.addEventListener("click", function (ev) { var b = ev.target.closest("[data-f]"); if (b) { fac = b.dataset.f; rail.scrollLeft = 0; draw(); } });
    panel.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-enc]"); if (b) { enc = +b.dataset.enc; drawPanel(); return; }
      var s = ev.target.closest("[data-step]"); if (s) { enc = Math.max(0, Math.min(byId(cur).enc.length - 1, enc + +s.dataset.step)); drawPanel(); }
    });
    wireThumbs(panel);
    renderers.push(draw);
  })();

  /* ================= raidcraft: patterns across raids ================= */
  (function raidcraft() {
    var tags = $("#rcTags"), list = $("#rcList"), desc = $("#rcDesc"), beats = $("#rcBeats"); if (!tags || !window.RAIDS) return;
    var t = "read";
    function hits(id) { var out = []; RAIDS.forEach(function (r) { r.enc.forEach(function (e, i) { if (e.tags.indexOf(id) > -1) out.push([r, e, i]); }); }); return out; }
    function draw() {
      tags.innerHTML = RAID_TAGS.map(function (x) { return '<button type="button" role="tab" data-t="' + x.id + '" aria-selected="' + (x.id === t) + '" style="--c:' + x.c + '">' + esc(x.n[lang]) + " <span>" + hits(x.id).length + "</span></button>"; }).join("");
      var T = RAID_TAGS.filter(function (x) { return x.id === t; })[0];
      desc.style.setProperty("--c", T.c); desc.textContent = T.d[lang];
      list.innerHTML = hits(t).map(function (h) {
        var r = h[0], e = h[1];
        return '<button type="button" class="rc-card" data-r="' + r.id + '" data-e="' + h[2] + '" style="--c:' + r.c + '"><span class="rc-img"><img loading="lazy" src="' + r.hero + '" alt=""></span><span class="rc-txt"><span class="rc-raid">' + esc(r.n[lang]) + " · " + r.y + "</span><b>" + esc(e.n[lang]) + "</b><span class=\"rc-s\">" + esc(e.s[lang]) + "</span></span></button>";
      }).join("");
      beats.innerHTML = RAID_BEATS.map(function (b, i) { return '<div class="rc-beat"><span class="no">' + (i + 1) + "</span><b>" + esc(b.n[lang]) + "</b><p>" + esc(b.d[lang]) + "</p></div>"; }).join("");
    }
    tags.addEventListener("click", function (ev) { var b = ev.target.closest("[data-t]"); if (b) { t = b.dataset.t; draw(); } });
    list.addEventListener("click", function (ev) { var b = ev.target.closest("[data-r]"); if (b && window.__goRaid) { window.__goRaid(b.dataset.r, +b.dataset.e); location.hash = "#raids"; } });
    renderers.push(draw);
  })();

  /* ================= menu-driven views ================= */
  (function router() {
    var menu = $("#menu"), groupsEl = $("#menuGroups"), hero = $("#top"); if (!menu || !groupsEl) return;
    var GROUPS = [
      { t: { en: "Start here", zh: "从这里开始" }, d: { en: "The question, the universe, and the tools for looking.", zh: "问题、宇宙，以及看画的工具。" }, ids: ["question", "cosmos", "lens"] },
      { t: { en: "The world", zh: "世界" }, d: { en: "Civilisations, characters and the story, told through the art.", zh: "文明、人物与故事，用美术来讲。" }, ids: ["atlas", "factions", "guardians", "cast", "lore"] },
      { t: { en: "Raids", zh: "突袭" }, d: { en: "All fifteen raids: their art concepts, and how each mechanic tells the story.", zh: "全部十五个突袭：美术概念，以及每个机制如何讲述剧情。" }, ids: ["raids", "raidcraft"] },
      { t: { en: "The art", zh: "美术" }, d: { en: "The concept art itself, and the ideas that run through it.", zh: "概念美术本身，以及贯穿其中的想法。" }, ids: ["gallery", "shape", "context", "labs", "pillars", "elements", "ost"] },
      { t: { en: "Gear & more", zh: "装备与更多" }, d: { en: "Weapons, armour, ships, emblems and icons; then open questions and references.", zh: "武器、装甲、飞船、徽章与图标；以及开放问题与参考资料。" }, ids: ["arsenal", "armour", "rides", "emblems", "talk", "glossary", "sources"] }
    ];
    var IMG = { question: "TF5", cosmos: "UV8", lens: "TF8", atlas: "UV22", factions: "UV18", guardians: "UV11", cast: "UV26", lore: "TF7", gallery: "TF1", shape: "TF15", context: "BL6", labs: "BL8", pillars: "RW3", elements: "UV15", ost: "LF11", arsenal: "UV29", raids: "https://www.bungie.net/img/destiny_content/pgcr/raid_beanstalk.jpg", raidcraft: "https://www.bungie.net/img/destiny_content/pgcr/raid_nemesis.jpg", armour: "https://www.bungie.net/common/destiny2_content/screenshots/458095282.jpg", rides: "https://www.bungie.net/common/destiny2_content/screenshots/806017499.jpg", emblems: "https://www.bungie.net/common/destiny2_content/icons/175d9dca4e2a347c671f83ab5d20e3af.jpg", talk: "TF9", glossary: "UV6", sources: "UV3" };
    var order = []; GROUPS.forEach(function (g) { order = order.concat(g.ids); });
    var views = order.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    function title(v) { var h = $("h2", v); return h ? h.innerHTML : esc(v.id); }
    function num(v) { var e = $(".eyebrow", v); var m = e && e.textContent.match(/^\s*(\d\d)/); return m ? m[1] + " · " : ""; }
    function label(v) { var e = $(".eyebrow", v); if (!e) return ""; var c = e.cloneNode(true); if (c.firstChild && c.firstChild.nodeType === 3) c.firstChild.textContent = ""; return c.innerHTML; }
    function drawMenu() {
      groupsEl.innerHTML = GROUPS.map(function (g) {
        return '<div class="m-group"><div class="m-head"><h3>' + esc(g.t[lang]) + "</h3><p>" + esc(g.d[lang]) + '</p></div><div class="m-cards">' + g.ids.map(function (id) {
          var v = document.getElementById(id); if (!v) return ""; var a = /^http/.test(IMG[id] || "") ? { img: IMG[id] } : ART_INDEX[IMG[id]];
          return '<a class="m-card" href="#' + id + '"><span class="m-img">' + (a ? '<img loading="lazy" src="' + a.img + '" alt="">' : "") + '</span><span class="m-txt"><span class="m-num">' + num(v) + label(v) + "</span><b>" + title(v) + "</b></span></a>";
        }).join("") + "</div></div>";
      }).join("");
    }
    views.forEach(function (v) {
      var p = document.createElement("nav"); p.className = "pager"; p.setAttribute("aria-label", "Pages");
      (v.querySelector(".wrap") || v).appendChild(p);
    });
    function drawPagers() {
      views.forEach(function (v, i) {
        var prev = views[i - 1], next = views[i + 1];
        v.querySelector(".pager").innerHTML = (prev ? '<a class="pg-prev" href="#' + prev.id + '"><small>← ' + L("Previous", "上一节") + "</small>" + title(prev) + "</a>" : "<span></span>") +
          '<a class="pg-menu" href="#menu">☰ ' + L("Contents", "目录") + "</a>" +
          (next ? '<a class="pg-next" href="#' + next.id + '"><small>' + L("Next", "下一节") + " →</small>" + title(next) + "</a>" : "<span></span>");
      });
    }
    var curView = null;
    function show() {
      var h = decodeURIComponent(location.hash.slice(1)), t = h && document.getElementById(h);
      var view = t ? (views.indexOf(t) >= 0 ? t : (t.closest && t.closest("section[id]"))) : null;
      if (view && views.indexOf(view) < 0) view = null;
      root.classList.add("routed");
      hero.hidden = !!view; menu.hidden = !!view;
      views.forEach(function (v) { v.hidden = v !== view; });
      curView = view;
      if (view) {
        view.querySelectorAll(".reveal").forEach(function (e) { e.classList.add("in"); });
        if (t && t !== view) setTimeout(function () { t.scrollIntoView(); }, 30); else window.scrollTo(0, 0);
      } else if (h === "menu") { setTimeout(function () { menu.scrollIntoView(); }, 30); }
      else window.scrollTo(0, 0);
      document.querySelectorAll(".nav-links a").forEach(function (a) { a.classList.toggle("active", !!view && a.getAttribute("href") === "#" + view.id); });
      $(".nav").classList.remove("open");
      window.dispatchEvent(new Event("resize"));
    }
    window.__viewStep = function (d) {
      var i = curView ? views.indexOf(curView) : -1, n = Math.max(-1, Math.min(views.length - 1, i + d));
      location.hash = n < 0 ? "#menu" : "#" + views[n].id;
    };
    window.addEventListener("hashchange", show);
    var mb = $("#menuBtn");
    if (mb) mb.addEventListener("click", function () { var n = $(".nav"); n.classList.toggle("open"); mb.setAttribute("aria-expanded", String(n.classList.contains("open"))); });
    renderers.push(drawMenu, drawPagers);
    show();
  })();

  setLang(lang);
})();
