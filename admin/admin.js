// Page d’administration du site de l’ARMA. Rien n’est modifiable sans la clé GitHub, chiffrée par le mot de passe (outils.js).
// Les changements restent en brouillon sur l’appareil jusqu’à « Publier », qui enregistre tout d’un coup dans le dépôt.
"use strict";
{
const app = $("#app"), dlg = $("#dlg");
const LISTES = { "agenda.js": ["JAM", "JAMS", "CONCERTS", "PASSES", "PHOTOS_JAM"], "membres.js": ["MEMBRES"] };
const S = { cle: null, base: "", orig: {}, htmlOrig: "", doc: null, d: null, images: {}, onglet: "textes", page: "", lang: "fr", y: 0, choix: null, unites: [], annuler: [] };

/* ---------- Petits morceaux d’interface ---------- */
let toastTimer;
function dire(msg, mal) { const e = $("#toast"); e.textContent = msg; e.className = mal ? "on mal" : "on"; clearTimeout(toastTimer); toastTimer = setTimeout(() => e.className = "", mal ? 9000 : 4500); }
const bouton = (texte, onclick, cls = "") => h("button.b" + cls, { type: "button", onclick }, texte);
const champ = (label, e, note) => h("label.champ", {}, h("span", {}, label), e, note && h("small", {}, note));
const saisie = (v, oninput, props = {}) => h("input", { type: "text", value: v ?? "", oninput: e => oninput(e.target.value), ...props });
function demander(titre, corps, actions) {
  return new Promise(ok => {
    const fin = v => { dlg.onclose = null; dlg.close(); ok(v); };
    dlg.replaceChildren(h("h2", {}, titre), ...[corps].flat().map(c => typeof c === "string" ? h("p", {}, c) : c),
      h("div.actions", {}, actions.map(([texte, v, cls]) => bouton(texte, () => fin(v), cls || ""))));
    dlg.onclose = () => ok(null); dlg.showModal();
  });
}
const confirmer = (titre, corps, oui, cls = ".plein") => demander(titre, corps, [[t("Annuler", "Cancel"), false], [oui, true, cls]]);
// Lance une action longue : bouton occupé, erreurs expliquées
async function occupe(b, f) { b.disabled = true; b.classList.add("attend"); try { return await f(); } catch (e) { console.error(e); dire(expliquer(e), true); } finally { b.disabled = false; b.classList.remove("attend"); } }
const mots = s => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);

/* ---------- Connexion ---------- */
const NOUVELLE_CLE = "https://github.com/settings/personal-access-tokens/new?name=ARMA+site+admin&description=arma-musique.ch%2Fadmin&target_name=ARMA-Musique&expires_in=365&contents=write";
function cadreEntree(...kids) {
  app.className = "entree";
  app.replaceChildren(h("main", {}, h("img", { src: "../img/arma-bordeaux.png", alt: "ARMA", width: 160 }), ...kids, boutonLangue(() => coffre.existe() ? entrer() : installer())));
}
const boutonLangue = suite => bouton(LANG === "fr" ? "English" : "Français", () => { LANG = LANG === "fr" ? "en" : "fr"; try { localStorage.setItem("arma-admin-lang", LANG); } catch {} document.documentElement.lang = LANG; suite(); }, ".lien");

function entrer() {
  const pass = h("input", { type: "password", autocomplete: "current-password", required: true }), ok = h("button.b.plein", { type: "submit" }, t("Ouvrir", "Unlock")), err = h("p.mal", { role: "alert" });
  cadreEntree(h("h1", {}, t("Administration du site", "Website admin")),
    h("form", { onsubmit: e => { e.preventDefault(); err.textContent = ""; occupe(ok, async () => {
      let r; try { r = await coffre.entrer(pass.value); } catch { err.textContent = t("Mot de passe incorrect.", "Wrong password."); pass.select(); return; }
      S.cle = r.cle; JETON = r.jeton; await charger();
    }); } }, champ(t("Mot de passe", "Password"), pass), err, ok),
    bouton(t("Mot de passe oublié ou changer de clé", "Forgot the password, or change the key"), async () => {
      if (await confirmer(t("Changer de clé sur cet appareil ?", "Change the key on this device?"), t("Il faudra une nouvelle clé GitHub et un nouveau mot de passe. Le brouillon non publié sur cet appareil sera perdu ; le site en ligne ne change pas.", "You will need a new GitHub key and a new password. Any unpublished draft on this device will be lost; the live site does not change."), t("Changer", "Change"))) { await coffre.oublier(); installer(); }
    }, ".lien"));
  pass.focus();
}

function installer() {
  const cle = h("input", { type: "password", autocomplete: "off", placeholder: "github_pat_…", required: true }), p1 = h("input", { type: "password", autocomplete: "new-password", required: true }), p2 = h("input", { type: "password", autocomplete: "new-password", required: true });
  const ok = h("button.b.plein", { type: "submit" }, t("Installer", "Set up")), err = h("p.mal", { role: "alert" });
  cadreEntree(h("h1", {}, t("Première ouverture sur cet appareil", "First time on this device")),
    h("p", {}, t("La serrure est une clé GitHub : sans elle, personne ne peut modifier le site. À faire une seule fois par appareil.", "The lock is a GitHub key: without it, nobody can change the site. You do this once per device.")),
    h("ol", {},
      h("li", {}, h("a", { href: NOUVELLE_CLE, target: "_blank", rel: "noopener" }, t("Ouvrez cette page GitHub", "Open this GitHub page")), t(", connecté·e au compte ARMA-Musique.", ", signed in to the ARMA-Musique account.")),
      h("li", {}, t("Sous « Repository access », choisissez « Only select repositories », puis « site ».", "Under “Repository access”, choose “Only select repositories”, then “site”.")),
      h("li", {}, t("Vérifiez que « Contents » est sur « Read and write », puis cliquez sur « Generate token » et copiez la clé.", "Check that “Contents” says “Read and write”, then click “Generate token” and copy the key."))),
    h("form", { onsubmit: e => { e.preventDefault(); err.textContent = ""; occupe(ok, async () => {
      const k = cle.value.trim();
      if (!/^github_pat_\w+$/.test(k)) return err.textContent = t("La clé doit commencer par github_pat_ (une clé « fine-grained »).", "The key must start with github_pat_ (a “fine-grained” key).");
      if (p1.value.length < 12) return err.textContent = t("Choisissez un mot de passe d’au moins 12 caractères, par exemple quatre mots au hasard.", "Choose a password of at least 12 characters, for example four random words.");
      if (p1.value !== p2.value) return err.textContent = t("Les deux mots de passe sont différents.", "The two passwords don’t match.");
      JETON = k;
      // Essai d’écriture sans effet : vérifie que la clé peut vraiment modifier le site
      try { await gh("/git/blobs", { method: "POST", corps: { content: "", encoding: "utf-8" } }); } catch (x) { JETON = ""; return err.textContent = expliquer(x); }
      S.cle = await coffre.creer(p1.value, k); cle.value = p1.value = p2.value = "";
      await brouillon.effacer(); await charger();
    }); } }, champ(t("Clé GitHub", "GitHub key"), cle),
      champ(t("Choisissez un mot de passe", "Choose a password"), p1, t("12 caractères au minimum. Il chiffre la clé sur cet appareil et n’est envoyé nulle part.", "At least 12 characters. It encrypts the key on this device and is never sent anywhere.")), champ(t("Encore une fois", "Once more"), p2), err, ok));
}

