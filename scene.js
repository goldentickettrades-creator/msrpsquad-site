// MSRP Squad — WebGL layer: a glossy ribbon that draws itself as you scroll,
// led by a 3D ball that docks into the interactive "ball" spots on the page.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const D = document, root = D.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canvas = D.getElementById("gl");

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
} catch (e) { /* no WebGL: the SVG balls stay visible */ }

if (renderer) start();

function start() {
  const mobile = innerWidth < 760;
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const FOV = 30;
  const camera = new THREE.PerspectiveCamera(FOV, innerWidth / innerHeight, 10, 20000);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x334, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-0.6, 1, 1); scene.add(key);
  const rim = new THREE.DirectionalLight(0x8fa4ff, 1.4); rim.position.set(1, -0.4, -0.6); scene.add(rim);
  // lights follow the camera so shading is constant while scrolling
  const lightRig = new THREE.Group(); lightRig.add(key, rim, key.target); scene.add(lightRig);

  /* ---------- ribbon ---------- */
  const RED = new THREE.Color("#E02A22");
  const ribbonMat = new THREE.MeshPhysicalMaterial({ color: RED.clone(), roughness: 0.22, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08 });
  let ribbon = null, tipCap = null, curve = null, segs = 0, radial = mobile ? 12 : 20, reach = [];
  let ribbonR = 20, segLen = 10; const tipV = new THREE.Vector3();
  const capGeo = new THREE.SphereGeometry(1, 32, 16);
  tipCap = new THREE.Mesh(capGeo, ribbonMat); scene.add(tipCap);

  const pageRect = el => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, left: r.left, w: r.width, h: r.height, bottom: r.bottom + scrollY, cx: r.left + r.width / 2, cy: r.top + scrollY + r.height / 2 }; };
  const toWorld = (x, y, z = 0) => new THREE.Vector3(x - innerWidth / 2, -y, z);

  function buildRibbon() {
    const W = innerWidth;
    const S = id => { const el = D.getElementById(id); return el ? pageRect(el) : null; };
    const pts = [];
    const P = (fx, y, z) => pts.push(toWorld(fx * W, y, z));
    const hero = S("top"), race = S("race"), how = S("how"), pricing = S("pricing"), faq = S("faq"), fin = S("join");
    const fb = D.getElementById("finalBall");
    if (hero) { P(-0.15, hero.top + hero.h * .40, -200); P(0.28, hero.top + hero.h * .52, 140); P(0.6, hero.top + hero.h * .28, -320); P(0.97, hero.top + hero.h * .66, 80); P(0.55, hero.bottom + 30, 220); }
    if (race) {
      P(0.1, race.top + race.h * .25, -160); P(0.4, race.top + race.h * .5, 160);
      const cx = 0.22 * W, cy = race.top + race.h * .72, r = Math.min(0.1 * W, 150);
      for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI * 2; pts.push(toWorld(cx + Math.sin(a) * r * 1.2, cy - Math.cos(a) * r, Math.sin(a) * 260)); }
      P(0.7, race.bottom - race.h * .04, 120);
    }
    if (how) { P(0.9, how.top + how.h * .22, -160); P(0.55, how.top + how.h * .6, 160); P(0.08, how.top + how.h * .92, -200); }
    if (pricing) { P(0.92, pricing.top + pricing.h * .4, -320); P(0.42, pricing.bottom, 120); }
    if (faq) { P(0.96, faq.top + faq.h * .5, -200); P(0.62, faq.bottom - 20, 0); }
    if (fin) { P(0.18, fin.top + fin.h * .22, -160); }
    if (fb) { const b = pageRect(fb); pts.push(toWorld(b.cx - W * .12, b.cy + b.h * .1, -220)); pts.push(toWorld(b.cx, b.cy, -420)); }
    if (pts.length < 4) return;

    curve = new THREE.CatmullRomCurve3(pts, false, "centripetal", .5);
    const len = curve.getLength();
    segs = Math.round(Math.min(Math.max(len / (mobile ? 16 : 10), 400), mobile ? 1400 : 2600));
    const radius = Math.min(Math.max(W * .022, 12), 34);
    const geo = new THREE.TubeGeometry(curve, segs, radius, radial, false);
    if (ribbon) { ribbon.geometry.dispose(); scene.remove(ribbon); }
    ribbon = new THREE.Mesh(geo, ribbonMat); scene.add(ribbon);
    tipCap.scale.setScalar(radius);
    ribbonR = radius; segLen = len / segs;
    // reach[i] = deepest page-y reached by segment i (monotonic, for the scroll-driven draw)
    reach = new Float32Array(segs + 1); let m = -Infinity;
    for (let i = 0; i <= segs; i++) { m = Math.max(m, -curve.getPointAt(i / segs).y); reach[i] = m; }
  }

  /* ---------- ball ---------- */
  const ball = new THREE.Group(); scene.add(ball);
  const inner = new THREE.Group(); ball.add(inner);
  const redMat = new THREE.MeshPhysicalMaterial({ color: "#E02A22", roughness: .25, clearcoat: 1, clearcoatRoughness: .06 });
  const whiteMat = new THREE.MeshPhysicalMaterial({ color: "#f4f6ff", roughness: .3, clearcoat: 1, clearcoatRoughness: .1 });
  const blackMat = new THREE.MeshStandardMaterial({ color: "#14112a", roughness: .5 });
  const bottom = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), whiteMat);
  const innerMat = new THREE.MeshBasicMaterial({ color: "#3a1014", side: THREE.DoubleSide });
  const glowMat = new THREE.MeshBasicMaterial({ color: "#14112a" });
  const floorDisc = new THREE.Mesh(new THREE.CircleGeometry(.985, 64), glowMat); floorDisc.rotation.x = -Math.PI / 2; floorDisc.position.y = -.002;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(1.012, 1.012, .13, 64, 1, true), blackMat);
  const btnRing = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .16, 48), blackMat); btnRing.rotation.x = Math.PI / 2; btnRing.position.z = .95;
  const btn = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .08, 48), whiteMat); btn.rotation.x = Math.PI / 2; btn.position.z = 1.04;
  const btnGlow = new THREE.MeshBasicMaterial({ color: "#ffffff" });
  const btnCore = new THREE.Mesh(new THREE.CircleGeometry(.1, 32), btnGlow); btnCore.position.z = 1.085;
  inner.add(bottom, floorDisc, band, btnRing, btn, btnCore);
  // lid hinged at the back
  const hinge = new THREE.Group(); hinge.position.set(0, 0, -1); inner.add(hinge);
  const top = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), redMat); top.position.z = 1;
  const lidDisc = new THREE.Mesh(new THREE.CircleGeometry(.985, 64), innerMat); lidDisc.rotation.x = Math.PI / 2; lidDisc.position.set(0, .002, 1);
  hinge.add(top, lidDisc);
  // burst of light when it opens
  const burstMat = new THREE.MeshBasicMaterial({ color: "#FFE680", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const burst = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), burstMat); inner.add(burst);

  /* ---------- state ---------- */
  const anchors = [...D.querySelectorAll("[data-ball]")];
  const open = { hero: false, final: false };
  let spin = 0, burstAt = -1e9;
  const mouse = { x: 0, y: 0 };
  D.addEventListener("squad:pointer", e => { mouse.x = e.detail.x / innerWidth - .5; mouse.y = e.detail.y / innerHeight - .5; });
  D.addEventListener("squad:ball", e => {
    const d = e.detail;
    if (d.which in open && "open" in d) { open[d.which] = d.open; if (d.open) burstAt = performance.now(); }
    if (d.spin) spin += Math.PI * 4;
  });

  const cur = { x: innerWidth * .75, y: innerHeight * .5, z: 0, r: 120, lid: 0 };
  let smoothY = scrollY;
  let size = { w: 0, h: 0 };

  function resize() {
    const w = innerWidth, h = innerHeight;
    if (w === size.w && Math.abs(h - size.h) < 120 && ribbon) { size.h = h; renderer.setSize(w, h, false); camera.aspect = w / h; place(); camera.updateProjectionMatrix(); return; }
    size = { w, h };
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    place(); camera.updateProjectionMatrix();
    buildRibbon();
  }
  function place() {
    const h = innerHeight;
    camera.position.z = (h / 2) / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    camera.near = camera.position.z * .1; camera.far = camera.position.z * 4;
  }
  let rt; const rebuild = () => { clearTimeout(rt); rt = setTimeout(() => { size.w = 0; resize(); }, 180); };
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 120); });
  new ResizeObserver(rebuild).observe(D.body);
  D.fonts && D.fonts.ready.then(rebuild);
  resize();

  /* ---------- loop ---------- */
  const clock = new THREE.Clock();
  const k = (rate, dt) => reduce ? 1 : 1 - Math.pow(1 - rate, dt * 60);
  function frame() {
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
    const vh = innerHeight;
    smoothY += (scrollY - smoothY) * k(.14, dt);
    camera.position.x = 0; camera.position.y = -(smoothY + vh / 2);
    lightRig.position.copy(camera.position);

    // ribbon draw-on
    let tipIdx = segs;
    if (ribbon && reach.length) {
      const tipY = smoothY + vh * .82;
      let lo = 0, hi = segs;
      while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (reach[mid] <= tipY) lo = mid; else hi = mid - 1; }
      tipIdx = reduce ? segs : Math.max(2, lo);
      ribbon.geometry.setDrawRange(0, tipIdx * radial * 6);
      const tp = curve.getPointAt(tipIdx / segs); tipCap.position.copy(tp);
      tipCap.visible = tipIdx < segs;
      // tell the page where the ribbon is (a point a little behind the tip, on top of the tube) — Pikachu chases it
      camera.updateMatrixWorld();
      tipV.copy(curve.getPointAt(Math.max(0, tipIdx - 120 / segLen) / segs)); tipV.y += ribbonR; tipV.project(camera);
      D.dispatchEvent(new CustomEvent("squad:tip", { detail: { x: (tipV.x + 1) / 2 * innerWidth, y: (1 - tipV.y) / 2 * innerHeight, on: tipIdx < segs } }));
    }

    // where should the ball be? the most-centred visible anchor, else riding the ribbon tip
    let target = null, best = Infinity;
    for (const a of anchors) {
      const r = a.getBoundingClientRect();
      if (r.width < 4 || r.bottom < vh * .08 || r.top > vh * .92) continue;
      const d = Math.abs(r.top + r.height / 2 - vh / 2);
      if (d < best) { best = d; target = { x: r.left + r.width / 2, y: r.top + r.height / 2 + scrollY, z: 0, r: r.width / 2 * .9, which: a.dataset.ball }; }
    }
    if (!target && curve) {
      const tp = curve.getPointAt(Math.min(tipIdx, segs) / segs);
      target = { x: tp.x + innerWidth / 2, y: -tp.y, z: tp.z, r: Math.min(Math.max(innerWidth * .035, 22), 46), which: "ride" };
      if (tipIdx >= segs) target.r = 0.001;
    }
    if (target) {
      const f = k(target.which === "ride" ? .09 : .12, dt);
      cur.x += (target.x - cur.x) * f; cur.y += (target.y - cur.y) * f; cur.z += (target.z - cur.z) * f; cur.r += (target.r - cur.r) * f;
    }
    const docked = target && target.which !== "ride";
    const bob = reduce ? 0 : Math.sin(t * 1.6) * cur.r * .05;
    ball.position.copy(toWorld(cur.x, cur.y - bob, cur.z + (docked ? 60 : 0)));
    ball.scale.setScalar(Math.max(cur.r, .001));

    // rotation: docked → face viewer & follow the mouse; riding → roll with scroll
    spin *= reduce ? 0 : Math.pow(.92, dt * 60);
    const wantOpen = docked && open[target.which] ? 1 : 0;
    cur.lid += (wantOpen - cur.lid) * k(.12, dt);
    hinge.rotation.x = -cur.lid * 1.05;
    glowMat.color.setRGB(.08 + cur.lid * .92, .07 + cur.lid * .78, .16 + cur.lid * .14);
    let rx, ry, rz;
    if (docked) {
      rx = (reduce ? 0 : mouse.y * .5) + .18 + cur.lid * .55; ry = reduce ? 0 : mouse.x * .8 + Math.sin(t * .7) * .12; rz = reduce ? 0 : Math.sin(t * 1.1) * .06;
      ry += spin;
    } else {
      rx = smoothY * .006; ry = t * .4; rz = .3;
    }
    inner.rotation.x += (rx - inner.rotation.x) * k(.1, dt);
    inner.rotation.y += (ry - inner.rotation.y) * k(.1, dt);
    inner.rotation.z += (rz - inner.rotation.z) * k(.1, dt);

    // light burst
    const burstT = Math.max(0, 1 - (performance.now() - burstAt) / 700);
    burstMat.opacity = Math.sin(burstT * Math.PI) * .85;
    burst.scale.setScalar(.6 + (1 - burstT) * 1.4);
    burst.visible = burstT > 0;
    btnGlow.color.setHSL(.13, 1, .85 + Math.sin(t * 4) * .12 * (docked ? 1 : 0));

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  root.classList.add("gl-on");
  requestAnimationFrame(frame);
}
