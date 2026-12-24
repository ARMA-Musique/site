{
const $ = s => document.querySelector(s), root = document.documentElement;

/* ---------- Dates ---------- */
const T = {
  fr: { tbc: "heure à confirmer", none: "Les prochaines dates arrivent bientôt.", soon: ["Bientôt", "La saison se prépare", "Les dates, les lieux et les programmes des prochains concerts seront annoncés ici très bientôt."], date: "Date à confirmer", dates: "Dates à confirmer", also: "Puis les ", zoom: "Agrandir l’affiche : ", next: "Prochaine jam" },
  en: { tbc: "time to be confirmed", none: "New dates are coming soon.", soon: ["Soon", "The season is taking shape", "Updates coming soon: the dates, venues and programmes of our next concerts will be announced here."], date: "Date to be confirmed", dates: "Dates to be confirmed", also: "Then on ", zoom: "Enlarge the poster: ", next: "Next jam" }
};
const today = new Date(); today.setHours(0, 0, 0, 0);
const day = d => new Date(d + "T00:00");
const add = (p, tag, text, cls) => { const x = document.createElement(tag); if (text) x.textContent = text; if (cls) x.className = cls; p.append(x); return x; };
function agenda() {
  const l = root.lang === "en" ? "en" : "fr", t = T[l], loc = l === "en" ? "en-GB" : "fr-CH";
  const fmt = (d, o) => day(d).toLocaleDateString(loc, o);
  const stamp = (p, d) => { const x = add(p, "time", fmt(d, { day: "numeric", month: "long" })); x.dateTime = d; return x; };

  const clock = h => l === "en" ? h.replace(/(\d)h(\d)/g, "$1:$2").replace(/(\d)h/g, "$1:00").replace("minuit", "midnight") : h;
  const ol = $("#concerts-list"); ol.replaceChildren();
  const up = CONCERTS.filter(c => day(c.date) >= today).sort((a, b) => a.date < b.date ? -1 : 1);
  if (!up.length) {
    // Aucun concert à venir dans agenda.js : on affiche l'annonce
    const li = add(ol, "li"), d = (add(add(li, "div", "", "when"), "span", t.soon[0], "soon"), add(li, "div"));
    add(d, "h3", t.soon[1]); add(d, "p", t.soon[2]);
  }
  for (const c of up) {
    const li = add(ol, "li"), w = add(li, "div", "", "when");
    stamp(w, c.date);
    add(w, "span", fmt(c.date, { weekday: "long" }) + ", " + (c.heure ? clock(c.heure) : t.tbc));
    const d = add(li, "div");
    add(d, "h3", c.titre[l]); add(d, "b", c.artistes[l]); add(d, "p", c.texte[l]); add(d, "p", c.lieu, "place");
    const i = add(li, "img"); i.alt = ""; i.src = c.image || "img/logo-blanc.svg"; if (!c.image) i.className = "tile";
  }

  const box = $("#next"); box.replaceChildren();
  const js = JAMS.filter(j => day(j.date) >= today).sort((a, b) => a.date < b.date ? -1 : 1);
  if (!js.length) add(box, "p", t.none);
  else {
    const rest = js.slice(1), long = { day: "numeric", month: "long" };
    add(box, "p", t.next);
    stamp(box, js[0].date);
    if (js[0].aConfirmer) add(box, "p", rest.some(j => j.aConfirmer) ? t.dates : t.date, "tbc");
    add(box, "p", JAM.lieu);
    add(box, "p", JAM.heure ? clock(JAM.heure) : t.tbc);
    if (rest.length) add(box, "p", t.also + new Intl.ListFormat(l, { type: "conjunction" }).format(rest.map(j => fmt(j.date, long))) + ".");
  }

  // Événements passés : la liste PASSES, plus les concerts et jams dont la date est derrière nous
  const old = PASSES.concat(CONCERTS.filter(c => day(c.date) < today).map(c => ({ ...c, texte: undefined })),
    JAMS.filter(j => day(j.date) < today && !j.aConfirmer && !PASSES.some(p => p.date === j.date)).map(j => ({ ...j, ...JAM, titre: { fr: "Jam à l’ancienne", en: "Jam à l’ancienne" } })))
    .sort((a, b) => a.date < b.date ? 1 : -1);
  const past = $("#past-list"); past.replaceChildren();
  for (const p of old) {
    const li = add(past, "li"), full = { day: "numeric", month: "long", year: "numeric" };
    if (p.image) {
      const btn = add(li, "button", "", "frame"); btn.type = "button"; btn.setAttribute("aria-label", t.zoom + p.titre[l]);
      const i = add(btn, "img"); i.src = p.image; i.alt = ""; i.loading = "lazy";
      btn.onclick = () => { $("#poster img").src = p.image; $("#poster img").alt = p.titre[l]; $("#poster").showModal(); };
    } else { const i = add(add(li, "div", "", "frame"), "img", "", "tile"); i.src = "img/logo-blanc.svg"; i.alt = ""; }
    add(li, "h3", p.titre[l]);
    add(li, "p", p.fin ? new Intl.DateTimeFormat(loc, full).formatRange(day(p.date), day(p.fin)) : fmt(p.date, full));
    if (p.lieu) add(li, "p", p.lieu);
    if (p.heure) add(li, "p", clock(p.heure));
    if (p.texte) add(li, "p", p.texte[l]);
  }
}
$("#poster").onclick = () => $("#poster").close();

/* ---------- Langue ---------- */
function setLang(l) {
  root.lang = l;
  $("#lang").textContent = l === "fr" ? "English" : "Français";
  $("#lang").lang = "";
  try { localStorage.setItem("arma-lang", l); } catch {}
  agenda();
  document.dispatchEvent(new Event("langue"));
}
let saved = "fr"; try { saved = localStorage.getItem("arma-lang") || "fr"; } catch {}
$("#lang").onclick = () => setLang(root.lang === "fr" ? "en" : "fr");
setLang(saved === "en" ? "en" : "fr");

/* ---------- Copier l'IBAN ---------- */
$("#copy").onclick = async () => {
  const fr = root.lang === "fr", o = $("#copied");
  try { await navigator.clipboard.writeText($("#iban").textContent.replace(/ /g, "")); o.textContent = fr ? "IBAN copié" : "IBAN copied"; }
  catch { getSelection().selectAllChildren($("#iban")); o.textContent = fr ? "IBAN sélectionné, à copier" : "IBAN selected, ready to copy"; }
  setTimeout(() => o.textContent = "", 4000);
};
}