/* ---------- Charger et garder ---------- */
const enTexte = doc => "<!DOCTYPE html>\n" + doc.documentElement.outerHTML + "\n";
const enDoc = html => new DOMParser().parseFromString(html, "text/html");
const copie = o => JSON.parse(JSON.stringify(o));
async function charger({ frais, sha } = {}) {
  let b = null;
  if (!frais) try { b = await brouillon.lire(S.cle); } catch {}
  const prendre = async s => Object.fromEntries(await Promise.all(["index.html", "agenda.js", "membres.js"].map(async n => [n, await fichier(n, s)])));
  try { S.base = b?.base || sha || await tete(); S.orig = await prendre(S.base); }
  catch (e) { if (!b || ![404, 422].includes(e.code)) throw e; S.base = await tete(); S.orig = await prendre(S.base); }
  S.doc = enDoc(S.orig["index.html"]); S.htmlOrig = enTexte(S.doc);
  S.d = {}; for (const [f, noms] of Object.entries(LISTES)) for (const n of noms) S.d[n] = trouver(S.orig[f], n).v;
  for (const c of S.d.CONCERTS) for (const k of ["titre", "artistes", "texte"]) c[k] ??= { fr: "", en: "" };
  S.dOrig = copie(S.d);
  if (b) { S.doc = enDoc(b.html); S.d = b.d; S.images = b.images || {}; dire(t("Brouillon retrouvé.", "Your draft is back.")); }
  S.annuler = []; S.choix = null;
  coque();
}
const fichiers = () => ({ "index.html": enTexte(S.doc) === S.htmlOrig ? S.orig["index.html"] : enTexte(S.doc), ...Object.fromEntries(Object.entries(LISTES).map(([f, noms]) => [f,
  noms.reduce((src, n) => JSON.stringify(S.d[n]) === JSON.stringify(S.dOrig[n]) ? src : remplacer(src, n, S.d[n]), S.orig[f])])) });
const modifies = () => { const f = fichiers(); return Object.keys(f).filter(n => f[n] !== S.orig[n]); };

let garde = 0, dernier = "";
const photo0 = () => ({ html: enTexte(S.doc), d: copie(S.d), page: S.page });
// À appeler AVANT un changement ; « serie » regroupe les lettres tapées dans un même champ
function avant(serie = "") { if (serie && serie === dernier) return; dernier = serie; S.annuler.push(photo0()); if (S.annuler.length > 60) S.annuler.shift(); }
function apres() { clearTimeout(garde); garde = setTimeout(garder, 700); etat(); }
async function garder() {
  clearTimeout(garde); garde = 0;
  try { await (modifies().length ? brouillon.garder(S.cle, { base: S.base, html: enTexte(S.doc), d: S.d, images: S.images }) : brouillon.effacer()); }
  catch { dire(t("Le brouillon n’a pas pu être gardé sur cet appareil : publiez avant de fermer.", "The draft could not be kept on this device: publish before you close."), true); }
}
function defaire() {
  const p = S.annuler.pop(); if (!p) return;
  S.doc = enDoc(p.html); S.d = p.d; S.choix = null; dernier = ""; apres(); dessiner();
}

/* ---------- La coque : onglets, état, publier ---------- */
const ONGLETS = { textes: () => t("Textes et photos", "Texts & photos"), agenda: () => t("Agenda", "Events"), pages: () => t("Pages et menu", "Pages & menu"), membres: () => t("Membres", "Members"), versions: () => t("Versions", "History") };
let barre, vue, bPublier, bAnnuler, info;
function coque() {
  app.className = "admin";
  info = h("span.info"); bAnnuler = bouton(t("Annuler", "Undo"), defaire); bPublier = bouton(t("Publier", "Publish"), () => publier(), ".plein");
  barre = h("nav", { "aria-label": "Administration" }, Object.entries(ONGLETS).map(([k, nom]) => h("button", { type: "button", "data-o": k, onclick: () => aller(k) }, nom())));
  vue = h("main.vue");
  app.replaceChildren(h("header.haut", {}, h("img", { src: "../img/arma-bordeaux.png", alt: "ARMA", width: 96 }), barre, h("div.droite", {}, info, bAnnuler, bPublier, boutonLangue(coque), bouton(t("Verrouiller", "Lock"), verrouiller, ".lien"))), vue);
  dessiner(); etat();
}
function etat() {
  const n = modifies().length;
  info.textContent = n ? t("Brouillon non publié", "Unpublished draft") : t("Tout est en ligne", "Everything is live");
  info.classList.toggle("oui", !!n); bPublier.disabled = !n; bAnnuler.disabled = !S.annuler.length;
}
function aller(k) { S.onglet = k; dernier = ""; dessiner(); scrollTo(0, 0); }
function dessiner() {
  for (const b of barre.children) b.setAttribute("aria-current", b.dataset.o === S.onglet ? "page" : "false");
  vue.className = "vue v-" + S.onglet; cadre = null;
  ({ textes: vueTextes, agenda: vueAgenda, pages: vuePages, membres: vueMembres, versions: vueVersions })[S.onglet]();
}
async function verrouiller() { if (S.cle && S.doc) await garder(); location.reload(); }
let repos; const veille = () => { clearTimeout(repos); repos = setTimeout(() => { if (S.cle) verrouiller(); }, 30 * 60e3); };
for (const e of ["pointerdown", "keydown", "focus"]) addEventListener(e, veille, true);
// Un ordinateur qui se réveille après une longue pause se verrouille aussi
let vu = Date.now(); document.addEventListener("visibilitychange", () => { if (document.hidden) { vu = Date.now(); if (garde) garder(); } else if (S.cle && Date.now() - vu > 30 * 60e3) verrouiller(); });

