// MSRP Squad — wild Pokémon running around the page.
// Pikachu chases the ribbon; the rest roam their section's floor.
// Rush them with the mouse and they bolt. Sneak up and click (or tap) to throw a Poké Ball.
(() => {
"use strict";
const D = document;
if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

const CDN = "https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/showdown/";
const mobile = innerWidth < 760;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const SCALE = mobile ? 1.2 : 1.7, MAXH = mobile ? 84 : 140, FLOOR = mobile ? 10 : 16, GAP = mobile ? 52 : 74, BALLR = mobile ? 13 : 16;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// who lives where — kind: run | fly | float | sleep. m: desktop only
const CAST = {
  top:     [{ id: 133, n: "Eevee", kind: "run", spd: 150 }],
  race:    [{ id: 448, n: "Lucario", kind: "run", spd: 240 }, { id: 6, n: "Charizard", kind: "fly", spd: 190 }],
  how:     [{ id: 4, n: "Charmander", kind: "run", spd: 120, trio: 0 }, { id: 7, n: "Squirtle", kind: "run", spd: 120, trio: 1 }, { id: 1, n: "Bulbasaur", kind: "run", spd: 120, trio: 2, m: 1 }],
  pricing: [{ id: 94, n: "Gengar", kind: "float", spd: 80 }, { id: 197, n: "Umbreon", kind: "run", spd: 200, m: 1 }],
  faq:     [{ id: 54, n: "Psyduck", kind: "run", spd: 70 }, { id: 143, n: "Snorlax", kind: "sleep", spd: 0, m: 1 }, { id: 39, n: "Jigglypuff", kind: "run", spd: 85, m: 1 }],
  join:    [{ id: 151, n: "Mew", kind: "float", spd: 110 }, { id: 149, n: "Dragonite", kind: "fly", spd: 160, m: 1 }, { id: 658, n: "Greninja", kind: "run", spd: 270, m: 1 }],
};
const PIKA = { id: 25, n: "Pikachu", kind: "lead", spd: 620, lead: 1 };
const BALL = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" fill="#fff" stroke="#14112a" stroke-width="7"/><path d="M5 50a45 45 0 0 1 90 0z" fill="#E02A22" stroke="#14112a" stroke-width="7"/><circle cx="50" cy="50" r="14" fill="#fff" stroke="#14112a" stroke-width="7"/></svg>';

const layer = D.createElement("div"); layer.id = "wild"; layer.setAttribute("aria-hidden", "true");
const toastEl = D.createElement("div"); toastEl.className = "wild-toast"; toastEl.setAttribute("role", "status");
D.body.append(layer, toastEl);

let W = D.documentElement.clientWidth;
const secs = [...D.querySelectorAll("section.sec[id]")].filter(s => CAST[s.id]).map(el => ({
  el, id: el.id, dark: /night|blue/.test(el.dataset.theme || ""), top: 0, bottom: 0, spawned: false
}));
function measure() {
  W = D.documentElement.clientWidth;
  const sy = scrollY;
  for (const s of secs) { const r = s.el.getBoundingClientRect(); s.top = r.top + sy; s.bottom = r.bottom + sy; }
}
measure();
addEventListener("resize", measure);
addEventListener("load", measure);
if ("ResizeObserver" in window) new ResizeObserver(measure).observe(D.body);

const catchable = Object.values(CAST).flat().filter(d => !(mobile && d.m)).map(d => d.n);
const caught = new Set();
const mons = [];

function makeMon(def, sec) {
  const el = D.createElement("div"); el.className = "mon" + (sec && sec.dark ? " lit" : "");
  const sh = D.createElement("i"); sh.className = "sh";
  const img = new Image(); img.alt = ""; img.draggable = false; img.decoding = "async";
  el.append(sh, img);
  if (def.kind === "sleep") el.insertAdjacentHTML("beforeend", '<span class="zz"><i>z</i><i>z</i><i>Z</i></span>');
  const m = {
    def, sec, el, img, sh, w: 0, h: 0, x: 0, y: 0, sy: null, lift: 0, dir: Math.random() < .5 ? -1 : 1,
    phase: rand(0, 6), hop: 0, hopDur: .45, hopH: 0, idle: 0, flee: 0, calm: 0, wait: 0,
    alt: rand(.16, .4), seed: rand(0, 99), busy: false, gone: false, ready: false, vis: true, hidden: false
  };
  img.onload = () => {
    const s = Math.min(SCALE, MAXH / img.naturalHeight);
    m.w = Math.round(img.naturalWidth * s); m.h = Math.round(img.naturalHeight * s);
    el.style.width = m.w + "px"; el.style.height = m.h + "px";
    spawnAt(m, false); m.ready = true;
    requestAnimationFrame(() => el.classList.add("on"));
  };
  img.src = CDN + def.id + ".gif";
  el.addEventListener("pointerdown", e => { e.preventDefault(); e.stopPropagation(); throwAt(m); });
  layer.appendChild(el); mons.push(m);
  return m;
}

function bounds(m) { return [24 + m.w / 2, W - 24 - m.w / 2]; }
function spawnAt(m, fromEdge) {
  const [lo, hi] = bounds(m);
  if (m.def.kind === "fly") { m.x = m.dir > 0 ? -m.w : W + m.w; m.wait = performance.now() + (fromEdge ? 1500 : rand(0, 2500)); return; }
  if (m.def.kind === "lead") return;
  if (fromEdge) { m.dir = Math.random() < .5 ? 1 : -1; m.x = m.dir > 0 ? lo : hi; }
  else m.x = m.def.trio ? clamp(W * .3 - m.def.trio * GAP, lo, hi) : rand(lo, hi);
  if (m.def.trio !== undefined) m.dir = 1;
}

// spawn each section's crew when it gets close to the screen (keeps the first load light)
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const s = secs.find(x => x.el === e.target); if (!s || s.spawned) return;
  s.spawned = true; io.unobserve(s.el);
  CAST[s.id].filter(d => !(mobile && d.m)).forEach(d => makeMon(d, s));
}), { rootMargin: "600px 0px" });
secs.forEach(s => io.observe(s.el));

