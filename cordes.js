// Les cordes entre les concerts et sous les tarifs : chaque pincement joue la note suivante du morceau, au luth.
// On pince en traversant la corde avec la souris, en la touchant, ou au clavier (Entrée ou Espace).
{
  const NS = "http://www.w3.org/2000/svg", still = matchMedia("(prefers-reduced-motion:reduce)");
  // Entre les concerts, dans l'ordre des dates (notes MIDI)
  const AIRS = [
    // Partie de clarino, d'après l'édition de 1609 ; un ton plus haut, comme avec les sourdines
    { nom: "Monteverdi, Toccata de L’Orfeo", en: "Monteverdi, Toccata from L’Orfeo", notes: [62, 64, 66, 67, 69, 69, 67, 67, 66, 66, 64, 64, 62, 62, 64, 66, 67, 69, 66, 67, 69, 66, 67, 69, 66, 67, 69, 66, 67, 69, 69, 69, 67, 66, 67, 66, 67, 66, 67, 66, 64, 62, 62, 64, 66, 64, 66, 67, 66, 67, 69, 67, 69, 71, 69, 67, 66, 67, 66, 67, 66, 67, 66, 64, 62, 62, 64, 66, 66, 66, 62, 64, 66, 66, 66, 66, 66] },
    { nom: "Dowland, Flow my tears", notes: [67, 65, 63, 62, 70, 69, 67, 66, 67, 62, 62, 65, 65, 63, 60, 62, 69, 70, 67, 69, 66, 67, 70, 69, 67, 66, 70, 69, 67, 67, 66, 64, 66, 67, 70, 69, 67, 65, 70, 69, 67, 69, 70, 65, 67, 66, 67, 63, 62, 60, 63, 63, 67, 67, 70, 65, 69, 70, 72, 60, 63, 65, 67, 70, 69, 70, 69, 67, 65, 67, 66, 66, 67, 69, 70, 69, 67, 67, 66, 67, 70, 69, 70, 67, 66, 74, 69, 72, 67, 70, 69, 67, 66, 70, 69, 67, 67, 66, 64, 66, 67] },
    { nom: "Monteverdi, Pur ti miro", notes: [71, 72, 74, 69, 71, 72, 74, 72, 71, 69, 71, 72, 69, 67, 69, 74, 72, 71, 67, 62, 62, 64, 66, 67, 64, 66, 67, 66, 67, 69, 66, 67, 69, 67, 67, 71, 71, 72, 74, 72, 71, 71, 71, 71, 71, 69, 67, 66, 67, 67] },
    { nom: "Arbeau, Belle qui tiens ma vie", notes: [67, 67, 66, 67, 69, 70, 70, 74, 72, 70, 70, 69, 70, 67, 67, 66, 67, 69, 70, 70, 74, 72, 70, 70, 69, 70, 70, 69, 69, 67, 67, 65, 62, 64, 65, 67, 67, 66, 67, 70, 69, 69, 67, 67, 66, 62, 64, 65, 67, 67, 66, 67] },
    { nom: "Dowland, Come again", notes: [71, 72, 74, 74, 76, 74, 72, 72, 71, 74, 74, 72, 71, 71, 69, 69, 71, 67, 69, 69, 69, 62, 67, 64, 69, 66, 71, 67, 72, 69, 74, 74, 72, 71, 69, 71, 69, 67, 67, 66, 64, 66, 67] }
  ];
  // Sous les tarifs
  const PIECES = [
    { nom: "Greensleeves", notes: [
      62, 65, 67, 69, 70, 69, 67, 64, 60, 62, 64, 65, 62, 62, 61, 62, 64, 61, 57,
      62, 65, 67, 69, 70, 69, 67, 64, 60, 62, 64, 65, 64, 62, 61, 59, 61, 62, 62,
      72, 72, 71, 69, 67, 64, 60, 62, 64, 65, 62, 62, 61, 62, 64, 61, 57,
      72, 72, 71, 69, 67, 64, 60, 62, 64, 65, 64, 62, 61, 59, 61, 62, 62] },
    // Basse obstinée sol, fa, mi bémol, ré, avec trois variations
    { nom: "Passacaglia", notes: [
      55, 62, 70, 53, 62, 69, 51, 58, 67, 50, 57, 66,
      55, 67, 70, 53, 69, 72, 51, 67, 70, 50, 66, 69,
      55, 70, 69, 67, 53, 69, 67, 65, 51, 67, 65, 63, 50, 62, 64, 66,
      67, 62, 58, 43] }
  ];
  let strings = [];
  function string(row, piece, top) {
    const b = document.createElement("button"), c = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
    b.type = "button"; b.className = "pinch";
    c.setAttribute("class", "cord"); c.setAttribute("viewBox", "0 0 100 24"); c.setAttribute("preserveAspectRatio", "none"); c.setAttribute("aria-hidden", "true");
    p.setAttribute("d", "M0 12Q50 12 100 12"); c.append(p); b.append(c); top ? row.prepend(b) : row.append(b);
    const s = { b, p, piece, run: 0, busy: false };
    b.onclick = () => pluck(s);
    // Corde tendue par le défilement : elle vibre, et sonne si le visiteur a déjà fait jouer un instrument (jamais par-dessus un morceau)
    b.addEventListener("tendue", () => LUTH.on() && !document.querySelector("#play.on") ? pluck(s) : shake(s));
    strings.push(s);
  }
  function shake(s) {
    if (still.matches) return;
    const t0 = performance.now(), run = ++s.run;
    const f = now => {
      if (run !== s.run) return;
      const t = (now - t0) / 1000, a = 11 * Math.exp(-t * 3.4), on = a > .15;
      s.p.setAttribute("d", `M0 12Q50 ${12 + (on ? a * 2 * Math.cos(t * 46) : 0)} 100 12`);
      if (on) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }
  // La mélodie n'avance que si la note est vraiment jouée
  async function pluck(s) {
    shake(s);
    if (s.busy) return;
    s.busy = true;
    try { if (await LUTH.play(s.piece.notes[s.piece.next ||= 0])) s.piece.next = (s.piece.next + 1) % s.piece.notes.length; } finally { s.busy = false; }
  }
  let prev = null;
  addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    if (prev) for (const s of strings) {
      const r = s.b.getBoundingClientRect(), y = r.top + r.height / 2;
      if (e.clientX >= r.left && e.clientX <= r.right && (prev - y) * (e.clientY - y) < 0) pluck(s);
    }
    prev = e.clientY;
  });
  addEventListener("scroll", () => { prev = null; }, { passive: true });
  const seen = new Set();
  const watch = new IntersectionObserver(l => l.forEach(({ target, isIntersecting }) => {
    const s = strings.find(s => s.b === target);
    if (!isIntersecting || !s) return;
    watch.unobserve(target); LUTH.load(); seen.add(s.piece); shake(s);
  }), { rootMargin: "0px 0px -12% 0px" });
  // La liste des concerts est réécrite à chaque changement de langue : on retend ses cordes, chaque air garde sa place
  function tend() {
    strings = strings.filter(s => s.b.isConnected);
    document.querySelectorAll("#concerts-list>li:has(.when)").forEach((li, i) => { if (!li.querySelector(".pinch")) string(li, AIRS[i % AIRS.length], true); });
    document.querySelectorAll(".price").forEach((row, i) => { if (!row.querySelector(".pinch")) string(row, PIECES[i % PIECES.length], false); });
    for (const s of strings) {
      s.b.setAttribute("aria-label", document.documentElement.lang === "en" ? "Pluck the string: " + (s.piece.en || s.piece.nom) : "Pincer la corde : " + s.piece.nom);
      if (!seen.has(s.piece)) watch.observe(s.b);
    }
  }
  tend(); document.addEventListener("langue", tend);
}