/* ---------- Ce qui se modifie dans une page ---------- */
const INTOUCHABLE = "header,dialog,script,noscript,svg,.play,.codes,.iban,.pic,.season,#formulaire,#concerts-list,#next,#jam-dates,#past-list,#copied,#copie-ok,.prix";
const SIMPLES = new Set(["A", "B", "STRONG", "I", "EM", "BR"]);
const simple = e => [...e.querySelectorAll("*")].every(x => SIMPLES.has(x.tagName));
function lister(doc) {
  const u = [], pris = new Set();
  const dedans = e => { for (let p = e; p; p = p.parentElement) if (pris.has(p)) return true; return false; };
  for (const e of doc.body.querySelectorAll("*")) {
    if (e.closest(INTOUCHABLE) || dedans(e)) continue;
    if (e.tagName === "IMG") { if (!/^img\/qr-/.test(e.getAttribute("src"))) u.push({ img: e, els: [e] }); continue; }
    if (e.lang === "fr" && e.nextElementSibling?.lang === "en" && simple(e) && simple(e.nextElementSibling)) { const en = e.nextElementSibling; pris.add(e); pris.add(en); u.push({ fr: e, en, els: [e, en] }); continue; }
    if (SIMPLES.has(e.tagName) && e.tagName === "BR") continue;
    if ([...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && simple(e) && !e.querySelector("[lang]")) { pris.add(e); u.push({ seul: e, els: [e] }); }
  }
  return u;
}
// Les « blocs » autour d’un élément, du plus petit au plus grand, qu’on peut déplacer, copier ou supprimer
const numero = u => S.unites.findIndex(x => x.els[0] === u?.els[0]); // la liste est refaite à chaque aperçu
const BLOC = "p,li,figure,h3.titre,a.btn,.three>div,.how>div,.paliers>div,.price,.point,.libre .in>*";
const paire = e => e.lang === "fr" && e.nextElementSibling?.lang === "en" && e.nextElementSibling.tagName === e.tagName ? [e, e.nextElementSibling] : e.lang === "en" && e.previousElementSibling?.lang === "fr" && e.previousElementSibling.tagName === e.tagName ? [e.previousElementSibling, e] : [e];
function blocs(u) {
  const out = [];
  for (let e = u.els[0]; e && !e.matches("section,footer,body"); e = e.parentElement) {
    if (!e.matches(BLOC) || e.matches("h2") || e.tagName === "SPAN") continue;
    const g = paire(e); if (!g.some(x => x.id || x.querySelector("[id]"))) out.push(g);
  }
  return out.slice(0, 2);
}
const nomBloc = g => { const e = g[0]; return e.matches("a") ? t("Ce bouton", "This button") : e.matches("figure") ? t("Cette photo", "This photo") : e.matches("p") && !e.querySelector(".btn") ? t("Ce paragraphe", "This paragraph") : e.matches("h3") ? t("Ce sous-titre", "This subtitle") : t("Tout ce bloc", "This whole block"); };
function voisin(g, sens) {
  const v = sens < 0 ? g[0].previousElementSibling : g.at(-1).nextElementSibling;
  if (!v || v.matches("h2,script") || v.id || v.querySelector("[id]")) return null;
  return v.tagName === g[0].tagName || g[0].parentElement.closest(".libre .in") === g[0].parentElement ? paire(v) : null;
}

/* ---------- Onglet « Textes et photos » : le site à gauche, les champs à droite ---------- */
let cadre = null, panneau = null, menuPages = null;
const titrePage = s => s.id === "membres" ? t("Les membres", "Members") : ($("h2", s) && ($(`h2 [lang=${LANG}]`, s) || $("h2", s)).textContent) || s.id;
const pagesDuSite = () => [...S.doc.querySelectorAll("section.page")];
function vueTextes() {
  menuPages = h("select", { onchange: () => { S.choix = null; S.page = menuPages.value; S.y = 0; envoyer({ page: S.page }); dessinerPanneau(); } });
  cadre = h("iframe", { title: t("Aperçu du site", "Site preview"), sandbox: "allow-scripts" });
  panneau = h("aside.panneau");
  vue.replaceChildren(h("div.scene", {}, h("div.outils", {}, champ(t("Page", "Page"), menuPages), h("span", {}, t("Cliquez sur un texte ou une photo pour le modifier.", "Click a text or a photo to change it."))), cadre), panneau);
  rafraichir();
}
function rafraichir() {
  if (!cadre) return;
  const pages = pagesDuSite();
  if (S.page && S.page !== "membres" && !pages.some(p => p.id === S.page)) S.page = "";
  menuPages.replaceChildren(...[["", t("Accueil", "Home")], ...pages.map(p => [p.id, titrePage(p)]), ["membres", t("Les membres", "Members")]].map(([v, n]) => h("option", { value: v }, n))); menuPages.value = S.page;
  cadre.src = "../apercu-admin.html" + (S.page ? "#" + S.page : ""); // l’aperçu prévient quand il est prêt
  if (cadre.pret) { const n = cadre.cloneNode(); cadre.replaceWith(n); cadre = n; } cadre.pret = true;
  dessinerPanneau();
}
function htmlApercu() {
  S.unites = lister(S.doc);
  S.unites.forEach((u, i) => u.els.forEach(e => e.setAttribute("data-e", i)));
  const doc = S.doc.cloneNode(true);
  S.unites.forEach(u => u.els.forEach(e => e.removeAttribute("data-e")));
  const url = p => S.images[p] ? `data:${S.images[p].type};base64,${S.images[p].b64}` : null;
  for (const i of doc.querySelectorAll("img")) { const x = url(i.getAttribute("src")); if (x) i.src = x; }
  const f = fichiers();
  for (const s of doc.querySelectorAll("script[src]")) {
    const nom = s.getAttribute("src").split("?")[0];
    if (nom === "defilement.js" || nom === "mouvement.js") s.remove(); // pas d’animation pendant qu’on écrit
    else if (LISTES[nom]) { s.removeAttribute("src"); let c = f[nom]; for (const p in S.images) c = c.replaceAll(chaine(p), chaine(url(p))); s.textContent = c.replace(/<(?=\/script|!--)/gi, "\\x3c"); }
  }
  const s = doc.createElement("script"); s.textContent = `(${pont})(${JSON.stringify({ lang: S.lang, y: S.y, choix: numero(S.choix) })});`; doc.body.append(s);
  const style = "[data-e]{cursor:pointer}[data-e]:hover{outline:2px dashed #70222290;outline-offset:4px}[data-e].choisi{outline:3px solid #b3541e!important;outline-offset:4px}footer [data-e]:hover{outline-color:#fff}";
  return enTexte(doc).replace("</head>", () => "<style>" + style + "</style></head>");
}
// Ce morceau tourne DANS l’aperçu isolé ; il ne parle à l’administration que par messages
function pont(init) {
  const dire = m => parent.postMessage(m, "*"), un = i => document.querySelectorAll(`[data-e="${i}"]`);
  const choisir = i => { document.querySelectorAll(".choisi").forEach(e => e.classList.remove("choisi")); un(i).forEach(e => e.classList.add("choisi")); };
  addEventListener("click", e => {
    const c = e.target;
    if (!(c instanceof Element) || c.closest("header,.play,#scene,.pinch,.pause")) return;
    if (!c.closest("summary")) e.preventDefault(); e.stopPropagation();
    const x = c.closest("[data-e]") || c.closest("a,button,figure,summary,.price")?.querySelector("[data-e]");
    if (x) { choisir(x.dataset.e); return dire({ choix: +x.dataset.e }); }
    if (c.closest("#membres")) return dire({ va: "membres" });
    if (c.closest("#concerts-list,#season,#next,#jam-dates,#past-list,.pic")) return dire({ va: "agenda" });
  }, true);
  addEventListener("message", e => {
    if (e.source !== parent) return; const m = e.data;
    if ("texte" in m) { const els = un(m.texte); m.html.forEach((x, k) => { if (els[k]) els[k].innerHTML = x; }); }
    if ("page" in m && m.page !== montree()) { location.hash = m.page || "accueil"; scrollTo({ top: 0, behavior: "instant" }); }
    if ("choix" in m) choisir(m.choix);
  });
  const montree = () => document.querySelector(".page:not([hidden])")?.id || "";
  const ou = () => dire({ y: scrollY, lang: document.documentElement.lang });
  addEventListener("scroll", ou, { passive: true }); addEventListener("hashchange", () => setTimeout(() => dire({ page: montree() }), 300)); document.addEventListener("langue", ou);
  if (init.lang === "en") document.querySelector("#lang").click();
  choisir(init.choix);
  const place = () => scrollTo({ top: init.y, behavior: "instant" }); place(); addEventListener("load", place, { once: true });
  dire({ vivant: true });
}
const envoyer = m => cadre?.contentWindow?.postMessage(m, "*");
addEventListener("message", e => {
  if (!cadre || e.source !== cadre.contentWindow || !e.data || typeof e.data !== "object") return;
  const m = e.data;
  if (m.pret === true) return envoyer({ ecrire: htmlApercu() });
  if (m.vivant) return envoyer({ page: S.page }); // la page a pu changer pendant le chargement
  if (Number.isInteger(m.choix) && S.unites[m.choix]) { S.choix = S.unites[m.choix]; dernier = ""; return dessinerPanneau(); }
  if (m.va === "agenda" || m.va === "membres") return aller(m.va);
  if (typeof m.y === "number") { S.y = m.y; S.lang = m.lang === "en" ? "en" : "fr"; }
  if (typeof m.page === "string" && m.page !== S.page && [...menuPages.options].some(o => o.value === m.page)) { S.page = menuPages.value = m.page; S.choix = null; dessinerPanneau(); }
});

// Champ de texte avec gras, italique et liens
function editeur(el, nom, change) {
  const z = h("div.riche", { contentEditable: "true", role: "textbox", "aria-label": nom, "aria-multiline": "true" }); z.innerHTML = nettoyer(el);
  z.oninput = () => change(nettoyer(z));
  z.onpaste = e => { e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); };
  z.ondrop = e => e.preventDefault();
  z.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); document.execCommand("insertLineBreak"); } };
  z.onclick = e => e.preventDefault();
  const cmd = (texte, titre, f) => h("button", { type: "button", title: titre, "aria-label": titre, onmousedown: e => e.preventDefault(), onclick: f }, texte);
  const lien = async () => {
    const s = getSelection(); if (!s.rangeCount || !z.contains(s.anchorNode)) return dire(t("Sélectionnez d’abord les mots du lien.", "First select the words to link."));
    const r = s.getRangeAt(0).cloneRange(), a = (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement).closest("a"), dans = a && z.contains(a);
    if (r.collapsed && !dans) return dire(t("Sélectionnez d’abord les mots du lien.", "First select the words to link."));
    const c = champLien(dans ? a.getAttribute("href") : "https://"), v = await demander(t("Lien", "Link"), [c.e], [[t("Annuler", "Cancel"), null], ...(dans ? [[t("Enlever le lien", "Remove the link"), "non"]] : []), ["OK", "oui", ".plein"]]);
    if (!v) return; if (v === "oui" && !lienSur(c.valeur())) return dire(t("Ce lien n’est pas valable.", "This link isn’t valid."), true);
    z.focus(); s.removeAllRanges(); if (dans) r.selectNodeContents(a); s.addRange(r);
    document.execCommand(v === "oui" ? "createLink" : "unlink", false, c.valeur()); z.oninput();
  };
  return h("div.champ", {}, h("span", {}, nom), h("div.mise", {}, cmd("B", t("Gras", "Bold"), () => document.execCommand("bold")), cmd("I", t("Italique", "Italic"), () => document.execCommand("italic")), cmd(t("Lien", "Link"), t("Lien", "Link"), lien)), z);
}
// Choix d’un lien : une page du site ou une adresse
function champLien(v, change = () => {}) {
  const ancres = [["#concerts", "Concerts"], ["#association", t("L’association", "About us")], ["#contact", "Contact"], ...pagesDuSite().map(p => ["#" + p.id, titrePage(p)]), ["#membres", t("Les membres", "Members")]];
  const url = h("input", { type: "url", value: v.startsWith("#") ? "" : v, placeholder: "https://…", oninput: () => change(url.value.trim()) });
  const sel = h("select", { onchange: () => { url.hidden = sel.value !== ""; change(sel.value || url.value.trim()); } }, h("option", { value: "" }, t("Une adresse internet ou e-mail", "A web or email address")), ancres.map(([a, n]) => h("option", { value: a }, n)));
  if (v.startsWith("#") && !ancres.some(([a]) => a === v)) sel.append(h("option", { value: v }, v));
  sel.value = v.startsWith("#") ? v : ""; url.hidden = sel.value !== "";
  return { e: h("div.champ", {}, h("span", {}, t("Mène vers", "Leads to")), sel, url), valeur: () => { const x = sel.value || url.value.trim(); return /^[^\s@/:]+@[^\s@/]+$/.test(x) ? "mailto:" + x : /^[\w-]+(\.[\w-]+)+(\/|$)/.test(x) ? "https://" + x : x; } };
}