// Pikachu rides the ribbon (falls back to roaming the hero if WebGL is off)
const pika = makeMon(PIKA, null);
let tip = null;
D.addEventListener("squad:tip", e => { tip = e.detail; });
setTimeout(() => {
  if (tip) return;
  pika.def = { ...PIKA, kind: "run", spd: 210 }; pika.sec = secs.find(s => s.id === "top") || secs[0];
  if (pika.ready) spawnAt(pika, false);
}, 2500);

/* ---------- movement ---------- */
function hop(m, dur, h) { if (m.hop > 0) return; m.hop = m.hopDur = dur; m.hopH = h; }
function bang(m) {
  const b = D.createElement("b"); b.className = "bang"; b.textContent = "!";
  m.el.appendChild(b); setTimeout(() => b.remove(), 700);
}
function spook(m, fromX) {
  const now = performance.now();
  m.flee = now + 900; m.calm = now + 2200; m.idle = 0;
  m.dir = m.x >= fromX ? 1 : -1;
  if (m.def.kind !== "fly") hop(m, .38, m.h * .45);
  bang(m);
}

function stepRun(m, dt, now, t) {
  const [lo, hi] = bounds(m), floatY = m.def.kind === "float";
  const lead = m.def.trio ? mons.find(o => o.sec === m.sec && o.def.trio === 0 && !o.gone && !o.busy) : null;
  let sp = 0;
  if (now < m.flee) sp = m.def.spd * 2.6;
  else if (lead) {
    const d = clamp(lead.x - lead.dir * GAP * m.def.trio, lo, hi) - m.x;
    if (Math.abs(d) > 3) { m.dir = Math.sign(d); sp = Math.min(Math.abs(d) / dt, m.def.spd * 1.6); }
  } else if (now < m.idle) sp = 0;
  else {
    sp = m.def.spd;
    if (Math.random() < dt * .12) { m.idle = now + rand(700, 2200); if (Math.random() < .5) m.dir *= -1; }
  }
  if (sp && !floatY && Math.random() < dt * .2) hop(m, .42, m.h * .3);
  m.x += m.dir * sp * dt;
  if (m.x < lo) { m.x = lo; m.dir = 1; } else if (m.x > hi) { m.x = hi; m.dir = -1; }
  m.phase += dt * Math.max(sp, 40) / 14;
  m.y = m.sec.bottom - FLOOR;
  m.lift = floatY ? 46 + (Math.sin(t * 1.7 + m.seed) + 1) * 16 : sp ? Math.abs(Math.sin(m.phase)) * Math.min(9, m.h * .1) : 0;
}
function stepFly(m, dt, now, t) {
  if (now < m.wait) { m.vis = false; return; }
  m.vis = true;
  m.x += m.dir * m.def.spd * (now < m.flee ? 2.4 : 1) * dt;
  m.y = m.sec.top + (m.sec.bottom - m.sec.top) * m.alt + Math.sin(t * 1.2 + m.seed) * 30;
  m.lift = 0;
  if ((m.dir > 0 && m.x > W + m.w) || (m.dir < 0 && m.x < -m.w)) { m.dir *= -1; m.wait = now + rand(2500, 6000); m.alt = rand(.14, .42); }
}
// is the ribbon point hidden behind an opaque card (the ribbon draws under page content)?
const bgCache = new WeakMap();
function solid(el) {
  if (!bgCache.has(el)) { const c = getComputedStyle(el).backgroundColor, a = c.match(/[\d.]+/g); bgCache.set(el, !!a && (a.length < 4 || +a[3] > .5)); }
  return bgCache.get(el);
}
function behindCard(x, y) {
  for (const el of D.elementsFromPoint(x, y)) {
    if (el.closest("#wild") || el.id === "gl") continue;
    for (let n = el; n && n !== D.body; n = n.parentElement) {
      if (n.matches("section, .foot")) return false;
      if (solid(n)) return true;
    }
    return false;
  }
  return false;
}
let coverAt = 0;
function stepLead(m, dt) {
  if (!tip || !tip.on) { m.vis = false; return; }
  m.vis = true;
  const now = performance.now();
  if (now - coverAt > 160) { coverAt = now; m.el.classList.toggle("on", !behindCard(clamp(tip.x, 1, W - 1), clamp(tip.y + 6, 1, innerHeight - 1))); }
  const [lo, hi] = bounds(m), d = clamp(tip.x, lo, hi) - m.x;
  if (m.sy === null) { m.x = clamp(tip.x, lo, hi); m.sy = tip.y; }
  if (Math.abs(d) > 4) {
    const sp = Math.min(Math.abs(d) / dt, m.def.spd);
    m.dir = Math.sign(d); m.x += m.dir * sp * dt; m.phase += dt * sp / 12;
    m.lift = Math.abs(Math.sin(m.phase)) * 8;
  } else m.lift = 0;
  m.sy += (tip.y - m.sy) * Math.min(1, dt * 14);
  m.y = m.sy + scrollY;
}

