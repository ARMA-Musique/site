// Photos de la jam : une nouvelle toutes les cinq secondes, tant que la section est visible. Liste dans agenda.js.
{
  const box = document.querySelector(".pic"), first = box.querySelector("img"), still = matchMedia("(prefers-reduced-motion:reduce)");
  const imgs = PHOTOS_JAM.map((p, i) => {
    if (!i) { first.src = p.image; return first; }
    const e = new Image(); e.dataset.src = p.image; if (p.haut) e.className = "top-edge"; box.append(e); return e;
  });
  let now = 0, timer = 0, visible = false, paused = still.matches;
  const load = i => { const e = imgs[i % imgs.length]; if (e.dataset.src) { e.src = e.dataset.src; delete e.dataset.src; } return e; };
  const label = () => {
    const l = document.documentElement.lang === "en" ? "en" : "fr";
    imgs.forEach((e, i) => { e.alt = PHOTOS_JAM[i][l]; e.setAttribute("aria-hidden", i !== now); });
    btn.setAttribute("aria-label", l === "en" ? (paused ? "Play the photos" : "Pause the photos") : (paused ? "Faire défiler les photos" : "Arrêter les photos"));
    btn.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="${paused ? "M7 4v16l13-8z" : "M6 4h4v16H6zM14 4h4v16h-4z"}"/></svg>`;
  };
  async function next() {
    const i = (now + 1) % imgs.length;
    try { await load(i).decode(); } catch { return plan(); }
    if (!paused) { imgs[now].classList.remove("on"); now = i; imgs[now].classList.add("on"); load(now + 1); label(); }
    plan();
  }
  function plan() { clearTimeout(timer); if (visible && !paused && !document.hidden) timer = setTimeout(next, 5000); }
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "pause";
  btn.onclick = () => { paused = !paused; label(); paused ? plan() : next(); };
  imgs[0].classList.add("on");
  if (imgs.length > 1) {
    box.append(btn); box.classList.add("many");
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) load(1); plan(); }).observe(box);
    document.addEventListener("visibilitychange", plan);
  }
  label(); document.addEventListener("langue", label);
}