function dessinerPanneau() {
  const u = S.choix, libre = S.page && S.doc.getElementById(S.page)?.classList.contains("libre");
  const ajouter = h("div.groupe", {}, h("h3", {}, t("Ajouter à cette page", "Add to this page")), h("div.rangee", {}, [["texte", t("Texte", "Text")], ["titre", t("Sous-titre", "Subtitle")], ["photo", t("Photo", "Photo")], ["bouton", t("Bouton", "Button")]].map(([k, n]) => bouton("+ " + n, () => ajout(k)))));
  if (!u) {
    panneau.classList.remove("ouvert");
    return panneau.replaceChildren(h("h2", {}, t("Modifier cette page", "Edit this page")),
      h("p", {}, t("Cliquez sur un texte ou une photo dans la page. Le menu du haut et le bouton EN/FR de la page fonctionnent pour passer d’une page ou d’une langue à l’autre.", "Click a text or a photo in the page. The page’s own menu and EN/FR button work, so you can move between pages and languages.")),
      h("p", {}, t("Les dates, les concerts et les affiches se changent dans l’onglet Agenda.", "Dates, concerts and posters are changed in the Events tab.")), libre ? ajouter : "");
  }
  panneau.classList.add("ouvert");
  const i = () => numero(u), serie = {}, corps = [];
  const montrer = () => { envoyer({ texte: i(), html: u.els.map(e => e.innerHTML) }); apres(); };
  if (u.img) {
    corps.push(h("img.mini", { src: vignette(u.img.getAttribute("src")), alt: "" }), choixPhoto(t("Remplacer la photo", "Replace the photo"), async f => {
      const carre = u.img.width > 0 && u.img.getAttribute("width") === u.img.getAttribute("height"), p = await preparer(f, carre);
      avant(); u.img.setAttribute("src", p.chemin); u.img.setAttribute("width", p.w); u.img.setAttribute("height", p.h); apres(); rafraichir();
    }), champ(t("Description, pour les personnes aveugles", "Description, for blind visitors"), saisie(u.img.alt, v => { avant("alt" + i()); u.img.alt = v; apres(); })));
  } else {
    const ed = (e, nom) => editeur(e, nom, x => { avant("texte" + i()); e.innerHTML = x; montrer(); });
    if (u.fr) corps.push(ed(u.fr, "Français"), ed(u.en, "English"), h("small", {}, t("Si l’anglais est vide, le français s’affiche à la place.", "If English is left empty, the French text is shown instead.")));
    else corps.push(ed(u.seul, t("Texte (les deux langues)", "Text (both languages)")));
    if (u.els[0].closest(".paliers,.price")) corps.push(h("p.note", {}, t("Un prix du Cercle apparaît aussi dans le formulaire Tally, à l’étape du paiement et dans les mentions légales : changez-les en même temps.", "Friends circle prices also appear in the Tally form, the payment step and the legal notice: change them together.")));
  }
  const a = u.els[0].closest("a");
  if (a) { const c = champLien(a.getAttribute("href") || "", () => { const v = c.valeur(); if (lienSur(v)) { avant("lien" + i()); a.setAttribute("href", v); apres(); } }); corps.push(c.e); }
  const gs = blocs(u);
  for (const g of gs) {
    const bouge = s => { const v = voisin(g, s); if (!v) return; avant(); s < 0 ? v[0].before(...g) : v.at(-1).after(...g); apres(); rafraichir(); };
    const haut = bouton("↑", () => bouge(-1)), bas = bouton("↓", () => bouge(1)); haut.disabled = !voisin(g, -1); bas.disabled = !voisin(g, 1);
    haut.setAttribute("aria-label", t("Monter", "Move up")); bas.setAttribute("aria-label", t("Descendre", "Move down"));
    corps.push(h("div.groupe", {}, h("h3", {}, nomBloc(g)), h("div.rangee", {}, haut, bas,
      bouton(t("Dupliquer", "Duplicate"), () => { avant(); const c = g.map(e => e.cloneNode(true)); g.at(-1).after("\n", ...c); S.choix = null; apres(); rafraichir(); dire(t("Copie ajoutée juste après.", "Copy added just after.")); }),
      bouton(t("Supprimer", "Delete"), () => { avant(); g.forEach(e => e.remove()); S.choix = null; apres(); rafraichir(); dire(t("Supprimé. « Annuler » le fait revenir.", "Deleted. “Undo” brings it back.")); }, ".danger"))));
  }
  if (libre) corps.push(ajouter);
  else if (gs[0]?.[0].matches("p[lang]")) corps.push(bouton(t("+ Ajouter un paragraphe après", "+ Add a paragraph after"), () => ajout("texte")));
  panneau.replaceChildren(h("div.tete", {}, h("h2", {}, u.img ? t("Photo", "Photo") : t("Texte", "Text")), bouton(t("Terminé", "Done"), () => { S.choix = null; envoyer({ choix: -1 }); dessinerPanneau(); })), ...corps);
}
const deux = (balise, fr, en) => [["fr", fr], ["en", en]].map(([l, x]) => { const e = S.doc.createElement(balise); e.lang = l; e.textContent = x; return e; });
async function ajout(genre) {
  const page = S.doc.getElementById(S.page), libre = page?.classList.contains("libre"), mettre = els => {
    avant(); const g = S.choix && blocs(S.choix).at(libre ? -1 : 0);
    if (g) g.at(-1).after("\n", ...els); else $(".in", page).append(...els, "\n");
    S.unites = lister(S.doc); S.choix = S.unites.find(u => els.some(e => e.contains(u.els[0]))); S.y = g ? S.y : 1e6; apres(); rafraichir();
  };
  if (genre === "texte") return mettre(deux("p", "Nouveau texte", "New text"));
  if (genre === "titre") { const e = S.doc.createElement("h3"); e.className = "titre"; e.append(...deux("span", "Nouveau sous-titre", "New subtitle")); return mettre([e]); }
  if (genre === "bouton") { const p = S.doc.createElement("p"), a = S.doc.createElement("a"); p.className = "row"; a.className = "btn full"; a.setAttribute("href", "#contact"); a.append(...deux("span", "Nouveau bouton", "New button")); p.append(a); return mettre([p]); }
  const f = h("input", { type: "file", accept: "image/*" });
  f.onchange = async () => { try { const p = await preparer(f.files[0]), fig = S.doc.createElement("figure"), i = S.doc.createElement("img"); for (const [k, v] of [["src", p.chemin], ["width", p.w], ["height", p.h], ["loading", "lazy"], ["alt", ""]]) i.setAttribute(k, v); fig.append(i); mettre([fig]); } catch (e) { dire(e.message, true); } };
  f.click();
}