function draw(m, t) {
  const lift = m.lift + (m.hl || 0), top = m.y - m.h - lift - scrollY;
  const show = m.vis && !m.gone && top < innerHeight + 60 && top + m.h > -60;
  if (!show) { if (!m.hidden) { m.el.style.visibility = "hidden"; m.hidden = true; } return; }
  if (m.hidden) { m.el.style.visibility = ""; m.hidden = false; }
  m.el.style.transform = `translate3d(${(m.x - m.w / 2).toFixed(1)}px,${top.toFixed(1)}px,0)`;
  const breathe = m.def.kind === "sleep" ? 1 + Math.sin(t * 1.8) * .035 : 1;
  m.img.style.transform = `scale(${m.dir > 0 ? -1 : 1},${breathe})`; // sprites face left
  const air = m.def.kind === "fly" ? 1 : Math.min(lift / 90, .7);
  m.sh.style.transform = `translateY(${lift.toFixed(1)}px) scale(${1 - air})`;
  m.sh.style.opacity = m.def.kind === "fly" ? 0 : 1 - air;
}

/* ---------- catching ---------- */
let throwing = null;
function throwAt(m) {
  if (throwing || m.busy || m.gone || !m.ready) return;
  m.busy = true; m.idle = 0;
  const ball = D.createElement("div"); ball.className = "wild-ball"; ball.innerHTML = BALL;
  ball.style.width = ball.style.height = BALLR * 2 + "px";
  layer.appendChild(ball);
  throwing = { m, ball, phase: "throw", t: 0, sx: W / 2, sy: scrollY + innerHeight + 40, ex: m.x, ey: m.y - m.lift - m.h * .5, floor: m.y };
}
function stepThrow(dt) {
  const T = throwing, m = T.m; T.t += dt;
  let px = T.ex, py = T.ey, rot = 0, sc = 1;
  if (T.phase === "throw") {
    const p = Math.min(T.t / .5, 1), e = 1 - Math.pow(1 - p, 2);
    px = T.sx + (T.ex - T.sx) * e; py = T.sy + (T.ey - T.sy) * e - Math.sin(Math.PI * p) * 260; rot = p * 900;
    if (p >= 1) { T.phase = "suck"; T.t = 0; m.el.classList.add("suck"); }
  } else if (T.phase === "suck") {
    sc = 1 + Math.sin(Math.min(T.t / .3, 1) * Math.PI) * .3;
    if (T.t > .32) { T.phase = "drop"; T.t = 0; m.gone = true; }
  } else if (T.phase === "drop") {
    const p = Math.min(T.t / .3, 1);
    py = T.ey + (T.floor - BALLR - T.ey) * p * p;
    if (p >= 1) { T.phase = "wobble"; T.t = 0; }
  } else if (T.phase === "wobble") {
    py = T.floor - BALLR;
    const k = Math.floor(T.t / .55), f = (T.t % .55) / .55;
    rot = k < 3 && f < .5 ? Math.sin(f / .5 * Math.PI) * 26 * (k % 2 ? -1 : 1) : 0;
    if (T.t > 1.75) { resolve(T, px, py); return; }
  }
  T.ball.style.transform = `translate3d(${(px - BALLR).toFixed(1)}px,${(py - BALLR - scrollY).toFixed(1)}px,0) rotate(${rot.toFixed(1)}deg) scale(${sc})`;
}
function resolve(T, px, py) {
  const m = T.m, n = m.def.n;
  throwing = null;
  const free = m.def.lead || Math.random() < .22;
  T.ball.classList.add(free ? "burst" : "done");
  setTimeout(() => T.ball.remove(), free ? 400 : 1100);
  if (free) {
    m.gone = false; m.busy = false; m.el.classList.remove("suck");
    if (m.def.kind !== "lead") spook(m, px - m.dir);
    else { hop(m, .4, m.h * .5); bang(m); }
    toast(m.def.lead ? "Pikachu refuses to go in the ball! ⚡" : `Oh no! <b>${n}</b> broke free!`);
    return;
  }
  caught.add(n);
  if (window.squadConfetti) window.squadConfetti(px, py - scrollY, 50);
  const all = catchable.every(c => caught.has(c));
  toast(all ? "You caught 'em all! Now go catch the restocks ↓" : `Gotcha! <b>${n}</b> was caught! <span>${caught.size}/${catchable.length}</span>`, all ? 4200 : 2600);
  setTimeout(() => {
    m.el.classList.remove("suck"); m.busy = false; m.gone = false; m.flee = 0;
    spawnAt(m, true);
  }, 8000);
}

