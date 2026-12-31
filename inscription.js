// L’inscription au Cercle des ami·e·s (#inscription) : le formulaire Tally, puis l’étape du paiement.
{
const TALLY = "dbP5Qd"; // l’identifiant du formulaire dans Tally
const page = document.querySelector("#inscription"), pay = page.querySelector(".payer"), price = pay.querySelector(".prix");
const PRIX = { 1: "CHF 95", 2: "CHF 275", 3: "CHF 500", 4: "CHF 1’000" };
let tier = "", frame = null;

function step(paying) {
  page.querySelectorAll(".saisie").forEach(e => e.hidden = paying);
  pay.hidden = !paying;
  price.hidden = !tier; price.textContent = PRIX[tier] || "";
}

// Si le navigateur bloque Tally, la page propose d’ouvrir le formulaire à part
const blocked = b => { page.querySelector("#formulaire").hidden = b; page.querySelector("#bloque").hidden = !b; page.querySelector("#secours").classList.toggle("full", b); };

// Le formulaire se charge seulement quand on ouvre la page, avec le palier déjà coché
function load() {
  const palier = tier && `palier=${tier}`;
  step(false); blocked(false);
  page.querySelector("#secours").href = `https://tally.so/r/${TALLY}` + (palier && `?${palier}`);
  frame = document.createElement("iframe");
  frame.title = "Cercle des ami·e·s"; frame.height = 1900;
  frame.dataset.tallySrc = `https://tally.so/embed/${TALLY}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1` + (palier && `&${palier}`);
  page.querySelector("#formulaire").replaceChildren(frame);
  if (window.Tally) return Tally.loadEmbeds();
  const s = document.createElement("script"); // ajuste la hauteur du formulaire à son contenu
  s.src = "https://tally.so/widgets/embed.js";
  s.onload = () => Tally.loadEmbeds();
  s.onerror = () => { s.remove(); blocked(true); }; // bloqueur de publicité, ou aperçu privé sur claude.ai
  document.body.append(s);
}

// « Choisir ce palier » retient le palier pour le formulaire
document.addEventListener("click", e => {
  const a = e.target.closest('a[href="#inscription"]');
  if (a) { tier = a.dataset.palier || ""; frame = null; }
});
const open = () => { if (location.hash === "#inscription" && !frame) load(); };
addEventListener("hashchange", open);

// Formulaire envoyé : l’étape du paiement prend sa place, avec le palier vraiment choisi
addEventListener("message", e => {
  if (!frame || e.source !== frame.contentWindow || e.origin !== "https://tally.so") return;
  let sent; try { sent = JSON.parse(e.data); } catch { return; }
  if (sent.event !== "Tally.FormSubmitted") return;
  const field = (sent.payload.fields || []).find(f => /^Votre palier/.test(f.title));
  const choice = JSON.stringify(field?.answer || "").match(/(Music Lover|Friend of the Ensemble|Donor|Grand Patron)/);
  if (choice) tier = { "Music Lover": 1, "Friend of the Ensemble": 2, "Donor": 3, "Grand Patron": 4 }[choice[1]];
  step(true);
  scrollTo({ top: 0, behavior: "instant" });
  pay.querySelector("h2").focus({ preventScroll: true });
});

const copy = page.querySelector("#copier"), done = page.querySelector("#copie-ok");
copy.onclick = async () => {
  const en = document.documentElement.lang === "en";
  try { await navigator.clipboard.writeText("CH5208390041370310005"); done.textContent = en ? "Copied" : "Copié"; }
  catch { done.textContent = en ? "Please copy it by hand" : "Copiez-le à la main"; }
};
open();
}
