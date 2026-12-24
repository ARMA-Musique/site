// PAGE DES MEMBRES, dans le menu « L’association ». Pour retirer quelqu’un, supprimer sa ligne.
// Il ajoute tout seul la page et son entrée dans le menu (pages.js, chargé après, s’occupe de l’affichage) : sans lui (et sans sa ligne dans index.html), le site fonctionne comme avant.
// Une ligne par personne : nom, instrument en français, instrument en anglais.
{
const MEMBRES = [
  { fr: "Voix", en: "Voices", liste: [
    ["Pauline Wallez Camus", "Chant", "Voice"],
    ["Beatriz Amaral", "Chant", "Voice"],
    ["Sofía Huitzilin Flores Llerena", "Soprano", "Soprano"],
    ["Laura Navarro", "Chant, violoncelle", "Voice, cello"],
    ["Mathias Lonchay", "Baryton", "Baritone"],
    ["Joséphine Solus", "Soprano", "Soprano"],
    ["Raphaël Bougy", "Ténor", "Tenor"],
    ["Joseph Klemperer", "Chant, flûte à bec", "Voice, recorder"],
    ["Carolina Acuña", "Soprano", "Soprano"],
    ["Ramet Bénédicte", "Chant", "Voice"],
    ["Marie Hamard", "Mezzo-soprano", "Mezzo-soprano"],
    ["Bustamante Eduardo José Ignacio", "Voix", "Voice"],
    ["Bessard-Morandas Maud", "Soprano", "Soprano"],
    ["Valerio Contaldo", "Chant", "Voice"],
    ["Zoé Vauconsant Massicotte", "Contralto", "Contralto"],
    ["Mauricio Antonio Montufar Fuentes", "Chant, direction de chœur", "Voice, choral conducting"],
    ["David Burkhard", "Baryton", "Baritone"],
    ["Ileana Marcela Muñoz Rodriguez", "Soprano", "Soprano"],
    ["Sofia Livotov", "Soprano", "Soprano"],
    ["Diego Galicia Suárez", "Contre-ténor", "Countertenor"]
  ] },
  { fr: "Violons et altos", en: "Violins and violas", liste: [
    ["Clara Madeleine Dierk Baur", "Violon baroque", "Baroque violin"],
    ["Louise Hueber", "Violon baroque", "Baroque violin"],
    ["Élisa Trudel", "Alto", "Viola"],
    ["Canneva Gabriel", "Alto, violon", "Viola, violin"],
    ["Choteau Léa", "Violon", "Violin"],
    ["Jady Moreira de Oliveira", "Violon", "Violin"],
    ["María Beltrán Peralta", "Violon baroque", "Baroque violin"],
    ["Dehors Marguerite", "Violon baroque", "Baroque violin"],
    ["Paloma Martin", "Violon baroque", "Baroque violin"],
    ["Julie Pascualena", "Violon baroque", "Baroque violin"],
    ["Laure Massoni", "Violon", "Violin"],
    ["Mathurin Bouny", "Violon, alto", "Violin, viola"],
    ["Oleksandra Khmara", "Violon", "Violin"]
  ] },
  { fr: "Violoncelles, violes et contrebasse", en: "Cellos, viols and double bass", liste: [
    ["Kiara Boldu", "Violoncelle baroque", "Baroque cello"],
    ["Léonard Schemel", "Viole de gambe", "Viola da gamba"],
    ["Sara Ortega Lopez", "Violoncelle", "Cello"],
    ["Lisa Hagemann", "Viole de gambe, alto", "Viola da gamba, viola"],
    ["Tyler Stewart", "Violoncelle, harpes", "Cello, harps"],
    ["Montaulieu Aurore", "Violoncelle", "Cello"],
    ["Michelle Lafont", "Violoncelle baroque", "Baroque cello"],
    ["Simon Lefebvre", "Violoncelle", "Cello"],
    ["Skomedal Hilde", "Violoncelle", "Cello"],
    ["Karolina Plywaczewska (Cello Cantabile)", "Violoncelle baroque, basse continue", "Baroque cello, basso continuo"],
    ["Rubén Castaneda", "Contrebasse baroque, violone en sol", "Baroque double bass, violone in G"],
    ["Elisenda Fusté Forès", "Violoncelle, viole de gambe", "Cello, viola da gamba"],
    ["Clément Dami", "Violoncelle", "Cello"]
  ] },
  { fr: "Luths, guitares et harpes", en: "Lutes, guitars and harps", liste: [
    ["Vincent Miche", "Luths et autres bidules", "Lutes and other contraptions"],
    ["Sara Eleonora Flores Montes", "Harpes historiques", "Historical harps"],
    ["Perrard Célia", "Harpes", "Harps"],
    ["Javier Andrés Agudelo López", "Guitare baroque", "Baroque guitar"],
    ["Luis Eduardo López Corredor", "Théorbe", "Theorbo"],
    ["Alonzo Esteban Cardenas Muñoz", "Luth, guitare, guitare baroque", "Lute, guitar, Baroque guitar"],
    ["Vincent Flückiger", "Luth, théorbe, guitare baroque, archiluth", "Lute, theorbo, Baroque guitar, archlute"],
    ["Carles Dorador i Jové", "Théorbe, percussion", "Theorbo, percussion"],
    ["Angéline Sanfourche", "Harpes anciennes", "Early harps"]
  ] },
  { fr: "Claviers", en: "Keyboards", liste: [
    ["Aranka Csillag", "Clavecin", "Harpsichord"],
    ["Margit Jassó", "Clavecin", "Harpsichord"],
    ["Récarède Fernandez", "Clavecin", "Harpsichord"],
    ["Asami Kosaki", "Clavecin, orgue", "Harpsichord, organ"],
    ["Llum Colomer Bau", "Clavecin", "Harpsichord"],
    ["Gallopin Valérian", "Clavecin", "Harpsichord"],
    ["Quentin Guérillot", "Clavecin", "Harpsichord"],
    ["Jacopo Raffaele (il Baskerville)", "Claviers, voix, composition, arrangement", "Keyboards, voice, composition, arranging"],
    ["Sophia Rollins", "Piano", "Piano"],
    ["Cécile Mansuy", "Clavecin", "Harpsichord"],
    ["Maria Głowacka", "Clavecin", "Harpsichord"],
    ["Edurne Molina Garcia", "Clavecin", "Harpsichord"],
    ["Paul Kowal", "Clavecin, orgue", "Harpsichord, organ"]
  ] },
  { fr: "Flûtes, hautbois et bassons", en: "Flutes, recorders, oboes and bassoons", liste: [
    ["Jouhaina Hauguel Lamtarrah", "Flûte à bec, hautbois", "Recorder, oboe"],
    ["Shiho Miyazaki", "Traverso", "Traverso"],
    ["Eloïse Bosset", "Hautbois", "Oboe"],
    ["Celestina Aku Mergaè", "Flûte à bec", "Recorder"],
    ["Eric Ramin", "Flûte à bec", "Recorder"],
    ["Mathilde Sapin", "Flûte à bec, viole de gambe", "Recorder, viola da gamba"],
    ["Alice Marionnet", "Traverso", "Traverso"],
    ["Cristóbal Limón Pérez", "Traverso", "Traverso"],
    ["Gala Kossakowski Baladrón", "Traverso, flûte Renaissance", "Traverso, Renaissance flute"],
    ["Johanna Unterpertinger", "Flûtes à bec, basson", "Recorders, bassoon"],
    ["Bérénice Brejon", "Flûte à bec, basson", "Recorder, bassoon"],
    ["Carlos Henrique Cota Ferreira Bertão", "Basson", "Bassoon"],
    ["Jean-Philippe Iracane", "Basson", "Bassoon"],
    ["Rodrigo Cafruni Calveyra", "Flûte à bec, cornet à bouquin", "Recorder, cornett"],
    ["Marie Barbier Alliot", "Flûte à bec", "Recorder"],
    ["Coline Barbaray", "Traverso", "Traverso"],
    ["Maud Besnard", "Traverso", "Traverso"]
  ] },
  { fr: "Cornets et sacqueboutes", en: "Cornetts and sackbuts", liste: [
    ["Simon Darmsteter", "Cornet à bouquin, flûte à bec", "Cornett, recorder"],
    ["Tim Meulenbeld", "Cornet à bouquin", "Cornett"],
    ["Luis Beltran Navarro Sanchez", "Sacqueboute", "Sackbut"],
    ["Gabriel Cordero", "Cornet à bouquin", "Cornett"],
    ["Sushaant Jaccard", "Cornet à bouquin, flûte à bec", "Cornett, recorder"],
    ["Felipe Alonso Olvera Cruz", "Sacqueboute", "Sackbut"],
    ["Timothée Ducharme", "Cornet, sacqueboute, chant (basse)", "Cornett, sackbut, voice (bass)"]
  ] }
];

const el = (parent, tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text) x.textContent = text; parent.append(x); return x; };
const both = (parent, fr, en) => { el(parent, "span", "", fr).lang = "fr"; el(parent, "span", "", en).lang = "en"; return parent; };

/* ---------- La page ---------- */
const page = document.createElement("section"); page.id = "membres"; page.className = "page";
const inner = el(page, "div", "in");
const title = both(el(inner, "h2"), "Les membres", "Members"); title.tabIndex = -1;
both(el(inner, "p"), "Les musicien·ne·s de l’ARMA, par famille d’instruments.", "ARMA’s musicians, by instrument family.");
for (const f of MEMBRES) {
  const row = el(inner, "div", "family"); both(el(row, "h3"), f.fr, f.en);
  const ul = el(row, "ul");
  for (const [nom, fr, en] of [...f.liste].sort((a, b) => a[0].localeCompare(b[0], "fr"))) {
    const li = el(ul, "li"); el(li, "b", "", nom); both(li, fr, en);
  }
}
document.querySelector("footer").before(page);

/* ---------- Son entrée dans le menu ---------- */
both(el(document.querySelector("#menu-association"), "a"), "Les membres", "Members").href = "#membres";
}