/* ---------- Photos : réduites, sans données cachées (lieu, appareil) ---------- */
const vignette = p => !p ? "../img/icone.png" : S.images[p] ? `data:${S.images[p].type};base64,${S.images[p].b64}` : "../" + p;
async function preparer(f, carre) {
  let b; try { b = await createImageBitmap(f); } catch { throw new Error(t("cette image ne s’ouvre pas. Essayez en JPG ou PNG.", "this picture can’t be opened. Try JPG or PNG.")); }
  const c = Math.min(b.width, b.height), sw = carre ? c : b.width, sh = carre ? c : b.height, k = Math.min(1, (carre ? 800 : 1600) / Math.max(sw, sh)), w = Math.round(sw * k), ht = Math.round(sh * k);
  const z = h("canvas", { width: w, height: ht }), x = z.getContext("2d", { willReadFrequently: true });
  x.drawImage(b, (b.width - sw) / 2, (b.height - sh) / 3, sw, sh, 0, 0, w, ht);
  const p = x.getImageData(0, 0, w, ht).data; let clair = false; for (let i = 3; i < p.length; i += 4) if (p[i] < 250) { clair = true; break; }
  const type = clair ? "image/png" : "image/jpeg", blob = await new Promise(r => z.toBlob(r, type, .86));
  const chemin = `img/${mots(f.name.replace(/\.\w+$/, "")) || "photo"}-${Date.now().toString(36)}.${clair ? "png" : "jpg"}`;
  S.images[chemin] = { type, b64: b64(await blob.arrayBuffer()) };
  return { chemin, w, h: ht };
}
function choixPhoto(nom, f) {
  const i = h("input", { type: "file", accept: "image/*", onchange: async () => { if (i.files[0]) try { await f(i.files[0]); } catch (e) { dire(t("Photo : ", "Photo: ") + e.message, true); } i.value = ""; } });
  return h("label.b.fichier", {}, nom, i);
}

