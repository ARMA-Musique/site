// Les morceaux joués par les instruments de l'accueil. Chaque clic sur « Écouter » passe au suivant.
//
// Écriture : « nom de la note + octave : durée en temps ». C4 est le do du milieu ; # dièse, b bémol, - silence.
// La durée vaut aussi pour les notes suivantes : "C4:1 D4 E4:2" = deux noires, une blanche.
// temps : durée d'un temps en millisecondes. voix : une ligne par voix, jouées ensemble.
// Étendues : luth F2 à E5 ; viole D2 à A4 (une voix) ; clavecin C2 à C6 ; flûte F3 à E5 (une voix) ; orgue C2 à B5 ; vielle C4 à D5 (une voix, bourdon de do).
// Origine des partitions : sons/CREDITS.md

/* ---------- Le morceau du mois : à changer chaque mois ---------- */
// Une entrée par mois ("2027-01", "2027-02"…), avec un morceau par instrument. Un mois sans entrée : seuls les deux extraits classiques alternent.
// Chanson récente : vérifier d'abord les droits (SUISA) avant de la mettre sur le site public.
const MORCEAU_DU_MOIS = {
  "2026-12": {
    luth: { fr: "Noël anglais, « God Rest You Merry, Gentlemen »", en: "English carol, “God Rest You Merry, Gentlemen”", temps: 340, voix: [
      "D4:1 D4 A4 A4 G4 F4 E4 D4 C4 D4 E4 F4 G4 A4:3 D4:1 D4 A4 A4 G4 F4 E4 D4 C4 D4 E4 F4 G4 A4:2 -:1 A4 Bb4 G4 A4 Bb4 C5 D5 A4 G4 F4 D4 E4 F4 G4:2 F4:1 G4 A4:2 Bb4:1 A4 A4 G4 F4 E4 D4:2 F4:0.5 E4 D4:1 G4:2 F4:1 G4 A4 Bb4 C5 D5 A4 G4 F4 E4 D4:3",
      "D3:1 D3 D3 C#3 A2 D3 A2 Bb2 F2 Bb2 A2 D3 Bb2 A2:3 D3:1 D3 D3 C#3 A2 D3 A2 Bb2 F2 Bb2 A2 D3 Bb2 A2:2 -:1 D3 G3 E3 F3 D3 A2 Bb2 F2 A2 D3 D3 C3 A2 C3:2 D3:1 E3 F3:2 Bb2:1 F3 F2 G2 A2 A2 D3:2 D3:0.5 D3 D3:1 C3 Bb2 A2 G2 F2 D3 A2 Bb2 F2 G2 A2 A2 D3:3"
    ] },
    viole: { fr: "F. X. Gruber, « Douce nuit »", en: "F. X. Gruber, “Silent Night”", temps: 560, voix: [
      "G3:1.5 A3:0.5 G3:1 E3:3 G3:1.5 A3:0.5 G3:1 E3:3 D4:2 D4:1 B3:3 C4:2 C4:1 G3:3 D4:2 D4:1 F4:1.5 D4:0.5 B3:1 C4:2 C4:1 E4:3 C4:1 G3 E3 G3:1.5 F3:0.5 D3:1 C3:3"
    ] },
    clavecin: { fr: "M. Leontovytch, « Carol of the Bells »", en: "M. Leontovych, “Carol of the Bells”", temps: 335, voix: [
      "Bb4:1 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 D5 C5:0.5 D5 Bb4:1 D5 C5:0.5 D5 C5:1 D5 C5:0.5 D5 Bb4:1 D5 C5:0.5 D5 Bb4:1 G5 G5:0.5 G5 F5 Eb5 D5:1 D5:0.5 D5 C5 Bb4 C5:1 C5:0.5 C5 D5 C5 G4:1 G4:0.5 G4 G4:1 G5:3",
      "-:12 G4:3 F4 Eb4 D4 G4 F4 Eb4 D4 Eb4:1 Eb4:0.5 Eb4 Eb4:1 G4 G4:0.5 G4 G4:1 C4 C4:0.5 C4 C4:1 G4 G4:0.5 G4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 Bb4 A4:0.5 Bb4 G4:1 D5:3",
      "-:24 Eb4:3 D4 C4 Bb3 C4:1 C4:0.5 C4 C4:1 D4 D4:0.5 D4 D4:1 Eb4 Eb4:0.5 Eb4 Eb4:1 D4 D4:0.5 D4 D4:1 D4:3 E4 F4:1 Eb4 D4 G4:0.5 F4 Eb4:1 D4 D4 Eb4:0.5 Eb4 D4 C4 D4:1 D4:0.5 D4 D4:1 Eb4 Eb4:0.5 Eb4 F4 Eb4 D4:1 D4:0.5 D4 D4:1 G3:3"
    ] },
    flute: { fr: "Noël anglais, « The First Noel »", en: "English carol, “The First Noel”", temps: 440, voix: [
      "D4:0.5 C4 Bb3:1.5 C4:0.5 D4 Eb4 F4:2 G4:0.5 A4 Bb4:1 A4 G4 F4:2 G4:0.5 A4 Bb4:1 A4 G4 F4 G4 A4 Bb4 F4 Eb4 D4:2 D4:0.5 C4 Bb3:1.5 C4:0.5 D4 Eb4 F4:2 Bb4:0.5 A4 G4:2 G4:1 F4:2 F4:1 Bb4 A4 G4 F4 G4 A4 Bb4 F4 Eb4 D4:2"
    ] },
    orgue: { fr: "« Adeste fideles »", en: "“Adeste fideles” (O Come, All Ye Faithful)", temps: 420, voix: [
      "A4:1 A4:2 E4:1 A4 B4:2 E4 C#5:1 B4 C#5 D5 C#5:2 B4:1 A4 A4:2 G#4:1 F#4 G#4 A4 B4 C#5 G#4:2 F#4:1.5 E4:0.5 E4:3 A4:1 A4 G#4 A4 B4 A4:2 E4:1 C#5 C#5 B4 C#5 D5 C#5:2 B4:1 C#5 D5 C#5 B4 A4 G#4:2 A4:1 D5 C#5:2 B4:1.5 A4:0.5 A4:3",
      "E4:1 E4:2 E4:1 C#4 E4:2 E4 E4:1 E4 E4 F#4 E4:2 E4:1 C#4 C#4 Eb4 E4 Eb4 E4 E4 E4 E4 E4:2 Eb4:1.5 E4:0.5 E4:3 A4:1 A4 G#4 A4 B4 A4:2 E4:1 E4 E4 E4 E4 G#4 A4:2 G#4:1 A4 F#4:0.5 G#4 A4:1 E4 Eb4 E4:2 E4:1 F#4 E4:2 E4:1.5 C#4:0.5 C#4:3",
      "C#4:1 C#4:2 A3:1 A3 G#3:2 B3 A3:1 B3 A3 A3 A3:2 G#3:1 A3 A3:2 B3:1 B3 E3 C#3 G#3 F#3 B3:2 A3:1.5 G#3:0.5 G#3:3 -:16 E4:1 D4 E4 B3 B3 B3:2 A3 A3 G#3:1.5 A3:0.5 A3:3",
      "A2:1 A2:2 C#3:1 A2 E3:2 G#3 A3:1 G#3 A3 D3 E3:2 E3:1 F#3 F#3:2 E3:1 B2 B2 A2 G#2 A2 B2:2 B2:1.5 E3:0.5 E3:3 -:16 A3:1 B3 A3 G#3 F#3 E3 D3 C#3 D3 E3:2 E3:1.5 A2:0.5 A2:3"
    ] },
    vielle: { fr: "J. Pierpont, « Jingle Bells »", en: "J. Pierpont, “Jingle Bells”", temps: 290, voix: [
      "E4:1 E4 E4:2 E4:1 E4 E4:2 E4:1 G4 C4:1.5 D4:0.5 E4:4 F4:1 F4 F4:1.5 F4:0.5 F4:1 E4 E4 E4:0.5 E4 E4:1 D4 D4 E4 D4:2 G4 E4:1 E4 E4:2 E4:1 E4 E4:2 E4:1 G4 C4:1.5 D4:0.5 E4:4 F4:1 F4 F4:1.5 F4:0.5 F4:1 E4 E4 E4:0.5 E4 G4:1 G4 F4 D4 C4:4"
    ] }
  }
};

