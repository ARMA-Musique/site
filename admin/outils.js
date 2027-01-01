// Outils de la page d’administration : langue, éléments, lecture des listes, coffre, GitHub.
"use strict";

/* ---------- Langue de l’administration ---------- */
let LANG = "en";
try { LANG = localStorage.getItem("arma-admin-lang") || (navigator.language.startsWith("fr") ? "fr" : "en"); } catch {}
const t = (fr, en) => LANG === "fr" ? fr : en;

/* ---------- Éléments ---------- */
const $ = (s, p = document) => p.querySelector(s);
// h("button.btn", { onclick, text… }, enfants…) ; le texte passe toujours par textContent
function h(sel, props = {}, ...kids) {
  const [tag, ...cls] = sel.split("."), e = document.createElement(tag || "div");
  if (cls.length) e.className = cls.join(" ");
  for (const [k, v] of Object.entries(props)) if (k in e && k !== "list") e[k] = v; else e.setAttribute(k, v);
  e.append(...kids.flat().filter(k => k != null && k !== false));
  return e;
}

/* ---------- Lire et écrire les listes de agenda.js et membres.js ---------- */
// Lecture d’une valeur écrite en JavaScript simple (objets, listes, textes, nombres, oui/non), sans jamais exécuter le fichier
function lire(src, i) {
  const fail = m => { throw new Error(m + " (" + src.slice(0, i).split("\n").length + ")"); };
  const skip = () => {
    for (;;) {
      if (/\s/.test(src[i] || "")) i++;
      else if (src.startsWith("//", i)) { while (i < src.length && src[i] !== "\n") i++; }
      else if (src.startsWith("/*", i)) { const f = src.indexOf("*/", i); if (f < 0) fail("commentaire"); i = f + 2; }
      else return;
    }
  };
  const text = () => {
    const q = src[i++]; let o = "";
    for (;;) {
      const c = src[i++];
      if (c === undefined || c === "\n") fail("texte");
      if (c === q) return o;
      if (c !== "\\") { o += c; continue; }
      const n = src[i++];
      if (n === "u" || n === "x") { const len = n === "u" ? 4 : 2, hex = src.slice(i, i + len); if (!/^[0-9a-f]+$/i.test(hex) || hex.length < len) fail("texte"); o += String.fromCharCode(parseInt(hex, 16)); i += len; }
      else if (n !== "\n") o += { n: "\n", t: "\t", r: "\r", b: "\b", f: "\f" }[n] ?? n;
    }
  };
  const word = () => { const m = /^[\p{L}_$][\p{L}\p{N}_$]*/u.exec(src.slice(i, i + 80)); if (!m) fail("mot"); i += m[0].length; return m[0]; };
  const value = () => {
    skip();
    const c = src[i];
    if (c === '"' || c === "'") return text();
    if (c === "[" ) { i++; const a = []; for (;;) { skip(); if (src[i] === "]") { i++; return a; } a.push(value()); skip(); if (src[i] === ",") i++; else if (src[i] !== "]") fail("liste"); } }
    if (c === "{") {
      i++; const o = {};
      for (;;) {
        skip(); if (src[i] === "}") { i++; return o; }
        const k = src[i] === '"' || src[i] === "'" ? text() : word();
        skip(); if (src[i++] !== ":") fail("objet");
        Object.defineProperty(o, k, { value: value(), enumerable: true, writable: true, configurable: true });
        skip(); if (src[i] === ",") i++; else if (src[i] !== "}") fail("objet");
      }
    }
    const n = /^-?\d*\.?\d+/.exec(src.slice(i, i + 40));
    if (n) { i += n[0].length; return Number(n[0]); }
    const w = word();
    if (w === "true") return true; if (w === "false") return false; if (w === "null") return null;
    fail("valeur");
  };
  skip(); const debut = i, v = value();
  return { v, debut, fin: i };
}
function trouver(src, nom) {
  const m = new RegExp("^const " + nom + " = ", "m").exec(src);
  if (!m) throw new Error(nom);
  return lire(src, m.index + m[0].length);
}
const chaine = s => JSON.stringify(s).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
function ecrire(v, marge = "") {
  if (typeof v === "string") return chaine(v);
  if (v === null || typeof v !== "object") return String(v);
  const liste = Array.isArray(v), dedans = marge + "  ";
  const cle = k => /^[A-Za-z_$][\w$]*$/.test(k) ? k : chaine(k);
  const parts = m => liste ? v.map(x => ecrire(x, m)) : Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => cle(k) + ": " + ecrire(x, m));
  const ligne = parts(""), court = liste ? "[" + ligne.join(", ") + "]" : ligne.length ? "{ " + ligne.join(", ") + " }" : "{}";
  const simple = !liste || v.every(x => typeof x !== "object");
  if (!v.length && liste || simple && court.length < 150 && !court.includes("\n")) return court;
  return (liste ? "[" : "{") + "\n" + parts(dedans).map(p => dedans + p).join(",\n") + "\n" + marge + (liste ? "]" : "}");
}
// Remplace une liste dans le fichier ; le reste (code, commentaires) ne bouge pas
function remplacer(src, nom, v) {
  const a = trouver(src, nom);
  if (JSON.stringify(a.v) === JSON.stringify(v)) return src;
  return src.slice(0, a.debut) + ecrire(v) + src.slice(a.fin);
}

