// LES DATES DU SITE. C’est le seul fichier à modifier pour annoncer un événement.
// Dates : année-mois-jour. "image" vide : le logo de l’ARMA s’affiche.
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

const CONCERTS = [
  {
    date: "2027-02-26", heure: "", lieu: "Église de la Pélisserie, Genève", image: "",
    titre: { fr: "Concert d’ouverture", en: "Opening concert" },
    artistes: { fr: "Le comité de l’ARMA", en: "The ARMA committee" },
    texte: {
      fr: "De l’Allemagne au Mexique, de la France aux États-Unis, du Maroc aux Pays-Bas : les musiques anciennes et traditionnelles des pays d’origine des membres du comité rencontrent des musiques suisses.",
      en: "From Germany to Mexico, France to the United States, Morocco to the Netherlands: early and traditional music from the committee members' home countries meets music from Switzerland."
    }
  },
  {
    date: "2027-04-17", heure: "", lieu: "Chapelle Notre-Dame du Scex, Saint-Maurice (VS)", image: "img/lo-stile-sensibile.jpg",
    titre: { fr: "Le Goût sans frontières", en: "Le Goût sans frontières" },
    artistes: { fr: "Lo Stile Sensibile", en: "Lo Stile Sensibile" },
    texte: {
      fr: "Que peut raconter la musique lorsqu’aucun mot n’est prononcé ? Au XVIIIe siècle, les instruments dialoguent, s’opposent, se séduisent ou se provoquent, comme les acteurs d’un théâtre invisible.",
      en: "What can music tell us when no word is spoken? In the 18th century, instruments converse, clash, charm and provoke one another like actors in an invisible theatre."
    }
  },
  {
    date: "2027-05-02", heure: "", lieu: "Temple de Genthod, Genthod (GE)", image: "img/strozzi.jpg",
    titre: { fr: "Bizzarie Poetiche", en: "Bizzarie Poetiche" },
    artistes: { fr: "Le Bellezze Lagrimose", en: "Le Bellezze Lagrimose" },
    texte: {
      fr: "Quelques-unes des plus belles pages du seicento italien, autour de la compositrice Barbara Strozzi : cantates à voix seule et basse continue, œuvres à deux dessus et pièces instrumentales.",
      en: "Some of the finest pages of the Italian seicento, around the composer Barbara Strozzi: cantatas for solo voice and continuo, works for two trebles and instrumental pieces."
    }
  },
  {
    date: "2027-06-04", heure: "", lieu: "Château de Nyon, Nyon (VD)", image: "img/duo-niseis.jpg",
    titre: { fr: "SKUGGA!", en: "SKUGGA!" },
    artistes: { fr: "Duo Niseis", en: "Duo Niseis" },
    texte: {
      fr: "Un voyage musical en Suède, du sud au nord, par les cours royales, les bals folkloriques et les forêts épaisses. Avec harpe, chant, violoncelle, traverso et nyckelharpa.",
      en: "A musical journey through Sweden, from south to north, by way of royal courts, folk dances and deep forests. With harp, voice, cello, traverso and nyckelharpa."
    }
  }
];

// Événements passés, avec leur affiche.
const PASSES = [
  {
    date: "2026-12-17", heure: "19h30 – minuit", lieu: "Flocky la Loutre, Genève", image: "img/jam-2026-12.jpg",
    titre: { fr: "Jam à l’ancienne, édition Noël", en: "Jam à l’ancienne, Christmas edition" }
  },
  {
    date: "2026-11-25", heure: "19h30 – minuit", lieu: "Flocky la Loutre, Genève", image: "img/jam-2026-11.jpg",
    titre: { fr: "Jam à l’ancienne", en: "Jam à l’ancienne" }
  },
  {
    date: "2026-11-01", fin: "2026-11-15", heure: "", lieu: "", image: "img/appel-2027.jpg",
    titre: { fr: "Appel à projets, saison 2027", en: "Call for projects, 2027 season" },
    texte: { fr: "41 dossiers reçus pour notre première saison.", en: "41 applications received for our first season." }
  },
  {
    date: "2026-10-31", heure: "20h", lieu: "Ragtime, Genève", image: "img/jam-2026-10.jpg",
    titre: { fr: "Halloween jam à l’ancienne", en: "Halloween jam à l’ancienne" },
    texte: { fr: "Notre toute première jam : diminutions diaboliques et madrigaux meurtriers.", en: "Our very first jam: dingy diminutions and murderous madrigals." }
  }
];

// Photos de la jam. Avec une seule ligne, la photo reste fixe ; avec plusieurs, elles se succèdent toutes les cinq secondes.
// Pour en ajouter une : la mettre dans img/ et ajouter une ligne, ou retirer les // devant une ligne ci-dessous.
// "haut: true" garde le haut de la photo, quand une tête est près du bord.
const PHOTOS_JAM = [
  { image: "img/jam-ensemble.jpg", fr: "Flûte, guitare baroque et clavecin pendant une Jam à l’ancienne", en: "Flute, Baroque guitar and harpsichord at a Jam à l’ancienne" },
];
