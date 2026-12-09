(() => {
  "use strict";


  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.getElementById("primary-links");
  function showMenu(open) {
    menuButton.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  }
  menuButton.addEventListener("click", () => showMenu(menuButton.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", () => showMenu(false));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      showMenu(false);
      menuButton.focus();
    }
  });
  document.addEventListener("pointerdown", event => {
    if (!event.target.closest(".nav")) showMenu(false);
  });

  const poster = document.querySelector(".drop-poster");
  const stage = document.getElementById("pack-stage");
  const foil = document.getElementById("foil");
  const rip = document.getElementById("rip");
  const card = document.getElementById("pack-card");
  const label = document.getElementById("rip-label");
  const hint = document.getElementById("pack-hint");
  const announcement = document.getElementById("pack-status");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const samples = [
    { title: "Prismatic Evolutions", product: "Elite Trainer Box", retailer: "Target", art: "prismatic-evolutions-etb" },
    { title: "Delta Reign", product: "Booster Bundle", retailer: "Walmart", art: "delta-reign-booster-bundle" },
    { title: "30th Celebration", product: "Elite Trainer Box", retailer: "Indie hobby shop", art: "30th-celebration-etb" },
  ];
  let sampleIndex = 0;

  function togglePack() {
    const opening = card.hidden;
    const sample = samples[sampleIndex];
    if (opening) {
      document.getElementById("card-art").src = "assets/x/" + sample.art + ".jpg";
      document.getElementById("card-title").textContent = sample.title;
      document.getElementById("card-product").textContent = sample.product;
      document.getElementById("card-store").textContent = sample.retailer;
      announcement.textContent = "Sample alert. " + sample.title + " " + sample.product + " at " + sample.retailer + ", at MSRP.";
      label.textContent = "Get another pack";
      hint.textContent = "Illustrative alert · Sample " + (sampleIndex + 1) + " of " + samples.length;
      if (document.activeElement === foil) rip.focus({ preventScroll: true });
    } else {
      sampleIndex = (sampleIndex + 1) % samples.length;
      label.textContent = "Rip the pack";
      hint.textContent = "Open a sample restock alert.";
      announcement.textContent = "Another pack is ready to open.";
    }
    card.hidden = !opening;
    stage.classList.toggle("is-open", opening);
    foil.disabled = opening;
    foil.setAttribute("aria-expanded", String(opening));
    rip.setAttribute("aria-expanded", String(opening));
  }
  foil.addEventListener("click", togglePack);
  rip.addEventListener("click", togglePack);

  poster.addEventListener("pointermove", event => {
    if (reducedMotion.matches || event.pointerType === "touch") return;
    const rect = poster.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty("--tilt-x", x * 34 + "deg");
    stage.style.setProperty("--tilt-y", -y * 22 + "deg");
  });
  poster.addEventListener("pointerleave", () => {
    stage.style.removeProperty("--tilt-x");
    stage.style.removeProperty("--tilt-y");
  });

  let frame = 0;
  function movePack() {
    frame = 0;
    if (reducedMotion.matches) return;
    const progress = Math.max(0, Math.min(1, -poster.getBoundingClientRect().top / poster.offsetHeight));
    stage.style.setProperty("--float-y", -progress * 54 + "px");
    stage.style.setProperty("--scroll-turn", progress * 25 + "deg");
  }
  window.addEventListener("scroll", () => {
    if (!frame && !reducedMotion.matches) frame = requestAnimationFrame(movePack);
  }, { passive: true });
  movePack();
})();
