// Les menus « Concerts » et « L’association », et les pages à part : chaque <section class="page"> ne s’affiche que lorsqu’on l’ouvre (#passes, #comite, #don).
{
for (const menu of document.querySelectorAll(".menu")) {
  const tab = menu.querySelector("button"), list = menu.querySelector("div");
  const open = o => { list.hidden = !o; tab.setAttribute("aria-expanded", o); };
  tab.onclick = () => open(list.hidden);
  list.onclick = () => open(false);
  document.addEventListener("click", e => { if (!menu.contains(e.target)) open(false); });
  menu.addEventListener("keydown", e => { if (e.key === "Escape") { open(false); tab.focus(); } });
}

const pages = [...document.querySelectorAll(".page")];
let shown = null;
function show(first) {
  const target = document.getElementById(location.hash.slice(1)), page = pages.includes(target) ? target : null;
  for (const p of pages) p.hidden = p !== page;
  if (page === shown && !first) return;
  const back = shown; shown = page;
  document.body.classList.toggle("on-page", !!page);
  if (page) { scrollTo({ top: 0, behavior: "instant" }); if (!first) page.querySelector("h2").focus({ preventScroll: true }); }
  else if (back) target ? target.scrollIntoView({ behavior: "instant" }) : scrollTo({ top: 0, behavior: "instant" });
}
addEventListener("hashchange", () => show(false));
show(true);
}