/* ---------- Onglet « Agenda » ---------- */
const jour = d => d && !isNaN(new Date(d + "T00:00")) ? new Date(d + "T00:00").toLocaleDateString(LANG === "fr" ? "fr-CH" : "en-GB", { day: "numeric", month: "long", year: "numeric" }) : t("sans date", "no date");
const pose = (o, k, serie) => v => { avant(serie + k); o[k] = v; apres(); };
const date = (o, k, s) => h("input", { type: "date", value: o[k] || "", oninput: e => pose(o, k, s)(e.target.value) });
const bi = (o, k, nom, s, long) => h("div.bi", {}, ["fr", "en"].map(l => champ(nom + (l === "fr" ? " (français)" : " (English)"), h(long ? "textarea" : "input", { value: o[k]?.[l] ?? "", rows: 4, oninput: e => { avant(s + k + l); o[k] = { fr: "", en: "", ...o[k] }; o[k][l] = e.target.value; apres(); } }))));
const retirer = (l, o, suite) => bouton(t("Supprimer", "Delete"), () => { avant(); l.splice(l.indexOf(o), 1); apres(); suite(); dire(t("Supprimé. « Annuler » le fait revenir.", "Deleted. “Undo” brings it back.")); }, ".danger");
let ouvert = null;
function vueAgenda() {
  const { JAM, JAMS, CONCERTS, PASSES, PHOTOS_JAM } = S.d;
  const image = (o, s) => h("div.photo", {}, h("img.mini", { src: vignette(o.image), alt: "" }), h("div.rangee", {}, choixPhoto(o.image ? t("Changer l’image", "Change the picture") : t("Ajouter une image", "Add a picture"), async f => { const p = await preparer(f); avant(); o.image = p.chemin; if (o.rond) delete o.rond; ouvert = o; apres(); dessiner(); }), o.image ? bouton(t("Enlever", "Remove"), () => { avant(); o.image = ""; delete o.rond; ouvert = o; apres(); dessiner(); }) : ""));
  const fiche = (l, o, s, corps) => { const nom = h("summary", {}, h("b", {}, o.titre?.[LANG] || o.titre?.fr || t("Sans titre", "Untitled")), h("span", {}, jour(o.date))); return h("details.fiche", { open: o === ouvert, ontoggle: e => { if (e.target.open) ouvert = o; } }, nom, h("div.corps", {}, ...corps, retirer(l, o, dessiner))); };
  const concert = (c, n) => { const s = "c" + n; const cad = h("select", { onchange: () => { avant(); delete c.rond; delete c.cadrage; if (cad.value === "rond") c.rond = true; else if (cad.value !== "") c.cadrage = +cad.value; apres(); } }, [["", t("Centrée", "Centred")], ["0", t("Garder la gauche", "Keep the left side")], ["1", t("Garder la droite", "Keep the right side")], ["rond", t("Logo déjà rond", "Logo that is already round")]].map(([v, x]) => h("option", { value: v }, x))); cad.value = c.rond ? "rond" : c.cadrage === 0 ? "0" : c.cadrage === 1 ? "1" : "";
    return fiche(CONCERTS, c, s, [h("div.bi", {}, champ("Date", date(c, "date", s)), champ(t("Heure", "Time"), saisie(c.heure, pose(c, "heure", s), { placeholder: "19h30" }), t("Vide : « heure à confirmer ».", "Empty: “time to be confirmed”."))), champ(t("Lieu", "Venue"), saisie(c.lieu, pose(c, "lieu", s))), bi(c, "titre", t("Titre", "Title"), s), bi(c, "artistes", t("Artistes", "Artists"), s), bi(c, "texte", t("Texte", "Text"), s, true), image(c, s), champ(t("Cadrage de l’image", "Picture framing"), cad)]); };
  const neuf = (l, o) => () => { avant(); l.push(o()); ouvert = l.at(-1); apres(); dessiner(); [...vue.querySelectorAll("details[open]")].at(-1)?.scrollIntoView({ block: "center" }); };
  // Propose le dernier jeudi du mois qui suit la dernière jam
  const prochaine = () => { const fin = JAMS.map(j => j.date).filter(Boolean).sort().at(-1), d = fin ? new Date(fin + "T12:00") : new Date(), m = new Date(d.getFullYear(), d.getMonth() + 2, 0, 12); while (m.getDay() !== 4) m.setDate(m.getDate() - 1); return `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}-${String(m.getDate()).padStart(2, "0")}`; };
  vue.replaceChildren(
    h("section", {}, h("h2", {}, "Concerts"), h("p", {}, CONCERTS.length ? t("Un concert passe tout seul dans les événements passés le lendemain.", "A concert moves to past events by itself the next day.") : t("Aucun concert annoncé : le site affiche « Bientôt ».", "No concert announced: the site shows “Soon”.")),
      h("p.note", {}, t("Dès que vous publiez, les concerts sont visibles par tout le monde, et restent dans l’historique public même si vous les retirez ensuite.", "As soon as you publish, concerts are visible to everyone, and they stay in the public history even if you remove them later.")),
      CONCERTS.map(concert), bouton(t("+ Ajouter un concert", "+ Add a concert"), neuf(CONCERTS, () => ({ date: "", heure: "", lieu: "", image: "", titre: { fr: "", en: "" }, artistes: { fr: "", en: "" }, texte: { fr: "", en: "" } })))),
    h("section", {}, h("h2", {}, "Jams"), h("div.bi", {}, champ(t("Lieu", "Venue"), saisie(JAM.lieu, pose(JAM, "lieu", "jam"))), champ(t("Horaire", "Hours"), saisie(JAM.heure, pose(JAM, "heure", "jam")))),
      JAMS.map((j, n) => h("div.ligne", {}, date(j, "date", "j" + n), h("label.case", {}, h("input", { type: "checkbox", checked: !!j.aConfirmer, onchange: e => { avant(); if (e.target.checked) j.aConfirmer = true; else delete j.aConfirmer; apres(); } }), t("date à confirmer", "date to be confirmed")), retirer(JAMS, j, dessiner))),
      bouton(t("+ Ajouter une date", "+ Add a date"), () => { const d = prochaine(); avant(); JAMS.push({ date: d }); apres(); dessiner(); }),
      h("h3", {}, t("Photos de la jam sur l’accueil", "Jam photos on the home page")), h("p", {}, t("Avec plusieurs photos, elles défilent toutes les cinq secondes.", "With several photos, they change every five seconds.")),
      PHOTOS_JAM.map((p, n) => h("div.photo", {}, h("img.mini", { src: vignette(p.image), alt: "" }), h("div", {}, h("div.bi", {}, ["fr", "en"].map(l => champ("Description " + l.toUpperCase(), saisie(p[l], pose(p, l, "pj" + n))))), PHOTOS_JAM.length > 1 ? retirer(PHOTOS_JAM, p, dessiner) : ""))),
      choixPhoto(t("+ Ajouter une photo", "+ Add a photo"), async f => { const p = await preparer(f); avant(); PHOTOS_JAM.push({ image: p.chemin, fr: "", en: "" }); apres(); dessiner(); })),
    h("section", {}, h("h2", {}, t("Événements passés", "Past events")), PASSES.map((p, n) => fiche(PASSES, p, "p" + n, [h("div.bi", {}, champ("Date", date(p, "date", "p" + n)), champ(t("Horaire", "Hours"), saisie(p.heure, pose(p, "heure", "p" + n)))), champ(t("Lieu", "Venue"), saisie(p.lieu, pose(p, "lieu", "p" + n))), bi(p, "titre", t("Titre", "Title"), "p" + n), bi(p, "texte", t("Texte", "Text"), "p" + n, true), image(p)])),
      bouton(t("+ Ajouter un événement passé", "+ Add a past event"), neuf(PASSES, () => ({ date: "", heure: "", lieu: "", image: "", titre: { fr: "", en: "" } })))));
}

