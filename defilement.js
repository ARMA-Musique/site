// Animations liées au défilement de l'accueil.
// Si l'appareil demande moins de mouvement (« Réduire les animations »), version douce : rien ne glisse ni ne grandit,
// mais les cordes se tracent, la photo s'ouvre, la phrase se remplit et le fond change de couleur.
{
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)], root = document.body;
const clamp = x => Math.max(0, Math.min(1, x)), ease = x => 1 - (1 - x) ** 3;
const top = $(".top"), scene = $("#scene"), title = $("h1"), intro = $(".intro"), jam = $(".jam"), pic = $(".pic"), leads = all(".lead");
let H = innerHeight, bar = 0;
// Avancement d'un élément : 0 quand son haut est à la hauteur a de l'écran, 1 à la hauteur b
const along = (e, a, b) => clamp((a * H - e.getBoundingClientRect().top) / ((a - b) * H));
const set = (e, k, v) => { if (e && e.style[k] !== v) e.style[k] = v; };
root.classList.add("defile");
for (const p of leads) p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");

const effects = [
  function opening() { // l'instrument glisse et grandit, le titre part plus vite
    if (calm) return;
    const p = clamp((scrollY - Math.max(0, top.offsetHeight + bar - H)) / (H * .9));
    set(scene, "transform", p ? `translate3d(${-16 * p}%,${10 * p}%,0) scale(${1 + .45 * p})` : "");
    for (const [e, k] of [[title, 150], [intro, 90]]) { set(e, "transform", p ? `translate3d(0,${-k * p}px,0)` : ""); set(e, "opacity", p ? String(1 - clamp(p * 1.5)) : ""); }
  },
  function strings() { // chaque corde se tend, vibre, puis la date monte
    for (const b of all(".pinch")) {
      const p = along(b, .96, .62), t = b.parentElement.querySelector("time");
      set(b.firstElementChild, "clipPath", p < 1 ? `inset(-30px ${(1 - p) * 100}% -30px 0)` : "");
      if (p === 1 && !b.tendue) b.dispatchEvent(new Event("tendue"));
      b.tendue = p === 1;
      if (t && !calm) { const q = ease(clamp(p * 1.7 - .7)); set(t, "transform", q < 1 ? `translate3d(0,${(1 - q) * 115}%,0)` : ""); }
    }
  },
  function photo() { // la photo de la jam s'ouvre pendant que le texte attend
    const r = jam.getBoundingClientRect(), pinned = getComputedStyle(pic).position === "sticky";
    const k = 1 - ease(pinned ? clamp((bar + H * .25 - r.top) / (r.height - H + bar + H * .1)) : along(pic, .95, .25));
    set(pic, "clipPath", k ? `inset(${k * 34}% ${k * 30}% ${k * 34}% ${k * 30}%)` : "");
  },
  function words() { // la phrase de l'association, mot à mot
    for (const p of leads) if (p.offsetHeight) { const n = Math.round(along(p, .85, .35) * p.children.length); [...p.children].forEach((w, i) => w.classList.toggle("off", i >= n)); }
  },
  function background() { // tout le fond change ensemble, en fondu
    let c = "--rose";
    for (const [s, k] of [["#concerts", "--bg"], ["#jam", "--wood"], ["#association", "--bg"], ["#adhesion", "--rose"]]) if ($(s).getBoundingClientRect().top < H * .5) c = k;
    if (root.dataset.fond !== c) { root.dataset.fond = c; root.style.setProperty("--page", `var(${c})`); }
  }
];
let due = 0;
const update = () => { due = 0; if (root.classList.contains("on-page")) return; H = innerHeight; bar = $("header").offsetHeight; for (const f of effects) f(); };
const ask = () => { due ||= requestAnimationFrame(update); };
addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); addEventListener("load", ask); document.addEventListener("langue", ask);
new MutationObserver(ask).observe(root, { attributeFilter: ["class"] }); // retour d'une autre page
update();
}
