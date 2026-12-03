/* M&M's v52 — paket ekstra: stiker SVG, ilustrasi karakter, suara & musik, mode offline, cerita bercabang.
   Semua gambar dibuat lewat kode (vektor orisinal) dan semua suara disintesis (tanpa file audio). */
(function () {
  "use strict";
  var MMX = window.MMX = window.MMX || {};
  function T(ja, id, en) { try { if (window.mmT) return window.mmT(ja, id, en); } catch (e) {} return id; }
  function $(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* =============== 1. ILUSTRASI KARAKTER (SVG) =============== */
  var CHARS = {
    mimi: { n: "Mimi", c: "#ff8fb1", d: "#e0668f", l: "#ffd3e0" },
    momo: { n: "Momo", c: "#7db7ff", d: "#4f8fe0", l: "#cfe5ff" },
    kiko: { n: "Kiko", c: "#ffd45e", d: "#e8a92a", l: "#fff0b8" }
  };
  var EXPR = [
    ["happy", "Senang", "Yey!"], ["laugh", "Tertawa", "Wkwk"], ["cry", "Menangis", "Huhu"], ["love", "Sayang", "Suki"],
    ["sleepy", "Ngantuk", "Zzz"], ["angry", "Marah", "Grr"], ["surprised", "Kaget", "Eh?!"], ["shy", "Malu", "Malu…"],
    ["thinking", "Berpikir", "Hmm"], ["cool", "Keren", "Keren"], ["wink", "Kedip", "Hehe"], ["sad", "Sedih", "Yah…"]
  ];
  var OUTFITS = [["none", "Polos"], ["ribbon", "Pita"], ["beret", "Baret"], ["glasses", "Kacamata"], ["scarf", "Syal"], ["crown", "Mahkota"], ["phones", "Headphone"], ["sprout", "Tunas"]];
  var INK = "#3a2a44";
  function eye(cx, cy) { return '<circle cx="' + cx + '" cy="' + cy + '" r="4.6" fill="' + INK + '"/><circle cx="' + (cx + 1.6) + '" cy="' + (cy - 1.8) + '" r="1.5" fill="#fff"/>'; }
  function arc(x, y, up) { return '<path d="M' + (x - 7) + ' ' + y + ' q7 ' + (up ? -9 : 9) + ' 14 0" fill="none" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>'; }
  function face(ex) {
    var L = 44, R = 76, y = 62, o = "";
    switch (ex) {
      case "happy": o = arc(L, y, 1) + arc(R, y, 1) + '<path d="M50 74 q10 13 20 0 z" fill="#8a2b45" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M54 80 q6 5 12 0" fill="#ff8aa0"/>'; break;
      case "laugh": o = '<path d="M38 56 l10 6 l-10 6 M82 56 l-10 6 l10 6" fill="none" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 72 h28 q-2 17 -14 17 q-12 0 -14 -17z" fill="#8a2b45" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M52 83 q8 6 16 0" fill="#ff8aa0"/><path d="M30 70 q-4 8 0 12 q4 -4 0 -12z M90 70 q-4 8 0 12 q4 -4 0 -12z" fill="#7fd0ff"/>'; break;
      case "cry": o = arc(L, y + 2, 0) + arc(R, y + 2, 0) + '<path d="M42 70 q-3 14 0 22 M78 70 q3 14 0 22" fill="none" stroke="#6ec6ff" stroke-width="5" stroke-linecap="round" opacity=".85"/><path d="M50 86 q10 -9 20 0" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/>'; break;
      case "love": o = heart(L, y) + heart(R, y) + '<path d="M50 74 q10 13 20 0 z" fill="#8a2b45" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>'; break;
      case "sleepy": o = '<path d="M37 62 h14 M69 62 h14" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="60" cy="77" rx="4" ry="5" fill="#8a2b45"/><circle cx="73" cy="70" r="5" fill="#bfe6ff" opacity=".9"/><text x="86" y="40" font-size="15" font-weight="800" fill="' + INK + '" font-family="sans-serif">z</text><text x="94" y="28" font-size="11" font-weight="800" fill="' + INK + '" font-family="sans-serif">z</text>'; break;
      case "angry": o = eye(L, y + 2) + eye(R, y + 2) + '<path d="M35 51 l17 6 M85 51 l-17 6" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><path d="M50 84 q10 -9 20 0" fill="none" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/><path d="M92 36 l6 -2 M96 42 l7 1 M92 30 l3 -6" stroke="#e5484d" stroke-width="3" stroke-linecap="round"/>'; break;
      case "surprised": o = '<circle cx="' + L + '" cy="' + y + '" r="8" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + R + '" cy="' + y + '" r="8" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + L + '" cy="' + y + '" r="3.2" fill="' + INK + '"/><circle cx="' + R + '" cy="' + y + '" r="3.2" fill="' + INK + '"/><ellipse cx="60" cy="81" rx="5" ry="7" fill="#8a2b45" stroke="' + INK + '" stroke-width="2.2"/><path d="M96 30 v14 M96 50 v3" stroke="#ffb020" stroke-width="4" stroke-linecap="round"/>'; break;
      case "shy": o = arc(L, y, 1) + arc(R, y, 1) + '<ellipse cx="34" cy="74" rx="8" ry="5" fill="#ff6b8b" opacity=".6"/><ellipse cx="86" cy="74" rx="8" ry="5" fill="#ff6b8b" opacity=".6"/><path d="M54 79 q6 4 12 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><path d="M92 40 q-4 8 0 11 q4 -3 0 -11z" fill="#7fd0ff"/>'; break;
      case "thinking": o = eye(L + 2, y - 1) + eye(R + 2, y - 1) + '<path d="M52 79 h14" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/><circle cx="92" cy="34" r="3" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/><circle cx="100" cy="24" r="5" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/><text x="97" y="28" font-size="9" font-weight="800" fill="' + INK + '" font-family="sans-serif">?</text>'; break;
      case "cool": o = '<rect x="33" y="54" width="22" height="14" rx="5" fill="#222"/><rect x="65" y="54" width="22" height="14" rx="5" fill="#222"/><path d="M55 59 h10" stroke="#222" stroke-width="3"/><path d="M37 57 l8 0 M69 57 l8 0" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/><path d="M50 77 q10 8 20 -2" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/>'; break;
      case "wink": o = eye(L, y) + arc(R, y, 1) + '<path d="M50 74 q10 12 20 0 z" fill="#8a2b45" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M58 80 q4 9 9 2 q-1 -3 -3 -3z" fill="#ff6b8b"/>'; break;
      default: o = eye(L, y + 1) + eye(R, y + 1) + '<path d="M35 52 l14 -4 M85 52 l-14 -4" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><path d="M50 84 q10 -9 20 0" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round"/><path d="M45 70 q-3 8 0 11 q3 -3 0 -11z" fill="#7fd0ff"/>';
    }
    return o;
  }
  function heart(cx, cy) { return '<path d="M' + cx + ' ' + (cy + 7) + ' c-12 -8 -9 -17 -3 -15 c2 1 3 3 3 4 c0 -1 1 -3 3 -4 c6 -2 9 7 -3 15z" fill="#ff3d6b"/>'; }
  function outfit(o, ch) {
    switch (o) {
      case "ribbon": return '<g transform="translate(88 28) rotate(15)"><path d="M0 0 l-14 -9 v18z M0 0 l14 -9 v18z" fill="#ff4d7a" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><circle r="4" fill="#ff93b3" stroke="' + INK + '" stroke-width="2"/></g>';
      case "beret": return '<path d="M26 38 q34 -30 70 0 q-35 8 -70 0z" fill="#c0395a" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><circle cx="60" cy="19" r="3.2" fill="#c0395a" stroke="' + INK + '" stroke-width="2"/>';
      case "glasses": return '<circle cx="44" cy="62" r="11" fill="#fff" fill-opacity=".25" stroke="' + INK + '" stroke-width="2.8"/><circle cx="76" cy="62" r="11" fill="#fff" fill-opacity=".25" stroke="' + INK + '" stroke-width="2.8"/><path d="M55 62 h10 M33 60 l-7 -4 M87 60 l7 -4" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>';
      case "scarf": return '<path d="M22 92 q38 20 76 0 l-4 12 q-34 16 -68 0z" fill="#e5484d" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M78 100 l8 18 l12 -4 l-6 -16z" fill="#c0343a" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M30 98 l4 7 M44 102 l3 7 M58 104 l1 7" stroke="#fff" stroke-width="2" opacity=".55" stroke-linecap="round"/>';
      case "crown": return '<path d="M42 30 l-4 -20 l14 10 l8 -14 l8 14 l14 -10 l-4 20z" fill="#ffd23f" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><circle cx="60" cy="22" r="2.6" fill="#e5484d"/><circle cx="46" cy="25" r="2" fill="#4ade80"/><circle cx="74" cy="25" r="2" fill="#60a5fa"/>';
      case "phones": return '<path d="M24 62 q0 -44 36 -44 q36 0 36 44" fill="none" stroke="#2d2d3a" stroke-width="6" stroke-linecap="round"/><rect x="15" y="54" width="13" height="22" rx="6" fill="#4b4b66" stroke="' + INK + '" stroke-width="2"/><rect x="92" y="54" width="13" height="22" rx="6" fill="#4b4b66" stroke="' + INK + '" stroke-width="2"/>';
      case "sprout": return '<path d="M60 30 q0 -12 0 -16" stroke="#3b9c4a" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M60 18 q-16 -12 -22 2 q14 6 22 -2z M60 18 q16 -12 22 2 q-14 6 -22 -2z" fill="#58c26a" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
      default: return "";
    }
  }
  function svg(ch, ex, out, cap, size) {
    var c = CHARS[ch] || CHARS.mimi;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 ' + (cap ? 128 : 112) + '" width="' + (size || 120) + '" class="mx-svg" role="img" aria-label="' + c.n + '">';
    s += '<ellipse cx="60" cy="104" rx="30" ry="5" fill="#000" opacity=".12"/>';
    s += '<circle cx="28" cy="36" r="14" fill="' + c.c + '" stroke="' + INK + '" stroke-width="2.6"/><circle cx="28" cy="36" r="7" fill="' + c.l + '"/>';
    s += '<circle cx="92" cy="36" r="14" fill="' + c.c + '" stroke="' + INK + '" stroke-width="2.6"/><circle cx="92" cy="36" r="7" fill="' + c.l + '"/>';
    s += '<path d="M60 26 C 96 26 106 52 104 74 C 102 96 82 102 60 102 C 38 102 18 96 16 74 C 14 52 24 26 60 26z" fill="' + c.c + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>';
    s += '<ellipse cx="60" cy="88" rx="26" ry="12" fill="#fff" opacity=".28"/><path d="M30 44 q8 -10 20 -12" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55"/>';
    s += '<ellipse cx="32" cy="72" rx="6" ry="4" fill="#ff6b8b" opacity=".35"/><ellipse cx="88" cy="72" rx="6" ry="4" fill="#ff6b8b" opacity=".35"/>';
    s += face(ex);
    s += '<path d="M44 100 v5 M76 100 v5" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>';
    s += outfit(out || "none", c);
    if (cap) s += '<text x="60" y="124" text-anchor="middle" font-size="15" font-weight="900" font-family="sans-serif" fill="#fff" stroke="' + INK + '" stroke-width="4.5" paint-order="stroke" stroke-linejoin="round">' + String(cap).replace(/[<>&]/g, "") + '</text>';
    return s + "</svg>";
  }
  MMX.art = { svg: svg, chars: CHARS, expr: EXPR, outfits: OUTFITS };

  /* ---- stiker M&M's: kode "mx:<karakter>:<ekspresi>" ---- */
  var STK = [];
  ["mimi", "momo", "kiko"].forEach(function (c) { EXPR.forEach(function (e) { STK.push("mx:" + c + ":" + e[0]); }); });
  MMX.stickers = STK;
  var cache = {};
  MMX.isSticker = function (t) { return /^mx:(mimi|momo|kiko):[a-z]+$/.test(String(t || "")); };
  MMX.stickerSvg = function (code, size) {
    var k = code + "|" + (size || 120); if (cache[k]) return cache[k];
    var p = String(code).split(":"), cap = ""; EXPR.forEach(function (e) { if (e[0] === p[2]) cap = e[2]; });
    return (cache[k] = svg(p[1], p[2], "none", cap, size));
  };
  MMX.stickerEl = function (code, size) { var d = $("span", "mx-stk"); d.innerHTML = MMX.stickerSvg(code, size || 96); d.setAttribute("data-mx", code); return d; };
  MMX.fillTray = function (host, onPick) {
    if (!host || host.querySelector(".mx-pack")) return;
    var w = $("div", "mx-pack"); w.style.cssText = "grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fill,minmax(68px,1fr));gap:4px;padding:4px 0 8px";
    var h = $("div", "mx-packt", "M&M's"); h.style.cssText = "grid-column:1/-1;font-size:12px;font-weight:800;opacity:.7;padding:2px 4px";
    host.insertBefore(h, host.firstChild); host.insertBefore(w, h.nextSibling);
    STK.forEach(function (code) {
      var b = $("button", "mx-sb"); b.type = "button"; b.setAttribute("aria-label", "Stiker " + code.split(":").slice(1).join(" "));
      b.style.cssText = "border:0;background:transparent;padding:1px;cursor:pointer;border-radius:10px;line-height:0";
      b.innerHTML = MMX.stickerSvg(code, 64); b.onclick = function () { onPick(code); }; w.appendChild(b);
    });
  };

  /* ---- latar chat bergambar ---- */
  function uri(s) { return "url(\"data:image/svg+xml," + encodeURIComponent(s) + "\")"; }
  function tile(w, h, bg, inner) { return uri('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><rect width="100%" height="100%" fill="' + bg + '"/>' + inner + "</svg>"); }
  var WALLS = {
    hearts: { n: ["ハート", "Hati", "Hearts"], v: tile(64, 64, "#ffdbe6", '<path d="M16 22c-8-5-5-12 0-11 3 1 3 4 3 4s0-3 3-4c5-1 8 6 0 11z" fill="#ff9bb8"/><path d="M48 54c-6-4-4-9 0-8 2 1 2 3 2 3s0-2 2-3c4-1 6 4 0 8z" fill="#ffb8cc"/>') },
    stars: { n: ["ほし", "Bintang", "Stars"], v: tile(70, 70, "#2b2a5c", '<path d="M18 12l2.4 5 5.4.6-4 3.7 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z" fill="#ffe27a"/><circle cx="52" cy="48" r="2" fill="#fff" opacity=".8"/><circle cx="40" cy="20" r="1.4" fill="#fff" opacity=".6"/><circle cx="12" cy="56" r="1.6" fill="#fff" opacity=".7"/>') },
    night: { n: ["よぞら", "Malam", "Night"], v: "linear-gradient(180deg,#0f1030 0%,#27285c 55%,#4a3a7a 100%)" },
    waves: { n: ["なみ", "Ombak", "Waves"], v: tile(80, 40, "#bfe6ff", '<path d="M0 20 q10 -12 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#7cc4f5" stroke-width="3"/><path d="M0 36 q10 -12 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#9bd3f8" stroke-width="2.4"/>') },
    leaves: { n: ["はっぱ", "Daun", "Leaves"], v: tile(72, 72, "#d9f2d0", '<path d="M14 20 q14 -14 28 0 q-14 14 -28 0z" fill="#a6dd95" transform="rotate(-25 28 20)"/><path d="M44 58 q10 -10 20 0 q-10 10 -20 0z" fill="#bfe8b0" transform="rotate(30 54 58)"/>') },
    dots: { n: ["みずたま", "Polkadot", "Polka dots"], v: tile(48, 48, "#fff3c4", '<circle cx="12" cy="12" r="6" fill="#ffd45e"/><circle cx="36" cy="36" r="6" fill="#ffc2d4"/>') }
  };
  MMX.walls = WALLS;
  (function () {
    var css = ":root{", sel = "";
    Object.keys(WALLS).forEach(function (k) { css += "--wall-" + k + ":" + WALLS[k].v + ";"; sel += '.phone[data-wall="' + k + '"]{--chat-bg:var(--wall-' + k + ")}"; });
    css += "}" + sel;
    css += ".mx-svg{display:block;overflow:visible}.mx-stk{display:inline-block;line-height:0}.mx-bob{animation:mxbob 1.6s ease-in-out infinite}@keyframes mxbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}";
    css += "@keyframes mxpop{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.12);opacity:1}100%{transform:scale(1)}}@keyframes mxfade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@keyframes mxfall{0%{transform:translateY(-30px) rotate(0);opacity:0}15%{opacity:1}100%{transform:translateY(520px) rotate(360deg);opacity:0}}";
    var st = document.createElement("style"); st.id = "mxCss"; st.textContent = css; document.head.appendChild(st);
  })();

  /* =============== 2. SUARA, NADA DERING, MUSIK =============== */
  var AC = null, master = null, S = {
    sfx: lsGet("mm-x-sfx", "1") !== "0", music: lsGet("mm-x-music", "0") === "1", vol: parseFloat(lsGet("mm-x-vol", "0.7")) || 0.7, ring: lsGet("mm-x-ring", "mimi"), tone: lsGet("mm-x-tone", "ding"), vib: lsGet("mm-x-vib", "1") !== "0"
  };
  function ctx() {
    try {
      if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C(); master = AC.createGain(); master.gain.value = S.vol; master.connect(AC.destination); }
      if (AC.state === "suspended") AC.resume();
    } catch (e) { return null; }
    return AC;
  }
  function mf(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function note(freq, t0, dur, vol, type, slide, dest) {
    var a = ctx(); if (!a) return;
    try {
      var o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0;
      o.type = type || "sine"; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, slide), t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + dur + 0.03);
    } catch (e) {}
  }
  var SFX = {
    tap: function () { note(660, 0, 0.06, 0.05, "triangle"); },
    send: function () { note(520, 0, 0.12, 0.07, "triangle", 860); note(880, 0.08, 0.1, 0.04, "sine"); },
    recv: function () { note(mf(79), 0, 0.2, 0.08, "sine"); note(mf(84), 0.1, 0.3, 0.07, "sine"); },
    ok: function () { [72, 76, 79].forEach(function (m, i) { note(mf(m), i * 0.07, 0.18, 0.07, "triangle"); }); },
    ng: function () { note(220, 0, 0.22, 0.07, "sawtooth", 150); note(165, 0.14, 0.3, 0.06, "sawtooth", 110); },
    coin: function () { note(988, 0, 0.08, 0.07, "square"); note(1319, 0.08, 0.3, 0.07, "square"); },
    win: function () { [72, 76, 79, 84].forEach(function (m, i) { note(mf(m), i * 0.12, 0.28, 0.08, "triangle"); }); [72, 76, 79, 84].forEach(function (m) { note(mf(m), 0.52, 0.8, 0.05, "sine"); }); },
    lose: function () { [67, 64, 62, 55].forEach(function (m, i) { note(mf(m), i * 0.18, 0.34, 0.07, "triangle"); }); },
    page: function () { note(400, 0, 0.1, 0.04, "sine", 600); },
    sticker: function () { note(mf(84), 0, 0.08, 0.06, "square"); note(mf(88), 0.07, 0.14, 0.06, "square"); }
  };
  var TONES = {
    ding: { n: "Ding", f: function () { SFX.recv(); } },
    pop: { n: "Pop", f: function () { note(420, 0, 0.09, 0.08, "sine", 900); } },
    bell: { n: "Lonceng", f: function () { note(mf(91), 0, 0.5, 0.06, "sine"); note(mf(98), 0.02, 0.45, 0.03, "sine"); } },
    marimba: { n: "Marimba", f: function () { note(mf(72), 0, 0.18, 0.09, "triangle"); note(mf(79), 0.1, 0.22, 0.08, "triangle"); } },
    knock: { n: "Ketukan", f: function () { note(140, 0, 0.08, 0.12, "sine", 70); note(140, 0.13, 0.08, 0.12, "sine", 70); } },
    off: { n: "Senyap", f: function () {} }
  };
  MMX.tones = TONES;
  MMX.msgSound = function (low) {
    try {
      if (S.tone === "custom" && devBlob.msg) { playBlob("msg", false, low ? 0.4 : 1); return; }
      var t = TONES[S.tone] || TONES.ding; t.f();
    } catch (e) {}
  };
  MMX.sfx = function (name) { if (!S.sfx) return; try { if (SFX[name]) SFX[name](); } catch (e) {} };
  MMX.sfxForce = function (name) { var o = S.sfx; S.sfx = true; MMX.sfx(name); S.sfx = o; };

  /* nada dering */
  var RINGS = {
    mimi: { n: "Mimi ceria", p: [[76, 0], [79, 0.18], [84, 0.36], [79, 0.54], [84, 0.72]], w: "triangle", len: 2.4 },
    momo: { n: "Momo lonceng", p: [[88, 0], [84, 0.25], [79, 0.5], [84, 0.9]], w: "sine", len: 2.6 },
    retro: { n: "Retro 8-bit", p: [[72, 0], [72, 0.14], [79, 0.28], [79, 0.42], [84, 0.6]], w: "square", len: 2 },
    chime: { n: "Chime lembut", p: [[84, 0], [81, 0.3], [76, 0.6]], w: "sine", len: 2.8 }
  };
  MMX.rings = RINGS;
  var ringT = null;
  function ringOnce(k, vol) { var r = RINGS[k] || RINGS.mimi; r.p.forEach(function (n) { note(mf(n[0]), n[1], 0.22, vol || 0.09, r.w); }); }
  MMX.ring = {
    start: function (low) {
      MMX.ring.stop();
      if (S.ring === "custom" && devBlob.ring && !low) { playBlob("ring", true, 1); return; }
      var r = RINGS[S.ring] || RINGS.mimi, v = low ? 0.04 : 0.1; if (!RINGS[S.ring]) { r = RINGS.mimi; }
      ringOnce(RINGS[S.ring] ? S.ring : "mimi", v); ringT = setInterval(function () { ringOnce(RINGS[S.ring] ? S.ring : "mimi", v); }, r.len * 1000);
    },
    stop: function () { if (ringT) { clearInterval(ringT); ringT = null; } stopBlob("ring"); },
    preview: function (k) { MMX.ring.stop(); if (k === "custom") { if (devBlob.ring) { playBlob("ring", false, 1); } return; } ringOnce(k, 0.1); }
  };

  /* musik latar generatif */
  var THEMES = {
    home: { bpm: 84, ch: [[48, 55, 59, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]], mel: [0, 2, 4, 2, 5, 4, 2, 0], w: "sine", lead: 72 },
    game: { bpm: 126, ch: [[48, 55, 60, 64], [43, 50, 55, 59], [45, 52, 57, 60], [41, 48, 53, 57]], mel: [4, 2, 4, 5, 7, 5, 4, 2], w: "triangle", lead: 76 },
    story: { bpm: 68, ch: [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]], mel: [2, 0, 2, 4, 2, 0, -1, 0], w: "sine", lead: 69 }
  };
  var PENT = [0, 2, 4, 7, 9, 12, 14, 16, 19];
  var mus = { theme: null, timer: null, step: 0, next: 0, gain: null };
  function musTick() {
    var a = ctx(); if (!a || !mus.theme) return;
    var th = THEMES[mus.theme], sd = 60 / th.bpm / 2;
    if (mus.next < a.currentTime) mus.next = a.currentTime + 0.05;
    while (mus.next < a.currentTime + 0.5) {
      var s = mus.step, bar = Math.floor(s / 8) % th.ch.length, ch = th.ch[bar], pos = s % 8, t0 = mus.next - a.currentTime;
      if (pos === 0) { note(mf(ch[0] - 12), t0, sd * 7, 0.07, "triangle", 0, mus.gain); }
      note(mf(ch[(pos % 4)] + 12 * (pos > 3 ? 0 : 0)), t0, sd * 1.6, 0.035, th.w, 0, mus.gain);
      if (pos % 2 === 0) { var d = th.mel[(s >> 1) % th.mel.length]; note(mf(th.lead + PENT[Math.abs(d) % PENT.length] - (d < 0 ? 12 : 0)), t0, sd * 1.9, 0.03, "sine", 0, mus.gain); }
      mus.step++; mus.next += sd;
    }
  }
  MMX.music = {
    play: function (theme) {
      if (!S.music) return; if (!THEMES[theme]) theme = "home"; if (mus.theme === theme && mus.timer) return;
      MMX.music.stop(true); var a = ctx(); if (!a) return;
      mus.theme = theme; mus.step = 0; mus.next = 0; mus.gain = a.createGain(); mus.gain.gain.value = 0.0001; mus.gain.connect(master);
      mus.gain.gain.exponentialRampToValueAtTime(1, a.currentTime + 0.8);
      mus.timer = setInterval(musTick, 150); musTick();
    },
    stop: function (quick) {
      if (mus.timer) { clearInterval(mus.timer); mus.timer = null; }
      var g = mus.gain, a = AC; mus.theme = null; mus.gain = null;
      if (g && a) { try { g.gain.cancelScheduledValues(a.currentTime); g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), a.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + (quick ? 0.15 : 0.6)); setTimeout(function () { try { g.disconnect(); } catch (e) {} }, 900); } catch (e) {} }
    },
    current: function () { return mus.theme; }
  };
  MMX.settings = S;
  function saveS() { lsSet("mm-x-sfx", S.sfx ? "1" : "0"); lsSet("mm-x-music", S.music ? "1" : "0"); lsSet("mm-x-vol", String(S.vol)); lsSet("mm-x-ring", S.ring); lsSet("mm-x-tone", S.tone); lsSet("mm-x-vib", S.vib ? "1" : "0"); }
  MMX.setMusic = function (on, theme) { S.music = !!on; saveS(); if (on) MMX.music.play(theme || "home"); else MMX.music.stop(); };
  // musik dimulai setelah sentuhan pertama (aturan browser)
  var firstTouch = function () { document.removeEventListener("pointerdown", firstTouch, true); if (S.music && !mus.timer) MMX.music.play("home"); };
  document.addEventListener("pointerdown", firstTouch, true);

  /* ---- penyimpanan perangkat (IndexedDB): nada dering/notifikasi buatan sendiri dan stiker gambar ---- */
  var devBlob = {}, devName = {}, players = {};
  var dbP = null;
  function idb() {
    if (dbP) return dbP;
    dbP = new Promise(function (ok, no) {
      try {
        var r = indexedDB.open("mm-x", 1);
        r.onupgradeneeded = function () { var d = r.result; if (!d.objectStoreNames.contains("dev")) d.createObjectStore("dev"); if (!d.objectStoreNames.contains("stk")) d.createObjectStore("stk", { keyPath: "id" }); };
        r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); };
      } catch (e) { no(e); }
    });
    return dbP;
  }
  function tx(store, mode, fn) { return idb().then(function (d) { return new Promise(function (ok, no) { var t = d.transaction(store, mode), st = t.objectStore(store), q = fn(st); t.oncomplete = function () { ok(q && q.result); }; t.onerror = t.onabort = function () { no(t.error); }; }); }); }
  function loadDev() { ["ring", "msg"].forEach(function (k) { tx("dev", "readonly", function (st) { return st.get(k); }).then(function (v) { if (v && v.blob) { devBlob[k] = v.blob; devName[k] = v.name || "audio"; } }).catch(function () {}); }); }
  function playBlob(k, loop, vol) {
    stopBlob(k); if (!devBlob[k]) return;
    try { var u = URL.createObjectURL(devBlob[k]), a = new Audio(u); a.loop = !!loop; a.volume = Math.max(0.05, Math.min(1, S.vol * (vol || 1))); a.onended = function () { try { URL.revokeObjectURL(u); } catch (e) {} }; players[k] = a; var pr = a.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
  }
  function stopBlob(k) { var a = players[k]; if (a) { try { a.pause(); a.currentTime = 0; } catch (e) {} players[k] = null; } }
  MMX.dev = {
    has: function (k) { return !!devBlob[k]; }, name: function (k) { return devName[k] || ""; },
    pick: function (k, done) {
      var inp = document.createElement("input"); inp.type = "file"; inp.accept = "audio/*"; inp.style.display = "none"; document.body.appendChild(inp);
      inp.onchange = function () {
        var f = inp.files && inp.files[0]; inp.remove(); if (!f) return;
        if (f.size > 3 * 1024 * 1024) { done && done(T("3MB以下にしてください", "File terlalu besar (maks 3 MB).", "File too large (max 3 MB)."), false); return; }
        var u = URL.createObjectURL(f), a = new Audio(); a.preload = "metadata";
        a.onloadedmetadata = function () {
          URL.revokeObjectURL(u);
          if (isFinite(a.duration) && a.duration > 60) { done && done(T("60秒以内にしてください", "Durasi terlalu panjang (maks 60 detik).", "Too long (max 60 s)."), false); return; }
          tx("dev", "readwrite", function (st) { return st.put({ blob: f, name: f.name }, k); }).then(function () { devBlob[k] = f; devName[k] = f.name; done && done(f.name, true); }).catch(function () { done && done(T("保存できません", "Gagal menyimpan.", "Could not save."), false); });
        };
        a.onerror = function () { URL.revokeObjectURL(u); done && done(T("音声ファイルではありません", "Bukan file audio yang bisa diputar.", "Not a playable audio file."), false); };
        a.src = u;
      };
      inp.click();
    },
    clear: function (k, done) { stopBlob(k); delete devBlob[k]; delete devName[k]; tx("dev", "readwrite", function (st) { return st.delete(k); }).catch(function () {}).then(function () { done && done(); }); }
  };
  loadDev();

  /* ---- panel pengaturan suara & notifikasi ---- */
  function overlay(title, build) {
    var old = document.getElementById("mxOv"); if (old) old.remove();
    var ov = $("div", "mxov"); ov.id = "mxOv";
    ov.style.cssText = "position:fixed;inset:0;z-index:9800;background:rgba(10,8,25,.55);display:flex;align-items:flex-end;justify-content:center";
    var pn = $("div", "mxpn"); pn.style.cssText = "width:100%;max-width:440px;max-height:88vh;overflow:auto;background:var(--bar,#fff);color:var(--fg,#1d2530);border-radius:20px 20px 0 0;padding:16px 16px 26px;box-sizing:border-box;font-family:var(--font,system-ui,sans-serif)";
    var hd = $("div"); hd.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:12px";
    var h = $("h2", null, title); h.style.cssText = "flex:1;margin:0;font-size:18px";
    var x = $("button", null, "✕"); x.type = "button"; x.id = "mxClose"; x.setAttribute("aria-label", "Tutup"); x.style.cssText = "border:0;background:rgba(128,128,128,.18);width:44px;height:44px;border-radius:50%;font-size:18px;cursor:pointer;color:inherit;touch-action:manipulation";
    x.onclick = function () { ov.remove(); }; hd.appendChild(h); hd.appendChild(x); pn.appendChild(hd); ov.appendChild(pn);
    ov.addEventListener("click", function (e) { if (e.target === ov) ov.remove(); });
    document.body.appendChild(ov); build(pn, ov); return pn;
  }
  function row(pn, label, ctl) { var r = $("div"); r.style.cssText = "display:flex;align-items:center;gap:10px;padding:10px 2px;border-bottom:1px solid rgba(128,128,128,.18)"; var l = $("div", null, label); l.style.flex = "1"; r.appendChild(l); r.appendChild(ctl); pn.appendChild(r); return r; }
  function toggle(on, fn) {
    var b = $("button"); b.type = "button"; b.setAttribute("role", "switch"); b.style.cssText = "border:0;width:52px;height:30px;border-radius:15px;position:relative;cursor:pointer;touch-action:manipulation;transition:background .2s";
    var k = $("i"); k.style.cssText = "position:absolute;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.3)"; b.appendChild(k);
    function paint() { b.style.background = on ? "#7a58e6" : "#9aa0ab"; k.style.left = on ? "25px" : "3px"; b.setAttribute("aria-checked", on ? "true" : "false"); }
    b.onclick = function () { on = !on; paint(); fn(on); }; paint(); return b;
  }

  function chipRow(pn, items, cur, onPick) {
    var box = $("div"); box.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px";
    items.forEach(function (it) {
      var b = $("button", null, it[1]); b.type = "button"; b.setAttribute("data-k", it[0]);
      b.style.cssText = "border:2px solid rgba(128,128,128,.3);background:transparent;color:inherit;border-radius:14px;padding:12px 6px;cursor:pointer;font-weight:700;touch-action:manipulation;min-height:44px";
      b.onclick = function () { onPick(it[0]); paint(); }; box.appendChild(b);
    });
    function paint() { var c = cur(); Array.prototype.forEach.call(box.children, function (x) { var on = x.getAttribute("data-k") === c; x.style.borderColor = on ? "#7a58e6" : "rgba(128,128,128,.3)"; x.style.background = on ? "rgba(122,88,230,.14)" : "transparent"; }); }
    paint(); pn.appendChild(box); return { paint: paint, box: box };
  }
  function devRow(pn, kind, label, selectKey, setSel, onChange) {
    var r = $("div"); r.style.cssText = "display:flex;align-items:center;gap:8px;padding:8px 2px 12px;flex-wrap:wrap";
    var pick = $("button", null, "📂 " + label); pick.type = "button"; pick.setAttribute("data-dev", kind);
    pick.style.cssText = "border:2px dashed #7a58e6;background:transparent;color:inherit;border-radius:14px;padding:11px 14px;cursor:pointer;font-weight:700;min-height:44px;touch-action:manipulation";
    var nm = $("span"); nm.style.cssText = "flex:1;font-size:12.5px;opacity:.75;word-break:break-all;min-width:90px";
    var del = $("button", null, "🗑"); del.type = "button"; del.setAttribute("aria-label", "Hapus"); del.style.cssText = "border:0;background:rgba(128,128,128,.2);color:inherit;border-radius:50%;width:44px;height:44px;cursor:pointer;font-size:17px";
    function paint() { var has = MMX.dev.has(kind); nm.textContent = has ? MMX.dev.name(kind) : T("未設定", "Belum ada file dipilih", "No file chosen"); del.hidden = !has; }
    pick.onclick = function () { MMX.dev.pick(kind, function (msg, good) { if (good) { setSel("custom"); onChange(); if (kind === "ring") MMX.ring.preview("custom"); else MMX.msgSound(); } else { nm.textContent = msg; return; } paint(); }); };
    del.onclick = function () { MMX.dev.clear(kind, function () { if (S[selectKey] === "custom") setSel(selectKey === "ring" ? "mimi" : "ding"); onChange(); paint(); }); };
    r.appendChild(pick); r.appendChild(del); r.appendChild(nm); pn.appendChild(r); paint(); return r;
  }
  function notifState() {
    if (!("Notification" in window)) return ["x", T("このブラウザは非対応", "Peramban ini tidak mendukung notifikasi", "Not supported in this browser")];
    if (Notification.permission === "granted") return ["on", T("オン", "Aktif", "On")];
    if (Notification.permission === "denied") return ["no", T("ブロック中(ブラウザ設定で許可)", "Diblokir — izinkan lewat pengaturan situs/browser", "Blocked — allow in browser site settings")];
    return ["off", T("未設定", "Belum diaktifkan", "Not enabled")];
  }
  MMX.openAudio = function () {
    overlay("🔊 " + T("サウンドと通知", "Suara & notifikasi", "Sound & notifications"), function (pn) {
      function H(t) { var h = $("div", null, t); h.style.cssText = "font-weight:800;margin:16px 2px 6px"; pn.appendChild(h); }
      row(pn, T("効果音", "Efek suara", "Sound effects"), toggle(S.sfx, function (v) { S.sfx = v; saveS(); if (v) MMX.sfx("ok"); }));
      row(pn, T("BGM", "Musik latar", "Background music"), toggle(S.music, function (v) { MMX.setMusic(v, "home"); }));
      var vr = $("input"); vr.type = "range"; vr.min = "10"; vr.max = "100"; vr.value = String(Math.round(S.vol * 100)); vr.style.cssText = "width:150px;height:32px;accent-color:#7a58e6"; vr.id = "mxVol";
      vr.oninput = function () { S.vol = vr.value / 100; if (master) master.gain.value = S.vol; saveS(); }; vr.onchange = function () { MMX.sfxForce("tap"); };
      row(pn, T("音量", "Volume", "Volume"), vr);

      H("🔔 " + T("メッセージ通知", "Notifikasi pesan", "Message notifications"));
      var st = notifState(), stEl = $("div", null, st[1]); stEl.id = "mxNotifState"; stEl.style.cssText = "font-size:13px;opacity:.85;padding:0 2px 8px";
      pn.appendChild(stEl);
      var bw = $("div"); bw.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;padding-bottom:6px";
      function pbtn(t, fn, id) { var b = $("button", null, t); b.type = "button"; if (id) b.id = id; b.style.cssText = "border:0;border-radius:20px;padding:11px 16px;font-weight:800;cursor:pointer;background:#7a58e6;color:#fff;min-height:44px;touch-action:manipulation"; b.onclick = fn; bw.appendChild(b); return b; }
      var en = pbtn("🔔 " + T("通知をオンにする", "Aktifkan notifikasi", "Enable notifications"), function () {
        var done = function () { var s2 = notifState(); stEl.textContent = s2[1]; en.hidden = s2[0] === "on" || s2[0] === "x" || s2[0] === "no"; };
        try { if (window.mmFriends && window.mmFriends.enablePush) { window.mmFriends.enablePush().then(done, done); } else if ("Notification" in window) { Notification.requestPermission().then(done, done); } } catch (e) { done(); }
      }, "mxEnablePush"); en.hidden = st[0] === "on" || st[0] === "x" || st[0] === "no";
      pbtn("🧪 " + T("テスト通知", "Tes notifikasi", "Test notification"), function () {
        MMX.msgSound();
        try { if (navigator.vibrate && S.vib) navigator.vibrate(150); } catch (e) {}
        try {
          if ("Notification" in window && Notification.permission === "granted") {
            var o = { body: T("これはテスト通知です", "Ini notifikasi percobaan dari M&M's", "This is a test from M&M's"), icon: "icon-192.png", tag: "mx-test", silent: false };
            if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.showNotification("M&M's", o); else new Notification("M&M's", o); }); else new Notification("M&M's", o);
          }
        } catch (e) {}
      }, "mxTestNotif");
      pn.appendChild(bw);
      row(pn, T("バイブレーション", "Getar saat pesan masuk", "Vibrate on new message"), toggle(S.vib, function (v) { S.vib = v; saveS(); if (v) { try { navigator.vibrate && navigator.vibrate(120); } catch (e) {} } }));

      H("🎵 " + T("メッセージ音", "Nada pesan masuk", "Message tone"));
      var tones = Object.keys(TONES).map(function (k) { return [k, TONES[k].n]; });
      var tr = chipRow(pn, tones.concat([["custom", "📂 " + T("端末から", "Dari perangkat", "From device")]]), function () { return S.tone; }, function (k) { if (k === "custom" && !MMX.dev.has("msg")) { MMX.dev.pick("msg", function (m, good) { if (good) { S.tone = "custom"; saveS(); tr.paint(); MMX.msgSound(); } }); return; } S.tone = k; saveS(); MMX.msgSound(); });
      devRow(pn, "msg", T("端末から音を選ぶ", "Pilih file dari perangkat", "Choose file from device"), "tone", function (v) { S.tone = v; saveS(); tr.paint(); }, function () { tr.paint(); });

      H("📞 " + T("着信音", "Nada dering panggilan", "Ringtone"));
      var rr = chipRow(pn, Object.keys(RINGS).map(function (k) { return [k, RINGS[k].n]; }).concat([["custom", "📂 " + T("端末から", "Dari perangkat", "From device")]]), function () { return S.ring; }, function (k) { if (k === "custom" && !MMX.dev.has("ring")) { MMX.dev.pick("ring", function (m, good) { if (good) { S.ring = "custom"; saveS(); rr.paint(); MMX.ring.preview("custom"); } }); return; } S.ring = k; saveS(); MMX.ring.preview(k); });
      devRow(pn, "ring", T("端末から着信音を選ぶ", "Pilih file dari perangkat", "Choose file from device"), "ring", function (v) { S.ring = v; saveS(); rr.paint(); }, function () { rr.paint(); });
      var stop = $("button", null, "⏹ " + T("停止", "Hentikan suara tes", "Stop preview")); stop.type = "button"; stop.style.cssText = "border:0;background:rgba(128,128,128,.2);color:inherit;border-radius:18px;padding:10px 14px;cursor:pointer;min-height:44px"; stop.onclick = function () { MMX.ring.stop(); stopBlob("msg"); }; pn.appendChild(stop);

      var t = $("div", null, T("アプリを閉じている間の通知音はスマホ側の設定(設定 → アプリ → 通知)に従います。選んだ音はアプリを開いている間に鳴ります。", "Saat aplikasi tertutup, bunyi notifikasi mengikuti pengaturan HP (Pengaturan → Aplikasi → Chrome atau M&M's → Notifikasi). Nada pilihanmu di sini berbunyi saat aplikasi terbuka dan saat panggilan masuk.", "While the app is closed, notification sound follows your phone's settings. Your chosen tones play while the app is open and for incoming calls.")); t.style.cssText = "font-size:12px;opacity:.65;margin-top:14px;line-height:1.5"; pn.appendChild(t);
    });
  };

  /* =============== 3. STUDIO KARAKTER =============== */
  MMX.openStudio = function () {
    var st = { c: "mimi", e: "happy", o: "none" };
    overlay("🎨 " + T("キャラスタジオ", "Studio karakter", "Character studio"), function (pn, ov) {
      var pv = $("div"); pv.style.cssText = "display:flex;justify-content:center;padding:6px 0 10px;background:rgba(128,128,128,.1);border-radius:18px";
      var box = $("div", "mx-bob"); pv.appendChild(box); pn.appendChild(pv);
      function paint() { box.innerHTML = svg(st.c, st.e, st.o, "", 170); }
      function group(title, items, key, label) {
        var h = $("div", null, title); h.style.cssText = "font-weight:800;margin:12px 2px 6px"; pn.appendChild(h);
        var w = $("div"); w.style.cssText = "display:flex;flex-wrap:wrap;gap:6px";
        items.forEach(function (it) {
          var b = $("button", null, label(it)); b.type = "button"; b.setAttribute("data-" + key, (Array.isArray(it) ? it[0] : it));
          function sync() { var sel = st[key] === ((Array.isArray(it) ? it[0] : it)); b.style.cssText = "border:2px solid " + (sel ? "#7a58e6" : "rgba(128,128,128,.3)") + ";background:" + (sel ? "rgba(122,88,230,.16)" : "transparent") + ";color:inherit;border-radius:18px;padding:8px 12px;cursor:pointer;font-size:14px;touch-action:manipulation;min-height:40px"; }
          sync(); b.onclick = function () { st[key] = (Array.isArray(it) ? it[0] : it); Array.prototype.forEach.call(w.children, function (c) { c.style.borderColor = c.getAttribute("data-" + key) === st[key] ? "#7a58e6" : "rgba(128,128,128,.3)"; c.style.background = c.getAttribute("data-" + key) === st[key] ? "rgba(122,88,230,.16)" : "transparent"; }); paint(); MMX.sfx("tap"); };
          w.appendChild(b);
        }); pn.appendChild(w);
      }
      group(T("キャラ", "Karakter", "Character"), Object.keys(CHARS), "c", function (k) { return CHARS[k].n; });
      group(T("表情", "Ekspresi", "Expression"), EXPR, "e", function (e) { return e[1]; });
      group(T("コーデ", "Pakaian", "Outfit"), OUTFITS, "o", function (o) { return o[1]; });
      paint();
      var acts = $("div"); acts.style.cssText = "display:flex;flex-direction:column;gap:8px;margin-top:16px";
      function btn(t, fn, pri) { var b = $("button", null, t); b.type = "button"; b.style.cssText = "border:0;border-radius:22px;padding:13px;font-size:15px;font-weight:800;cursor:pointer;touch-action:manipulation;" + (pri ? "background:#7a58e6;color:#fff" : "background:rgba(128,128,128,.2);color:inherit"); b.onclick = fn; acts.appendChild(b); return b; }
      btn("🖼️ " + T("プロフィール写真にする", "Pakai sebagai foto profil", "Use as profile photo"), function () {
        toPhoto(svg(st.c, st.e, st.o, "", 256), function (d) { if (d && window.mmSetPhoto) { window.mmSetPhoto(d); ov.remove(); } else alert("Gagal membuat foto."); });
      }, true);
      btn("🐾 " + T("マイステッカーを作る", "Buat stiker gambarku sendiri", "Make my own stickers"), function () { MMX.openMine(); });
      var wt = $("div", null, "🌄 " + T("チャット背景", "Latar chat bergambar", "Chat backgrounds")); wt.style.cssText = "font-weight:800;margin:16px 2px 6px"; pn.appendChild(wt);
      var ww = $("div"); ww.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:8px"; pn.appendChild(ww);
      Object.keys(WALLS).forEach(function (k) {
        var b = $("button"); b.type = "button"; b.setAttribute("data-wall", k); b.setAttribute("aria-label", WALLS[k].n[1]);
        b.style.cssText = "border:2px solid rgba(128,128,128,.3);border-radius:14px;height:64px;cursor:pointer;background:" + WALLS[k].v + ";color:#222;font-weight:800;font-size:12px;display:flex;align-items:flex-end;justify-content:center;padding:4px;touch-action:manipulation";
        b.textContent = T(WALLS[k].n[0], WALLS[k].n[1], WALLS[k].n[2]);
        b.onclick = function () { if (window.mmSetWall) { window.mmSetWall(k); MMX.sfx("ok"); } }; ww.appendChild(b);
      });
      pn.appendChild(acts);
    });
  };
  function toPhoto(svgStr, cb) {
    try {
      var img = new Image(), url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr);
      img.onload = function () {
        var c = document.createElement("canvas"); c.width = c.height = 256; var g = c.getContext("2d");
        g.fillStyle = "#fff6e6"; g.fillRect(0, 0, 256, 256); g.drawImage(img, 0, 0, 256, 256);
        var d = c.toDataURL("image/jpeg", 0.82); cb(d.length <= 29500 ? d : c.toDataURL("image/jpeg", 0.6));
      };
      img.onerror = function () { cb(null); }; img.src = url;
    } catch (e) { cb(null); }
  }

  /* =============== 4. ANIMASI HADIAH =============== */
  MMX.celebrate = function (host, good) {
    try {
      host = host || document.body; var w = $("div"); w.style.cssText = "position:absolute;left:0;right:0;bottom:70px;display:flex;justify-content:center;pointer-events:none;z-index:50;animation:mxpop .5s ease-out both";
      w.innerHTML = svg(good ? (Math.random() < 0.5 ? "mimi" : "kiko") : "momo", good ? (Math.random() < 0.5 ? "laugh" : "love") : "sad", good ? "crown" : "none", good ? "Hebat!" : "Semangat!", 110);
      w.firstChild.classList.add("mx-bob"); host.appendChild(w); setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 2600);
      MMX.sfx(good ? "win" : "lose");
    } catch (e) {}
  };
  MMX.rain = function (host, codes) {
    try {
      host = host || document.body; var w = $("div"); w.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:60";
      for (var i = 0; i < 12; i++) { var s = $("span"); s.style.cssText = "position:absolute;top:0;left:" + (Math.random() * 90) + "%;animation:mxfall " + (1.8 + Math.random() * 1.4) + "s linear " + (Math.random() * 0.6) + "s both;width:44px"; s.innerHTML = MMX.stickerSvg(codes[i % codes.length], 44); w.appendChild(s); }
      host.appendChild(w); setTimeout(function () { if (w.parentNode) w.parentNode.removeChild(w); }, 3600);
    } catch (e) {}
  };

  /* =============== 5. MODE OFFLINE =============== */
  var banner = null;
  function netPaint() {
    var off = navigator.onLine === false; document.documentElement.setAttribute("data-offline", off ? "1" : "0");
    if (off && !banner) {
      banner = $("div", "mx-off", "📴 " + T("オフライン:保存したコンテンツを表示中", "Mode offline — menampilkan konten tersimpan", "Offline — showing saved content"));
      banner.setAttribute("role", "status"); banner.style.cssText = "position:fixed;top:0;left:50%;transform:translateX(-50%);max-width:440px;width:100%;box-sizing:border-box;z-index:9700;background:#3a3550;color:#fff;font-size:12.5px;text-align:center;padding:5px 10px;font-family:var(--font,system-ui,sans-serif)";
      document.body.appendChild(banner);
    } else if (!off && banner) { banner.remove(); banner = null; try { if (window.mmOnline) window.mmOnline(); } catch (e) {} }
  }
  window.addEventListener("offline", netPaint); window.addEventListener("online", netPaint);
  if (document.body) netPaint(); else document.addEventListener("DOMContentLoaded", netPaint);

  var SAVED_KEY = "mm-saved-arts";
  MMX.savedArts = function () { try { var a = JSON.parse(lsGet(SAVED_KEY, "[]")); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  MMX.saveArt = function (a, on) {
    try {
      var l = MMX.savedArts().filter(function (x) { return x.id !== a.id; });
      if (on) { l.unshift(JSON.parse(JSON.stringify(a))); l = l.slice(0, 60); }
      lsSet(SAVED_KEY, JSON.stringify(l));
    } catch (e) {}
  };

  /* =============== 6. CERITA BERCABANG: "Roti Tengah Malam" =============== */
  var SKEY = "mm-x-story", EKEY = "mm-x-endings";
  /* bg: rain, shop, kitchen, street, night, dawn · who: [karakter, ekspresi, pakaian] · fx: t=kepercayaan k=keberanian m=manis */
  var N = {
    s1: { bg: "rain", who: [["mimi", "happy", "ribbon"]], t: "Hujan deras mengguyur Hirakata. Kamu mendorong pintu kaca sebuah toko kecil bertulis \"Roti Tengah Malam\". Lonceng pintu berdenting, dan aroma mentega hangat langsung menyambutmu.", n: "s2" },
    s2: { bg: "shop", who: [["mimi", "happy", "ribbon"]], t: "\"Kamu yang baru itu, ya! Aku Mimi. Toko ini cuma buka saat orang lain tidur, jadi jangan kaget kalau pelanggannya agak… unik.\"", c: [{ t: "\"Selamat malam! Saya siap kerja keras!\"", to: "s3", fx: { k: 1 } }, { t: "\"Maaf basah kuyup… boleh pinjam handuk?\"", to: "s3", fx: { t: 1 } }, { t: "Diam-diam melihat rak roti yang berkilau", to: "s3", fx: { m: 1 } }] },
    s3: { bg: "kitchen", who: [["mimi", "wink", "ribbon"], ["momo", "shy", "none"]], t: "Di dapur, seorang anak pendiam sedang mengaduk adonan. \"Itu Momo, tukang roti kita,\" bisik Mimi. Momo hanya mengangguk tanpa menoleh, telinganya merah.", n: "s4" },
    s4: { bg: "kitchen", who: [["momo", "thinking", "none"]], t: "Mimi menyodorkan dua tugas. Oven besar butuh orang yang tidak takut panas, sedangkan meja kasir butuh orang yang ramah. Mana yang kamu ambil?", c: [{ t: "Jaga oven bersama Momo", to: "s5a", fx: { k: 1 } }, { t: "Jaga kasir bersama Mimi", to: "s5b", fx: { t: 1 } }] },
    s5a: { bg: "kitchen", who: [["momo", "surprised", "none"]], t: "Panasnya menyengat! Roti pertama hampir gosong, tapi Momo sigap menarik loyang. \"…Terima kasih sudah tidak lari,\" gumamnya pelan. Itu kalimat terpanjang darinya malam ini.", n: "s6", fx: { t: 1 } },
    s5b: { bg: "shop", who: [["mimi", "laugh", "ribbon"]], t: "Mimi mengajarimu cara membungkus roti sambil bercanda tanpa henti. Kamu tertawa untuk pertama kalinya malam itu, dan kasir terasa seperti rumah.", n: "s6", fx: { m: 1 } },
    s6: { bg: "shop", who: [["mimi", "surprised", "ribbon"]], t: "Lonceng berdenting lagi. Tengah malam tepat. Seorang pelanggan berjubah hujan berdiri di ambang pintu, wajahnya tertutup tudung. \"Aku mau roti yang tidak ada di menu,\" katanya.", n: "s7" },
    s7: { bg: "shop", who: [["mimi", "thinking", "ribbon"], ["momo", "shy", "none"]], t: "Mimi dan Momo saling pandang. Momo menunduk, seolah tahu sesuatu. Pelanggan itu menunggu dengan sabar, air menetes dari jubahnya.", c: [{ t: "\"Maaf, kami hanya menjual yang ada di menu.\"", to: "s8a", fx: { k: 1 } }, { t: "\"Roti seperti apa yang Anda cari?\"", to: "s8b", fx: { t: 1 } }, { t: "Tanya Momo pelan, \"Kamu tahu sesuatu, kan?\"", to: "s8c", fx: { t: 1, k: 1 } }] },
    s8a: { bg: "shop", who: [["mimi", "happy", "ribbon"]], t: "Pelanggan itu tersenyum tipis. \"Jawaban yang jujur. Aku akan kembali besok.\" Setelah pintu menutup, Mimi mengacungkan jempol padamu. \"Tegas, tapi sopan. Suka!\"", n: "s9", fx: { m: 1 } },
    s8b: { bg: "shop", who: [["momo", "surprised", "none"]], t: "\"Roti yang rasanya seperti hujan di sore hari,\" jawabnya lirih. Wajah Momo seketika pucat. \"Itu… resep nenekku,\" bisiknya. Kamu menangkap bahwa ada cerita di balik toko ini.", n: "s9", fx: { t: 1 } },
    s8c: { bg: "kitchen", who: [["momo", "shy", "none"]], t: "Momo menarik lengan bajumu ke dapur dan mengeluarkan buku resep tua dari laci rahasia. \"Jangan bilang Mimi dulu,\" bisiknya. Kamu dan dia kini punya rahasia bersama.", n: "s9", fx: { t: 1 }, flag: "book" },
    s9: { bg: "night", who: [["mimi", "sleepy", "ribbon"]], t: "Jam menunjukkan pukul dua. Pelanggan datang dan pergi. Di sela waktu kosong, Mimi bersandar di meja kasir. \"Kalian pernah merasa… toko ini terlalu sepi?\" tanyanya sambil tersenyum letih.", c: [{ t: "\"Sepi itu bagus. Kita bisa bikin roti dengan tenang.\"", to: "s10", fx: { k: 1 } }, { t: "\"Kalau begitu kita bikin ramai bareng-bareng!\"", to: "s10", fx: { m: 1, t: 1 } }] },
    s10: { bg: "kitchen", who: [["momo", "sad", "none"]], t: "Momo akhirnya bicara. Resep \"Roti Hujan\" adalah peninggalan neneknya, dan ia tidak pernah berani membuatnya. \"Aku takut gagal, lalu kenangan itu rusak,\" katanya.", c: [{ t: "\"Ayo buat sekarang. Aku temani sampai matang.\"", to: "s11a", fx: { k: 1, t: 1 } }, { t: "\"Kita mulai dengan versi kecil dulu, ya.\"", to: "s11b", fx: { m: 1 } }, { t: "\"Kita minta pendapat Mimi dulu.\"", to: "s11c", fx: { t: 2 } }] },
    s11a: { bg: "kitchen", who: [["momo", "happy", "none"]], t: "Kalian menguleni adonan bersama. Tangan Momo gemetar di awal, lalu mantap. Aroma kayu manis dan hujan memenuhi dapur.", n: "s12" },
    s11b: { bg: "kitchen", who: [["momo", "wink", "none"]], t: "Satu loyang mungil masuk oven. Momo tertawa kecil melihatmu menghias roti dengan gula halus berbentuk tetesan air.", n: "s12" },
    s11c: { bg: "shop", who: [["mimi", "love", "ribbon"], ["momo", "shy", "none"]], t: "Mimi mendengarkan sampai habis, lalu memeluk Momo erat. \"Kenapa baru bilang sekarang? Aku akan menemani kalian berdua!\" Momo menangis sedikit, tapi tersenyum.", n: "s12" },
    s12: { bg: "night", who: [["mimi", "surprised", "ribbon"], ["momo", "surprised", "none"]], t: "Tiba-tiba listrik padam! Lampu mati, oven berhenti berdengung, dan adonan Roti Hujan masih setengah matang. Di luar, petir menyambar dan hujan makin deras.", n: "s13" },
    s13: { bg: "night", who: [["momo", "sad", "none"]], t: "\"Kalau adonan dingin, rotinya gagal,\" cemas Momo. Mimi mencari senter. Kamu harus memutuskan sesuatu dengan cepat.", c: [{ t: "Nyalakan tungku arang tua di belakang toko", to: "s14a", fx: { k: 2 } }, { t: "Ajak semua menghangatkan adonan dengan tubuh dan selimut", to: "s14b", fx: { t: 1, m: 1 } }, { t: "Telepon pelanggan misterius tadi untuk minta bantuan", to: "s14c", fx: { t: 1 }, need: "book" }] },
    s14a: { bg: "kitchen", who: [["mimi", "cool", "none"]], t: "Tungku arang menyala dengan api kecil yang hangat. Keringat bercucuran, tapi adonan terselamatkan. Mimi bersorak, \"Kamu keren banget malam ini!\"", n: "s15" },
    s14b: { bg: "kitchen", who: [["mimi", "laugh", "ribbon"], ["momo", "laugh", "none"]], t: "Kalian bertiga berdesakan dengan selimut mengelilingi adonan, tertawa sambil bergemetar. Entah kenapa, kegagalan terasa menyenangkan kalau dilakukan bersama.", n: "s15" },
    s14c: { bg: "street", who: [["kiko", "cool", "sprout"]], t: "Pelanggan berjubah itu muncul dalam semenit. Tudungnya terbuka: seorang tukang roti tua bernama Kiko, sahabat nenek Momo. \"Aku sudah lama menunggu seseorang membuat roti itu lagi,\" katanya sambil membawa tungku gas portabel.", n: "s15", fx: { t: 1 } },
    s15: { bg: "dawn", who: [["mimi", "happy", "ribbon"], ["momo", "happy", "none"]], t: "Fajar mulai tiba. Hujan reda, lampu kembali menyala, dan Roti Hujan keluar dari oven dengan warna keemasan. Semua menahan napas ketika Momo menggigit potongan pertama.", n: "end" },
    end: { branch: true }
  };
  var ENDS = {
    e1: { icon: "🥖", title: "Roti Pertama", bg: "dawn", who: [["momo", "love", "none"], ["mimi", "love", "ribbon"]], t: "\"Rasanya… persis seperti kenangan,\" kata Momo sambil menangis bahagia. Toko \"Roti Tengah Malam\" akhirnya punya menu baru, dan kamu punya dua sahabat. Kepercayaan dan keberanianmu malam itu menjadi resep terbaik. TAMAT." },
    e2: { icon: "🍯", title: "Pagi yang Manis", bg: "shop", who: [["mimi", "laugh", "ribbon"], ["kiko", "happy", "sprout"]], t: "Kamu membuat suasana toko begitu hangat sampai pelanggan pagi pun mampir. Antrean memanjang, Mimi kewalahan tapi tertawa lebar, dan Roti Hujan jadi roti favorit seisi kota. TAMAT." },
    e3: { icon: "🚪", title: "Pintu yang Tertutup", bg: "rain", who: [["momo", "sad", "none"]], t: "Roti itu matang, tapi kamu merasa belum cukup mengenal mereka. Pagi tiba, kamu pamit pelan-pelan. Lonceng pintu berdenting sekali lagi. Mungkin lain kali kamu akan lebih berani membuka hati. TAMAT." },
    e4: { icon: "🌙", title: "Rahasia Tengah Malam", bg: "night", who: [["kiko", "wink", "sprout"], ["momo", "shy", "none"]], t: "Buku resep rahasia mengungkap halaman terakhir: \"Roti Hujan hanya akan matang sempurna bila dibuat oleh tiga orang yang saling percaya.\" Kamu, Momo, dan Kiko tersenyum. Toko ini ternyata menyimpan lebih banyak rahasia, dan kamu kini menjadi bagian darinya. TAMAT." }
  };
  function pickEnd(s) {
    if (s.book && s.t >= 4 && s.k >= 3) return "e4";
    if (s.t >= 4 && s.k >= 3) return "e1";
    if (s.m >= 3 && s.t >= 2) return "e2";
    if (s.t >= 3) return "e1";
    return "e3";
  }
  function scene(bg, who) {
    var skies = { rain: ["#46557a", "#2b3452"], shop: ["#ffe3b8", "#f6b98a"], kitchen: ["#ffd9a8", "#e59a6a"], street: ["#37486b", "#1d2542"], night: ["#1c1b3d", "#3a2f63"], dawn: ["#ffd6a8", "#ff9fb8"] }, c = skies[bg] || skies.shop;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" class="mx-scene" width="100%" height="100%"><defs><linearGradient id="mxsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs><rect width="360" height="200" fill="url(#mxsg)"/>';
    if (bg === "rain" || bg === "street") { s += '<g fill="#233"><rect x="20" y="60" width="50" height="140"/><rect x="85" y="40" width="40" height="160"/><rect x="250" y="70" width="60" height="130"/><rect x="320" y="50" width="40" height="150"/></g><g fill="#ffd978" opacity=".85"><rect x="30" y="80" width="8" height="8"/><rect x="50" y="110" width="8" height="8"/><rect x="95" y="70" width="8" height="8"/><rect x="265" y="100" width="8" height="8"/></g>'; for (var i = 0; i < 26; i++) s += '<line x1="' + (i * 14 + 5) + '" y1="' + ((i * 37) % 120) + '" x2="' + (i * 14) + '" y2="' + (((i * 37) % 120) + 22) + '" stroke="#bcd" stroke-width="1.4" opacity=".5"><animate attributeName="y1" from="-20" to="200" dur="' + (0.7 + (i % 5) * 0.12) + 's" repeatCount="indefinite"/><animate attributeName="y2" from="2" to="222" dur="' + (0.7 + (i % 5) * 0.12) + 's" repeatCount="indefinite"/></line>'; }
    if (bg === "shop") s += '<rect y="140" width="360" height="60" fill="#c98a5a"/><rect x="30" y="70" width="110" height="70" rx="6" fill="#fff4de" stroke="#9a6a3c" stroke-width="3"/><circle cx="58" cy="100" r="12" fill="#e8b061"/><circle cx="92" cy="102" r="12" fill="#d89a4e"/><circle cx="122" cy="100" r="10" fill="#e8b061"/><rect x="250" y="60" width="80" height="80" rx="6" fill="#9ed0e8" opacity=".7" stroke="#7a5a3a" stroke-width="4"/><text x="290" y="108" text-anchor="middle" font-size="20" font-family="sans-serif" fill="#7a5a3a" font-weight="800">OPEN</text>';
    if (bg === "kitchen") s += '<rect y="150" width="360" height="50" fill="#a86a44"/><rect x="230" y="70" width="110" height="80" rx="8" fill="#555" stroke="#333" stroke-width="3"/><rect x="245" y="90" width="80" height="48" rx="6" fill="#ff9a3c" opacity=".85"><animate attributeName="opacity" values=".6;1;.6" dur="2s" repeatCount="indefinite"/></rect><rect x="20" y="60" width="100" height="14" fill="#7a4a2c"/><circle cx="50" cy="52" r="10" fill="#fff"/><circle cx="80" cy="52" r="10" fill="#ffe9b0"/>';
    if (bg === "night") { s += '<circle cx="290" cy="46" r="20" fill="#fff6c8"/><rect y="150" width="360" height="50" fill="#1a1530"/>'; for (var j = 0; j < 20; j++) s += '<circle cx="' + ((j * 53) % 360) + '" cy="' + ((j * 29) % 110) + '" r="1.3" fill="#fff" opacity=".7"/>'; }
    if (bg === "dawn") s += '<circle cx="180" cy="150" r="44" fill="#fff3b0" opacity=".9"/><rect y="150" width="360" height="50" fill="#b86a6a"/><path d="M0 150 q60 -30 120 0 t120 0 t120 0 v50 h-360z" fill="#9a4f62" opacity=".6"/>';
    var n = (who || []).length, xs = n === 1 ? [180] : [120, 240];
    (who || []).forEach(function (w, i) { s += '<g transform="translate(' + (xs[i] - 55) + ' 52) scale(.92)">' + svg(w[0], w[1], w[2], "", 120).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "") + "</g>"; });
    return s + "</svg>";
  }
  MMX.story = function (host, setInfo) {
    var st = { id: "s1", t: 0, k: 0, m: 0, book: 0 }, ends = [];
    try { ends = JSON.parse(lsGet(EKEY, "[]")); } catch (e) { ends = []; }
    function save() { lsSet(SKEY, JSON.stringify(st)); }
    function clear() { host.textContent = ""; host.style.position = "relative"; }
    function frame() {
      clear(); var w = $("div"); w.style.cssText = "display:flex;flex-direction:column;height:100%;min-height:0;font-family:var(--font,system-ui,sans-serif)"; host.appendChild(w); return w;
    }
    function title() {
      MMX.music.play("story"); setInfo && setInfo(ends.length + "/4 ending");
      var w = frame(), hero = $("div"); hero.style.cssText = "flex:1;min-height:200px;background:#222;position:relative;overflow:hidden"; hero.innerHTML = scene("rain", [["mimi", "happy", "ribbon"], ["momo", "shy", "none"]]); w.appendChild(hero);
      var b = $("div"); b.style.cssText = "padding:16px;display:flex;flex-direction:column;gap:10px;background:var(--bar,#fff);color:var(--fg,#1d2530)";
      var h = $("div", null, "🥖 Roti Tengah Malam"); h.style.cssText = "font-size:22px;font-weight:900"; b.appendChild(h);
      var d = $("div", null, T("選択でエンディングが変わる物語。エンディング4種類。", "Cerita bercabang: pilihanmu menentukan ending. Ada 4 ending berbeda.", "A branching tale: your choices decide the ending. 4 endings.")); d.style.cssText = "font-size:13.5px;opacity:.8;line-height:1.5"; b.appendChild(d);
      var saved = null; try { saved = JSON.parse(lsGet(SKEY, "null")); } catch (e) {}
      function btn(t, fn, pri) { var x = $("button", null, t); x.type = "button"; x.style.cssText = "border:0;border-radius:22px;padding:13px;font-size:15px;font-weight:800;cursor:pointer;touch-action:manipulation;" + (pri ? "background:#7a58e6;color:#fff" : "background:rgba(128,128,128,.2);color:inherit"); x.onclick = fn; b.appendChild(x); return x; }
      if (saved && saved.id && saved.id !== "s1" && N[saved.id]) { var c = btn("▶ " + T("つづきから", "Lanjutkan", "Continue"), function () { st = saved; show(); }, true); c.id = "stCont"; }
      var ns = btn("🆕 " + T("はじめから", "Mulai baru", "New game"), function () { st = { id: "s1", t: 0, k: 0, m: 0, book: 0 }; save(); show(); }, !(saved && saved.id !== "s1")); ns.id = "stNew";
      btn("🏆 " + T("エンディング一覧", "Galeri ending", "Endings"), gallery);
      w.appendChild(b);
    }
    function gallery() {
      var w = frame(); setInfo && setInfo(ends.length + "/4");
      var b = $("div"); b.style.cssText = "flex:1;overflow:auto;padding:16px;background:var(--bar,#fff);color:var(--fg,#1d2530)";
      var h = $("h2", null, "🏆 " + T("エンディング", "Galeri ending", "Endings")); h.style.margin = "0 0 12px"; b.appendChild(h);
      Object.keys(ENDS).forEach(function (k) {
        var e = ENDS[k], got = ends.indexOf(k) >= 0, r = $("div"); r.style.cssText = "display:flex;gap:12px;align-items:center;padding:12px;border-radius:14px;margin-bottom:8px;background:rgba(128,128,128,.12)";
        var ic = $("div", null, got ? e.icon : "❔"); ic.style.fontSize = "30px"; r.appendChild(ic);
        var tx = $("div"); tx.appendChild($("b", null, got ? e.title : "???")); var hn = $("div", null, got ? "Sudah terbuka" : "Belum terbuka — coba pilihan lain"); hn.style.cssText = "font-size:12.5px;opacity:.7"; tx.appendChild(hn); r.appendChild(tx); b.appendChild(r);
      });
      var bk = $("button", null, "‹ " + T("もどる", "Kembali", "Back")); bk.type = "button"; bk.style.cssText = "border:0;border-radius:22px;padding:12px 18px;font-weight:800;cursor:pointer;background:#7a58e6;color:#fff;margin-top:6px"; bk.onclick = title; b.appendChild(bk); w.appendChild(b);
    }
    function stats() { return '<span title="Kepercayaan">❤️ ' + st.t + '</span> <span title="Keberanian">⚡ ' + st.k + '</span> <span title="Manis">🍯 ' + st.m + "</span>"; }
    function show() {
      var node = N[st.id];
      if (node && node.branch) { var ek = pickEnd(st); return ending(ek); }
      if (!node) { return title(); }
      save(); var w = frame(); setInfo && setInfo("");
      var sc = $("div"); sc.style.cssText = "height:38%;min-height:150px;position:relative;overflow:hidden;background:#222;animation:mxfade .5s ease both"; sc.innerHTML = scene(node.bg, node.who); w.appendChild(sc);
      var hud = $("div"); hud.style.cssText = "position:absolute;top:8px;right:8px;background:rgba(0,0,0,.5);color:#fff;border-radius:12px;padding:3px 9px;font-size:12px;font-weight:700"; hud.innerHTML = stats(); sc.appendChild(hud);
      var bx = $("div"); bx.style.cssText = "flex:1;min-height:0;overflow:auto;padding:16px;background:var(--bar,#fff);color:var(--fg,#1d2530);display:flex;flex-direction:column;gap:12px";
      var tx = $("div", null, node.t); tx.id = "stText"; tx.style.cssText = "font-size:16px;line-height:1.65;animation:mxfade .5s ease both"; bx.appendChild(tx);
      function apply(fx) { if (!fx) return; ["t", "k", "m"].forEach(function (k) { if (fx[k]) st[k] += fx[k]; }); }
      if (node.c) {
        node.c.forEach(function (c, i) {
          if (c.need && !st[c.need]) return;
          var b = $("button", null, c.t); b.type = "button"; b.className = "mx-choice"; b.setAttribute("data-i", String(i));
          b.style.cssText = "border:2px solid #7a58e6;background:rgba(122,88,230,.08);color:inherit;border-radius:16px;padding:13px 14px;text-align:left;font-size:15px;line-height:1.4;cursor:pointer;touch-action:manipulation;animation:mxfade .5s ease " + (0.15 * i + 0.2) + "s both";
          b.onclick = function () { apply(c.fx); MMX.sfx("page"); st.id = c.to; show(); }; bx.appendChild(b);
        });
        if (!bx.querySelector(".mx-choice")) { st.id = node.n || "end"; }
      } else {
        var nx = $("button", null, T("つぎへ ▶", "Lanjut ▶", "Next ▶")); nx.type = "button"; nx.id = "stNext"; nx.style.cssText = "border:0;border-radius:22px;padding:13px;font-size:15px;font-weight:800;cursor:pointer;background:#7a58e6;color:#fff;touch-action:manipulation;margin-top:auto";
        nx.onclick = function () { apply(node.fx); if (node.flag) st[node.flag] = 1; MMX.sfx("page"); st.id = node.n; show(); }; bx.appendChild(nx);
      }
      var ex = $("button", null, "⌂ " + T("メニュー", "Menu", "Menu")); ex.type = "button"; ex.style.cssText = "border:0;background:none;color:inherit;opacity:.6;font-size:13px;cursor:pointer;align-self:flex-start;padding:8px 2px;touch-action:manipulation"; ex.onclick = title; bx.appendChild(ex);
      w.appendChild(bx);
    }
    function ending(k) {
      var e = ENDS[k]; if (ends.indexOf(k) < 0) { ends.push(k); lsSet(EKEY, JSON.stringify(ends)); }
      lsSet(SKEY, "null"); var w = frame(); setInfo && setInfo(ends.length + "/4 ending"); MMX.sfx("win");
      var sc = $("div"); sc.style.cssText = "height:42%;min-height:160px;position:relative;overflow:hidden;background:#222"; sc.innerHTML = scene(e.bg, e.who); w.appendChild(sc);
      try { MMX.rain(sc, ["mx:mimi:love", "mx:momo:happy", "mx:kiko:wink"]); } catch (x) {}
      var bx = $("div"); bx.style.cssText = "flex:1;overflow:auto;padding:18px;background:var(--bar,#fff);color:var(--fg,#1d2530);display:flex;flex-direction:column;gap:12px";
      var h = $("div", null, e.icon + " " + e.title); h.id = "stEnd"; h.style.cssText = "font-size:22px;font-weight:900;animation:mxpop .6s ease both"; bx.appendChild(h);
      var t = $("div", null, e.t); t.style.cssText = "font-size:15.5px;line-height:1.65"; bx.appendChild(t);
      var c = $("div", null, "🏆 " + ends.length + "/4 ending"); c.style.cssText = "font-weight:800;opacity:.8"; bx.appendChild(c);
      function btn(tt, fn, pri) { var x = $("button", null, tt); x.type = "button"; x.style.cssText = "border:0;border-radius:22px;padding:13px;font-size:15px;font-weight:800;cursor:pointer;touch-action:manipulation;" + (pri ? "background:#7a58e6;color:#fff" : "background:rgba(128,128,128,.2);color:inherit"); x.onclick = fn; bx.appendChild(x); return x; }
      btn("🔁 " + T("もう一度", "Main lagi", "Play again"), function () { st = { id: "s1", t: 0, k: 0, m: 0, book: 0 }; save(); show(); }, true).id = "stAgain";
      btn("🏆 " + T("エンディング一覧", "Galeri ending", "Endings"), gallery);
      w.appendChild(bx);
    }
    title();
  };
  /* =============== STIKER BUATAN SENDIRI (gambar tangan / dari foto) =============== */
  var mineCache = null, MINE_MAX = 40;
  function mineLoad(cb) {
    if (mineCache) { cb(mineCache); return; }
    tx("stk", "readonly", function (st) { return st.getAll(); }).then(function (a) { mineCache = (a || []).sort(function (x, y) { return y.ts - x.ts; }); cb(mineCache); }).catch(function () { mineCache = []; cb(mineCache); });
  }
  function mineAdd(dataUrl, cb) {
    mineLoad(function (l) {
      if (l.length >= MINE_MAX) { cb(false, T("上限は40枚です", "Maksimal 40 stiker. Hapus dulu yang lama.", "Max 40 stickers. Delete some first.")); return; }
      var it = { id: "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), d: dataUrl, ts: Date.now() };
      tx("stk", "readwrite", function (st) { return st.put(it); }).then(function () { l.unshift(it); cb(true); }).catch(function () { cb(false, "Gagal menyimpan."); });
    });
  }
  function mineDel(id, cb) { tx("stk", "readwrite", function (st) { return st.delete(id); }).catch(function () {}).then(function () { if (mineCache) mineCache = mineCache.filter(function (x) { return x.id !== id; }); cb(); }); }
  MMX.mine = { list: mineLoad, add: mineAdd, del: mineDel, isData: function (t) { return /^data:image\/(png|webp);base64,/.test(String(t || "")); } };

  /* potong area kosong, beri tepi, kecilkan sampai muat di batas kiriman */
  function exportSticker(cv) {
    var w = cv.width, h = cv.height, g = cv.getContext("2d"), d = g.getImageData(0, 0, w, h).data, x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 10) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return null;
    var pad = 6, sw = x1 - x0 + 1, sh = y1 - y0 + 1, side = Math.max(sw, sh) + pad * 2, size = 256, out = "";
    for (var k = 0; k < 6; k++) {
      var c = document.createElement("canvas"); c.width = c.height = Math.round(size); var cg = c.getContext("2d"), sc = c.width / side;
      cg.imageSmoothingQuality = "high"; cg.drawImage(cv, x0, y0, sw, sh, (side - sw) / 2 * sc, (side - sh) / 2 * sc, sw * sc, sh * sc);
      out = c.toDataURL("image/png"); if (out.length <= 110000) return out; size *= 0.8;
    }
    return out.length <= 118000 ? out : null;
  }
  function checker() { return "background:#fff url(\"data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="8" height="8" fill="#e6e6ee"/><rect x="8" y="8" width="8" height="8" fill="#e6e6ee"/></svg>') + "\")"; }
  function bigBtn(t, fn, pri) { var b = $("button", null, t); b.type = "button"; b.style.cssText = "border:0;border-radius:22px;padding:13px;font-size:15px;font-weight:800;cursor:pointer;touch-action:manipulation;min-height:46px;flex:1;" + (pri ? "background:#7a58e6;color:#fff" : "background:rgba(128,128,128,.2);color:inherit"); b.onclick = fn; return b; }

  MMX.openDraw = function (done) {
    overlay("✏️ " + T("ステッカーを描く", "Gambar stiker", "Draw a sticker"), function (pn, ov) {
      var W = 320, wrap = $("div"); wrap.style.cssText = "width:100%;max-width:340px;margin:0 auto;aspect-ratio:1;border-radius:16px;overflow:hidden;touch-action:none;box-shadow:0 0 0 2px rgba(128,128,128,.3);" + checker();
      var cv = document.createElement("canvas"); cv.id = "mxDraw"; cv.width = cv.height = W * 2; cv.style.cssText = "width:100%;height:100%;display:block;touch-action:none"; wrap.appendChild(cv); pn.appendChild(wrap);
      var g = cv.getContext("2d"), color = "#3a2a44", size = 8, erase = false, strokes = [], cur = null;
      function redraw() {
        g.clearRect(0, 0, cv.width, cv.height); g.lineCap = g.lineJoin = "round";
        strokes.forEach(function (s) {
          g.globalCompositeOperation = s.e ? "destination-out" : "source-over"; g.strokeStyle = g.fillStyle = s.c; g.lineWidth = s.w;
          if (s.p.length === 1) { g.beginPath(); g.arc(s.p[0][0], s.p[0][1], s.w / 2, 0, 7); g.fill(); return; }
          g.beginPath(); g.moveTo(s.p[0][0], s.p[0][1]); for (var i = 1; i < s.p.length; i++) g.lineTo(s.p[i][0], s.p[i][1]); g.stroke();
        }); g.globalCompositeOperation = "source-over";
      }
      function pt(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * cv.width, (e.clientY - r.top) / r.height * cv.height]; }
      cv.addEventListener("pointerdown", function (e) { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} cur = { c: color, w: size * 2, e: erase, p: [pt(e)] }; strokes.push(cur); redraw(); });
      cv.addEventListener("pointermove", function (e) { if (!cur) return; cur.p.push(pt(e)); redraw(); });
      function up() { cur = null; } cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
      var tb = $("div"); tb.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;align-items:center;justify-content:center";
      ["#3a2a44", "#e5484d", "#ff8fb1", "#ffb020", "#ffd45e", "#46b86a", "#4f8fe0", "#9a5fe0", "#ffffff"].forEach(function (c) {
        var b = $("button"); b.type = "button"; b.setAttribute("aria-label", c); b.setAttribute("data-c", c); b.style.cssText = "width:36px;height:36px;border-radius:50%;border:3px solid rgba(128,128,128,.35);background:" + c + ";cursor:pointer;touch-action:manipulation";
        b.onclick = function () { color = c; erase = false; sync(); }; tb.appendChild(b);
      });
      pn.appendChild(tb);
      var sz = $("input"); sz.type = "range"; sz.min = "2"; sz.max = "30"; sz.value = "8"; sz.id = "mxBrush"; sz.style.cssText = "width:100%;margin-top:10px;accent-color:#7a58e6;height:32px"; sz.oninput = function () { size = +sz.value; }; pn.appendChild(sz);
      var row2 = $("div"); row2.style.cssText = "display:flex;gap:8px;margin-top:6px";
      var er = bigBtn("🧽 " + T("消しゴム", "Penghapus", "Eraser"), function () { erase = !erase; sync(); }); er.id = "mxEraser";
      row2.appendChild(er); row2.appendChild(bigBtn("↩ " + T("元に戻す", "Urungkan", "Undo"), function () { strokes.pop(); redraw(); })); row2.appendChild(bigBtn("🗑 " + T("全消し", "Bersihkan", "Clear"), function () { strokes = []; redraw(); }));
      pn.appendChild(row2);
      function sync() { er.style.outline = erase ? "3px solid #7a58e6" : "none"; Array.prototype.forEach.call(tb.children, function (b) { b.style.borderColor = (!erase && b.getAttribute("data-c") === color) ? "#7a58e6" : "rgba(128,128,128,.35)"; }); }
      sync();
      var msg = $("div"); msg.style.cssText = "font-size:13px;color:#e5484d;min-height:18px;margin-top:6px"; msg.id = "mxDrawMsg"; pn.appendChild(msg);
      var sv = bigBtn("💾 " + T("ステッカーに保存", "Simpan jadi stiker", "Save as sticker"), function () {
        var d = exportSticker(cv); if (!d) { msg.textContent = T("何も描かれていません", "Gambarnya masih kosong.", "Nothing drawn yet."); return; }
        mineAdd(d, function (ok2, m) { if (!ok2) { msg.textContent = m || "Gagal."; return; } MMX.sfx("ok"); ov.remove(); done && done(); });
      }, true); sv.id = "mxDrawSave"; sv.style.marginTop = "8px"; sv.style.width = "100%"; pn.appendChild(sv);
    });
  };

  MMX.openPhotoSticker = function (done) {
    var inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*"; inp.style.display = "none"; document.body.appendChild(inp);
    inp.onchange = function () {
      var f = inp.files && inp.files[0]; inp.remove(); if (!f) return;
      var u = URL.createObjectURL(f), img = new Image();
      img.onerror = function () { URL.revokeObjectURL(u); alert(T("画像を読み込めません", "Foto tidak bisa dibuka.", "Could not open the image.")); };
      img.onload = function () {
        URL.revokeObjectURL(u);
        overlay("🖼️ " + T("写真からステッカー", "Stiker dari foto / gambar", "Sticker from photo"), function (pn, ov) {
          var S2 = 360, base = document.createElement("canvas"), work = document.createElement("canvas"); base.width = base.height = work.width = work.height = S2;
          var zoom = 1, tol = 40, cx = 0.5, cy = 0.5;
          var wrap = $("div"); wrap.style.cssText = "width:100%;max-width:340px;margin:0 auto;aspect-ratio:1;border-radius:16px;overflow:hidden;box-shadow:0 0 0 2px rgba(128,128,128,.3);touch-action:none;" + checker();
          var cv = document.createElement("canvas"); cv.id = "mxPhotoCv"; cv.width = cv.height = S2; cv.style.cssText = "width:100%;height:100%;display:block"; wrap.appendChild(cv); pn.appendChild(wrap);
          function render() {
            var bg = base.getContext("2d"); bg.clearRect(0, 0, S2, S2); bg.fillStyle = "#fff"; bg.fillRect(0, 0, S2, S2);
            var s0 = Math.max(S2 / img.width, S2 / img.height), sc = s0 * zoom, sw = S2 / sc, sh = S2 / sc, sx = Math.min(img.width - sw, Math.max(0, cx * img.width - sw / 2)), sy = Math.min(img.height - sh, Math.max(0, cy * img.height - sh / 2));
            if (sw > img.width) sx = 0; if (sh > img.height) sy = 0;
            bg.drawImage(img, sx, sy, Math.min(sw, img.width), Math.min(sh, img.height), 0, 0, S2, S2);
            var id = bg.getImageData(0, 0, S2, S2), d = id.data;
            if (tol > 0) {
              var ref = [0, 0, 0], n = 0; [[1, 1], [S2 - 2, 1], [1, S2 - 2], [S2 - 2, S2 - 2]].forEach(function (p) { var i = (p[1] * S2 + p[0]) * 4; ref[0] += d[i]; ref[1] += d[i + 1]; ref[2] += d[i + 2]; n++; }); ref = ref.map(function (v) { return v / n; });
              var seen = new Uint8Array(S2 * S2), st = [], lim = tol * 4.4;
              function near(i) { return Math.abs(d[i] - ref[0]) + Math.abs(d[i + 1] - ref[1]) + Math.abs(d[i + 2] - ref[2]) <= lim; }
              for (var x = 0; x < S2; x++) { st.push(x, (S2 - 1) * S2 + x); } for (var y = 0; y < S2; y++) { st.push(y * S2, y * S2 + S2 - 1); }
              while (st.length) { var p = st.pop(); if (seen[p]) continue; seen[p] = 1; var i4 = p * 4; if (!near(i4)) continue; d[i4 + 3] = 0; var px = p % S2; if (px > 0) st.push(p - 1); if (px < S2 - 1) st.push(p + 1); if (p >= S2) st.push(p - S2); if (p < S2 * (S2 - 1)) st.push(p + S2); }
            }
            work.getContext("2d").putImageData(id, 0, 0); var o = cv.getContext("2d"); o.clearRect(0, 0, S2, S2); o.drawImage(work, 0, 0);
          }
          function slider(lbl, id, min, max, val, fn) { var r = $("div"); r.style.cssText = "display:flex;align-items:center;gap:10px;margin-top:10px"; var l = $("span", null, lbl); l.style.cssText = "width:96px;font-size:13px"; var i = $("input"); i.type = "range"; i.min = min; i.max = max; i.value = val; i.id = id; i.style.cssText = "flex:1;accent-color:#7a58e6;height:32px"; i.oninput = function () { fn(+i.value); render(); }; r.appendChild(l); r.appendChild(i); pn.appendChild(r); }
          slider(T("ズーム", "Zoom", "Zoom"), "mxPZoom", 100, 400, 100, function (v) { zoom = v / 100; });
          slider(T("背景を消す", "Hapus latar", "Remove bg"), "mxPTol", 0, 100, 40, function (v) { tol = v; });
          slider(T("左右", "Geser ↔", "Pan ↔"), "mxPX", 0, 100, 50, function (v) { cx = v / 100; });
          slider(T("上下", "Geser ↕", "Pan ↕"), "mxPY", 0, 100, 50, function (v) { cy = v / 100; });
          var tip = $("div", null, T("白い背景の絵や写真が最適です。背景が残る場合はスライダーを上げてください。", "Paling bagus untuk gambar di kertas putih / latar polos. Kalau latar masih ada, geser “Hapus latar” ke kanan.", "Works best on plain/white backgrounds. Raise the slider if background remains.")); tip.style.cssText = "font-size:12px;opacity:.7;margin-top:8px"; pn.appendChild(tip);
          var msg = $("div"); msg.id = "mxPhotoMsg"; msg.style.cssText = "font-size:13px;color:#e5484d;min-height:18px;margin-top:6px"; pn.appendChild(msg);
          var sv = bigBtn("💾 " + T("ステッカーに保存", "Simpan jadi stiker", "Save as sticker"), function () {
            var d = exportSticker(work); if (!d) { msg.textContent = "Gagal membuat stiker."; return; }
            mineAdd(d, function (ok2, m) { if (!ok2) { msg.textContent = m || "Gagal."; return; } MMX.sfx("ok"); ov.remove(); done && done(); });
          }, true); sv.id = "mxPhotoSave"; sv.style.width = "100%"; sv.style.marginTop = "8px"; pn.appendChild(sv);
          render();
        });
      };
      img.src = u;
    };
    inp.click();
  };

  /* grid stiker milik sendiri: dipakai di tray chat dan di Studio */
  MMX.mineGrid = function (host, onPick, opts) {
    opts = opts || {}; host.textContent = "";
    function repaint() { MMX.mineGrid(host, onPick, opts); }
    var del = !!opts.del;
    var bar = $("div"); bar.style.cssText = "flex:1 1 100%;display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px";
    function sb(t, fn, id) { var b = $("button", null, t); b.type = "button"; if (id) b.id = id; b.style.cssText = "border:0;background:rgba(122,88,230,.16);color:inherit;border-radius:16px;padding:8px 12px;font-weight:700;font-size:13px;cursor:pointer;min-height:40px;touch-action:manipulation"; b.onclick = fn; bar.appendChild(b); return b; }
    sb("✏️ " + T("描く", "Gambar", "Draw"), function () { MMX.openDraw(repaint); }, "mxMkDraw");
    sb("🖼️ " + T("写真から", "Dari foto", "From photo"), function () { MMX.openPhotoSticker(repaint); }, "mxMkPhoto");
    mineLoad(function (l) {
      if (l.length) sb(del ? "✓ " + T("完了", "Selesai", "Done") : "🗑 " + T("削除", "Hapus", "Delete"), function () { opts.del = !del; repaint(); }, "mxMkDel");
      host.appendChild(bar);
      if (!l.length) { var e = $("div", null, T("まだありません。描くか写真から作ろう!", "Belum ada stiker buatanmu. Gambar sendiri atau ubah foto jadi stiker!", "No stickers yet. Draw one or make one from a photo!")); e.style.cssText = "flex:1 1 100%;font-size:13px;opacity:.7;padding:8px 2px"; host.appendChild(e); return; }
      l.forEach(function (it) {
        var b = $("button"); b.type = "button"; b.setAttribute("data-sid", it.id); b.style.cssText = "border:0;background:none;padding:2px;min-width:60px;width:64px;height:64px;cursor:pointer;position:relative;line-height:0;" + (del ? "outline:2px dashed #e5484d;border-radius:10px;" : "");
        var im = new Image(); im.alt = "stiker"; im.src = it.d; im.style.cssText = "width:100%;height:100%;object-fit:contain"; b.appendChild(im);
        b.onclick = function () { if (del) { mineDel(it.id, repaint); } else onPick(it.d); }; host.appendChild(b);
      });
    });
  };
  MMX.openMine = function () {
    overlay("🐾 " + T("マイステッカー", "Stiker buatanku", "My stickers"), function (pn) {
      var box = $("div"); box.style.cssText = "display:flex;flex-wrap:wrap;gap:6px"; pn.appendChild(box);
      MMX.mineGrid(box, function () {}); var t = $("div", null, T("チャットのステッカー欄の ✏️ から送れます。", "Kirim lewat tombol stiker di chat teman → tab ✏️.", "Send from the sticker button in a friend chat → ✏️ tab.")); t.style.cssText = "font-size:12px;opacity:.65;margin-top:12px"; pn.appendChild(t);
    });
  };

  MMX.version = 53;
})();
