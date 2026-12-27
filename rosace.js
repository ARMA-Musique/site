// Photo de concert dans la rosace d'un luth : un cercle bordé d'un entrelacs.
// Options, dans agenda.js : cadrage (0 = gauche, 1 = droite), rond (l'image est déjà un logo rond), ciel (teinte un ciel presque blanc).
const ROSACE = (() => {
  const ring = r => `<circle cx="150" cy="150" r="${r}"/>`;
  const braid = [0, 1, 2].map(k => {
    let d = "";
    for (let i = 0; i < 480; i++) { const t = i / 480 * 2 * Math.PI, r = 133 + 8 * Math.sin(24 * t + k * 2 * Math.PI / 3); d += (i ? "L" : "M") + (150 + r * Math.cos(t)).toFixed(1) + " " + (150 + r * Math.sin(t)).toFixed(1); }
    return `<path d="${d}Z"/>`;
  }).join("");
  return `<g fill="none" stroke="var(--red)" stroke-width="1.7">${ring(147)}${ring(120)}${braid}</g>`;
})();
function rosace({ image, cadrage = .5, rond, ciel }, n) {
  const id = "rosace-" + n;
  // Sans image : le logo de l'ARMA sur fond bordeaux
  const photo = !image ? `<circle cx="150" cy="150" r="120" fill="var(--red)"/><image class="ph" href="img/logo-blanc.svg" x="37" y="37" width="226" height="226"/>`
    : rond ? `<image href="${image}" x="17.5" y="22.5" width="263.7" height="263.7"/>`
    : `<image class="ph" href="${image}" x="30" y="30" width="240" height="240" preserveAspectRatio="${cadrage < .34 ? "xMin" : cadrage > .66 ? "xMax" : "xMid"}YMid slice"/>`;
  const tint = ciel ? `<linearGradient id="${id}-ciel" x2="0" y2="1"><stop stop-color="#e3bfae"/><stop offset=".22" stop-color="#fff"/></linearGradient><circle cx="150" cy="150" r="120" fill="url(#${id}-ciel)" style="mix-blend-mode:multiply"/>` : "";
  return `<svg viewBox="0 0 300 300" aria-hidden="true"><clipPath id="${id}"><circle cx="150" cy="150" r="120"/></clipPath><g clip-path="url(#${id})">${photo}${tint}</g>${ROSACE}</svg>`;
}
