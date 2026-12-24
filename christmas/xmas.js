/* =====================================================================
   CHRISTMAS TOWN: Pingu, Motu & Tiddu walk a snowy street together.
   Text lives in content.js. Characters come from ../js/characters.js
   ===================================================================== */
(() => {
  "use strict";
  const X = window.XMAS, C = window.Chars;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KEY = "xmas-town-muskan-v1";
  const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
  const done = new Set(saved.done || []);
  let soundOn = saved.sound !== false;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ done: [...done], sound: soundOn })); } catch {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------------- characters, dressed for winter ---------------- */
  function winter(el, who) {
    const head = $(".head", el), fig = $(".figure", el);
    const scarf = who === "pingu" ? "#2f7d4a" : "#f3f6fb", stripe = who === "pingu" ? "#c9e7d3" : "#c8202e";
    head.insertAdjacentHTML("beforeend", `
      <g class="santa">
        <path d="M27 32 C29 12 47 3 63 7 C76 10 84 20 87 30 C81 24 74 20 68 21 C71 25 73 29 73 32 Z" fill="#c8202e"/>
        <circle cx="87" cy="31" r="5" fill="#fff"/>
        <rect x="${who === "pingu" ? 22 : 25}" y="25" width="${who === "pingu" ? 56 : 50}" height="9" rx="4.5" fill="#fff"/>
      </g>`);
    head.insertAdjacentHTML("beforeend", `
      <g class="wrinkles" stroke="#a87a5a" stroke-width=".9" fill="none" stroke-linecap="round"><path d="M33.5 46.5 l-3.5 -1.2 M33.5 50 l-3.5 1.2 M66.5 46.5 l3.5 -1.2 M66.5 50 l3.5 1.2 M43 37.5 h14"/></g>
      <g class="glasses" fill="rgba(255,255,255,.15)" stroke="#5a4030" stroke-width="1.5"><circle cx="41.5" cy="48" r="5.6"/><circle cx="58.5" cy="48" r="5.6"/><path d="M47.1 47.5 q2.9 -2 5.8 0" fill="none"/></g>`);
    if (who === "pingu") $(".arm-l", el).insertAdjacentHTML("beforeend", `
      <g class="cane" stroke="#6b3b1f" stroke-width="3.2" fill="none" stroke-linecap="round"><path d="M27 113 V163"/><path d="M27 114 q0 -7 7 -7 q6 0 6 6"/></g>`);
    head.insertAdjacentHTML("beforebegin", `
      <g class="scarf">
        <rect x="36" y="62" width="28" height="9" rx="4.5" fill="${scarf}"/>
        <rect x="53" y="66" width="8" height="24" rx="3" fill="${scarf}"/>
        <path d="M53 76 h8 M53 82 h8 M40 62 v9 M47 62 v9" stroke="${stripe}" stroke-width="2"/>
      </g>`);
    return el;
  }
  const person = (who, cls = "") => winter(C.make(who, cls), who);

  function tiddu(cls = "") {
    const el = document.createElement("div");
    el.className = "tiddu " + cls;
    el.innerHTML = `
<svg viewBox="0 0 120 100" aria-hidden="true">
  <ellipse cx="62" cy="92" rx="34" ry="4" fill="rgba(0,0,0,.22)"/>
  <g class="t-body">
    <g class="t-tail"><path d="M32 54 C18 44 14 28 26 24 C34 22 37 34 30 40 C38 36 41 46 32 54Z" fill="#f6efe2" stroke="#d9cdb8" stroke-width=".8"/><path d="M25 25 c6 -2 9 6 5 10 c-3 -3 -5 -6 -5 -10z" fill="#9a6a3e"/></g>
    <g class="t-leg l1"><rect x="35" y="62" width="10" height="25" rx="5" fill="#ece3d4"/></g>
    <g class="t-leg l3"><rect x="71" y="62" width="10" height="25" rx="5" fill="#ece3d4"/></g>
    <ellipse cx="60" cy="60" rx="30" ry="19" fill="#fbf8f2"/>
    <path d="M32 64 q4 12 8 3 q4 12 8 3 q4 12 8 3 q4 12 8 3 q4 12 8 3 q4 12 8 3 q4 9 6 0 z" fill="#fbf8f2"/>
    <g class="t-leg l2"><rect x="46" y="64" width="10" height="23" rx="5" fill="#fbf8f2"/></g>
    <g class="t-leg l4"><rect x="82" y="64" width="10" height="23" rx="5" fill="#fbf8f2"/></g>
    <path d="M40 47 q18 -9 34 0 q-4 11 -17 11 q-13 0 -17 -11z" fill="#2b2522"/>
    <g class="t-head">
      <path d="M74 52 q8 7 17 2" stroke="#c8202e" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <circle cx="88" cy="40" r="19" fill="#fbf8f2"/>
      <path d="M72 34 q10 -18 28 -8 q-7 5 -13 5 q-9 0 -15 3z" fill="#9a6a3e"/>
      <path d="M76 33 q-11 4 -9 23 q2 9 9 7 q7 -2 6 -13 q0 -13 -6 -17z" fill="#8a5a34"/>
      <circle cx="96" cy="38" r="3.3" fill="#1e1612"/><circle cx="97.1" cy="36.9" r="1.1" fill="#fff"/>
      <ellipse cx="103" cy="47" rx="9.5" ry="7.5" fill="#fff"/>
      <ellipse cx="110" cy="44" rx="3.8" ry="3.1" fill="#1e1612"/>
      <path d="M103 51.5 q3.5 3 7 0" stroke="#7a4a3a" fill="none" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M105.5 52.6 q2 6 4 0z" fill="#ff8a9a"/>
      <ellipse cx="97" cy="48" rx="3" ry="1.8" fill="#ff9aaa" opacity=".55"/>
      <path d="M86 19 l-7 -5 v10z M86 19 l7 -5 v10z" fill="#c8202e"/><circle cx="86" cy="19" r="2.4" fill="#ee4455"/>
    </g>
  </g>
</svg><div class="bubble" aria-live="polite"></div>`;
    return el;
  }

  function say(el, text, ms = 2200) {
    const b = $(".bubble", el); if (!b) return;
    b.textContent = text; b.classList.add("show");
    clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove("show"), ms);
  }
  function popHearts(host, x, y, n = 5, unit = "%") {
    for (let i = 0; i < n; i++) {
      const h = document.createElement("span");
      h.className = "pop-heart"; h.textContent = i % 3 ? "♥" : "💗";
      h.style.left = (x + (Math.random() * 30 - 15) * (unit === "%" ? 0.3 : 1)) + unit; h.style.bottom = y + "%";
      h.style.setProperty("--dx", (Math.random() * 60 - 30) + "px");
      h.style.animationDelay = (i * 0.12) + "s";
      host.appendChild(h); setTimeout(() => h.remove(), 2600);
    }
  }

  /* ---------------- art ---------------- */
  function treeArt(cls = "") {
    const bulbs = [[120, 120], [178, 112], [150, 140], [100, 190], [200, 186], [140, 205], [80, 262], [220, 258], [150, 280], [118, 252], [184, 235], [60, 296], [240, 296]]
      .map(([x, y], i) => `<circle class="bulb" cx="${x}" cy="${y}" r="5" fill="${["#ff5a6e", "#ffd45a", "#6ed2ff", "#ff9a3c"][i % 4]}"/>`).join("");
    return `<svg viewBox="0 0 300 360" class="${cls}" aria-hidden="true">
      <rect x="135" y="300" width="30" height="44" rx="3" fill="#6b3b1f"/>
      <polygon points="150,170 18,312 282,312" fill="#1c6a44"/>
      <polygon points="150,100 40,232 260,232" fill="#23784e"/>
      <polygon points="150,40 62,152 238,152" fill="#2a8a5a"/>
      <path d="M18 312 q20 -8 40 0 q20 -8 40 0 q20 -8 40 0 q20 -8 40 0 q20 -8 40 0 q20 -8 42 0 l2 0" fill="#fff" opacity=".85"/>
      <path d="M40 232 q22 -7 44 0 q22 -7 44 0 q22 -7 44 0 q22 -7 44 0 q22 -7 44 0" fill="none" stroke="#fff" stroke-width="5" opacity=".8" stroke-linecap="round"/>
      <path d="M62 152 q22 -7 44 0 q22 -7 44 0 q22 -7 44 0 q22 -7 44 0" fill="none" stroke="#fff" stroke-width="5" opacity=".8" stroke-linecap="round"/>
      <path d="M92 118 Q150 150 212 112 M70 200 Q150 240 232 196 M50 280 Q150 322 252 276" fill="none" stroke="#f2cf6b" stroke-width="3" opacity=".85"/>
      ${bulbs}
      <polygon class="tree-star" points="150,10 157,28 177,29 161,41 167,60 150,49 133,60 139,41 123,29 143,28" fill="#ffd45a" stroke="#c99a26" stroke-width="2"/>
    </svg>`;
  }
  const houseArt = () => `<svg viewBox="0 0 230 250" aria-hidden="true">
      <rect x="22" y="104" width="186" height="146" fill="#9c3b2e"/>
      <path d="M22 130 h186 M22 160 h186 M22 190 h186 M22 220 h186" stroke="#7d2c22" stroke-width="2"/>
      <polygon points="8,110 115,28 222,110" fill="#3b2a3e"/>
      <path d="M8 110 L115 28 L222 110 L214 116 Q190 104 170 116 Q150 104 130 116 Q110 104 90 116 Q70 104 50 116 Q30 104 14 116 Z" fill="#fff"/>
      <path d="M115 28 L8 110 Q60 62 115 36 Q170 62 222 110 Z" fill="#fff" opacity=".9"/>
      <rect x="160" y="40" width="22" height="44" fill="#6b3b1f"/><rect x="156" y="34" width="30" height="10" rx="4" fill="#fff"/>
      <rect x="40" y="140" width="46" height="40" rx="4" fill="#ffd98a"/><path d="M63 140 v40 M40 160 h46" stroke="#9c3b2e" stroke-width="4"/>
      <rect x="146" y="140" width="46" height="40" rx="4" fill="#ffd98a"/><path d="M169 140 v40 M146 160 h46" stroke="#9c3b2e" stroke-width="4"/>
      <circle cx="115" cy="190" r="20" fill="#2d4a2c"/><rect x="95" y="190" width="40" height="60" fill="#2d4a2c"/>
      <circle cx="115" cy="186" r="13" fill="none" stroke="#1f6b45" stroke-width="7"/><circle cx="115" cy="175" r="3" fill="#c8202e"/>
      <rect x="62" y="84" width="106" height="30" rx="6" fill="#fff8e6" stroke="#c8202e" stroke-width="3"/>
      <text x="115" y="106" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="24" fill="#c8202e">8 December</text>
      <g transform="translate(150 214)"><rect width="34" height="30" rx="3" fill="#e0475a"/><rect x="14" width="6" height="30" fill="#f2cf6b"/><rect y="-6" width="34" height="8" rx="2" fill="#f05a6c"/></g>
    </svg>`;
  const courtArt = () => `<svg viewBox="0 0 170 270" aria-hidden="true">
      <rect x="112" y="60" width="9" height="210" fill="#4a5368"/>
      <rect x="40" y="40" width="110" height="74" rx="4" fill="#fff" stroke="#c8202e" stroke-width="4"/>
      <rect x="75" y="66" width="40" height="32" fill="none" stroke="#c8202e" stroke-width="3"/>
      <path d="M36 40 q10 -12 22 -4 q12 -10 24 -2 q12 -10 24 -2 q14 -8 24 -2 q10 -8 16 8 z" fill="#fff"/>
      <rect x="62" y="104" width="64" height="6" rx="3" fill="#e2531d"/>
      <path d="M64 110 l8 30 h44 l8 -30 M76 110 l6 30 M92 110 v30 M108 110 l-4 30" stroke="#fff" stroke-width="2" fill="none"/>
      <g transform="translate(40 246)"><circle r="16" fill="#e87a2e" stroke="#7a3410"/><path d="M-16 0 H16 M0 -16 V16 M-11 -11 Q0 0 -11 11 M11 -11 Q0 0 11 11" stroke="#7a3410" fill="none"/></g>
      <ellipse cx="40" cy="232" rx="14" ry="4" fill="#fff"/>
    </svg>`;
  const bowlArt = () => `<svg viewBox="0 0 270 250" aria-hidden="true">
      <rect x="10" y="80" width="250" height="170" rx="6" fill="#2a2850"/>
      <path d="M2 82 Q20 70 40 80 Q60 68 80 80 Q100 68 120 80 Q140 68 160 80 Q180 68 200 80 Q220 68 240 80 Q256 70 268 82 L268 90 L2 90 Z" fill="#fff"/>
      <g transform="translate(135 44)"><path d="M0 -40 c9 0 11 11 7 21 c-4 8 11 17 11 32 c0 7 -6 8 -18 8 c-12 0 -18 -1 -18 -8 c0 -15 15 -24 11 -32 c-4 -10 -2 -21 7 -21z" fill="#fff" stroke="#ccc" stroke-width="2"/><path d="M-8 -16 h16 M-9 -11 h18" stroke="#c8202e" stroke-width="3"/></g>
      <rect x="35" y="104" width="200" height="40" rx="20" fill="#120f2a" stroke="#ff5fd2" stroke-width="3"/>
      <text x="135" y="133" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="30" fill="#ff8ae0" style="filter: drop-shadow(0 0 6px #ff5fd2)">BOWLING</text>
      <rect x="105" y="170" width="60" height="80" rx="4" fill="#ffd98a"/><path d="M135 170 v80" stroke="#2a2850" stroke-width="3"/>
      <rect x="30" y="168" width="50" height="40" rx="4" fill="#6ed2ff" opacity=".7"/><rect x="190" y="168" width="50" height="40" rx="4" fill="#6ed2ff" opacity=".7"/>
      <circle cx="58" cy="190" r="10" fill="#1d1d2a"/><circle cx="55" cy="186" r="2" fill="#555"/><circle cx="61" cy="186" r="2" fill="#555"/>
    </svg>`;
  const globeArt = () => `<svg viewBox="0 0 200 250" aria-hidden="true">
      <defs><radialGradient id="gg" cx="40%" cy="35%"><stop offset="0" stop-color="#cfe2ff" stop-opacity=".7"/><stop offset=".7" stop-color="#5a7bc4" stop-opacity=".35"/><stop offset="1" stop-color="#2b4a8f" stop-opacity=".6"/></radialGradient></defs>
      <path d="M30 196 h140 l14 50 h-168 z" fill="#a8141f"/><rect x="22" y="190" width="156" height="12" rx="6" fill="#d4a83a"/>
      <circle cx="100" cy="110" r="88" fill="#1b2f66"/>
      <path d="M20 140 Q100 120 180 140 L176 160 Q100 200 24 160 Z" fill="#fff"/>
      <polygon points="64,60 44,100 84,100" fill="#2a8a5a"/><polygon points="64,80 38,128 90,128" fill="#23784e"/><rect x="60" y="128" width="8" height="12" fill="#6b3b1f"/>
      <circle cx="122" cy="118" r="11" fill="#fff"/><circle cx="122" cy="100" r="8" fill="#fff"/><path d="M122 100 l10 -2" stroke="#ff9a3c" stroke-width="3"/>
      <g fill="#fff"><circle cx="90" cy="50" r="2.5"/><circle cx="140" cy="70" r="2"/><circle cx="110" cy="30" r="2"/><circle cx="150" cy="110" r="2.5"/><circle cx="40" cy="80" r="2"/></g>
      <circle cx="100" cy="110" r="88" fill="url(#gg)" stroke="rgba(255,255,255,.6)" stroke-width="3"/>
      <ellipse cx="68" cy="56" rx="20" ry="12" fill="#fff" opacity=".35" transform="rotate(-30 68 56)"/>
    </svg>`;

  const PLACES = [
    { id: "tree",  icon: "🎄", name: "Christmas Tree", cta: "Decorate the tree 🎄", art: () => treeArt(), h: "50vh" },
    { id: "bday",  icon: "🎁", name: "Motu's Birthday", cta: "Open the gift 🎁",     art: houseArt, h: "42vh" },
    { id: "court", icon: "🏀", name: "Snow Court",     cta: "Shoot hoops 🏀",       art: courtArt, h: "46vh" },
    { id: "bowl",  icon: "🎳", name: "Bowling Alley",  cta: "Go bowling 🎳",        art: bowlArt,  h: "40vh" },
    { id: "globe", icon: "🔮", name: "Snow Globe",     cta: "Open the snow globe 🔮", art: globeArt, h: "40vh" }
  ];

  /* ---------------- the street ---------------- */
  const world = $("#world"), walkers = $("#walkers"), enterBtn = $("#enterBtn");
  const farHills = $(".hills.far"), nearHills = $(".hills.near");
  const motu = person("motu"), pingu = person("pingu"), dog = tiddu();
  walkers.append(pingu, motu, dog);

  let vw = innerWidth, worldW = 0, cam = 0;
  const S = { motu: 0, pingu: 0, dog: 0, dir: 1, l: false, r: false, auto: null, autoOpen: false, open: null, started: false, near: null };

  PLACES.forEach(p => {
    const el = document.createElement("button");
    el.className = "place" + (done.has(p.id) ? " done" : "");
    el.style.setProperty("--h", p.h);
    el.setAttribute("aria-label", p.name);
    el.innerHTML = `<span class="sign">${esc(p.name)}</span>${p.art()}<span class="tick">✓</span>`;
    el.addEventListener("click", () => walkTo(p, true));
    world.appendChild(el); p.el = el;
  });
  const lamps = [];
  for (let i = 0; i < PLACES.length + 1; i++) { const l = document.createElement("div"); l.className = "lamp"; world.appendChild(l); lamps.push(l); }

  const mini = $("#minimap");
  PLACES.forEach(p => {
    const b = document.createElement("button");
    b.textContent = p.icon; b.title = p.name; b.setAttribute("aria-label", p.name);
    b.className = done.has(p.id) ? "done" : "";
    b.addEventListener("click", () => walkTo(p, true));
    mini.appendChild(b); p.mini = b;
  });

  function layout() {
    const oldW = worldW, rel = oldW ? S.motu / oldW : 0;
    vw = innerWidth;
    const gap = Math.max(720, vw * 0.8), start = Math.max(260, vw * 0.42);
    PLACES.forEach((p, i) => { p.x = start + 560 + i * gap; p.el.style.left = p.x + "px"; });
    lamps.forEach((l, i) => { l.style.left = (start + 560 - gap / 2 + i * gap) + "px"; });
    worldW = PLACES[PLACES.length - 1].x + Math.max(vw * 0.55, 380);
    world.style.width = worldW + "px";
    if (!oldW) { S.motu = start; S.pingu = start - 60; S.dog = start + 90; }
    else { S.motu = rel * worldW; }
  }
  layout();
  addEventListener("resize", () => { layout(); });

  function walkTo(p, open) {
    if (!S.started || S.open) return;
    if (Math.abs(p.x - S.motu) < 30) { if (open) openPanel(p.id); return; }
    S.auto = p.x; S.autoOpen = open;
  }

  /* input */
  const keyDir = e => ({ ArrowLeft: "l", a: "l", A: "l", ArrowRight: "r", d: "r", D: "r" }[e.key]);
  addEventListener("keydown", e => {
    if (e.key === "Escape") { if (!$("#lightbox").hidden) closeLightbox(); else if (S.open) closePanel(); return; }
    if (S.open || !S.started) return;
    const k = keyDir(e); if (k) { S[k] = true; S.auto = null; e.preventDefault(); }
    if ((e.key === "Enter" || e.key === " ") && S.near && document.activeElement === document.body) { e.preventDefault(); openPanel(S.near.id); }
  });
  addEventListener("keyup", e => { const k = keyDir(e); if (k) S[k] = false; });
  [["#leftBtn", "l"], ["#rightBtn", "r"]].forEach(([sel, k]) => {
    const b = $(sel);
    const on = e => { e.preventDefault(); S[k] = true; S.auto = null; b.classList.add("on"); try { b.setPointerCapture(e.pointerId); } catch {} };
    const off = () => { S[k] = false; b.classList.remove("on"); };
    b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointercancel", off); b.addEventListener("lostpointercapture", off);
    b.addEventListener("contextmenu", e => e.preventDefault());
  });
  enterBtn.addEventListener("click", () => S.near && openPanel(S.near.id));
  addEventListener("blur", () => { S.l = S.r = false; });

  /* main loop */
  let last = performance.now(), idleT = 0, heartT = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (S.started && !S.open) step(dt);
    requestAnimationFrame(frame);
  }
  function step(dt) {
    const ch = walkers.offsetHeight || 180, speed = Math.max(260, vw * 0.32) * (S.auto != null && !S.l && !S.r ? 1.8 : 1);
    let v = (S.r ? 1 : 0) - (S.l ? 1 : 0);
    if (!v && S.auto != null) {
      const d = S.auto - S.motu;
      if (Math.abs(d) < 8) { const p = PLACES.find(q => q.x === S.auto); S.auto = null; if (S.autoOpen && p) setTimeout(() => openPanel(p.id), 250); }
      else v = Math.sign(d);
    }
    const prev = { m: S.motu, p: S.pingu, d: S.dog };
    if (v) { S.dir = v; S.motu = Math.max(80, Math.min(worldW - 80, S.motu + v * speed * dt)); }
    const gap = ch * 0.34;
    S.pingu += (S.motu - S.dir * gap - S.pingu) * Math.min(1, dt * 7);
    const sniff = v ? 0 : Math.sin(now() / 900) * ch * 0.12;
    S.dog += (S.motu + S.dir * ch * 0.62 + sniff - S.dog) * Math.min(1, dt * 4);

    const mv = Math.abs(S.motu - prev.m) > 0.3, pv = Math.abs(S.pingu - prev.p) > 0.3, dv = Math.abs(S.dog - prev.d) > 0.25;
    motu.style.left = S.motu + "px"; pingu.style.left = S.pingu + "px"; dog.style.left = S.dog + "px";
    motu.classList.toggle("walking", mv); pingu.classList.toggle("walking", pv); dog.classList.toggle("walking", dv);
    [motu, pingu].forEach(c => c.classList.toggle("flip", S.dir < 0));
    dog.classList.toggle("flip", dv ? S.dog < prev.d : S.dir < 0);
    const still = !mv && !pv;
    pingu.classList.toggle("hold", still); motu.classList.toggle("hold-l", still);
    // a heart now and then while they stand together
    if (still) { idleT += dt; heartT += dt; if (heartT > 5) { heartT = 0; popHearts(walkers, (S.motu + S.pingu) / 2, 85, 3, "px"); } } else { idleT = 0; heartT = 3; }

    cam = Math.max(0, Math.min(worldW - vw, S.motu - vw * 0.45));
    world.style.transform = `translateX(${-cam}px)`;
    farHills.style.transform = `translateX(${-cam * 0.12}px)`; nearHills.style.transform = `translateX(${-cam * 0.28}px)`;

    let near = null;
    PLACES.forEach(p => { const n = Math.abs(p.x - S.motu) < Math.max(150, ch * 0.9); p.el.classList.toggle("near", n); if (n) near = p; });
    const here = near || PLACES.reduce((a, b) => Math.abs(b.x - S.motu) < Math.abs(a.x - S.motu) ? b : a);
    PLACES.forEach(p => p.mini.classList.toggle("here", p === here));
    if (near !== S.near) {
      S.near = near;
      enterBtn.hidden = !near;
      if (near) { enterBtn.textContent = near.cta; if (Math.random() < 0.5) say(dog, "Woof! 🐾", 1400); }
    }
  }
  const now = () => performance.now();
  requestAnimationFrame(frame);

  /* ---------------- snow ---------------- */
  const cv = $("#snow"), cx = cv.getContext("2d");
  let flakes = [];
  function sizeSnow() {
    cv.width = innerWidth; cv.height = innerHeight;
    const n = Math.min(160, Math.round(innerWidth * innerHeight / 9000));
    flakes = Array.from({ length: n }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: 1 + Math.random() * 2.6, s: 20 + Math.random() * 50, w: Math.random() * 6.28 }));
  }
  sizeSnow(); addEventListener("resize", sizeSnow);
  let sLast = now();
  (function snow(t) {
    const dt = Math.min(0.05, (t - sLast) / 1000); sLast = t;
    if (!reduce && !document.hidden) {
      cx.clearRect(0, 0, cv.width, cv.height); cx.fillStyle = "rgba(255,255,255,.85)"; cx.beginPath();
      for (const f of flakes) {
        f.y += f.s * dt; f.w += dt; f.x += Math.sin(f.w) * 0.3 - 0.15;
        if (f.y > cv.height + 4) { f.y = -4; f.x = Math.random() * cv.width; }
        if (f.x < -4) f.x = cv.width + 4;
        cx.moveTo(f.x + f.r, f.y); cx.arc(f.x, f.y, f.r, 0, 6.283);
      }
      cx.fill();
    }
    requestAnimationFrame(snow);
  })(sLast);

  /* ---------------- music ---------------- */
  const soundBtn = $("#soundBtn");
  const music = X.music ? new Audio(X.music) : null;
  if (music) { music.loop = true; music.volume = 0.4; }
  function syncSound() {
    soundBtn.classList.toggle("off", !soundOn); soundBtn.setAttribute("aria-pressed", String(soundOn));
    if (music && S.started) soundOn ? music.play().catch(() => {}) : music.pause();
  }
  soundBtn.addEventListener("click", () => { soundOn = !soundOn; save(); syncSound(); });
  if (!music) soundBtn.hidden = true;

  /* ---------------- intro ---------------- */
  $("#introTitle").textContent = X.title;
  document.title = X.title;
  (() => {
    const host = $("#introChars");
    const p = person("pingu", "hold blush"), m = person("motu", "hold-l blush"), d = tiddu();
    p.style.left = "34%"; m.style.left = "56%"; d.style.left = "82%"; d.style.height = "40%";
    host.append(p, m, d);
  })();
  $("#startBtn").addEventListener("click", () => {
    $("#intro").classList.add("out");
    setTimeout(() => $("#intro").remove(), 900);
    S.started = true; syncSound();
    setTimeout(() => say(dog, "Woof! 🐾"), 900);
  });
  syncSound();

  /* ---------------- panels ---------------- */
  const panel = $("#panel"), card = $("#panelCard");
  let cleanup = null;
  function openPanel(id) {
    if (S.open) return;
    S.open = id; S.l = S.r = false; S.auto = null;
    [motu, pingu, dog].forEach(c => c.classList.remove("walking"));
    card.innerHTML = "";
    panel.hidden = false; panel.scrollTop = 0;
    cleanup = PANELS[id](card) || null;
    $("#closeBtn").focus({ preventScroll: true });
  }
  function closePanel() {
    if (cleanup) cleanup(); cleanup = null;
    panel.hidden = true; card.innerHTML = ""; S.open = null; last = now();
  }
  $("#closeBtn").addEventListener("click", closePanel);
  function markDone(id) {
    if (done.has(id)) return;
    done.add(id); save();
    const p = PLACES.find(q => q.id === id); p.el.classList.add("done"); p.mini.classList.add("done");
  }

  const lb = $("#lightbox");
  function lightbox(src, label) { $("img", lb).src = src; $("p", lb).textContent = label || ""; lb.hidden = false; }
  function closeLightbox() { lb.hidden = true; $("img", lb).removeAttribute("src"); }
  lb.addEventListener("click", closeLightbox);

  const pct = (n, d) => (n / d) * 100;
  function arc(el, x0, y0, x1, y1, lift, ms, alive) {
    return new Promise((res, rej) => {
      const t0 = now(), top = Math.max(y0, y1) + lift;
      const tick = t => {
        if (!alive()) return rej("stop");
        const k = Math.min(1, (t - t0) / (reduce ? 1 : ms));
        el.style.left = (x0 + (x1 - x0) * k) + "%";
        el.style.bottom = (y0 + (y1 - y0) * k + 4 * (top - Math.max(y0, y1)) * k * (1 - k)) + "%";
        k < 1 ? requestAnimationFrame(tick) : res();
      };
      requestAnimationFrame(tick);
    });
  }
  const wait = (ms, alive) => new Promise((res, rej) => setTimeout(() => alive() ? res() : rej("stop"), ms));

  /* ---------- the ending: growing old together ---------- */
  function forever(root) {
    const st = $("#fStage", root), sub = $("#fSub", root), play = $("#fPlay", root);
    const lines = X.forever.lines;
    let run = 0, pingu_ = null, motu_ = null;
    const alive = r => () => r === run && document.body.contains(st);
    const subtitle = t => { sub.classList.remove("on"); void sub.offsetWidth; sub.innerHTML = t; if (t) sub.classList.add("on"); };
    async function film() {
      const r = ++run, ok = alive(r);
      play.hidden = true; subtitle(""); st.classList.remove("aging", "ended");
      [pingu_, motu_].forEach(c => c && c.remove());
      const p = person("pingu", "hold"), m = person("motu", "hold-l");
      pingu_ = p; motu_ = m;
      [p, m].forEach(c => { c.style.transitionDuration = "0s"; });
      p.style.left = "22%"; m.style.left = "33%"; p.style.bottom = m.style.bottom = "9%";
      st.append(p, m);
      try {
        await wait(1800, ok);
        popHearts(st, 27, 62, 4);
        await wait(1400, ok);
        // the years go by
        st.classList.add("aging"); p.classList.add("old"); m.classList.add("old");
        p.classList.remove("hold"); m.classList.remove("hold-l");
        const W = st.clientWidth, H = st.clientHeight, ch = m.offsetHeight;
        const seatX = 0.66 * W;
        [p, m].forEach(c => { c.style.transitionDuration = "5s"; c.classList.add("walking"); });
        m.style.left = (seatX / W * 100) + "%";
        p.style.left = ((seatX - ch * 0.42) / W * 100) + "%";
        await wait(5100, ok);
        [p, m].forEach(c => { c.classList.remove("walking"); c.style.transitionDuration = "0s"; });
        await wait(500, ok);
        // she sits, he rests his head in her lap
        m.classList.add("sitting"); m.style.bottom = "12%";
        await wait(900, ok);
        p.classList.add("lying");
        p.style.left = ((seatX - ch * 0.26) / W * 100) + "%";
        p.style.bottom = ((0.12 * H - ch * 0.15) / H * 100) + "%";
        await wait(1000, ok);
        m.classList.add("hold-l", "blush");
        popHearts(st, seatX / W * 100, 60, 5);
        await wait(1300, ok);
        for (let i = 0; i < lines.length; i++) {
          subtitle(esc(lines[i]));
          await wait(i === lines.length - 1 ? 6500 : 3000, ok);
        }
        subtitle(`<span class="f-sig">${esc(X.signature)}</span>`);
        st.classList.add("ended");
        popHearts(st, seatX / W * 100, 60, 7);
        await wait(3500, ok);
        play.textContent = "↻"; play.setAttribute("aria-label", "Play again"); play.hidden = false;
      } catch { /* stopped */ }
    }
    play.addEventListener("click", film);
    return () => { run++; };
  }

  const PANELS = {
    /* ---------- the tree ---------- */
    tree(root) {
      const slots = [[50, 30], [40, 48], [60, 47], [33, 62], [52, 64], [68, 60], [28, 78], [72, 79]];
      const photos = X.tree.slice(0, slots.length);
      root.innerHTML = `
        <h2>Christmas Tree</h2>
        <p class="how">Tap a photo to hang it on the tree</p>
        <div class="tree-wrap" id="treeWrap">${treeArt()}${photos.map((_, i) => `<div class="slot" style="left:${slots[i][0]}%;top:${slots[i][1]}%"></div>`).join("")}</div>
        <div class="tray">${photos.map((p, i) => `<button data-i="${i}" aria-label="Hang photo ${i + 1}"><img src="${esc(p.src)}" alt="" loading="lazy"></button>`).join("")}</div>`;
      const wrap = $("#treeWrap", root), slotEls = $$(".slot", root);
      let n = 0;
      const hang = i => {
        const s = slotEls[n++]; s.classList.add("filled"); s.dataset.i = i;
        s.innerHTML = `<img src="${esc(photos[i].src)}" alt="">`;
        $(`.tray [data-i="${i}"]`, root).classList.add("used");
        if (n === photos.length) {
          wrap.classList.add("lit"); markDone("tree");
          popHearts(wrap, 50, 85, 6);
        }
      };
      $$(".tray button", root).forEach(b => b.addEventListener("click", () => hang(+b.dataset.i)));
      slotEls.forEach(s => s.addEventListener("click", () => { if (s.dataset.i != null) { const p = photos[+s.dataset.i]; lightbox(p.src, p.label); } }));
      if (done.has("tree")) photos.forEach((_, i) => hang(i));
    },

    /* ---------- 8 December ---------- */
    bday(root) {
      const B = X.birthday;
      root.innerHTML = `
        <h2>${esc(B.tag)}</h2>
        <p class="how">Tap the gift</p>
        <div class="bday">
          <button class="gift" id="gift" aria-label="Open the gift">
            <span class="dog-name">${esc(B.tiddu)}</span>
            <div class="lid"></div><div class="box"></div>
            <span class="gtag">${esc(B.tag)}</span>
          </button>
          <button class="polaroid" id="bdayPol"><img src="${esc(B.photo)}" alt=""><p>${esc(B.caption)}</p></button>
        </div>`;
      const gift = $("#gift", root), pol = $("#bdayPol", root), d = tiddu();
      gift.prepend(d);
      let live = true;
      gift.addEventListener("click", () => {
        if (gift.classList.contains("open")) { d.classList.add("jump"); say(d, "Woof! 🐾", 1500); setTimeout(() => d.classList.remove("jump"), 1200); return; }
        gift.classList.add("open"); pol.classList.add("show"); markDone("bday");
        setTimeout(() => { if (!live) return; d.classList.add("jump"); say(d, "Woof! 🐾", 1800); popHearts(gift, 50, 95, 6); }, 1100);
        setTimeout(() => live && d.classList.remove("jump"), 2600);
      });
      pol.addEventListener("click", () => lightbox(B.photo, B.caption));
      return () => { live = false; };
    },

    /* ---------- snow basketball ---------- */
    court(root) {
      const K = X.court;
      root.innerHTML = `
        <h2>Snow Court</h2>
        <p class="how">Tap Shoot when the line is in the green</p>
        <div class="stage court-stage" id="cStage"><div class="snowfall"></div><div class="floor"></div>
          <div class="hoop"><div class="pole"></div><div class="board"></div><div class="rim"></div><div class="net"></div></div>
          <div class="ball" id="cBall" hidden>${C.ballSVG}</div>
        </div>
        <div class="meter"><span class="zone"></span><span class="needle"></span></div>
        <button class="big-btn" id="shootBtn">Shoot 🏀</button>
        <div class="msg-card" id="cMsg"></div>
        <div class="score" id="cScore"></div>`;
      const stage = $("#cStage", root), ball = $("#cBall", root), hoop = $(".hoop", root), zone = $(".zone", root), needle = $(".needle", root), msg = $("#cMsg", root), btn = $("#shootBtn", root);
      const m = person("motu", "with-ball"), p = person("pingu", "flip");
      stage.append(p, m);
      let live = true, raf = 0, nv = 0, zL = 40, zW = 22, misses = 0, score = 0, mi = 0, busy = false;
      const alive = () => live;
      const placeZone = () => { zL = 8 + Math.random() * (84 - zW); zone.style.left = zL + "%"; zone.style.width = zW + "%"; };
      placeZone();
      const t0 = now();
      const tick = t => { nv = 50 + 50 * Math.sin((t - t0) * 0.0031); needle.style.left = nv + "%"; raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      const show = (t) => { msg.textContent = t; msg.classList.remove("pop"); void msg.offsetWidth; msg.classList.add("pop"); };
      const rel = el => { const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(); return { s, r }; };
      btn.addEventListener("click", async () => {
        if (busy) return; busy = true; btn.disabled = true;
        const hit = nv >= zL && nv <= zL + zW;
        const { s, r } = rel(m), rim = $(".rim", stage).getBoundingClientRect();
        const hx = pct(r.left + r.width * 0.72 - s.left, s.width), hy = pct(s.bottom - (r.top + r.height * 0.45), s.height);
        const rx = pct(rim.left + rim.width / 2 - s.left, s.width), ry = pct(s.bottom - rim.top, s.height);
        m.classList.remove("with-ball"); m.classList.add("shoot");
        ball.hidden = false; ball.style.left = hx + "%"; ball.style.bottom = hy + "%";
        try {
          if (hit) {
            await arc(ball, hx, hy, rx, ry + 3, 28, 900, alive);
            hoop.classList.add("swish");
            await arc(ball, rx, ry + 3, rx, Math.max(4, ry - 22), 0, 350, alive);
            score++; misses = 0; zW = 22;
            show(K.messages[mi++ % K.messages.length]);
            p.classList.add("cheer"); m.classList.add("cheer");
            popHearts(stage, rx, ry, 6); markDone("court");
          } else {
            await arc(ball, hx, hy, rx - 4, ry + 4, 28, 900, alive);
            await arc(ball, rx - 4, ry + 4, rx - 22, 6, 12, 650, alive);
            misses++; zW = Math.min(40, 22 + misses * 6);
            show(K.misses[Math.floor(Math.random() * K.misses.length)]);
          }
          $("#cScore", root).textContent = score ? `Baskets: ${score}` : "";
          await wait(1100, alive);
        } catch { return; }
        ball.hidden = true; hoop.classList.remove("swish");
        m.classList.remove("shoot", "cheer"); m.classList.add("with-ball"); p.classList.remove("cheer");
        placeZone(); busy = false; btn.disabled = false;
      });
      return () => { live = false; cancelAnimationFrame(raf); };
    },

    /* ---------- bowling ---------- */
    bowl(root) {
      root.innerHTML = `
        <h2>Bowling Alley</h2>
        <p class="how">Tap Bowl when the ball lines up with the pins</p>
        <div class="lane-wrap" id="lane"><svg viewBox="0 0 300 440" id="laneSvg"></svg><div class="lane-chars"></div></div>
        <div class="frames"><span id="r1">–</span><span id="r2">–</span></div>
        <div class="msg-card" id="bMsg"></div>
        <button class="big-btn" id="bowlBtn">Bowl 🎳</button>`;
      const svg = $("#laneSvg", root), btn = $("#bowlBtn", root), msg = $("#bMsg", root);
      const L = (u, t) => ({ x: 150 + u * (55 + 65 * t) * 0.92, y: 40 + t * 390, s: 0.55 + 0.75 * t });
      const rows = [[0.215, [0]], [0.15, [-0.5, 0.5]], [0.085, [-1, 0, 1]], [0.02, [-1.5, -0.5, 0.5, 1.5]]];
      const pins = [];
      rows.slice().reverse().forEach(([t, us]) => us.forEach(k => pins.push({ u: k * 0.3, t })));
      svg.innerHTML = `
        <defs><linearGradient id="wood" x1="0" x2="1"><stop offset="0" stop-color="#d7a565"/><stop offset=".5" stop-color="#f0c98a"/><stop offset="1" stop-color="#d7a565"/></linearGradient></defs>
        <polygon points="78,40 222,40 290,432 10,432" fill="#3a2f45"/>
        <polygon points="${L(-1.08, 0).x},40 ${L(1.08, 0).x},40 ${L(1.08, 1).x},430 ${L(-1.08, 1).x},430" fill="url(#wood)"/>
        <path d="M150 40 V430" stroke="rgba(120,70,30,.15)" stroke-width="1"/>
        ${[-0.6, -0.3, 0, 0.3, 0.6].map(u => { const a = L(u, 0.72); return `<polygon points="${a.x},${a.y - 9} ${a.x - 5},${a.y + 4} ${a.x + 5},${a.y + 4}" fill="#a0602c" opacity=".7"/>`; }).join("")}
        <g id="pins">${pins.map((p, i) => { const a = L(p.u, p.t); return `<g transform="translate(${a.x} ${a.y}) scale(${a.s * 0.9})"><g class="pin" data-i="${i}"><path d="M0 -38 c6 0 7 7 4.5 13 c-2.5 6 7 11 7 20 c0 5 -4 5 -11.5 5 c-7.5 0 -11.5 0 -11.5 -5 c0 -9 9.5 -14 7 -20 c-2.5 -6 -1.5 -13 4.5 -13z" fill="#fff" stroke="#c9c2b8" stroke-width="1.2"/><path d="M-4.6 -24 h9.2 M-5.2 -20.5 h10.4" stroke="#c8202e" stroke-width="2.2"/></g></g>`; }).join("")}</g>
        <circle id="bBall" r="16" fill="#2b4fb8" stroke="#163070" stroke-width="2"/>
        <g id="bHoles" fill="#0e1d48"><circle r="2.4"/><circle r="2.4"/><circle r="2.4"/></g>`;
      const pinEls = $$(".pin", svg), bBall = $("#bBall", svg), holes = $$("#bHoles circle", svg);
      const lc = $(".lane-chars", root), m = person("motu", "blush"), p = person("pingu");
      m.style.left = "70%"; p.style.left = "30%"; lc.append(p, m);
      let live = true, raf = 0, aimU = 0, rolling = false, roll = 1, first = 0;
      const standing = new Set(pins.map((_, i) => i));
      const drawBall = (u, t) => { const a = L(u, t), r = 7 + 11 * t; bBall.setAttribute("cx", a.x); bBall.setAttribute("cy", a.y - r * 0.6); bBall.setAttribute("r", r); holes.forEach((h, i) => { h.setAttribute("cx", a.x + [-0.25, 0.2, 0][i] * r); h.setAttribute("cy", a.y - r * 0.6 + [-0.3, -0.35, 0.05][i] * r); h.setAttribute("r", r * 0.13); }); };
      const t0 = now();
      const aim = t => { if (!rolling) { aimU = Math.sin((t - t0) * 0.0024) * 0.95; drawBall(aimU, 0.97); } raf = requestAnimationFrame(aim); };
      raf = requestAnimationFrame(aim);
      const show = t => { msg.textContent = t; msg.classList.remove("pop"); void msg.offsetWidth; msg.classList.add("pop"); };
      const knock = i => { standing.delete(i); const e = pinEls[i], dir = pins[i].u >= 0 ? 1 : -1; e.style.transform = `translate(${dir * (20 + Math.random() * 20)}px, -${10 + Math.random() * 18}px) rotate(${dir * (70 + Math.random() * 40)}deg)`; e.classList.add("down"); };
      function hitPins(uEnd) {
        if (Math.abs(uEnd) > 0.95) return [];
        const hit = new Set();
        const live = [...standing];
        // a pocket shot on a full rack is a strike
        if (standing.size === 10 && Math.abs(uEnd) < 0.09) return live;
        live.forEach(i => { if (Math.abs(pins[i].u - uEnd) < 0.24) hit.add(i); });
        // pins falling into neighbours
        let grew = true;
        while (grew) {
          grew = false;
          live.forEach(i => {
            if (hit.has(i)) return;
            for (const j of hit) if (Math.abs(pins[i].u - pins[j].u) < 0.34 && pins[i].t < pins[j].t + 0.01 && Math.random() < 0.55) { hit.add(i); grew = true; break; }
          });
        }
        return [...hit];
      }
      const resetRack = () => { standing.clear(); pins.forEach((_, i) => { standing.add(i); pinEls[i].style.transform = ""; pinEls[i].classList.remove("down"); }); };
      btn.addEventListener("click", () => {
        if (rolling) return;
        if (roll === 3) { resetRack(); roll = 1; $("#r1", root).textContent = "–"; $("#r2", root).textContent = "–"; btn.textContent = "Bowl 🎳"; show(""); m.classList.remove("cheer"); p.classList.remove("cheer"); return; }
        rolling = true; btn.disabled = true;
        const u0 = aimU, start = now(), dur = reduce ? 1 : 1500;
        let done_ = false;
        const go = t => {
          if (!live) return;
          const k = Math.min(1, (t - start) / dur), tt = 0.97 - 0.95 * k, u = u0 * (0.72 + 0.28 * tt);
          drawBall(u, tt);
          if (!done_ && tt < 0.22) {
            done_ = true;
            const down = hitPins(u);
            down.forEach((i, n) => setTimeout(() => live && knock(i), n * 40));
            setTimeout(() => live && result(down.length, Math.abs(u) > 0.95), 700);
          }
          if (k < 1) requestAnimationFrame(go);
        };
        requestAnimationFrame(go);
      });
      function result(n, gutter) {
        const cheer = () => { m.classList.add("cheer"); p.classList.add("cheer"); popHearts(lc, 50, 90, 5); };
        if (roll === 1) {
          first = n; $("#r1", root).textContent = n === 10 ? "X" : String(n);
          if (n === 10) { show("STRIKE! 🎳🎉"); cheer(); end(); return; }
          show(gutter ? "Gutter ball 😅" : `${n} pin${n === 1 ? "" : "s"}! One more ball.`);
          roll = 2;
        } else {
          $("#r2", root).textContent = first + n === 10 ? "/" : String(n);
          if (first + n === 10) { show("SPARE! ✨"); cheer(); }
          else show(gutter ? "Gutter ball 😅" : `${first + n} pin${first + n === 1 ? "" : "s"} this frame!`);
          end(); return;
        }
        rolling = false; btn.disabled = false;
      }
      function end() { markDone("bowl"); roll = 3; rolling = false; btn.disabled = false; btn.textContent = "Play again 🎳"; }
      return () => { live = false; cancelAnimationFrame(raf); };
    },

    /* ---------- the snow globe + Pingu's message ---------- */
    globe(root) {
      const paras = String(X.message || "").split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
      root.innerHTML = `
        <h2>Snow Globe</h2>
        <p class="how">Tap the globe to shake it</p>
        <button class="globe-wrap" id="globe" aria-label="Shake the snow globe">
          <div class="globe"><div class="g-flakes"></div><div class="g-ground"></div>
            <div class="g-tree">${treeArt()}</div><div class="g-chars"></div></div>
          <div class="globe-base">Pingu &amp; Motu</div>
        </button>
        <div class="stage forever" id="fStage">
          <div class="f-tint"></div><div class="f-moon"></div><div class="snowfall"></div>
          <div class="f-ground"></div><div class="f-lamp"></div>
          <div class="bench"><i class="b-back"></i><i class="b-seat"></i><i class="b-leg l"></i><i class="b-leg r"></i></div>
          <div class="f-sub" id="fSub" aria-live="polite"></div>
          <button class="f-play" id="fPlay" aria-label="Play">▶</button>
        </div>
        <div class="letter">${paras.length ? paras.map(p => `<p>${esc(p)}</p>`).join("") + `<p class="sig">${esc(X.signature)}</p>` : `<p class="empty">✍️</p>`}</div>`;
      const g = $("#globe", root), gc = $(".g-chars", root), fl = $(".g-flakes", root);
      const p = person("pingu", "hold blush"), m = person("motu", "hold-l blush"), d = tiddu();
      p.style.left = "30%"; m.style.left = "48%"; d.style.left = "66%";
      gc.append(p, m, d);
      const flakesHTML = fast => Array.from({ length: 46 }, () => `<i class="flake" style="left:${Math.random() * 100}%;width:${3 + Math.random() * 4}px;height:${3 + Math.random() * 4}px;--dx:${Math.random() * 40 - 20}px;animation-duration:${(fast ? 2 : 5) + Math.random() * 5}s;animation-delay:-${Math.random() * 8}s"></i>`).join("");
      fl.innerHTML = flakesHTML(false);
      g.addEventListener("click", () => {
        g.classList.remove("shake"); void g.offsetWidth; g.classList.add("shake");
        fl.innerHTML = flakesHTML(true);
        popHearts(gc, 40, 95, 4);
        say(d, "Woof! 🐾", 1400);
      });
      markDone("globe");
      return forever(root);
    }
  };
})();