/* ---------- Texte mis en forme : on ne garde que gras, italique, liens et retours à la ligne ---------- */
const lienSur = u => /^(https?:\/\/|mailto:|tel:|#)/i.test(u.trim());
function nettoyer(source) {
  const out = document.createDocumentFragment();
  const walk = (from, to) => {
    for (const n of from.childNodes) {
      if (n.nodeType === 3) { to.append(n.data); continue; }
      if (n.nodeType !== 1) continue;
      const tag = { B: "b", STRONG: "strong", I: "i", EM: "em", BR: "br", A: "a" }[n.tagName];
      if (/^(SCRIPT|STYLE|TEMPLATE|IFRAME|OBJECT)$/.test(n.tagName)) continue;
      if (tag === "a" && !lienSur(n.getAttribute("href") || "")) { walk(n, to); continue; }
      if (!tag) { if (/^(DIV|P|LI)$/.test(n.tagName) && to.childNodes.length) to.append(document.createElement("br")); walk(n, to); continue; }
      const e = document.createElement(tag);
      if (tag === "a") for (const k of ["href", "target", "rel"]) if (n.hasAttribute(k)) e.setAttribute(k, n.getAttribute(k));
      walk(n, e); to.append(e);
    }
  };
  walk(source, out);
  while (out.lastChild?.nodeName === "BR") out.lastChild.remove();
  const d = document.createElement("div"); d.append(out);
  return d.innerHTML;
}

/* ---------- Coffre : la clé GitHub est chiffrée avec le mot de passe, sur cet appareil seulement ---------- */
const COFFRE = "arma-admin-coffre";
const b64 = buf => { let s = ""; const a = new Uint8Array(buf); for (let i = 0; i < a.length; i += 32768) s += String.fromCharCode(...a.subarray(i, i + 32768)); return btoa(s); };
const deb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const derive = async (pass, sel, tours) => crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: sel, iterations: tours },
  await crypto.subtle.importKey("raw", new TextEncoder().encode(pass.normalize("NFC")), "PBKDF2", false, ["deriveKey"]), { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
const fermer = async (cle, texte) => { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: b64(iv), c: b64(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cle, new TextEncoder().encode(texte))) }; };
const ouvrir = async (cle, { iv, c }) => new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: deb64(iv) }, cle, deb64(c)));
const coffre = {
  existe: () => !!localStorage.getItem(COFFRE),
  async creer(pass, jeton) {
    const sel = crypto.getRandomValues(new Uint8Array(16)), tours = 1_000_000, cle = await derive(pass, sel, tours);
    localStorage.setItem(COFFRE, JSON.stringify({ sel: b64(sel), tours, ...await fermer(cle, jeton) }));
    return cle;
  },
  async entrer(pass) {
    const k = JSON.parse(localStorage.getItem(COFFRE)), cle = await derive(pass, deb64(k.sel), k.tours);
    return { cle, jeton: await ouvrir(cle, k) };
  },
  oublier() { localStorage.removeItem(COFFRE); return brouillon.effacer(); }
};