/* ---------- Onglet « Membres » ---------- */
function vueMembres() {
  const M = S.d.MEMBRES;
  vue.replaceChildren(h("section", {}, h("h2", {}, t("Membres", "Members")), h("p", {}, M.reduce((n, f) => n + f.liste.length, 0) + t(" noms. Ils se rangent par ordre alphabétique tout seuls. Cette page est publique : n’ajoutez que les personnes d’accord.", " names. They sort themselves alphabetically. This page is public: only add people who agree to it.")),
    M.map((f, n) => h("details.fiche", { open: f === ouvert, ontoggle: e => { if (e.target.open) ouvert = f; } }, h("summary", {}, h("b", {}, f[LANG]), h("span", {}, String(f.liste.length))), h("div.corps", {},
      h("div.bi", {}, ["fr", "en"].map(l => champ(t("Famille ", "Family ") + l.toUpperCase(), saisie(f[l], pose(f, l, "f" + n))))),
      f.liste.map((m, k) => h("div.ligne", {}, [t("Nom", "Name"), t("Instrument (français)", "Instrument (French)"), t("Instrument (anglais)", "Instrument (English)")].map((nom, i) => saisie(m[i], pose(m, i, "m" + n + "-" + k), { placeholder: nom, "aria-label": nom })), retirer(f.liste, m, dessiner))),
      bouton(t("+ Ajouter un·e membre", "+ Add a member"), () => { avant(); f.liste.push(["", "", ""]); ouvert = f; apres(); dessiner(); [...vue.querySelectorAll("details[open] .ligne")].at(-1).querySelector("input").focus(); }))))));
}

/* ---------- Onglet « Pages et menu » ---------- */
function vuePages() {
  const nav = S.doc.querySelector("#nav"), groupes = [[t("Barre principale", "Main bar"), nav, null], ...[...nav.querySelectorAll(".menu")].map(m => [null, $("div", m), $("button", m)])];
  const lire2 = e => ({ fr: ($("[lang=fr]", e) || e).textContent, en: ($("[lang=en]", e) || e).textContent });
  const ecrire2 = (e, v) => v.fr === v.en ? e.replaceChildren(v.fr) : e.replaceChildren(...deux("span", v.fr, v.en));
  const noms = (e, s) => { const v = lire2(e); return ["fr", "en"].map(l => saisie(v[l], x => { avant(s + l); v[l] = x; ecrire2(e, v); apres(); }, { "aria-label": l === "fr" ? "Français" : "English" })); };
  const pages = pagesDuSite(), libre = p => p.classList.contains("libre");
  const lienMenu = (p, boite) => { const a = S.doc.createElement("a"); a.setAttribute("href", "#" + p.id); ecrire2(a, lire2($("h2", p))); boite.append(a); };
  const groupe = ([nom, boite, tab], n) => {
    const liens = [...boite.children].filter(e => e.tagName === "A"), reste = pages.filter(p => !liens.some(a => a.getAttribute("href") === "#" + p.id) && p.id !== "inscription");
    const plus = h("select", { "aria-label": t("Ajouter une page à ce menu", "Add a page to this menu"), onchange: () => { avant(); lienMenu(S.doc.getElementById(plus.value), boite); apres(); dessiner(); } }, h("option", { value: "" }, t("+ Ajouter une page ici…", "+ Add a page here…")), reste.map(p => h("option", { value: p.id }, titrePage(p))));
    const bouge = (a, s) => { const v = s < 0 ? a.previousElementSibling : a.nextElementSibling; if (!v) return; avant(); s < 0 ? v.before(a) : v.after(a); apres(); dessiner(); };
    return h("div.groupe", {}, tab ? h("div.ligne.titre", {}, noms(tab, "g" + n)) : h("h3", {}, nom),
      liens.map((a, k) => h("div.ligne", {}, noms(a, "l" + n + "-" + k), bouton("↑", () => bouge(a, -1)), bouton("↓", () => bouge(a, 1)), bouton(t("Retirer du menu", "Remove from menu"), () => { avant(); a.remove(); apres(); dessiner(); }))),
      boite.id === "menu-association" ? h("small", {}, t("« Les membres » s’ajoute tout seul à la fin de ce menu.", "“Members” adds itself at the end of this menu.")) : "", plus);
  };
  const fr = h("input", { type: "text", required: true }), en = h("input", { type: "text" }), ou = h("select", {}, h("option", { value: "1" }, ""), ...groupes.slice(0, 0));
  ou.replaceChildren(...groupes.map(([nom, , tab], n) => h("option", { value: n }, nom || lire2(tab)[LANG])), h("option", { value: "" }, t("Pas dans le menu", "Not in the menu"))); ou.value = String(groupes.findIndex(g => g[1].id === "menu-association"));
  const creer = e => {
    e.preventDefault(); let id = mots(fr.value) || "page"; const pris = x => S.doc.getElementById(x) || x === "membres" || x.startsWith("concert-");
    if (pris(id)) { let n = 2; while (pris("page-" + id + "-" + n)) n++; id = "page-" + id + "-" + n; }
    avant(); const s = S.doc.createElement("section"), d = S.doc.createElement("div"), h2 = S.doc.createElement("h2");
    s.className = "page libre"; s.id = id; d.className = "in"; h2.setAttribute("tabindex", "-1"); h2.append(...deux("span", fr.value.trim(), en.value.trim() || fr.value.trim()));
    d.append("\n", h2, "\n", ...deux("p", "Écrivez ici le texte de la page.", "Write the text of the page here."), "\n"); s.append(d); S.doc.querySelector("footer").before(s, "\n\n");
    if (ou.value !== "") lienMenu(s, groupes[+ou.value][1]);
    S.page = id; S.y = 0; S.choix = null; apres(); aller("textes"); dire(t("Page créée. Cliquez sur son texte pour l’écrire.", "Page created. Click its text to write it."));
  };
  const effacer = async p => {
    if (!await confirmer(t("Supprimer cette page ?", "Delete this page?"), titrePage(p), t("Supprimer", "Delete"), ".danger")) return;
    avant(); for (const a of S.doc.querySelectorAll(`a[href="#${CSS.escape(p.id)}"]`)) if (!p.contains(a)) a.matches(".btn,nav a") ? a.remove() : a.replaceWith(...a.childNodes);
    p.remove(); if (S.page === p.id) S.page = ""; apres(); dessiner();
  };
  vue.replaceChildren(
    h("section", {}, h("h2", {}, t("Nouvelle page", "New page")), h("form", { onsubmit: creer }, h("div.bi", {}, champ(t("Titre en français", "Title in French"), fr), champ(t("Titre en anglais", "Title in English"), en)), champ(t("Dans quel menu", "In which menu"), ou), h("button.b.plein", { type: "submit" }, t("Créer la page", "Create the page")))),
    h("section", {}, h("h2", {}, "Pages"), pages.map(p => h("div.ligne", {}, h("b", {}, titrePage(p)), h("span", {}, "arma-musique.ch/#" + p.id), bouton(t("Modifier", "Edit"), () => { S.page = p.id; S.y = 0; S.choix = null; aller("textes"); }), libre(p) ? bouton(t("Supprimer", "Delete"), () => effacer(p), ".danger") : "")), h("small", {}, t("Seules les pages créées ici peuvent être supprimées. Les autres peuvent être retirées du menu.", "Only pages created here can be deleted. You can take the others out of the menu."))),
    h("section", {}, h("h2", {}, "Menu"), h("p", {}, t("À gauche le nom en français, à droite en anglais.", "French name on the left, English on the right.")), groupes.map(groupe)));
}

