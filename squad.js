(() => {
"use strict";
const D = document, root = D.documentElement;
const $ = (s, c) => (c || D).querySelector(s);
const $$ = (s, c) => [...(c || D).querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const emit = (name, detail) => D.dispatchEvent(new CustomEvent(name, { detail }));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- menu ---------- */
const menuBtn = $(".menu-toggle"), menu = $("#primary-links");
const showMenu = open => { menuBtn.setAttribute("aria-expanded", String(open)); menu.classList.toggle("is-open", open); };
menuBtn.addEventListener("click", () => showMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", () => showMenu(false));
D.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("is-open")) { showMenu(false); menuBtn.focus(); } });
D.addEventListener("pointerdown", e => { if (!e.target.closest(".nav")) showMenu(false); });

/* ---------- split hero letters ---------- */
let ci = 0;
$$("[data-split]").forEach(w => {
  const t = w.textContent; w.textContent = ""; w.setAttribute("aria-label", t);
  [...t].forEach(c => { const s = D.createElement("span"); s.className = "ch"; s.textContent = c; s.setAttribute("aria-hidden", "true"); s.style.setProperty("--i", ci++); w.appendChild(s); });
});

/* ---------- ticker loop ---------- */
$$(".tk-t").forEach(t => { t.innerHTML += t.innerHTML; });

/* ---------- scroll: progress, nav theme, chapter parallax ---------- */
const prog = $("#progress"), nav = $("#nav");
const themed = $$("[data-theme]");
const chapNums = $$(".chap-n");
let ticking = false;
function onScroll() {
  const y = scrollY, h = root.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  const probe = 40;
  let dark = false;
  for (const s of themed) {
    const r = s.getBoundingClientRect();
    if (r.top <= probe && r.bottom > probe) { dark = /blue|night|red/.test(s.dataset.theme); break; }
  }
  if (y > $(".hero").offsetHeight + 200 && $(".foot").getBoundingClientRect().top < probe) dark = true;
  nav.dataset.on = dark ? "dark" : "light";
  if (!reduce) chapNums.forEach(n => {
    const r = n.getBoundingClientRect();
    n.style.setProperty("--p", ((r.top + r.height / 2) / innerHeight - .5).toFixed(3));
  });
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener("resize", onScroll); onScroll();

/* ---------- reveal ---------- */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .2, rootMargin: "0px 0px -8% 0px" }) : null;
$$("[data-r], .chap").forEach(el => io ? io.observe(el) : el.classList.add("in"));

/* ---------- cursor + magnetic + hero parallax ---------- */
const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; emit("squad:pointer", mouse); }, { passive: true });
if (fine && !reduce) {
  const cur = $("#cursor"); let cx = mouse.x, cy = mouse.y;
  (function loop() { cx += (mouse.x - cx) * .22; cy += (mouse.y - cy) * .22; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  D.addEventListener("pointerover", e => cur.classList.toggle("big", !!e.target.closest("a,button,.ball-anchor")));
  $$(".mag").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });
  const peeks = $$(".peek");
  (function par() {
    const dx = (mouse.x / innerWidth - .5), dy = (mouse.y / innerHeight - .5);
    peeks.forEach(p => { const d = +p.dataset.depth; p.style.transform = `translate(${dx * -60 * d}px,${dy * -40 * d + scrollY * -.25 * d}px) rotate(${dx * 8 * d}deg)`; });
    requestAnimationFrame(par);
  })();
}