/* ---------- Brouillon : gardé sur cet appareil, chiffré lui aussi ---------- */
const brouillon = {
  db: () => new Promise((ok, no) => { const r = indexedDB.open("arma-admin", 1); r.onupgradeneeded = () => r.result.createObjectStore("b"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }),
  async faire(mode, f) { const db = await this.db(); try { return await new Promise((ok, no) => { const tx = db.transaction("b", mode), r = f(tx.objectStore("b")); tx.oncomplete = () => ok(r.result); tx.onerror = tx.onabort = () => no(tx.error); }); } finally { db.close(); } },
  async garder(cle, o) { const x = await fermer(cle, JSON.stringify(o)); return this.faire("readwrite", s => s.put(x, "b")); },
  async lire(cle) { const x = await this.faire("readonly", s => s.get("b")); return x ? JSON.parse(await ouvrir(cle, x)) : null; },
  effacer() { return this.faire("readwrite", s => s.delete("b")); }
};

/* ---------- GitHub ---------- */
const DEPOT = "/repos/ARMA-Musique/site";
let JETON = "";
class ErreurGitHub extends Error { constructor(code) { super("GitHub " + code); this.code = code; } }
async function gh(chemin, { method = "GET", corps, brut } = {}) {
  let r;
  try {
    r = await fetch("https://api.github.com" + DEPOT + chemin, { method, cache: "no-store", body: corps && JSON.stringify(corps),
      headers: { Accept: brut ? "application/vnd.github.raw+json" : "application/vnd.github+json", Authorization: "Bearer " + JETON, "X-GitHub-Api-Version": "2022-11-28" } });
  } catch { throw new ErreurGitHub(0); }
  if (!r.ok) throw new ErreurGitHub(r.status);
  return brut ? r.text() : r.json();
}
const tete = async () => (await gh("/git/ref/heads/main")).object.sha;
const fichier = (nom, sha) => gh("/contents/" + nom + "?ref=" + sha, { brut: true });
// Une publication = un seul changement enregistré, avec tous les fichiers ; jamais de réécriture forcée
async function enregistrer(parent, entrees, base, message) {
  const tree = await gh("/git/trees", { method: "POST", corps: { base_tree: base, tree: entrees } });
  const commit = await gh("/git/commits", { method: "POST", corps: { message, tree: tree.sha, parents: [parent] } });
  await gh("/git/refs/heads/main", { method: "PATCH", corps: { sha: commit.sha, force: false } });
  return commit.sha;
}
const expliquer = e => !(e instanceof ErreurGitHub) ? t("Erreur : ", "Error: ") + e.message
  : e.code === 0 ? t("Pas de connexion à GitHub. Vérifiez internet et réessayez.", "No connection to GitHub. Check your internet and try again.")
  : e.code === 401 ? t("La clé GitHub n’est plus valable (expirée ou supprimée). Créez-en une nouvelle avec « Changer de clé ».", "The GitHub key is no longer valid (expired or deleted). Create a new one with “Change the key”.")
  : e.code === 403 || e.code === 404 ? t("Cette clé n’a pas le droit de modifier le site. Vérifiez le dépôt « site » et le droit « Contents: Read and write ».", "This key isn’t allowed to change the site. Check that the “site” repository is selected, with “Contents: Read and write”.")
  : e.code === 409 || e.code === 422 ? t("Le site a changé entre-temps. Réessayez.", "The site changed in the meantime. Try again.")
  : t("GitHub ne répond pas bien (", "GitHub isn’t answering properly (") + e.code + ").";