/* ---------- Deux extraits d'une œuvre du répertoire, pour chaque instrument ---------- */
const MORCEAUX = {
  luth: [
    { fr: "J. S. Bach, Bourrée BWV 996, première partie", en: "J. S. Bach, Bourrée BWV 996, first half", temps: 330, voix: [
      "G4:0.5 A4 Bb4:1 A4:0.5 G4 F#4:1 G4:0.5 A4 D4:1 E4:0.5 F#4 G4:1 F4:0.5 Eb4 D4:1 C4:0.5 Bb3 A3:1 Bb3:0.5 C4 D4 C4 Bb3 A3 G3:1 G4:0.5 A4 Bb4:1 A4:0.5 G4 F#4:1 G4:0.5 A4 D4:1 E4:0.5 F#4 G4:1 F4:0.5 Eb4 D4:1 C4:0.5 Bb3 A3:1.5 Bb3:0.5 Bb3:3",
      "Bb2:0.5 A2 G2:1 C3 D3 C3 Bb2 A2 G2 A2 Bb2 C3 D3 C3 Bb2 D3 G2:0.5 A2 Bb2 A2 G2:1 C3 D3 C3 Bb2 A2 G2 A2 Bb2 Eb3 F3 F2 Bb2:3",
      "-:29 D3:3",
      "-:29 F3:3"
    ] },
    { fr: "J. S. Bach, Bourrée BWV 996, seconde partie", en: "J. S. Bach, Bourrée BWV 996, second half", temps: 300, voix: [
      "D4:0.5 Bb3 F4:1 C4:0.5 Eb4 D4:1 Bb4:0.5 F4 G4:1 D4:0.5 F4 Eb4:1 D4:0.5 C4 B3:1 C4:0.5 D4 Eb4:1 D4:0.5 C4 C4:3 F4:0.5 C4 D4:1 Bb4:0.5 F4 G4:1 D4:0.5 F4 Eb4:1 C5:0.5 G4 A4:1 E4:0.5 G4 F4:1 E4:0.5 D4 D4:0.125 C#4 D4 C#4:1.125 D4:0.5 D4:3 D5:0.5 A4 B4:1 A4:0.5 G4 C5:1 G4:0.5 Bb4 A4:1 G4:0.5 F4 Bb4:1 F4:0.5 G#4 G4:1 C5:0.5 G4 A4:1 E4:0.5 G4 F#4:1 D4:2 G4:0.5 D4 Eb4:1 F4:0.5 C4 D4:1 Eb4:0.5 Bb3 C4:1 D4:0.5 A3 Bb3:1 A3:0.5 G3 F#3:1 G3:0.5 A3 Bb3:1 A3:0.5 G3 G3:3",
      "Bb2:1 A2 F2 Bb2 D3 Eb3 B2 C3 F3 G3 C3 G3 G2 C3:0.5 D3 C3 Bb2 A2:1 F2 Bb2 D3 Eb3 B2 C3 E3 F3 C#3 D3 G3 A3 A2 D3:0.5 C#3 D3 E3 F#3:1 D3 G3 F3 E3 C3 F3 Eb3 D3 Bb2 Eb3 D3 C3 A2 D3:1.5 Eb3:0.5 D3 C3 B2:1 C3:0.5 G3 A3:1 Bb2:0.5 F#3 G3:1 A2:0.5 E3 F#3:1 G2 C3 D3 C3 D3:2 G2:3"
    ] }
  ],
  viole: [
    { fr: "Diego Ortiz, Recercada segunda (1553), début", en: "Diego Ortiz, Recercada segunda (1553), opening", temps: 290, voix: [
      "G3:2 B3:1.5 C4:0.5 D4:1 B3 C4 C3 E3:1.5 F3:0.5 G3:1 E3 D3 G3 B3:1.5 C4:0.5 D4:1 B3 A3 D3 F#3:1.5 G3:0.5 A3:1 F#3 G3 G3 B3:1.5 C4:0.5 D4:1 B3 C4 F3 A3:1.5 B3:0.5 C4:1 A3 B3 G4:2 E4:1 F#4 D4:1.5 C4:0.5 B3 A3 G3:1 D4:1.5 C4:0.5 B3 A3 G3:3"
    ] },
    { fr: "Diego Ortiz, Recercada segunda (1553), fin", en: "Diego Ortiz, Recercada segunda (1553), ending", temps: 290, voix: [
      "D3:1.5 C3:0.5 B2 A2 B2:1 G2 G3:1.5 F3:0.5 E3 D3 E3:1 C3 - C4 B3 G3:0.5 A3 B3 C4 D4 C4 B3 A3 B3 A3 A3 F#3 F#3 G3 A3 G3 F#3 E3 D3 B2 C3 D3 G2 D4 B3 C4 D4 C4 B3 A3 G3 A3 B3 G3 A3 C4 A3 B3 C4 B3 A3 G3 A3 B3 C4 A3 B3 A3 G3 G3 E3 F3 G3 E3 F#3 E3 D3 C3 D3 C3 B2 A2 G2:4"
    ] }
  ],
  clavecin: [
    { fr: "J. S. Bach, Variations Goldberg, Aria", en: "J. S. Bach, Goldberg Variations, Aria", temps: 860, voix: [
      "G5:1 G5 B5:0.125 A5 B5 A5:0.375 B5:0.25 A5:0.5 G5:0.25 F#5 E5 D5:1.75 A4:0.125 G4 A4 G4:0.625 A4:0.125 G4 A4 G4:1.125 F#4:0.25 G4 A4:0.125 G4 F#4:0.25 G4:0.125 F#4 E4:0.25 E4:0.5 D4:1.5 D5:1 D5 F#5:0.125 E5 F#5 E5:0.375 F5:0.25 E5:0.5 D5:0.25 C5 B4 A4:1.25 G5:0.125 F#5 G5 F#5 G5 F#5:0.375 A5:0.125 G5:0.375 F#5:0.125 E5:0.375 D5:0.125 C5:0.375 C5 A5 C5:0.25 B4:0.125 G4:0.375 F#4:0.5 F#4 A4:0.125 G4 A4 G4:1.125",
      "G3:3 F#3 E3 D3:2.5 C3:0.5 B2:3 C3:2.5 D3:0.5 E3 C3 D3:2 G2:3",
      "-:1 B3:2 -:1 A3:2 -:1 G3:2 -:1 F#3:2 -:1 D3:2 -:1 E3:1.5 -:1 C4 B3:0.25 A3 G3 F#3 E3 F#3 G3:0.5 A3 B3:2"
    ] },
    { fr: "J. S. Bach, Variations Goldberg, Variation 1", en: "J. S. Bach, Goldberg Variations, Variation 1", temps: 640, voix: [
      "G4:0.25 F#4 G4:0.75 D4:0.25 E4 F#4 G4 A4 B4 C#5 D5 C#5 D5:0.75 A4:0.25 B4 C#5 D5 E5 F#5 D5 G5 F#5 G5:0.75 F#5:0.25 E5 D5 C#5 E5 A4 G4 F#4 E4 D4 C#4 D4 F#4 A3 G3 F#3 A3 D3:0.5 - D5:0.25 C5 D5:0.5 G4 B3 D5 - E5:0.25 D5 E5:0.5 A4 C4 E5 - F#5:0.25 E5 F#5:0.5 D5 A5 C5:1 B4:0.5 -:0.25 G4 B4 D5 G5 D5 G5 A5 B4:2",
      "G2:0.5 B3:0.25 A3 B3:0.5 G3 G2 G3 F#2 F#3:0.25 E3 F#3:0.5 D3 F#2 D3 E2 E3:0.25 D3 E3:0.5 G3 A2 C#4 D3 F#3:0.25 E3 F#3:0.5 D3 D2 -:0.25 C3 B2 A2 B2:0.75 D3:0.25 E3 F#3 G3 A3 B3 G3 C3 B2 C3:0.75 E3:0.25 F#3 G3 A3 B3 C4 A3 D3 C#3 D3:0.75 A3:0.25 B3 C4 D4 E4 F#4 D4 G4 F#4 G4 D4 B3 D4 G3 B3 D3 G3 B2 D3 G2:2",
      "-:24 D4:2"
    ] }
  ],
  flute: [
    { fr: "G. F. Haendel, Sonate en fa majeur HWV 369, Larghetto", en: "G. F. Handel, Sonata in F major HWV 369, Larghetto", temps: 760, voix: [
      "A3:1 Bb3 C4:4 C4:1 D4 E4:2 F4:1 G4 A4 F4 Bb4 G4 C5 A4:1.5 G4:0.5 F4:1"
    ] },
    { fr: "G. F. Haendel, Sonate en fa majeur HWV 369, Allegro", en: "G. F. Handel, Sonata in F major HWV 369, Allegro", temps: 600, voix: [
      "C4:0.5 F4 C4 C4 C4 D4 C4 - C4 G4 C4 C4 C4 A4 G4 - G4 A4 E4 F4 G4 E4:0.375 D4:0.125 C4:0.5 - G4 A4 E4 F4 G4 E4 F4:0.25 G4 C4:0.5 Bb4 A4 G4:0.25 F4 C4:0.5 E4"
    ] }
  ],
  orgue: [
    { fr: "G. Frescobaldi, Bergamasca (1635), début", en: "G. Frescobaldi, Bergamasca (1635), opening", temps: 500, voix: [
      "-:17 D5:2 D5:1 E5:2 E5 D5:1.5 C5:0.5 B4:2 -:1 G4 A4:0.5 B4 C5:2 B4:1 C5:2 B4:3",
      "D4:3 D4:1 E4:2 E4 D4:1.5 C4:0.5 B3:2 G4:1 G4 F4 E4 D4:2 G4:3 E4:1 A4 G4 G4 F#4 G4:2 D4:1 E4 F4 G4 A4 G4:0.5 F4 E4:2 D4:3",
      "-:13 G3:1 A3:0.5 B3 C4:2 B3:0.5 A3 B3:2 C4:4 D4:2 G3:1 A3 B3:2 C4 F3 G3 B3:3",
      "-:28 G3:1 G3 F3 E3 D3:1.5 D3:0.5 C3:2 G2:3"
    ] },
    { fr: "G. Frescobaldi, Bergamasca (1635), fin", en: "G. Frescobaldi, Bergamasca (1635), ending", temps: 500, voix: [
      "-:2 D4:1 D4 E4 E4 D4:1.5 C4:0.5 B3:1 G4 A4:0.5 B4 C5:2 B4:1 C5:2 -:1 G4:2 G4:1 F4 E4 D4:1.5 D4:0.5 E4:2 -:3 D5:2 D5:1 C5 B4 A4:1.5 A4:0.5 G4:4",
      "-:1 A3 B3:0.5 C4 D4:2 C4:1 B3:2 -:4 D4:1 D4 E4 E4 D4:1.5 C4:0.5 B3:2 -:5 G3:1 A3:0.5 B3 C4:2 B3:1 A3 A4 G4 D4 D4:2 D4:4",
      "F#3:2 G3 C3 - B3 C4 F3 G3:4 G3:2 C4 -:1 G3:2 G3:1 F3 E3 D3 G3:2 F#3:1 G3:2 A3 B3:4",
      "D3:1.5 C3:0.5 B2:2 C3 -:1 G3:2 G3:1 F3 E3 D3:1.5 D3:0.5 C3:2 -:3 G2:1 A2:0.5 B2 C3:2 B2:1 C3:4 -:3 D3:1 E3:0.5 F#3 G3:2 F#3:1 G3:4"
    ] }
  ],
  vielle: [
    { fr: "A. Vivaldi, Le Printemps, premier mouvement", en: "A. Vivaldi, Spring, first movement", temps: 560, voix: [
      "C4:0.5 E4 E4 E4 D4:0.25 C4 G4:1.5 G4:0.25 F4 E4:0.5 E4 E4 D4:0.25 C4 G4:1.5 G4:0.25 F4 E4:0.5 F4:0.25 G4 F4:0.5 E4 D4:1 -:0.5 C4 G4 F4:0.25 E4 F4:0.5 G4 A4 G4:1 C4:0.5 G4 F4:0.25 E4 F4:0.5 G4 A4 G4:1 C4:0.5 A4 G4:1 F4:0.5 E4 D4:0.25 C4 D4:1 C4:3"
    ] },
    { fr: "A. Vivaldi, Le Printemps, danse pastorale", en: "A. Vivaldi, Spring, pastoral dance", temps: 400, voix: [
      "E4:0.75 F4:0.25 E4:0.5 E4:1 F4:0.5 F4:1.5 G4:1 F4:0.5 E4:0.75 F4:0.25 E4:0.5 E4:1 F4:0.5 F4:1.5 G4:1 F4:0.5 E4:0.75 F4:0.25 G4:0.5 G4:0.75 F4:0.25 E4:0.5 E4:1.5 D4 E4:0.75 F4:0.25 E4:0.5 E4:1 F4:0.5 F4:1.5 G4:1 F4:0.5 E4:0.75 F4:0.25 E4:0.5 E4:1 F4:0.5 F4:1.5 G4:1 F4:0.5 E4:0.75 F4:0.25 G4:0.5 G4:0.75 F4:0.25 E4:0.5 D4:1.5 D4 E4:0.75 F4:0.25 E4:0.5 A4:1.5 G4 F4 E4:0.75 F4:0.25 E4:0.5 A4:1.5 G4 F4 E4"
    ] }
  ]
};
