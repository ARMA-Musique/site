// LES DATES DU SITE. C’est le seul fichier à modifier pour annoncer un événement.
// Dates : année-mois-jour. "image" vide : le logo de l’ARMA s’affiche.
// Pour une image de concert, si besoin : "rond: true" (logo déjà rond), "ciel: true" (haut presque blanc), "cadrage: 0" ou "1" (garder la gauche ou la droite).
// Un concert ou une jam passe tout seul dans « Événements passés » le lendemain.
// "aConfirmer: true" affiche « date à confirmer » : à enlever dès que la date est sûre.
// "heure" vide : le site affiche « heure à confirmer ». Exemple : heure: "19h30"

const JAM = { lieu: "Flocky la Loutre, rue de Carouge 44, Genève", heure: "19h30 – 23h30" };
const JAMS = [
  { date: "2027-01-28", aConfirmer: true },
  { date: "2027-02-25", aConfirmer: true },
  { date: "2027-03-25", aConfirmer: true },
  { date: "2027-04-29", aConfirmer: true },
  { date: "2027-05-27", aConfirmer: true },
  { date: "2027-06-24", aConfirmer: true }
];

// Liste vide : le site affiche « Bientôt, la saison se prépare ».
const CONCERTS = [];

// Événements passés, avec leur affiche.
const PASSES = [
  {
    date: "2026-12-17", heure: "19h30 – minuit", lieu: "Flocky la Loutre, Genève", image: "img/affiche-2026-12.jpg",
    titre: { fr: "Jam à l’ancienne, édition Noël", en: "Jam à l’ancienne, Christmas edition" }
  },
  {
    date: "2026-11-25", heure: "19h30 – minuit", lieu: "Flocky la Loutre, Genève", image: "img/affiche-2026-11.jpg",
    titre: { fr: "Jam à l’ancienne", en: "Jam à l’ancienne" }
  },
  {
    date: "2026-11-01", fin: "2026-11-15", heure: "", lieu: "", image: "img/appel-2027.jpg",
    titre: { fr: "Appel à projets, saison 2027", en: "Call for projects, 2027 season" },
    texte: { fr: "41 dossiers reçus pour notre première saison.", en: "41 applications received for our first season." }
  },
  {
    date: "2026-10-31", heure: "20h", lieu: "Ragtime, Genève", image: "img/affiche-2026-10.jpg",
    titre: { fr: "Halloween jam à l’ancienne", en: "Halloween jam à l’ancienne" },
    texte: { fr: "Notre toute première jam : diminutions diaboliques et madrigaux meurtriers.", en: "Our very first jam: dingy diminutions and murderous madrigals." }
  }
];

// Photos de la jam. Avec une seule ligne, la photo reste fixe ; avec plusieurs, elles se succèdent toutes les cinq secondes.
// Pour en ajouter une : la mettre dans img/ et ajouter une ligne ci-dessous.
// Les photos sont montrées entières : choisir des photos en largeur, de même format que la première.
const PHOTOS_JAM = [
  { image: "img/jam-noel-accueil-1.jpg", fr: "Deux flûtes à bec et un luth pendant la jam de Noël", en: "Two recorders and a lute at the Christmas jam" },
  { image: "img/jam-noel-accueil-2.jpg", fr: "Flûtes et instruments à cordes pincées autour d’un pupitre pendant la jam de Noël", en: "Recorders and plucked strings around a music stand at the Christmas jam" },
  { image: "img/jam-noel-accueil-3.jpg", fr: "Flûtes à bec autour d’une table pendant la jam de Noël", en: "Recorders around a table at the Christmas jam" },
];