let toastT;
function toast(html, ms = 2600) {
  toastEl.innerHTML = html; toastEl.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("on"), ms);
}

/* ---------- spook on fast mouse ---------- */
let lx = 0, ly = 0, lt = 0, hinted = false;
addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  const now = performance.now(), dtm = Math.max(now - lt, 8);
  const speed = Math.hypot(e.clientX - lx, e.clientY - ly) / dtm * 1000;
  lx = e.clientX; ly = e.clientY; lt = now;
  if (speed < 1100) return;
  const mx = e.clientX, my = e.clientY + scrollY;
  for (const m of mons) {
    if (!m.ready || m.gone || m.busy || m.hidden || m.def.kind === "sleep" || m.def.kind === "lead" || now < m.calm) continue;
    const cy = m.y - m.lift - m.h / 2;
    if (Math.abs(mx - m.x) < m.w / 2 + 70 && Math.abs(my - cy) < m.h / 2 + 60) {
      spook(m, mx);
      if (!hinted) { hinted = true; toast("Too fast! Sneak up <b>slowly</b> to catch them."); }
    }
  }
}, { passive: true });

setTimeout(() => toast(fine ? "Wild Pokémon appeared! <b>Click</b> one to throw a ball." : "Wild Pokémon appeared! <b>Tap</b> to catch.", 3600), 2600);

/* ---------- loop ---------- */
let last = performance.now();
(function loop(now) {
  const dt = Math.min((now - last) / 1000, .05), t = now / 1000; last = now;
  for (const m of mons) {
    if (!m.ready) continue;
    if (!m.busy) {
      const k = m.def.kind;
      if (k === "lead") stepLead(m, dt);
      else if (k === "fly") stepFly(m, dt, now, t);
      else if (k === "sleep") { m.y = m.sec.bottom - FLOOR; m.lift = 0; }
      else stepRun(m, dt, now, t);
    }
    if (m.hop > 0) m.hop = Math.max(0, m.hop - dt);
    m.hl = m.hop > 0 ? Math.sin(Math.PI * (1 - m.hop / m.hopDur)) * m.hopH : 0;
    draw(m, t);
  }
  if (throwing) stepThrow(dt);
  requestAnimationFrame(loop);
})(last);
})();