/* ---------- Publier ---------- */
function verifier() {
  const manque = [];
  for (const c of S.d.CONCERTS) if (!c.date || !c.titre.fr.trim() || !c.lieu?.trim()) manque.push(t("Un concert n’a pas de date, de titre ou de lieu : ", "A concert has no date, title or venue: ") + (c.titre.fr || jour(c.date)));
  for (const p of S.d.PASSES) if (!p.date || !p.titre?.fr?.trim()) manque.push(t("Un événement passé n’a pas de date ou de titre.", "A past event has no date or title."));
  if (S.d.JAMS.some(j => !j.date)) manque.push(t("Une jam n’a pas de date.", "A jam has no date."));
  if (S.d.MEMBRES.some(f => f.liste.some(m => !m[0].trim()))) manque.push(t("Un·e membre n’a pas de nom.", "A member has no name."));
  for (const u of lister(S.doc)) if (u.fr && !u.fr.textContent.trim() && u.en.textContent.trim()) manque.push(t("Un texte n’existe qu’en anglais : ", "A text only exists in English: ") + u.en.textContent.slice(0, 40));
  return manque;
}
// L’anglais laissé vide reprend le français
function completer() {
  const c = o => { if (o && !o.en?.trim()) o.en = o.fr; };
  for (const e of [...S.d.CONCERTS, ...S.d.PASSES]) for (const k of ["titre", "artistes", "texte"]) { c(e[k]); if (k === "texte" && S.d.PASSES.includes(e) && !e.texte?.fr) delete e.texte; }
  S.d.PHOTOS_JAM.forEach(c); S.d.MEMBRES.forEach(f => { c(f); f.liste.forEach(m => { if (!m[2].trim()) m[2] = m[1]; }); });
  for (const u of lister(S.doc)) if (u.fr && !u.en.textContent.trim()) u.en.innerHTML = u.fr.innerHTML;
  for (const e of S.doc.querySelectorAll("#nav [lang=fr]")) if (e.nextElementSibling?.lang === "en" && !e.nextElementSibling.textContent.trim()) e.nextElementSibling.textContent = e.textContent;
}
async function publier() {
  const manque = verifier(); if (manque.length) return demander(t("Il manque quelque chose", "Something is missing"), h("ul", {}, [...new Set(manque)].map(m => h("li", {}, m))), [["OK", true, ".plein"]]);
  await occupe(bPublier, async () => {
    const quoi = { "index.html": t("textes, photos ou menu", "texts, photos or menu"), "agenda.js": "agenda", "membres.js": t("membres", "members") }, noms = modifies();
    if (!await confirmer(t("Publier ces changements ?", "Publish these changes?"), [h("ul", {}, noms.map(n => h("li", {}, quoi[n]))), t("Ils seront visibles par tout le monde sur arma-musique.ch dans quelques minutes.", "They will be visible to everyone on arma-musique.ch within a few minutes.")], t("Publier", "Publish"))) return;
    completer(); const f = fichiers(), changes = modifies(), actuel = await tete();
    if (actuel !== S.base) {
      let ailleurs; try { ailleurs = (await gh(`/compare/${S.base}...${actuel}`)).files.map(x => x.filename); } catch (e) { if (e.code !== 404) throw e; ailleurs = changes; }
      const choc = changes.filter(n => ailleurs.includes(n));
      if (choc.length && !await confirmer(t("Le site a changé entre-temps", "The site changed in the meantime"), t(`Quelqu’un d’autre a modifié : ${choc.map(n => quoi[n]).join(", ")}. Si vous continuez, votre version remplace la sienne ; l’ancienne reste dans « Versions ».`, `Someone else changed: ${choc.map(n => quoi[n]).join(", ")}. If you continue, your version replaces theirs; the old one stays under “History”.`), t("Publier ma version", "Publish my version"), ".danger")) return;
    }
    const tout = changes.map(n => f[n]).join("\n"), entrees = changes.map(n => ({ path: n, mode: "100644", type: "blob", content: f[n] }));
    for (const [p, i] of Object.entries(S.images)) if (tout.includes(p)) entrees.push({ path: p, mode: "100644", type: "blob", sha: (await gh("/git/blobs", { method: "POST", corps: { content: i.b64, encoding: "base64" } })).sha });
    const sha = await enregistrer(actuel, entrees, actuel, "Administration : " + changes.map(n => ({ "index.html": "textes et pages", "agenda.js": "agenda", "membres.js": "membres" })[n]).join(", "));
    clearTimeout(garde); await brouillon.effacer(); await charger({ frais: true, sha });
    dire(t("Publié ! En ligne dans quelques minutes.", "Published! Live within a few minutes."));
  });
}

/* ---------- Onglet « Versions » ---------- */
async function vueVersions() {
  const l = h("div"); vue.replaceChildren(h("section", {}, h("h2", {}, t("Versions du site", "Site history")), h("p", {}, t("Chaque publication est gardée. Vous pouvez remettre le site comme il était.", "Every publication is kept. You can put the site back as it was.")), l)); l.textContent = "…";
  let cs; try { cs = await gh("/commits?sha=main&per_page=25"); } catch (e) { return l.textContent = expliquer(e); }
  l.replaceChildren(...cs.map((c, n) => h("div.ligne", {}, h("b", {}, new Date(c.commit.committer.date).toLocaleString(LANG === "fr" ? "fr-CH" : "en-GB", { dateStyle: "medium", timeStyle: "short" })), h("span", {}, c.commit.message.split("\n")[0]),
    n ? bouton(t("Revenir ici", "Go back to this"), async e => {
      const b = e.currentTarget; if (!await confirmer(t("Remettre cette version en ligne ?", "Put this version back online?"), t("Tout le site revient à cet état, y compris l’agenda et les membres. Votre brouillon non publié sera perdu. Les versions suivantes restent dans cette liste.", "The whole site goes back to this state, including events and members. Your unpublished draft will be lost. Later versions stay in this list."), t("Remettre", "Put back"))) return;
      await occupe(b, async () => {
        // L’administration et l’adresse du site ne reviennent jamais en arrière
        const actuel = await tete(), garde = (await gh("/git/trees/" + actuel)).tree.filter(x => ["admin", "apercu-admin.html", "CNAME", ".nojekyll"].includes(x.path)).map(({ path, mode, type, sha }) => ({ path, mode, type, sha }));
        const sha = await enregistrer(actuel, garde, c.commit.tree.sha, "Administration : retour à la version du " + c.commit.committer.date.slice(0, 10) + " (" + c.sha.slice(0, 7) + ")");
        await brouillon.effacer(); S.images = {}; await charger({ frais: true, sha }); dire(t("C’est fait. En ligne dans quelques minutes.", "Done. Live within a few minutes."));
      });
    }) : h("span.info", {}, t("en ligne", "live")))));
}

/* ---------- Départ ---------- */
document.documentElement.lang = LANG;
if (top !== self) app.textContent = "ARMA"; // jamais à l’intérieur d’un autre site
else if (!window.isSecureContext || !crypto.subtle) app.textContent = "https://arma-musique.ch/admin/";
else coffre.existe() ? entrer() : installer();
veille();
}