/* ---------- confetti ---------- */
function confetti(x, y, n = 60) {
  if (reduce) return;
  const cols = ["#FFC700", "#1E40FF", "#E8423A", "#fff", "#3ddc97"];
  for (let i = 0; i < n; i++) {
    const c = D.createElement("i"); c.className = "confetti";
    c.style.background = pick(cols); c.style.left = x + "px"; c.style.top = y + "px";
    D.body.appendChild(c);
    const a = rand(0, Math.PI * 2), v = rand(180, 520);
    c.animate([
      { transform: "translate(0,0) rotate(0)", opacity: 1 },
      { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v - 200}px) rotate(${rand(-720, 720)}deg)`, opacity: 1, offset: .6 },
      { transform: `translate(${Math.cos(a) * v * 1.2}px,${Math.sin(a) * v + 300}px) rotate(${rand(-900, 900)}deg)`, opacity: 0 }
    ], { duration: rand(1100, 1800), easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => c.remove();
  }
}
window.squadConfetti = confetti;
const centerOf = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

/* ---------- hero ball → sample alert ---------- */
const samples = [
  { title: "Prismatic Evolutions", product: "Elite Trainer Box", retailer: "Target", art: "prismatic-evolutions-etb" },
  { title: "Delta Reign", product: "Booster Bundle", retailer: "Walmart", art: "delta-reign-booster-bundle" },
  { title: "30th Celebration", product: "Elite Trainer Box", retailer: "Indie hobby shop", art: "30th-celebration-etb" },
];
let si = 0;
const heroBall = $("#heroBall"), card = $("#alertCard"), hint = $("#heroHint");
function fillCard() {
  const s = samples[si];
  $("#acArt").src = `assets/x/${s.art}.jpg`; $("#acTitle").textContent = s.title;
  $("#acProduct").textContent = s.product; $("#acStore").textContent = s.retailer;
  $("#acCount").textContent = `Illustrative · Sample ${si + 1} of ${samples.length}`;
}
heroBall.addEventListener("click", () => {
  if (!card.hidden) { card.hidden = true; emit("squad:ball", { which: "hero", open: false }); hint.innerHTML = '<span class="blink"></span> Tap the ball · sample alert'; return; }
  emit("squad:ball", { which: "hero", open: true });
  const [x, y] = centerOf(heroBall); confetti(x, y, 40);
  setTimeout(() => { fillCard(); card.hidden = false; hint.innerHTML = '<span class="blink"></span> Tap the ball to close'; }, reduce ? 0 : 380);
});
$("#acNext").addEventListener("click", () => {
  si = (si + 1) % samples.length; card.hidden = true; void card.offsetWidth; fillCard(); card.hidden = false;
});

/* ---------- 01 race ---------- */
(() => {
  const go = $("#raceGo"), cp = $("#cardPro"), cf = $("#cardFree"), bp = $("#barPro"), bf = $("#barFree"), kp = $("#clkPro"), kf = $("#clkFree");
  let run = false;
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  go.addEventListener("click", () => {
    if (run) return; run = true; go.textContent = "Sending…";
    cp.classList.remove("on"); cf.classList.remove("on"); bp.style.width = bf.style.width = "0"; kp.textContent = kf.textContent = "0:00";
    emit("squad:ball", { which: "race", spin: true });
    requestAnimationFrame(() => { bp.style.width = "100%"; cp.classList.add("on"); });
    const dur = reduce ? 200 : 4200, t0 = performance.now();
    (function tick(now) {
      const p = Math.min(1, (now - t0) / dur); kf.textContent = fmt(p * 120); bf.style.width = p * 100 + "%";
      if (p < 1) requestAnimationFrame(tick); else { cf.classList.add("on"); go.textContent = "⚡ Send it again"; run = false; }
    })(t0);
  });
})();

/* ---------- 03 pricing ---------- */
(() => {
  const btns = $$(".toggle button");
  const num = $("#priceNum"), unit = $("#priceUnit"), trial = $("#proTrial"), cta = $("#proCta"), price = $("#proPrice");
  const M = { n: "$7.99", u: "/mo", t: "5-day free trial on monthly plans", c: "Start $7.99/mo trial", h: "https://whop.com/checkout/plan_wRdUoSanqycct" };
  const A = { n: "$69", u: "/yr", t: "Billed yearly, no free trial", c: "Go annual $69/yr", h: "https://whop.com/checkout/plan_GebG6GXobo9KQ" };
  btns.forEach(b => b.addEventListener("click", () => {
    const a = b.dataset.period === "annual" ? A : M;
    btns.forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    price.classList.add("flip");
    setTimeout(() => { num.textContent = a.n; unit.textContent = a.u; trial.textContent = a.t; cta.textContent = a.c; cta.href = a.h; price.classList.remove("flip"); }, 200);
  }));
  $$("[data-tilt]").forEach(el => {
    el.addEventListener("pointermove", e => {
      if (reduce) return; const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", ((x - .5) * 8).toFixed(2) + "deg"); el.style.setProperty("--rx", ((.5 - y) * 8).toFixed(2) + "deg");
      el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%"); el.classList.add("act");
    });
    el.addEventListener("pointerleave", () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); el.classList.remove("act"); });
  });
})();

/* ---------- 04 faq ---------- */
$$(".q").forEach(q => q.addEventListener("click", () => {
  const qa = q.parentNode, open = !qa.classList.contains("open");
  $$(".qa.open").forEach(o => { if (o !== qa) { o.classList.remove("open"); $(".q", o).setAttribute("aria-expanded", "false"); } });
  qa.classList.toggle("open", open); q.setAttribute("aria-expanded", open);
}));

/* ---------- 05 final ball ---------- */
(() => {
  const b = $("#finalBall"), rev = $("#finalReveal"), sec = $("#join");
  let done = false;
  const open = () => {
    if (done) return; done = true;
    emit("squad:ball", { which: "final", open: true });
    b.setAttribute("aria-expanded", "true"); sec.classList.add("opened");
    setTimeout(() => { rev.classList.add("on"); const [x, y] = centerOf(b); confetti(x, y, 90); }, reduce ? 0 : 450);
  };
  b.addEventListener("click", open);
  if (reduce) open();
})();

})();
