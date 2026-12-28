// Les menus déroulants, et les pages à part : chaque <section class="page"> ne s’affiche que lorsqu’on l’ouvre (#jams, #passes, #comite, #musiciens, #amis, #inscription, #don, #mentions).
{
for (const menu of document.querySelectorAll(".menu")) {
  const tab = menu.querySelector("button"), list = menu.querySelector("div");
  const open = o => { list.hidden = !o; tab.setAttribute("aria-expanded", o); };
  tab.onclick = () => open(list.hidden);
  list.onclick = () => open(false);
  document.addEventListener("click", e => { if (!menu.contains(e.target)) open(false); });
  menu.addEventListener("keydown", e => { if (e.key === "Escape" && !list.hidden) { e.preventDefault(); open(false); tab.focus(); } });
}

// Sur téléphone, le menu s’ouvre en plein écran
const burger = document.querySelector("#burger"), nav = document.querySelector("#nav");
const unfold = o => { document.body.classList.toggle("menu-open", o); burger.setAttribute("aria-expanded", o); };
burger.onclick = () => unfold(burger.getAttribute("aria-expanded") !== "true");
nav.addEventListener("click", e => { if (e.target.closest("a")) unfold(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("menu-open") && !e.defaultPrevented) { unfold(false); burger.focus(); } });
matchMedia("(min-width:901px)").addEventListener("change", () => unfold(false));

const pages = [...document.querySelectorAll(".page")];
let shown = null, left = 0; // left : où l’on était sur l’accueil, pour y revenir avec « Retour »
function show(first) {
  const target = document.getElementById(location.hash.slice(1)), page = pages.includes(target) ? target : null;
  for (const p of pages) p.hidden = p !== page;
  if (page === shown && !first) return;
  const back = shown; shown = page;
  if (page && !back) left = scrollY;
  document.body.classList.toggle("on-page", !!page);
  if (page) { scrollTo({ top: 0, behavior: "instant" }); if (!first) page.querySelector("h2").focus({ preventScroll: true }); }
  else if (back) target ? target.scrollIntoView({ behavior: "instant" }) : scrollTo({ top: left, behavior: "instant" });
}
// Fondu entre les pages, là où le navigateur sait le faire
addEventListener("hashchange", () => {
  const target = document.getElementById(location.hash.slice(1)), change = (pages.includes(target) ? target : null) !== shown;
  if (change && document.startViewTransition && !matchMedia("(prefers-reduced-motion:reduce)").matches) document.startViewTransition(() => show(false)); else show(false);
});
show(true);
}
