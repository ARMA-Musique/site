// Mouvement au défilement : chaque section entre à sa manière, une seule fois.
// Les cordes entre les concerts et sous les tarifs : voir cordes.js.
if (!matchMedia("(prefers-reduced-motion:reduce)").matches && "IntersectionObserver" in window) {
  // sélecteur, mouvement, décalage entre voisins (s)
  const PLAN = [
    ["section h2, .jam h2, .board>h3", "write", 0],
    [".concerts .when", "left", 0], [".concerts li>div:not(.when)", "rise", 0], [".concerts li>img", "open", 0],
    [".jam .big, #next", "rise", .12], [".pic", "curtain", 0],
    [".how .in>div, .three>div", "rise", .14],
    ["#past-list li", "hang", .13],
    [".asso .lead", "rise", 0], [".board li>img", "open", .1], [".board li>div", "rise", .1],
    [".price strong", "left", 0], [".gift figure", "rise", .14]
  ];
  const watch = new IntersectionObserver(list => {
    for (const { target: e, isIntersecting, boundingClientRect: r } of list) {
      if (!isIntersecting && r.top > 0) continue;
      watch.unobserve(e);
      e.offsetWidth; e.classList.remove("wait");
    }
  }, { rootMargin: "0px 0px -12% 0px" });
  const seen = new Set();
  const prepare = () => {
    for (const [sel, kind, gap] of PLAN) {
      // Après un changement de langue, les listes sont réécrites : pas de seconde entrée
      const again = seen.has(sel); seen.add(sel);
      for (const e of document.querySelectorAll(sel)) {
        if (e.classList.contains("mv") || again) continue;
        const i = [...e.parentElement.children].filter(x => x.matches(sel)).indexOf(e);
        const row = e.closest(".board li"), n = row ? [...row.parentElement.children].indexOf(row) % 2 : i % 4;
        if (gap && n) e.style.setProperty("--d", (n * gap).toFixed(2) + "s");
        e.classList.add("mv", kind);
        if (e.getBoundingClientRect().bottom > 0) { e.classList.add("wait"); watch.observe(e); }
      }
    }
  };
  prepare();
  document.addEventListener("langue", prepare);
}
