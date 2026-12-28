// Les morceaux joués par les instruments de l'accueil. Chaque clic sur « Écouter » passe au suivant.
//
// Écriture : « nom de la note + octave : durée en temps ». C4 est le do du milieu ; # dièse, b bémol, - silence.
// La durée vaut aussi pour les notes suivantes : "C4:1 D4 E4:2" = deux noires, une blanche.
// temps : durée d'un temps en millisecondes. voix : une ligne par voix, jouées ensemble.
// Étendues : luth F2 à E5 ; viole D2 à A4 (une voix) ; clavecin C2 à C6 ; flûte F3 à E5 (une voix) ; orgue C2 à B5 ; vielle C4 à D5 (une voix, bourdon de do).
// Origine des partitions : sons/CREDITS.md
//
// Le site change de morceaux tout seul : voir SEMAINES, plus bas. Rien à faire chaque semaine.

/* ---------- Jusqu'au 3 janvier 2027 : deux extraits classiques, et un air de Noël en décembre ---------- */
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

/* ---------- À partir du lundi 4 janvier 2027 : trois nouveaux morceaux par instrument chaque semaine ---------- */
// Une ligne « Semaine » par semaine, du lundi au dimanche (heure suisse) : deux morceaux du répertoire, puis un air connu de tous.
// Après la dernière semaine, on reprend à la première. Pour allonger la série, ajouter des semaines à la fin : le site les compte lui-même.
// Musique du domaine public seulement. Accompagnements des airs traditionnels écrits pour le site quand l'arrangement d'origine est récent.
const PREMIER_LUNDI = "2027-01-04";
const SEMAINES = [
  /* Semaine 1 */ {
    luth: [
      { fr: "John Dowland, The Frog Galliard, première partie", en: "John Dowland, The Frog Galliard, first part", temps: 330, voix: [
        "A4:2 G4:1 F4:2 E4:1 D4:1.5 E4:0.5 F4:1 E4:1.5 F4:0.5 G4:1 A4:1.5 Bb4:0.5 C5:1 Bb4:1.5 A4:0.5 G4 F4:1 G4 -:4.5 A4:2 G4:1 D3:2 A2:1 Bb2:2 D3:1 C3:2 Bb2:1 F2:2 Bb2:1 - C3:2 F2:3 F2:1 F3:2",
        "C4:2 C4:1 D4:2 C4:1 Bb3:2 C4:1 -:3 C4 -:1.5 C4 -:0.5 E4:1 F4:0.5 E4 D4 E4:3 - F4:2 E4:1 D4:1.5 E4:0.5 F4:1 G4:1.5 A4:0.5 Bb4:1 A4:1.5 A4:0.5 G4 F4 F4:1 F4 E4:1.5 F4:2.5 F4:3",
        "F3:2 C3:1 D3:2 -:3 F3:1 G3:3 -:6.5 C4:1 -:1.5 C4:3 C4:2 C4:1 D4:2 C4:1 -:3 C4:2 D4:1 C4:2 - G3 -:0.5 C4 - Bb3 A3 G3 C4:3",
        "F2:2 -:3 A2:1 Bb2:2 F2:1 C3:3 F2 G2:1 A2 Bb2 C3 G3:2 C3:1 G3:2 F2 C3:1 A3:2 -:1 Bb3:2 -:4 F3:2 -:1 D3 -:2.5 A3:0.5 F3 -:1.5 A3:3"
      ] },
      { fr: "John Dowland, The Frog Galliard, suite", en: "John Dowland, The Frog Galliard, second part", temps: 330, voix: [
        "A4:2 G4:1 F4:2 E4:1 D4:1.5 E4:0.5 F4:1 E4:1.5 F4:0.5 G4:1 A4:1.5 Bb4:0.5 C5:1 Bb4:1.5 A4:0.5 G4 F4:1 G4 -:4.5 A4:2 G4:1 D3:2 A2:1 Bb2:2 D3:1 C3:2 Bb2:1 F2:2 Bb2:1 - C3:2 F2:3 F2:1 F3 Bb2",
        "C4:2 C4:1 D4:2 C4:1 Bb3:2 C4:1 -:3 C4 -:1.5 C4 -:0.5 E4:1 F4:0.5 E4 D4 E4:3 - F4:2 E4:1 D4:1.5 E4:0.5 F4:1 G4:1.5 A4:0.5 Bb4:1 A4:1.5 A4:0.5 G4 F4 F4:1 F4 E4:1.5 F4:2.5 F4:2 F4:1",
        "F3:2 C3:1 D3:2 -:3 F3:1 G3:3 -:6.5 C4:1 -:1.5 C4:3 C4:2 C4:1 D4:2 C4:1 -:3 C4:2 D4:1 C4:2 - G3 -:0.5 C4 - Bb3 A3 G3 C4:2 D4:1",
        "F2:2 -:3 A2:1 Bb2:2 F2:1 C3:3 F2 G2:1 A2 Bb2 C3 G3:2 C3:1 G3:2 F2 C3:1 A3:2 -:1 Bb3:2 -:4 F3:2 -:1 D3 -:2.5 A3:0.5 F3 -:1.5 A3:2 Bb3:1"
      ] },
      { fr: "Scarborough Fair, chanson anglaise", en: "Scarborough Fair, English folk song", temps: 420, voix: [
        "D4:2 D4:1 A4:2 A4:1 E4:1.5 F4:0.5 E4:1 D4:3 -:1 A4 C5 D5:2 C5:1 A4 B4 G4 A4:2 D5:1 D5:2 D5:1 C5:2 A4:1 A4 G4 F4 E4 G3 C4 D4:2 A4:1 G4:2 F4:1 E4 D4 C4 D4:6",
        "D3:3 D3 C3 D3 F2 -:1 F3 A3 - G3 B3 - F3 A3 - F3 A3 - F3 A3 D3:3 C3 D3 C3 C3 D3:6",
        "-:1 F3 A3 - F3 A3 - G3 C4 - F3 A3 - F3 A3 D3:3 G2 D3 D3 F2 -:1 F3 A3 - C4:2 -:1 F3 A3 - G3 C4 - G3 -:2 F3:1 A3 D4 F3 A3"
      ] }
    ],
    viole: [
      { fr: "Marin Marais, Les Folies d’Espagne (1701), thème", en: "Marin Marais, Les Folies d’Espagne (1701), theme", temps: 460, voix: [
        "A3:1 A3:1.5 A3:0.5 G#3:1.5 G#3:0.5 G#3:1 A3 A3:1.5 A3:0.5 B3:1.5 B3:0.5 B3:1 C4 C4:1.5 C4:0.5 B3:1.5 B3:0.5 B3:1 A3 A3:1.5 A3:0.5 G#3:3 A3:1 A3:1.5 A3:0.5 G#3:1.5 G#3:0.5 G#3:1 A3 A3:1.5 A3:0.5 B3:1.5 B3:0.5 B3:1 C4 C4:1.5 C4:0.5 B3:1.5 B3:0.5 B3:1 A3 G#3:1.5 A3:0.5 A3:3"
      ] },
      { fr: "Marin Marais, Les Folies d’Espagne, première variation", en: "Marin Marais, Les Folies d’Espagne, first variation", temps: 460, voix: [
        "A3:1 C4:1.5 B3:0.25 A3 G#3:1 B3 E3 A3 C4:1.5 B3:0.25 A3 E4:1 B3 G3 C4 E4:1.5 D4:0.25 C4 D4:1 B3 G3 C4 A3:1.5 G3:0.25 F3 E3:1 G#3 E3 A3 C4:1.5 D4:0.125 C4 B3 A3 B3:1 G#3:0.75 A3:0.125 B3 E3:1 A3 C4:1.5 D4:0.125 C4 B3 A3 E4:1 B3:0.75 C4:0.125 D4 G3:1 C4 E4:1.5 D4:0.25 C4 B3:1 D4:1.5 C4:0.25 B3 C4:0.5 B3:0.25 A3 A3:1.5 G#3:0.5 A3:0.75 A2:0.25 A3:2"
      ] },
      { fr: "Greensleeves", en: "Greensleeves", temps: 480, voix: [
        "C4:2 D4:1 E4:2 E4:1 D4:2 B3:1 G3:3 A3:1.5 B3:0.5 C4:1 D4 E4 C4 B3:2 G#3:1 E3:3 C4:2 D4:1 E4:1.5 D4:0.5 C4:1 D4:2 B3:1 G3:1.5 A3:0.5 B3:1 C4:1.5 B3:0.5 A3:1 B3:1.5 A3:0.5 G#3:1 A3:6"
      ] }
    ],
    clavecin: [
      { fr: "Jean-Sébastien Bach, Prélude en ut majeur BWV 846", en: "Johann Sebastian Bach, Prelude in C major BWV 846", temps: 640, voix: [
        "C4:2 C4 C4 C4 B3 B3 C4 C4 C4 C4 C4 C4 B3 B3 B3 B3 A3 A3 D3 D3 -:0.25 B3:1.75 -:0.25 B3:1.75",
        "-:0.25 E4:1.75 -:0.25 E4:1.75 -:0.25 D4:1.75 -:0.25 D4:1.75 -:0.25 D4:1.75 -:0.25 D4:1.75 -:0.25 E4:1.75 -:0.25 E4:1.75 -:0.25 E4:1.75 -:0.25 E4:1.75 -:0.25 D4:1.75 -:0.25 D4:1.75 -:0.25 D4:1.75 -:0.25 D4:1.75 -:0.25 C4:1.75 -:0.25 C4:1.75 -:0.25 C4:1.75 -:0.25 C4:1.75 -:0.25 A3:1.75 -:0.25 A3:1.75 G3:2 G3",
        "-:0.5 G4:0.25 C5 E5 G4 C5 E5 -:0.5 G4:0.25 C5 E5 G4 C5 E5 -:0.5 A4:0.25 D5 F5 A4 D5 F5 -:0.5 A4:0.25 D5 F5 A4 D5 F5 -:0.5 G4:0.25 D5 F5 G4 D5 F5 -:0.5 G4:0.25 D5 F5 G4 D5 F5 -:0.5 G4:0.25 C5 E5 G4 C5 E5 -:0.5 G4:0.25 C5 E5 G4 C5 E5 -:0.5 A4:0.25 E5 A5 A4 E5 A5 -:0.5 A4:0.25 E5 A5 A4 E5 A5 -:0.5 F#4:0.25 A4 D5 F#4 A4 D5 -:0.5 F#4:0.25 A4 D5 F#4 A4 D5 -:0.5 G4:0.25 D5 G5 G4 D5 G5 -:0.5 G4:0.25 D5 G5 G4 D5 G5 -:0.5 E4:0.25 G4 C5 E4 G4 C5 -:0.5 E4:0.25 G4 C5 E4 G4 C5 -:0.5 E4:0.25 G4 C5 E4 G4 C5 -:0.5 E4:0.25 G4 C5 E4 G4 C5 -:0.5 D4:0.25 F#4 C5 D4 F#4 C5 -:0.5 D4:0.25 F#4 C5 D4 F#4 C5 -:0.5 D4:0.25 G4 B4 D4 G4 B4 -:0.5 D4:0.25 G4 B4 D4 G4 B4"
      ] },
      { fr: "Jean-Sébastien Bach, Fugue BWV 847 (transposée)", en: "Johann Sebastian Bach, Fugue BWV 847 (transposed)", temps: 640, voix: [
        "D5:0.25 C#5 D5:0.5 A4 Bb4 D5:0.25 C#5 D5:0.5 E5 A4 D5:0.25 C#5 D5:0.5 E5 G4:0.25 A4 Bb4:1 A4:0.25 G4 F4 D5 A5 G#5 A5:0.5 D5 F5 A5:0.25 G#5 A5:0.5 B5 C5 B4 C5 D5 D5:0.25 E5 F5:1 E5:0.25 D5 C5:0.5 F5:0.25 E5 F5:0.5 E4:0.25 F4 G4 A4 Bb4:0.75 E4:0.25 B4:0.5 C5 A5:0.25 G5 A5:0.5 C#5 D5 E5:0.25 F5 G5:1.5 F5:0.25 E5 -:1.5 Bb5:0.5 A5 G5 - Bb4 A4 G4 C#5 D5 E5 C#5 D5:2",
        "-:8 C#5:0.25 B4 A4 G4 F4 E4 D4:0.5 F5 E5 D5 E5 A5:0.25 G#5 A5:0.5 B5 G#4 A4 B4 G#4 A4:1 -:0.25 D4 A4:0.5 Bb4 G5:0.25 F5 G5:0.5 F4:0.25 G4 A4 B4 C5:0.75 F4:0.25 G4 A4 Bb4 A4 G4 F4 E4:0.5 D5:0.25 C#5 D5:1 D5:0.25 C5 Bb4 A4 G4:0.5 G5 F5 E5 F5 E5 F5 G5 G3:0.25 A3 Bb3:1 A3:0.25 G3 F4:2",
        "-:24 D4:0.25 C#4 D4:0.5 A3 Bb3 D4:0.25 C#4 D4:0.5 E4 A3 D4:0.25 C#4 D4:0.5 E4 A4 G4:0.25 F4 G4:0.5 E4 A4:2",
        "-:31.5 D3:2"
      ] },
      { fr: "Scott Joplin, The Entertainer (1902)", en: "Scott Joplin, The Entertainer (1902)", temps: 640, voix: [
        "D5:0.25 Eb5 E5 C6:0.5 E5:0.25 C6:0.5 E5:0.25 C6:1.5 C6:0.25 D5 Eb5 E5 E5 F5 G5:0.5 B5:0.25 D5:0.5 E5:1.5 D5:0.25 Eb5 E5 -:0.5 E5:0.25 -:0.5 E5:0.25 -:3 E5:0.5 D5:0.25 -:0.5 F5:1 - E5:0.25 C6:0.5 -:0.25 C6:0.5 -:0.25 C6:1.5 C6:0.25 D5 Eb5 E5 E5 F5 G5:0.5 B5:0.25 D5:0.5 E5:1.5 -:0.25 D5 E5 - D5 E5:0.5 -:0.25 D5 - E5 - D5 E5:0.5 -:0.25 D5 - G5 C6 D5 E5:0.5 D5:0.25 F5:0.5 C6 -:1",
        "B3:0.5 -:0.25 C4:0.5 E3:0.25 G2:0.5 E3:0.25 C4:1.5 E5:0.25 F5 F#5 G5 C6 D5 E5:0.5 D5:0.25 F5:0.5 C6:1.5 -:0.75 C6:0.5 -:0.25 C6:0.5 -:0.25 C6:1.75 A5:0.25 G5 F#5 A5 C6 -:0.75 C6:0.25 A5 D5:1 -:0.5 D5:0.25 Eb5 -:0.75 E5:0.25 -:0.5 E5:0.25 -:1.5 E5:0.25 F5 F#5 G5 C6 D5 E5:0.5 D5:0.25 F5:0.5 C6:1.5 C6:0.25 -:0.5 C6:0.25 -:0.75 C6:0.25 - C6 - C6 -:0.75 C6:0.25 - C6 E5 E5 F5 G5:0.5 B5:0.25 D5:0.5 E5 C5:1",
        "G3:0.5 C3 G3 G3 Bb3 F2 - E2 G3 G2 G3 - G3 - G3 G3 G3 C3 E3 G2 E3:0.25 C4:1.75 A3:0.25 G3 F#3 A3 A3:0.5 - A3 D4:1 -:1.5 C4:0.5 C4 C4 - C4 -:0.25 C4 D4 Eb4 E4 - D4 E4:0.5 -:0.25 D4:0.5 - C4 E4 -:0.25 D4 E4 - E4:0.5 -:0.25 C4 D4 C4 A2:0.5 A3 G#3 C4 -:0.25 C4 D4 E4:0.5 -:0.25 D4:0.5 - G4:1",
        "D3:0.25 Eb3 E3 - C4:0.5 C4 C4 - C4 -:0.25 C4 D4 Eb4 E4 - D4 E4:0.5 -:0.25 D4:0.5 - C4 C4 B3 - C4 C4 C4 - C4 -:1.5 C4:0.25 E4:0.5 D4:0.25 C4 A3 B3:0.5 - A3 B3 -:0.25 C4:0.5 E3:0.25 G2:0.5 E3:0.25 C4:1.5 -:0.25 C4:0.5 -:0.25 C4 C4:0.5 -:0.25 B3 B3:0.5 C4:1.5 C4:0.25 - C4:0.5 D4:0.25 E4:0.5 -:0.25 E4:0.5 E4:0.25 - F4:0.5 - F4 E4:0.25 - E4:0.5 - G3 G3 -:1",
        "-:1 E3:0.5 - G3 F3 A3 E3 C4 -:0.25 C4 C4:0.5 -:0.25 B3 B3:0.5 C4:1.5 -:0.75 C4:0.5 E3:0.25 -:0.5 G3 F3 A3 E3 Eb3 D3 F#3 - F#3 G3 G3 - D3:0.25 Eb3 E3 - G3:0.5 G3 Bb3 F2 - E2 - G2 E3 G2 F3 C3 E3 G3 - C3 G3 Bb2 G3 A3 C4 G#2 G#3 G2 G3 G2 - C3 C3:1",
        "-:5 E3:0.5 G2 F3 C3 E3 E3 D3:0.25 Eb3 E3 - G3:0.5 G3 Bb3 F2 - E2 Eb2 D2 D3 D3 -:1 G2:0.5 A2 B2 C3 E3 - G3 F3 A3 E3 G3 - G3 - G3 - G3 C4 -:0.75 C4:0.25 C4:0.5 Bb3 C4 -:0.25 C4 D4 E4:0.5 C4:0.25 D4 C4 -:0.5 C4 -:0.25 B3 B3:0.5 C4 E4:1"
      ] }
    ],
    flute: [
      { fr: "Jacob van Eyck, Engels Liedt (Der Fluyten Lust-hof)", en: "Jacob van Eyck, Engels Liedt (Der Fluyten Lust-hof)", temps: 520, voix: [
        "G4:1 G4:0.5 A4 B4:1 B4:0.5 C5 D5:1 B4 A4 G4:0.5 G4 G4:1.5 A4:0.5 F#4 E4:0.25 F#4 G4:0.5 F#4 E4 D4 E4:1 D4:2 G4:1 G4:0.5 A4 B4:1 B4:0.5 C5 D5:1 B4 A4 G4:0.5 G4 G4:1.5 A4:0.5 F#4 E4:0.25 F#4 G4:0.5 F#4 E4 D4 E4:1 D4:2"
      ] },
      { fr: "Jacob van Eyck, Engels Liedt, suite", en: "Jacob van Eyck, Engels Liedt, continued", temps: 520, voix: [
        "G4:1 G4 A4 B4 C5 B4:0.5 A4 B4 B4 B4 C5 D5:1.5 G4:0.5 G4:1.5 G4:0.5 C5:0.75 D5:0.25 C5:0.5 B4 A4:2 B4:1 E4:0.5 F#4 G4:1 E4 A4 B4 A4:1.5 G4:0.5 G4:4"
      ] },
      { fr: "Drowsy Maggie, reel irlandais", en: "Drowsy Maggie, Irish reel", temps: 400, voix: [
        "D4:1 A4:0.5 D4 C5 D4 A4 D4 D4:1 A4:0.5 D4 G4 E4 C4 E4 D4:1 A4:0.5 D4 C5 D4 A4 D4 A4 G4 A4 B4 C5 G4 E4 C4 D4:1 A4:0.5 D4 C5 D4 A4 D4 D4:1 A4:0.5 D4 G4 E4 C4 E4 D4:1 A4:0.5 D4 C5 D4 A4 D4 A4 G4 A4 B4 C5 G4 E4 G4 D4:2"
      ] }
    ],
    orgue: [
      { fr: "Jean-Sébastien Bach, Wachet auf, choral BWV 140", en: "Johann Sebastian Bach, Wachet auf, chorale BWV 140", temps: 430, voix: [
        "Bb3:2 D4 F4:3 F4:1 F4:2 F4 G4:4 F4 -:2 F4 Bb4 F4 Bb4:1 C5 D5:2 C5 Bb4 A4:1 - G4:2 F2:4 -:2 Bb2:1 G#2 G2 A2 Bb2:2 Eb3:1 F3 G3:2 G3:1 F3 Eb3:2 F3:4",
        "F3:2 Bb3 D4 C4 D4 C4 D4 C4 C4:4 -:2 C4 F4:3 Eb4:1 D4 Eb4 F4:2 F4 G4 G4:1 F4:2 E4:1 F4:4 -:2 F4 Bb4 Bb3:1 G#3 Bb3:2 D4 Eb4:1 D4 C4:2 Bb2:4",
        "D3:2 F3 Bb3 A3 Bb3 F3 F3 E3 A3:4 -:2 A3 Bb3 Bb3 F3 Bb3 C4 C4 C4:3 G3:1 C4:4 -:2 D4 Eb4 F4 G4 - C3 F2 D3:4",
        "Bb2:5 D3:1 F3 Eb3 D3 C3 Bb2 A2 Bb2 G2 C3:2 F2:4 -:2 F3:1 Eb3 D3 Eb3 D3 C3 Bb2:2 - A3:1 G3 F3 E3 F3:2 C3 A3:4 -:2 Bb3 Bb3 D4 G3 Bb3 Bb3 A3 Bb3:4"
      ] },
      { fr: "Jean-Sébastien Bach, Ich ruf zu dir BWV 639", en: "Johann Sebastian Bach, Ich ruf zu dir BWV 639", temps: 1300, voix: [
        "E5:1 C5 D5 C5:0.75 B4:0.25 A4:0.75 B4:0.25 C5 D5 C5 D5 D5:0.75 C5:0.125 D5 E5:1 E5:0.75 F5:0.25 G5:1 G5:0.25 E5:0.5 D5:0.25 C5:1 D5:0.5 E5 F5:1 F5:0.25 G5:0.125 A5 F5:0.25 E5 E5:0.75",
        "C4:0.25 E4 A4 G#4 A4 E4 A3:0.5 B3:0.25 D4 F4 E4 -:0.5 E4:0.25 D4 C4 A3 C4 E4 A4 G#4 A4 C5 B4 A4 G#4 A4 G#4 E4 B3 E4 C4 E4 A4 C5 B4 G4 C5 B4 C5 G4 A4 Bb4 A4 F4 A4 C5 B4 F4 E4 Bb4 A4 D4 F4 A4 D5 C5 B4 C5 B4 E4 G#4",
        "A3:0.5 A3 A3 C4:0.25 A3 A3:0.5 G#3 A3:0.25 C4 A3:0.5 A3 G3 F3 F3 F3:1 E3:0.5 E3 A3 C4 E4 E4 E4 E4 E4 E4 D4 C#4 D4 C4 B3 A3 G#3 E3:0.25"
      ] },
      { fr: "Ludwig van Beethoven, Ode à la joie", en: "Ludwig van Beethoven, Ode to Joy", temps: 430, voix: [
        "B3:1 B3 C4 D4 D4 D4 D4 D4 -:2 G3:1 G3 B3:1.5 A3:0.5 A3:2 B3:1 B3 C4 D4 D4 D4 D4 D4 -:2 G3:1 G3 A3:1.5 G3:0.5 G3:2 A3:1 A3 B3 G2 D3 D3:0.5 D3 G3:1 G3 A3 B3:0.5 C4 B3:1 A3 - A3 D4 B3:2 B3:1 C4 D4 D4 D4 D4 D4 -:2 G3:1 G3 A3:1.5 G3:0.5 G3:2",
        "G3:1 G3 A3 B3 B3 C4 B3 A3 G3 G3 A3 B3 D4:1.5 D4:0.5 D4:2 - G3:1 G3 - A3 G3 A3 G3 G3 A3 B3 D4:1.5 D4:0.5 -:2 D4:1 D4 -:2 D4:1 D4:0.5 D4 -:2 D4:1 D4:0.5 D4 Eb3:1 Eb3 E3 A2 D3 -:3 G3:1 G3 - A3 G3 A3 G3 G3 A3 B3 D4:1.5 D4:0.5 -:2",
        "-:2 G3:1 G3 - A3 G3 D3 B2 B2 D3 - G3:1.5 D3:0.5 D3:2 G3:1 G3 A3 B3 B3 C4 B3 D3 B2 B2 D3 - D3:1.5 B2:0.5 B2:2 D3:1 D3 G3 G3 A3 B3:0.5 C4 B3:1 G2 D3 D3 G3 G3 G3 -:2 G3 G3:1 A3 B3 B3 C4 B3 D3 B2 B2 D3 - D3:1.5 B2:0.5 B2:2"
      ] }
    ],
    vielle: [
      { fr: "Michael Praetorius, Bransle de la torche (1612)", en: "Michael Praetorius, Bransle de la torche (1612)", temps: 460, voix: [
        "F4:1.5 G4:0.5 G#4:1 G#4 G4:2 G4:1 G4 F4:1.5 F4:0.5 F4:1 F4 E4:2 C4 F4:1.5 G4:0.5 G#4:1 G#4 G4:1.5 G#4:0.5 Bb4:1 C5 G#4 G4:0.5 F4 E4 F4 G4:1 F4:2 F4"
      ] },
      { fr: "Michael Praetorius, Volte (1612)", en: "Michael Praetorius, Volte (1612)", temps: 270, voix: [
        "C4:1 D4 E4 F4 G4 A4 G4:3 F4:1 E4:2 G4 F4 D4 E4:6 C4:1 D4 E4 F4 G4 A4 G4:3 F4:1 E4:2 D4:3 C4:1 D4:2 C4:6"
      ] },
      { fr: "J’ai du bon tabac", en: "J’ai du bon tabac", temps: 360, voix: [
        "F4:1 G4 A4 F4 G4:2 G4:1 A4 Bb4:2 Bb4 A4 A4 F4:1 G4 A4 F4 G4:2 G4:1 A4 Bb4:2 C4 F4:4 F4:1 G4 A4 F4 G4:2 G4:1 A4 Bb4:2 Bb4 A4 A4 F4:1 G4 A4 F4 G4:2 G4:1 A4 Bb4:2 C4 F4:4"
      ] }
    ]
  },
  /* Semaine 2 */ {
    luth: [
      { fr: "Gaspar Sanz, Canarios (1674)", en: "Gaspar Sanz, Canarios (1674)", temps: 330, voix: [
        "G4:0.5 A4 B4 A4 B4 C5 B4 C5 B4:1.5 A4:0.5 G4 F#4 E4 F#4 G4 A4 G4 F#4 G4:1.5 -:0.5 G4 A4 B4 A4 B4 C5 B4 C5 B4:1.5 A4:0.5 G4 F#4 E4 F#4 G4 A4 G4 F#4 G4:1.5 B4:0.5 C5 B4 A4 B4 A4 G4 A4 G4 F#4 G4 F#4 D4 C4 D4 E4 F#4 G4 A4 B4 C5 B4:1 G4:0.5 B4 C5 B4 A4 B4 A4 G4 A4 G4 F#4 G4 F#4 D4 C4 D4 E4 F#4 G4 A4 B4 C5 B4:1 G4",
        "-:1 G3:1.5 E4 G4:1 G3:2 C4:1.5 D3 -:1 G3:2 G3:1.5 E4 G4:1 G3:2 C4:1.5 D3 -:1 G3:2 F#3:1.5 E3 D3 B2 C3 D3 G3 G3 F#3 E3 D3 B2 C3 D3 G3:2"
      ] },
      { fr: "Gaspar Sanz, Pavanas (1674)", en: "Gaspar Sanz, Pavanas (1674)", temps: 640, voix: [
        "E4:2 E4 E4 E4:0.5 D4 C4 B3 E4:1 D4 E4:2 E4 E4 E4:1 A3:0.5 B3 C4 D4 E4 F#4 G4:2 G4 G4:1 F#4:0.5 G4 F#4 D4 E4 F#4 G4:1 G4:0.5 F4 E4 D4 C4 B3",
        "C4:2 C4 B3 B3 C4 B3:1 A3:0.5 G#3 C4:2 C4 C4 E4 D4 E4:0.5 D4 E4 F#4 G3:2 A3 B3 B3",
        "A3:2 A3 G#3 G#3 A3 G#3 A3 A3:0.5 G#3 A3 B3 A3:2 A3 B3 D4 D4 D4 D4 G2",
        "A2:1 A2:0.5 B2 C3:1 C3:0.5 D3 E3:4 F3:2 E3 - A2 A2:4 G2:2 B3 B3 F#3 G3 G3",
        "-:22 G2:2 - D3 - D3"
      ] },
      { fr: "Au clair de la lune", en: "Au clair de la lune", temps: 380, voix: [
        "D4:1 D4 D4 D4 F#4:2 E4 D4:1 F#4 E4 E4 D4:4 D4:1 D4 D4 E4 F#4:2 E4 D4:1 F#4 E4 E4 D4:4 E4:1 E4 E4 E4 - G3 - G3 - B3 - B3 - G3 F#3 E3 D3 F#3 A2 C#3 D3 F#3 A2 C#3 B2 D3 A2 C#3 D3 A2 D3",
        "D3:1 A3 - A3 - D4 - A3 - B3 - G3 - F#3:2 G3:1 D3 A3 - A3 - D4 - A3 - B3 - G3 - F#3 F#3:2 E3:1 B3 - B3 B3:2 B3 E4:1 D4 C#4 -:2 C#4:1 D4 E4 D4 D4 D4 E4 F#4:2 E4 D4:1 F#4 E4 E4 D4:3",
        "-:1 F#3 A2 C#3 D3 F#3 A2 C#3 B2 D3 A2 C#3 D3 C#3 B2 A2 - F#3 A2 C#3 D3 F#3 A2 C#3 B2 D3 A2 C#3 D3 A2 D3:2 -:1 G3 B2 G3 G2 E3 B2 E3 E3 G#3 E3 G#3 A3:4 -:1 A3 - A3 - D4 - A3 - B3 - G3 - F#3 F#3"
      ] }
    ],
    viole: [
      { fr: "Carl Friedrich Abel, Allegro en ré majeur, début", en: "Carl Friedrich Abel, Allegro in D major, opening", temps: 620, voix: [
        "A3:1 D3:0.25 F#3 A3 D4 F#4 A4 D4 F#4 E4 G4 C#4 E4 G3 C#4 E3 G3 F#3 A3 D4 F#4 A4 F#4 D4 F#4 E4 G4 C#4 E4 G3 C#4 E3 G3 D3 A3 D4 A3 F#3 A3 D3 F#3 G2 B3 G3 B3 E3 G3 C#3 E3 A2 C#4 A3 C#4 F#3 A3 D3 F#3 B2 D4 B3 D4 G3 B3 E3 G3 C#3 E4 C#4 E4 A3 C#4 G3 C#4 F#3 D4 F#4 D4 B3 D4 A3 D4 G#3 D4 F#3 D4 E3 D4 G#3 D4 C#4 A3 C#3 A3 D3 B3 E3 D4 C#4 A3 C#3 A3 D3 B3 E3 D4 C#4 A3 C#3 A3 D3 B3 E3 D4 C#4 A3 C#3 E4 D3 F#4 C#3 E4 F#3 D4 E3 C#4 D3 B3 C#3 A3 D3 F#3 B3 D4 B3:1 A3:0.25 A3 C#3 E4 D3 F#4 C#3 E4 F#3 D4 E3 C#4 D3 F#4 C#3 E4 F#3 D4 E3 C#4 D3 B3 C#3 A3 D3 B3 C#3 A3 D3 B3 E3 G#3 A3:1"
      ] },
      { fr: "Carl Friedrich Abel, Andante", en: "Carl Friedrich Abel, Andante", temps: 560, voix: [
        "D3:2 F3:1 Bb3 Bb2:0.5 C3 D3:1 D3:0.5 C3 C3:1 C3 C3:2 D3:0.5 Eb3 F3:1 D3 Eb3:0.7708 D3:0.2292 C3:2 Bb2:1 Bb3:0.25 G3:0.75 F3:0.25 Eb3:0.75 D3:0.25 C3:0.5208 Bb2:0.2292 A2:1.5 A2:0.5 Bb2 C3 D3:2 F3:1 Bb3 Bb2:0.5 C3 D3:1 D3:0.5 C3 C3:1 C3 C3:2 D3:0.5 Eb3 F3:1 D3 Eb3:0.7708 D3:0.2292 C3:2 Bb2:0.25 Bb3:0.75 A3:0.25 G3 F3 Eb3 D3:1 C3 Bb2:3"
      ] },
      { fr: "Londonderry Air (Danny Boy)", en: "Londonderry Air (Danny Boy)", temps: 600, voix: [
        "F#3:0.5 G3 A3 B3:1.5 A3:0.5 B3 E4 D4 B3 A3 G3 E3:1.5 G3:0.5 B3 C4 D4:1.5 E4:0.5 D4 B3 G3 B3 A3:2 -:0.5 F#3 G3 A3 B3:1.5 A3:0.5 B3 E4 D4 B3 A3 G3 E3:1.5 F#3:0.5 G3 A3 B3:1.5 C4:0.5 B3 A3 G3 A3 G3:2"
      ] }
    ],
    clavecin: [
      { fr: "Domenico Scarlatti, « Fugue du chat », Sonate K. 30", en: "Domenico Scarlatti, “Cat’s Fugue”, Sonata K. 30", temps: 620, voix: [
        "D4:1.5 F4 Bb4 C#5 F5 G#5 A5:0.5 G5 F5 E5 D5 C#5 D5 F5 E5 D5 A4 G#4 A4:1.5 -:0.5 E5 -:1 D5:0.5 F5:1 E5:0.5 B5:1 A5:0.5 C6:1 B5:0.5 A5 G#5:1.5 A5:3",
        "-:12.5 D5:0.5 C5 B4 C5 B4 C5 B4 A4:1 -:0.5 C5 A4 -:1 G#4:1.5 C5 Eb5 E5 E5:3",
        "-:15 A3:1.5 C4 F4 -:4.5 B4:1.5 C5:3",
        "-:24 E3:1.5 A3:3"
      ] },
      { fr: "Domenico Scarlatti, Gavotte K. 64", en: "Domenico Scarlatti, Gavotte K. 64", temps: 560, voix: [
        "F5:1 E5:0.5 D5:0.25 C#5 D5:0.5 A4 Bb4 G3 A3:1 C#4 F4:0.5 E4:0.25 F4 A3:0.5 E3:0.25 - D3:1 A3 F3 -:0.5 F3 E3:1 D4:0.5 E4 A3 -:1 A3:0.5 G#3 -:1 G#3:0.5 A3:1 -:0.5 A3 B3:1 -:0.5 B3 C4:1.5 C4:0.5 D4:1 E4:0.25 - G#5 - A5:0.5 - E5 D5:0.25 C5 B4:0.5 A4:0.25 B4 B3 - E4 - A3:1",
        "D4:1 A3 D4 -:0.5 D4 D4 G4:0.25 F4 G4:0.5 A4 D4:1 D4 F5 E5:0.5 D5:0.25 C#5 D5:0.5 G#5:0.25 - A5:0.5 A4 C5 B4:0.25 A4 B4:0.5 G#4 A4 E4 F4 E4 B4 E4 F4 E4 C5 E4 F4 E4 D5 E4 F4 E4 E5 E4 E5 D5:0.25 C5 B4:0.5 A4:0.25 B4 B3 - E4 - F4:0.5 A4:0.25 -:0.75 C4:0.5 D4:1 E4:0.25 - G#4 - A4:1"
      ] },
      { fr: "Wolfgang Amadeus Mozart, Sonate facile KV 545", en: "Wolfgang Amadeus Mozart, Sonata facile K. 545", temps: 520, voix: [
        "C5:2 E5:1 G5 D4:0.5 G4 F4 G4 C4 G4 E4 G4 C4 A4 F4 A4 C4 G4 E4 G4 B3 G4 D4 G4 C4 G4 E4 G4 A4 B4:0.25 C5 D5 E5 F5 G5 A5 G5 F5 E5 D5 C5 B4 A4 G4:0.5 A4:0.25 B4 C5 D5 E5 F5 G5 F5 E5 D5 C5 B4 A4 G4 F4:0.5 G4:0.25 A4 B4 C5 D5 E5 F5 E5 D5 C5 B4 A4 G4 F4 E4:0.5 F4:0.25 G4 A4 B4 C5 D5 E5 D5 C5 B4 A4 G4 F4 D4 E4:3 -:16",
        "C4:0.5 G4 E4 G4 C4 G4 E4 G4 B4:1.5 C5:0.25 D5 C5:1 - A5:2 G5:1 C6 G5 F5:0.5 E5:0.25 F5 E5:1 - F3 A3 C4 - E3 G3 C4 - D3 F3 A3 - C3 E3 G3 - C3:3 -:13 G3:3"
      ] }
    ],
    flute: [
      { fr: "Georg Philipp Telemann, Concerto pour flûte, menuet", en: "Georg Philipp Telemann, Recorder Concerto, minuet", temps: 700, voix: [
        "C4:0.5 C4 C4 E4:0.25 D4 C4:0.5 C4 G3 C4 C4 E4:0.25 D4 C4:0.5 C4 G3 E4:0.25 F4 G4:0.5 A4:0.25 G4 F4 E4 D4:0.5 D4:0.25 E4 D4 E4 D4:0.5 G3 D4 D4:0.25 E4 D4 E4 D4 E4 D4:0.5 G3 D4 D4:0.25 E4 D4 E4 D4 E4 D4:0.5 G4:0.25 F#4 G4:0.5 F#4 D4 G4:0.75 A4:0.25 F#4:0.75 G4:0.25 G4:1"
      ] },
      { fr: "Georg Philipp Telemann, Menuet", en: "Georg Philipp Telemann, Minuet", temps: 420, voix: [
        "G4:1 C5:2 E4:1 G4:2 C4:0.5 D4 E4:1 D4 E4 C4:0.5 D4 E4 F4 G4:1 C5:2 E4:1 G4:2 C4:0.5 D4 E4:1 D4 C4:3 G4:1 C5:2 E4:1 G4:2 C4:0.5 D4 E4:1 D4 E4 C4:0.5 D4 E4 F4 G4:1 C5:2 E4:1 G4:2 C4:0.5 D4 E4:1 D4 C4:3"
      ] },
      { fr: "Edvard Grieg, Au matin (Peer Gynt)", en: "Edvard Grieg, Morning Mood (Peer Gynt)", temps: 700, voix: [
        "G4:0.5 E4 D4 C4 D4 E4 G4 E4 D4 C4 D4:0.25 E4 D4 E4 G4:0.5 E4 G4 A4 E4 A4 G4 E4 D4 C4:1.5 G4:0.5 E4 D4 C4 D4 E4 G4 E4 D4 C4 D4:0.25 E4 D4 E4 G4:0.5 E4 G4 A4 E4 A4 B4 G#4 F#4 E4:1.5"
      ] }
    ],
    orgue: [
      { fr: "Johann Pachelbel, Canon en ré, début", en: "Johann Pachelbel, Canon in D, opening", temps: 560, voix: [
        "D3:0.5 A3 D4 F#4 A2 E3 A3 C#4 B2 F#3 B3 D4 F#2 C#3 F#3 A3 G2 D3 G3 B3 D2 A2 D3 F#3 G2 D3 G3 B3 A2 E3 A3 C#4 F#5:2 E5 D5 C#5 B4 A4 B4:1.5 C#5:0.25 D5 C#5:2 F#5 E5 B4 A4 B4 A4 B4 C#5 D5:3",
        "-:16 D3:2 A2 B2 F#2 G2 D2 G2 A2 D3 A2 B2 F#2 B2:0.5 F#3 B3 D4 D2:2 B2:0.5 F#3 B3 D4 E4:2 F#4:3",
        "-:16.5 A3:0.5 D4 F#4 - E3 A3 C#4 - F#3 B3 D4 - C#3 F#3 A3 - D3 G3 B3 - A2 D3 F#3 - D3 G3 B3 - E3 A3 C#4 D5:2 C#5 D5 C#5 G4 F#4 G4 F#2:0.5 C#3 F#3 A3 A3:3",
        "-:32.5 A3:0.5 D4 F#4 - E3 A3 C#4 - F#3 B3 D4 - C#3 F#3 A3 G2:2 F#2:0.5 C#3 F#3 A3 G2:2 A2 D2:3"
      ] },
      { fr: "Johann Pachelbel, Canon en ré, suite", en: "Johann Pachelbel, Canon in D, continued", temps: 640, voix: [
        "F#4:1 F#4 A4 C#5 D5:0.5 E5 F#5 G5 A5:1 E4 D4 B3 D4 F#4 G4 D5 D5:1.5 C#5:0.5 D5 C#5 D5 F#4 E4:1 E4:0.5 F#4 B2 F#3 B3 D4 F#2 C#3 E3:1 D3 G3:0.5 B3 D2 A2 D3 F#3 G3:1 B3 A3 A3:0.5 C#4 D2:3",
        "D4:1 D4 E4 G4 F#4 D4 F#4 A4 B4 G4 A4 A4 D4 B4 A4 G4 F#4 D4 C#4:0.5 A4 C#5:1 D5 F#5 A5 A5:0.5 B5 G5 F#5 E5 G5 F#5 E5 D5 C#5 B4 A4 D5:1 D5:1.5 C#5:0.5 D5:3",
        "D3:2 C#3 B2 F#2 G2 F#2 G2 A2 D3:1 -:0.5 D4 A2 E3 G3:1 F#3 D3 F#3 F#3:0.5 A3 G2 D3 B2:1 D3 A3 G2:0.5 D3 G3 B3 A2 E3 G3:1 A3:3",
        "-:2 A2 - A2 - D2 - E2 -:0.5 A3 F#3:1 A3 A3:0.5 C#4 D4 D5 C#5 B4 C#5 F#5 A4:1 B4 G4 A4 F#4 D4 G4:0.5 F#4 E4 G4 F#4 E4 F#4:3"
      ] },
      { fr: "Amazing Grace", en: "Amazing Grace", temps: 520, voix: [
        "B3:1 B3:2 B3:0.3333 A3 G3 D4:2 D3:1 E3:2 E3:1 D3:2 D3:1 D3:2 -:1 G3:2 A3:1 -:5 B3:1 G3:2 B3:1 D4:2 D4:1 C4:2 C4:1 B3:2 D4:1 B3:2 B3:0.3333 A3 G3 B3:2 C4:1 E4:3 G2:2",
        "G3:1 G3:2 G3:1 B3:2 C4:1 B3:2 C4:1 B3:2 B3:1 B3:2 B3:0.3333 A3 G3 D4:2 A4:1 D5:5 D5:1 B4:2 G4:1 G4:2 G4:1 G4:2 G4:1 G4:2 -:3 G4:1 G4:2 -:1 G4:3 G4:2",
        "D3:1 D3:2 -:1 G3:2 A3:1 -:2 C3:1 G2:2 -:1 G2:2 G2:1 D3:2 F#3:1 G3:3 F#3:2 D3:1 -:2 G3:1 G3:2 G3:1 G3:2 G3:1 G3:2 F#3:1 G3:2 G3:1 G3:2 A3:1 -:3 B3:2",
        "-:1 G2:2 G2:1 D3:2 F#3:1 G3:2 G3:1 G3:2 G3:1 G3:2 G3:1 B3:2 C4:1 D4:5 D4:1 D4:1.5 B3:0.5 D4 B3 -:2 B2:1 C3:2 E3:1 D3:2 D3:1 E3:2 E3:1 D3:2 F#3:1 G3:5",
        "-:18 C3:1 B2:3 A2:2 -:1 G2:2 -:1 B2:2 D3:1 E3:1.5 G3:1 E3:0.5 G2:2 F#2:1 E2:2 -:3 D3:1 C3:3 D3:2"
      ] }
    ],
    vielle: [
      { fr: "Jean-Philippe Rameau, Rigaudon", en: "Jean-Philippe Rameau, Rigaudon", temps: 400, voix: [
        "G4:0.5 F4 E4:1 C4 C4 D4 E4 D4:0.5 E4 C4:1 G4 A4 G4 F4:2 E4:0.5 F4 E4 D4 C4:1 G4:0.5 F4 E4:1 C4 C4 D4 E4 D4:0.5 E4 C4:1 G4 A4 G4 F4:2 E4:3 G4:0.5 F4 E4:1 C4 C4 D4 E4 D4:0.5 E4 C4:1 G4 A4 G4 F4:2 E4:0.5 F4 E4 D4 C4:1"
      ] },
      { fr: "Jean-Philippe Rameau, Tambourin", en: "Jean-Philippe Rameau, Tambourin", temps: 420, voix: [
        "C4:1 C4 C4:0.5 C5 C4 D4 E4 C5 E4 D4 C4:1 C4 C4 C4 C4:0.5 C5 C4 D4 E4 C5 E4 D4 C4:1 C4 A4:0.25 G4 F4 G4 A4:0.5 C5 F4 F4 F4:1 A4:0.25 G4 F4 G4 A4:0.5 C5 E4 E4 E4 G4 D4 D4 D4:1 C4 C4 C4:0.5 C5 C4 D4 E4 C5 E4 D4 C4:1 C4"
      ] },
      { fr: "Loch Lomond, chanson écossaise", en: "Loch Lomond, Scottish song", temps: 560, voix: [
        "C4:1 F4 F4:0.5 G4 A4:1 G4:0.5 F4 G4:1 G4:0.5 F4 D4:1 C4:0.5 C4 F4:1 F4 F4 A4:0.5 C5 D5:2 C5:1.5 C5:0.5 D5:1 D5:0.5 C5 A4:1 A4:0.5 C5 Bb4 A4 G4 F4 D4:1 C4:0.5 C4 F4 F4 A4 C5 D5:1 C5:0.5 A4 G4:2 F4:1"
      ] }
    ]
  },
  /* Semaine 3 */ {
    luth: [
      { fr: "John Dowland, Come again, sweet love (1597)", en: "John Dowland, Come again, sweet love (1597)", temps: 270, voix: [
        "D4:4 D4 -:2 D4:1 C#4 D4:2 D4 D4:0.5 D4 C#4 B3 C#4:2 D4:4 -:2 D4:1.5 E4:0.5 F#4:2 G4 F#4 F#4 E4:4 -:2 E4 F#4 D4 E4:3 E4:1 E4:4 -:1 A3 D4:2 -:1 B3 - B3 C#4:2 -:1 C#4 D4:2 -:1 D4 E4:2 A4:10 -:1 A4 G4 F#4 E4:2 -:1 F#4 E4 -:11",
        "A3:4 A3 -:2 A3:1 - B3 C#4 F#3:2 E3:4 D3 -:2 F#3:1.5 -:2.5 G3:1.5 -:0.5 A3:3 -:1 A3:4 -:2 A3 A3:3 A3:1.5 B3:1 -:0.5 B3:1 -:3 A2:2 -:8 E3:2 - F#3 -:8 D3:2 -:1 D3 G3:2 A3:1.5 -:2.5 A3:2 A3:1 - B3 A3 B3:2 A3:1 -:0.5 B3 A2:2 D3:4",
        "F#3:4 F#3 -:2 F#3:1 - G3:2 A3 -:4 A3 -:2 A3:1.5 -:2.5 B3:1.5 C#4:0.5 D4:3 D4:1 C#4:4 -:2 C#4 D4:3 -:4 D4:1 C#4:4 D4 -:2 E4 - F#4 - G4 -:1 E4 - E4 F#4:4 F#4:2 E4 D4:1.5 C#4:0.5 -:1 D4 C#4:2 D4 -:1 D4 D4:3 C#4:0.5 - C#4:2 F#3:4",
        "-:2 F#4:1.5 G4:0.5 A4:4 -:2 A4 B4 A4 G4:3 G4:1 F#4:4 -:2 A4 A4 E4:1.5 -:0.5 D3:3 -:1 E3:4 -:2 E3 D3:3 -:1 E3:4 E3 F#3 G3:2 -:1 G3 A3:2 -:1 A3 B3:2 -:1 B3 A3:2 -:1 A3 A3:4 A3:2 B3 - B3:1 -:4 D4:1 -:8 D4:4",
        "-:26 D3:3 D3:1 E3:2 F#3 D3 - A2 -:6 F#3:2 -:0.5 A3 G#3 F#3 G#3:2 A3:4 A3 B3:2 -:3 C#4:1 -:3 D4:1 -:2 C#4 -:1 C#4 D4:2 - D4:1 - E3:2 F#3 G3 - F#3 G3:1 F#3:2 G3:1 E3 D3 E3 G3 A3:4"
      ] },
      { fr: "John Dowland, Can she excuse my wrongs (1597)", en: "John Dowland, Can she excuse my wrongs (1597)", temps: 420, voix: [
        "C4:1 E4 A4 G4:1.5 D3:0.5 E3 C3 E3 F#3 -:1 E3 E3:3 E3:1 E3:0.5 D3:1 G3:0.5 G3:2 A3:1 A3:2 G#3:1 A3:3 A3:1 C4:1.5 D4:0.5 E4:1.5 F4:0.5 E4:1 E4 D4 -:4 G4:1 E4:0.5 F4:1 -:0.5 E4:2 -:1 D4 B3 B3 -:3",
        "A3:1 C4:1.5 D4:0.5 E4:1.5 F4:0.5 E4:1 E4 D4 -:4 G4:1 E4:0.5 F4:1 -:0.5 E4:2 -:1 D4 B3 B3 -:3 C4:1 E4 A4 G4:1.5 D3:0.5 E3 C3 E3 F#3 -:1 E3 E3:3 E3:1 E3:0.5 D3:1 G3:0.5 G3:2 A3:1 A3:2 G#3:1 A3:3",
        "E3:1 A3:0.75 B3:0.25 C4:1 C4:1.5 D4:0.5 C4:1 C4 B3 C4 B3:3 B3:1 C4:0.5 D4:1 D4:0.5 C3:2 F3:1 F3 E3:1.5 D3:0.5 C#3:3 -:2.5 B3:0.5 - C3:1 A3:0.5 G3:1 G3 G3 A3 G#3:3 -:1 A3:0.5 A3:1 B3:0.5 C4:1.5 B3:0.5 C4:1 D3 - E3 -:3",
        "-:2.5 B3:0.5 - C3:1 A3:0.5 G3:1 G3 G3 A3 G#3:3 -:1 A3:0.5 A3:1 B3:0.5 C4:1.5 B3:0.5 C4:1 D3 - E3 -:3 E3:1 A3:0.75 B3:0.25 C4:1 C4:1.5 D4:0.5 C4:1 C4 B3 C4 B3:3 B3:1 C4:0.5 D4:1 D4:0.5 C3:2 F3:1 F3 E3:1.5 D3:0.5 C#3:3"
      ] },
      { fr: "Auld Lang Syne (Ce n’est qu’un au revoir)", en: "Auld Lang Syne", temps: 560, voix: [
        "C4:1 F4:1.5 F4:0.5 F4:1 A4 G4:1.5 C4:0.5 C4:1 C4 A3:1.5 A3:0.5 C4:1 A3 Bb3:3 C4:1 C4:1.5 C4:0.5 C4:1 A3 C4:1.5 D4:0.5 E4:1 E4 F4:1.5 D4:0.5 D4:1 C4 F4:3",
        "-:1 C4:1.5 C4:0.5 C4:1 F4 E4:1.5 F4:0.5 G4:1 A4:0.5 G4 -:2 A4:1 C5 D5:3 D5:1 C5:1.5 A4:0.5 A4:1 - G4:1.5 C4:0.5 C4:1 C4 A3:1.5 A3:0.5 Bb3:1 Bb3 A3:3",
        "-:1 A3:1.5 A3:0.5 A3:1 C4 C4:1.5 D4:0.5 E4:1 E4 F4:1.5 F4:0.5 F4:1 F4 F4:3 E4:1 F4:1.5 F4:0.5 F4:1 F4 E4:1.5 F4:0.5 G4:1 A4:0.5 G4 -:1.5 D3:0.5 Bb2:1 C3 F2:3",
        "-:1 F3:1.5 F3:0.5 F3:1 F3 C3:1.5 C3:0.5 C3:1 C3 F3:1.5 F3:0.5 F3:1 F3 -:3 Bb3:1 A3:1.5 F3:0.5 F3:1 F3 C3:1.5 C3:0.5 C3:1 C3 D3:1.5 F3:0.5 F3:1 E3 F3:3"
      ] }
    ],
    viole: [
      { fr: "Diego Ortiz, Recercada primera (1553), début", en: "Diego Ortiz, Recercada primera (1553), opening", temps: 430, voix: [
        "A4:1.5 G4:0.5 F4:1 E4 C4:0.5 D4 E4 F4 G4 E4 F4:1 A4:1.5 G4:0.5 F4:1 E4 A3:0.5 B3 C#4 D4 E4 C#4 D4:1 A4:1.5 G4:0.5 F4:1 E4 C4:0.5 D4 E4 F4 G4 E4 F4:1 D4 - E4 F4 D4 F4:1.5 G4:0.5 A4:1 F4 A4:1.5 G4:0.25 F4 E4:0.5 D4 E4 F4 G4:1 E4 F4 D4 F4:1.5 G4:0.5 A4:1.5 G4:0.25 F4 E4:1 A4 F4:1.5 G4:0.5 A4:1 F4 G4:0.5 F4 E4 D4 E4 F4 G4 E4 F4:1 G4:0.5 F4 E4 D4 C#4 B3 A3 G3 F#3 G3 A3 G3 F#3 E3 D3:1"
      ] },
      { fr: "Diego Ortiz, Recercada primera (1553), suite", en: "Diego Ortiz, Recercada primera (1553), continued", temps: 430, voix: [
        "A4:2 F4:1 G4:1.5 F4:0.5 E4 D4 E4:1 D4 F4:2 D4:1 E4:1.5 D4:0.5 C#4 B3 C#4:1 D4 A4:2 F4:1 G4:1.5 F4:0.5 E4 D4 E4:1 D4:2 -:1 A3:2 D4 F4 A4:1.5 G4:0.5 F4:1 E4 G4:1.5 F4:0.5 E4:1 D4 F4:2 A4 E4 A4 F4:1.5 G4:0.5 A4 F4 G4:1 G4:1.5 F4:0.5 G4 E4 F4:1 G4:0.5 F4 E4 D4 E4:1 D4"
      ] },
      { fr: "Scarborough Fair, chanson anglaise", en: "Scarborough Fair, English folk song", temps: 460, voix: [
        "D3:2 D3:1 A3:2 A3:1 E3:1.5 F3:0.5 E3:1 D3:3 -:1 A3 C4 D4:2 C4:1 A3 B3 G3 A3:2 D4:1 D4:2 D4:1 C4:2 A3:1 A3 G3 F3 E3 C3:2 D3 A3:1 G3:2 F3:1 E3 D3 C3 D3:6"
      ] }
    ],
    clavecin: [
      { fr: "François Couperin, Les Barricades mystérieuses (1717)", en: "François Couperin, Les Barricades mystérieuses (1717)", temps: 640, voix: [
        "Eb4:0.5 G4:1.5 F4:0.5 Bb4:1.5 -:0.5 G4:1.5 F4:0.5 Bb4:1.5 -:1 C4 Bb3:1.5 C4:0.5 -:1 C4:0.5 D4 - Bb3:2 Bb3 Bb3 Bb3 G#3 G3 G3 F3 G#3:1 G3 -:0.5",
        "-:0.5 Eb3:1 Bb3:3 Bb3:2 G#3 G3 G3 F3 -:1 Eb3:2 Bb2 Eb3 Bb2 C3 G2 G#2 Bb2 Eb3:1.5",
        "-:1 Eb4:2 D4:1 Eb4:0.5 - Eb4:2 D4:1 D4:0.5 Eb4:2 Eb4:0.5 D4 - Eb4 G#4:1.5 G#4:0.5 G4:0.125 G#4 G4:0.25 F4:0.5 G4 Eb4 G4:1.5 F4:0.5 Bb4:1.5 -:0.5 G4:1.5 F4:0.5 Bb4:1.5 -:1 C4 Bb3:1.5 C4:0.5 -:1 Bb3 Bb3:2 -:0.5 Bb3",
        "-:2.5 Bb2:1 Eb3:2 Bb2 C3 G2 G#2 Bb2 -:1.5 Eb4:2 D4:1 Eb4:0.5 - Eb4:2 D4:1 D4:0.5 Eb4:2 Eb4:0.5 D4 - D4 Eb4:2 Eb4:0.5 D4 Eb4:0.125 D4 Eb4:0.25 Eb4:0.5 G4"
      ] },
      { fr: "François Couperin, Les Moissonneurs (1717)", en: "François Couperin, Les Moissonneurs (1717)", temps: 480, voix: [
        "C5:1 D5:0.5 - C5:1 F4:0.5 G4 A4:1 Bb4 C5 F4:0.5 G4 A4:1 Bb4 C5 Bb4:0.5 A4 G4 A4 Bb4 G4 A4:0.875 G4:0.125 F4:1 C5 D5:0.5 - C5:1 F4:0.5 G4 A4:1 Bb4 C5 F5:0.5 E5 D5 C5 -:7",
        "A4:1 Bb4 A4 A4:0.5 Bb4 C5:1 D5:0.5 - A4:1 A4:0.5 Bb4 C5:1 D5:0.5 -:2.5 C4:4 A4:1 Bb4 A4 A4:0.5 Bb4 C5:1 D5:0.5 - A4:1 -:2 Bb4:0.5 A4 G4 A4 Bb4 A4 G4:1.5 F4:0.5 F4:2",
        "F3:1 Bb2 F3 F3:2 Bb2:1 F3 F3:2 Bb2:1 A2 Bb2 C3 C2 F2 A2 F3 Bb2 F3 F3:2 Bb2:1 F3 A2 Bb2 F2 C3 Bb2 C3 C2 F2:2"
      ] },
      { fr: "Ludwig van Beethoven, Menuet en sol", en: "Ludwig van Beethoven, Minuet in G", temps: 560, voix: [
        "D5:0.75 Eb5:0.25 F5:0.75 E5:0.25 F5:0.75 E5:0.25 F5:0.75 E5:0.25 F5:2 G5:0.75 B4:0.25 C5:2 D5:0.75 C5:0.25 D5:1 - D4:0.75 F4:0.25 Bb4:0.75 A4:0.25 Bb4:0.75 A4:0.25 Bb4:0.75 A4:0.25 Bb4:2 C5:0.5 G4 G4 F4 F4 A4 Bb4 E4 F4:1 - Bb4:0.75 C5:0.25 D5:0.75 C#5:0.25 D5:0.75 C#5:0.25 D5:0.75 C#5:0.25 D5:2 Eb5:0.75 D5:0.25 Eb5:2 F5:0.75 A4:0.25 Bb4:1 - Bb4:0.75 C5:0.25 D5:0.75 C#5:0.25 D5:0.75 C#5:0.25 D5:0.75 C#5:0.25 D5:2 C5:0.5 G4 G4 F4 F4 A4 Bb4 E4 F4:1 -",
        "Bb4:0.75 C5:0.25 D5:0.75 C#5:0.25 D5:0.75 C#5:0.25 D5:0.75 C#5:0.25 D5:2 Eb5:0.75 D5:0.25 Eb5:2 F5:0.75 A4:0.25 Bb4:1 - Bb4:0.75 C5:0.25 D5:0.75 C#5:0.25 D5:0.75 C#5:0.25 D5:0.75 C#5:0.25 D5:2 A4:0.5 Bb4 Bb4 A4 A4 C5 G4 G4 -:2 D5:0.75 Eb5:0.25 F5:0.75 E5:0.25 F5:0.75 E5:0.25 F5:0.75 E5:0.25 F5:2 G5:0.75 B4:0.25 C5:2 D5:0.75 C5:0.25 D5:1 - D4:0.75 F4:0.25 Bb4:0.75 A4:0.25 Bb4:0.75 A4:0.25 Bb4:0.75 A4:0.25 Bb4:2 A4:0.5 Bb4 Bb4 A4 A4 C5 G4 G4 -:2",
        "-:1 Bb2 D3 F3 Bb3 Bb2 - F3 F3 - Bb2 Bb2 - Bb2 D3 F#3 G3 A3 Bb3 C4 - C3 F3 F3 - Bb2 D3 F3 Bb3 Bb2 - F3 F3 - Bb2 Bb2 - Bb2 D3 F#3 G3 A3 Bb3 C4 - C3 F3 F3"
      ] }
    ],
    flute: [
      { fr: "Jean-Baptiste Loeillet, Gavotte", en: "Jean-Baptiste Loeillet, Gavotte", temps: 460, voix: [
        "C5:0.5 - B4 - C5 - G4 - A4:1 G4:0.5 F4 G4:1 E4 A4:0.5 - G4 - F4 - E4 - D4:1 E4:0.5 C4 D4:2 C5:0.5 - B4 - C5 - G4 - A4:1 G4:0.5 F4 G4:1 E4 A4 B4 C5 D5:0.5 B4 A4:1.5 G4:0.5 G4:2"
      ] },
      { fr: "Jean-Baptiste Loeillet, Largo cantabile", en: "Jean-Baptiste Loeillet, Largo cantabile", temps: 960, voix: [
        "G4:0.5 G4 G4 E4:0.25 D4 C4 B3 C4:0.5 -:0.25 C4 D4 E4 D4 C4 D4 E4 D4 A4 G4 F4 F4:0.5 E4 -:0.25 E4 F4 E4 D4 C4 D4 G4 C4 B3 C4 G4 B3:0.5 A3:0.25 G3 G4:0.5 G4 G4 F4:0.25 E4 A4 C5 A4 G4:0.125 G4 F#4:0.375 E4:0.125 D4:0.5 D5:0.25 B4 G4 D4 E4 A4 B4 C5 F#4:0.75 G4:0.25 G4:1.25 D4:0.25 C4 B3 E4 G3 A3 B3 A3:0.75 G3:0.25 G3:2"
      ] },
      { fr: "The Irish Washerwoman, gigue irlandaise", en: "The Irish Washerwoman, Irish jig", temps: 380, voix: [
        "A4:0.5 F4 F4 C4 F4 F4 A4 F4 A4 C5 Bb4 A4 Bb4 G4 G4 E4 G4 G4 Bb4 A4 Bb4 D5 C5 Bb4 A4 F4 F4 C4 F4 F4 A4 F4 A4 C5 Bb4 A4 Bb4 A4 Bb4 G4 C5 Bb4 A4 F4 F4 F4 - Bb4 A4 F4 F4 C4 F4 F4 A4 F4 A4 C5 Bb4 A4 Bb4 G4 G4 E4 G4 G4 Bb4 A4 Bb4 D5 C5 Bb4 A4 F4 F4 C4 F4 F4 A4 F4 A4 C5 Bb4 A4 Bb4 A4 Bb4 G4 C5 Bb4 A4 F4 F4 F4"
      ] }
    ],
    orgue: [
      { fr: "Marc-Antoine Charpentier, Te Deum, Prélude", en: "Marc-Antoine Charpentier, Te Deum, Prelude", temps: 400, voix: [
        "C4:1 F4 F4:0.5 G4 A4:1 - C5:2 A4:1.5 A4:0.5 Bb4:1 C5:0.5 Bb4 A4 Bb4 C5:1 -:2.5 Bb3:0.5 C4:1 C4 C4 F4 F4 G4 E4 F4:1.5 F4:0.5 D4:1 C4 C4:1.5 C4:0.5 C4:3 C4:1 C4 C4 F4 F4 G4 E4 F4:1.5 F4:0.5 F4:1 F4 F4 - G4:0.5 D4 E4 F4 G4:1 A3:0.5 G3 A3:1 A3:0.5 Bb3 C4:1 A3 G3 C4 C4:0.5 Bb3 A3 G3 Bb3:1 C4 C4:1.5 C4:0.5 C4:3",
        "A3:1 C4 C4 F4 F4 G4 E4 F4:1.5 F4:0.5 F4:1 F4 F4 - G4:0.5 D4 E4 F4 G4:1 A3:0.5 G3 A3:1 A3:0.5 Bb3 C4:1 A3 G3 C4 C4:0.5 Bb3 A3 G3 Bb3:1 -:2 C3:1 F3:3 F3:1 F3 F3:0.5 F3 F3:1 F3 G3 C4 C4:1.5 C4:0.5 D4:1 D4 C4:0.5 Bb3 C4 D4 E4 F4 G4 A4 C4:1.5 E3:0.5 F3:2 F3:1 F3 E3 C3 F3:1.5 F3:0.5 F3:1 F3 E3 F3:0.5 G3 A3:3",
        "F3:1 A3 A3:0.5 Bb3 C4:1 A3 G3 C4 C4:1.5 C4:0.5 D4:1 D4 C4:0.5 Bb3 C4 D4 E4 F4 G4 A4 C4:1.5 E3:0.5 F3:2 F3:1 F3 E3 C3 F3:1.5 F3:0.5 F3:1 F3 E3 F3:0.5 G3 A3:3 A3:1 A3 A3:0.5 Bb3 C4:1 A3 E3 C3 F3:1.5 F3:0.5 Bb2:1 Bb2 F3:0.5 G3 A3 Bb3 C4:2 E4:1 F4:0.5 G4 F4:1 F4:0.5 G4 A4:1 - C5:2 A4:1.5 A4:0.5 Bb4 C5 A4 Bb4 G4:1.5 F4:0.5 F4:3",
        "-:1 F3 F3:0.5 F3 F3:1 F3 E3 C3 F3:1.5 F3:0.5 Bb2:1 Bb2 F3:0.5 G3 A3 Bb3 C4:2 E4:1 F4:0.5 G4 F4:1 F4:0.5 G4 A4:1 - C5:2 A4:1.5 A4:0.5 Bb4 C5 A4 Bb4 G4:1.5 F4:0.5 F4:3 -:1 F4 F4:0.5 G4 A4:1 - C5:2 A4:1.5 A4:0.5 Bb4:1 C5:0.5 Bb4 A4 Bb4 C5:1 -:2.5 Bb3:0.5 C4:1 C4 C4 F4 F4 G4 E4 F4:1.5 F4:0.5 D4:1 -:2 C3:1 F3:3"
      ] },
      { fr: "François Couperin, Kyrie (Messe)", en: "François Couperin, Kyrie (Mass)", temps: 560, voix: [
        "D5:3 G5:1 F3 F4 Eb4 D4 C4 G3 Bb3 C4 C4:4 D4 F4 Eb4 D4 C4 D4 Eb4 D4 C4",
        "Bb4:3 Bb4:1 C5:2 C5:1 D5 Eb5:2 E5 F5:5 G5:1 F5 Eb5 D5:3 D5:1 Eb5 G5 G#4:4 B4:2 G5:4 F5:2 Eb5:1 D5 G5:3 G#5:1 G5:3 F5:1 E5:4",
        "D4:4 G#4:2 A4:1 B4 C5:5 Bb4:1 A4:2 Bb4:10 C5:2 F5:1 F5 G4:2 G4:1 A4:0.5 Bb4 A4:3 Bb4:0.5 C5 B4:2 C5:1 Eb5 C5:4 B4:2 C5:4",
        "G3:1 A3 Bb3 G3 F4:4 G4 A3:1 G3 F3 Eb3 D3 Eb3 D3 C3 Bb2 C4 Bb3 G#3 G3 Eb3 G#3 G3 F3 D3 G3 F3 E3 C3 F3 Eb3 D3 D3 G3 F3 Eb3 C3 Eb3 F3 G3 F3 G3 G3 C3:4"
      ] },
      { fr: "Felix Mendelssohn, Marche nuptiale", en: "Felix Mendelssohn, Wedding March", temps: 460, voix: [
        "C4:0.3333 C4 C4 C4:3 C4:0.3333 C4 C4 C4:3 C4:0.3333 C4 C4 E4:1 E4:0.3333 E4 E4 E4:1 E4:0.3333 E4 E4 G4:1 G4:0.3333 G4 G4 G4:1 G4:0.3333 G4 G4 C5:2 B4:1.5 F#4:0.25 - A4:1 G4 F4 -:3 G2:1 G2 G2:3 -:1 E3:2 - B2:1 B2 -:2 C3 B2:1 B2 D3:2 E3:1 C3:0.3333 C3 C3 C3:3 C3:0.3333 C3 C3 C3:3 C3:0.3333 C3 C3 C3:1 C3:0.3333 C3 C3 C3:1 C3:0.3333 C3 C3 -:1 C3:0.3333 -:1.6667",
        "C3:0.3333 C3 C3 C3:3 C3:0.3333 C3 C3 C3:3 C3:0.3333 C3 C3 E3:1 E3:0.3333 E3 E3 E3:1 E3:0.3333 E3 E3 G3:1 G3:0.3333 G3 G3 G3:1 G3:0.3333 G3 G3 C4:2 B3:1.5 B3:0.25 -:2.25 D4:1 D4 C4:0.5 D4:0.25 C4 B3:0.5 C4 D4:1 -:0.75 D4:0.25 E4:1 -:1.5 C4:0.25 C4 E4 E4 G4 G4 C5:2 B4:1.5 F#4:0.5 A4:1 G4 F4 -:3 E4:1 D4:0.75 E4:0.25 D4:2 -:4 E4:1 -:3 E4:1 -:3 E4:1 - E4 - E4",
        "C2:0.3333 C2 C2 C2:3 C2:0.3333 C2 C2 C2:3 C2:0.3333 C2 C2 C3:1 C3:0.3333 C3 C3 C3:1 C3:0.3333 C3 C3 E3:1 E3:0.3333 E3 E3 E3:1 E3:0.3333 E3 E3 A3:2 A3:1.5 A3:0.25 - A3:1 - A3 A3 G3:2 G3:1 G3:0.75 -:1.75 E3:0.25 E3 G3 G3 -:1 G3:0.25 G3 C4:2 B3:1.5 B3:0.25 -:2.25 D4:1 D4 C4:0.5 D4:0.25 C4 B3:0.5 C4 -:2 B3 C4:1 -:2.6667 C4:0.3333 C4:1 -:2.6667 C4:0.3333 C4:1 -:2.6667 C4:0.3333 C4:1 -:0.6667 C4:0.3333 C4:1 -:0.6667 C4:0.3333 C4:1",
        "-:9 C2:1 C2:0.3333 C2 C2 C2:1 C2:0.3333 C2 C2 C2:1 C2:0.3333 C2 C2 C2:1 C2:0.3333 C2 C2 F#3:2 F#3:1.5 F#3:0.25 -:1.25 G3:1 F3 F3 E3:2 F3:1 F3 E3:3 E3:0.25 E3 -:0.5 A3:2 A3:1.5 A3:0.25 - A3:1 - A3 A3 G3:2 G3:1 G3 C2:3 C2:0.3333 C2 C2 C2:3 C2:0.3333 C2 C2 C2:3 C2:0.3333 C2 C2 C2:1 C2:0.3333 C2 C2 C2:1 C2:0.3333 C2 C2 C2:1 C2:0.3333 C2 C2 C2:1",
        "-:17 E3:2 - B2:1 B2 -:2 C3 D3:1 D3 C2:3 -:1 A2:2 B2:1.5 Eb2:0.25 - E2:1 E2 F2 F2 G2:2 G2:1 G2 G2:3 -:2 C3:0.3333 E3 -:3.3333 E3:0.3333 G3 G3 -:3.3333 G3:0.3333 G3 -:1.3333 G3:0.3333 G3 G3:1 G3:0.3333 G3 G3 G3:1",
        "-:17 A2:2 B2:1.5 Eb2:0.25 - E2:1 E2 F2 F2 G2:2 B2:1 B2 C3 C3:0.25 C3 -:0.5 G2:0.25 G2 C3 C3 -:1 F#3:2 F#3:1.5 F#3:0.25 -:1.25 G3:1 F3 F3 E3:2 F3:1 F3 F3:2 G3:1 -:2 E3:0.3333 G3 G3 -:3 C3:0.3333 E3 -:2.3333 E3:1 E3:0.3333 E3 E3 E3:1 E3:0.3333 E3 E3 E3:1 E3:0.3333 E3 E3 E3:1"
      ] }
    ],
    vielle: [
      { fr: "Giorgio Mainerio, Tedesca (1578)", en: "Giorgio Mainerio, Tedesca (1578)", temps: 330, voix: [
        "F4:1 F4 G4 A4 Bb4 Bb4 A4 G4:0.5 F4 G4:1 F4:0.5 E4 F4:2 F4:1 F4 G4 A4 Bb4 Bb4 A4 G4:0.5 F4 G4:1 F4:0.5 E4 F4:1 C5 C5 Bb4:0.5 A4 G4:1 C5 C5 B4 C5 C5 C5 Bb4:0.5 A4 G4:1 C5 C5 B4 C5:2 Bb4:1 Bb4 A4 G4:0.5 F4 Bb4:1 Bb4 A4 G4:0.5 F4 G4 A4 Bb4:1 A4 G4:0.5 F4 G4:1 F4:0.5 E4 F4:1 F4 Bb4 Bb4 A4 F4 Bb4 Bb4 A4 F4"
      ] },
      { fr: "Tielman Susato, Ronde (1551)", en: "Tielman Susato, Ronde (1551)", temps: 360, voix: [
        "F4:1 F4:0.5 F4 G4:1 G4 A4 A4 F4 C5 C5 C5 Bb4:2 A4 A4 A4:1 A4:0.5 A4 Bb4:1.5 A4:0.5 G4:1 F4 E4 A4 G4 F4:2 E4:1 F4:2 F4 A4:1 A4:0.5 A4 Bb4:1.5 A4:0.5 G4:1 F4 E4 A4 G4 F4:2 E4:1 F4:2 F4"
      ] },
      { fr: "Au clair de la lune", en: "Au clair de la lune", temps: 400, voix: [
        "F4:1 F4 F4 F4 A4:2 G4 F4:1 A4 G4 G4 F4:4 F4:1 F4 F4 G4 A4:2 G4 F4:1 A4 G4 G4 F4:4 G4:1 G4 G4 G4 D4:2 D4 G4:1 F4 E4 D4 C4:4 F4:1 F4 F4 G4 A4:2 G4 F4:1 A4 G4 G4 F4:3"
      ] }
    ]
  },
  /* Semaine 4 */ {
    luth: [
      { fr: "Robert de Visée, danse", en: "Robert de Visée, dance", temps: 420, voix: [
        "B3:1 C#4 D4 B3 D4 E4 F#4 B3 F#4 Bb3 B3 B3:0.5 Bb3 B3:1 - D4:0.5 C#4 B3 Bb3 D4:1 C#4 D4 B3 D4 E4 F#4 B3 F#4 Bb3 B3 B3:0.5 Bb3 B3:1 - C#4:2 C#4:1 B3 Bb3:1.5 Bb3:0.5 D4:1 C#4 D4 B3 C#4 C#4 Eb4 E4 E4 Eb4 E4:3 E4:0.5 F#4 G4:1 F#4:0.5 E4 D4 C#4 D4 B3 C#4:1 F#4 F#4 E4:0.5 - F#4:1 G4 E4 F#3 -:2",
        "-:2 B3:3 C#4:1 D4:3 C#4:1 D4 F#4 G4 E4:0.5 D4 F#4:2 B3:1 - B3:3 C#4:1 D4:3 C#4:1 D4 F#4 G4 E4:0.5 D4 F#4:2 F#4 F#3 B3:1 - B3:2 A3:1 G3 F#3 E3 B3:2 E3:4 E4:3 F#4:1 Bb3:2 D4:1 -:0.5 D4 C#4:1 B3 B3:1.5 Bb3:0.5 B3:2"
      ] },
      { fr: "Robert de Visée, allemande", en: "Robert de Visée, allemande", temps: 620, voix: [
        "D4:0.5 D4:2 -:0.5 D4 E4 F#4 G4:1.5 F#4:0.5 G4:1 A4 Bb4:1.5 F#4:0.5 G4:1 A4 F#4:1.5 F#4:0.5 G4:1 A4 D4:1.5 Eb4:0.5 C4:1.5 D4:0.5 Bb3:1 G3:0.5 D4 G4 F4 Eb4 D4 C4:1.5 C4:0.5 F4 Eb4 D4 C4 D4:1.5 Eb4:0.5 C4:1.5 Bb3:0.5 Bb3:1.5",
        "G2:0.5 G2:5 D3:1 E3 F#3 G3 A3 Bb3 C4 D4 D3:2 C3:1 Bb2:2 A2 G2:3 G2:1 A2 F2:2 F3:1 A3 Eb3 F3 F2 Bb2:1.5"
      ] },
      { fr: "Loch Lomond, chanson écossaise", en: "Loch Lomond, Scottish song", temps: 560, voix: [
        "G3:1 C4 C4:0.5 D4 E4:1 D4:0.5 C4 D4:1 D4:0.5 C4 A3:1 G3:0.5 G3 C4:1 C4 C4 E4:0.5 G4 A4:2 G4:1.5 G4:0.5 A4:1 A4:0.5 G4 E4:1 E4:0.5 G4 F4 E4 D4 C4 A3:1 G3:0.5 G3 C4 C4 E4 G4 A4:1 G4:0.5 E4 D4:2 C4:1 -",
        "-:1 C3:3 D3:2 F2 -:1 E3 G3 -:3 F3:1 C3:2 F2 - F2:1 G2 F2 - E3 G3 - C3 - G3 - E3",
        "-:2 E3:1 G3 - F3 - F3 C3:4 C3:1 F2:2 -:1 E3 - F3 C3 C3 -:3 C3 F2:1 - G2:2 C3"
      ] }
    ],
    viole: [
      { fr: "Christopher Simpson, Ground en sol (1665), début", en: "Christopher Simpson, Ground in G (1665), opening", temps: 520, voix: [
        "G3:0.5 A3 B3 G3 F#3 D4 A3 C4 B3 G4 D4 E4 D4 B3 A3 G3 F#3 A3 D4:1 E3:0.5 D4 C#4:1 D4 D3 D4:2 C3:0.5 E4 C4 D4 E4 E3 F#3:0.25 G3 A3 F#3 G3:0.5 D4 B3 C4 D4 B2 C3:0.25 D3 E3 C3 B2:0.5 A3 F#3 B3 A3 C3 D3 D2 G2:4"
      ] },
      { fr: "Christopher Simpson, Ground en sol, suite", en: "Christopher Simpson, Ground in G, continued", temps: 560, voix: [
        "F4:0.5 C4 Bb3 A3 G4 Bb3 A3 G3 A4 D4 C4 Bb3 A3 F3:0.25 G3 A3 F3 G3 A3 C4:0.5 G3 F3 E3 D4 F3 E3 D3 E4 A3 G3 F3 E3 C3:0.25 D3 E3 F3 G3 A3 Bb3:0.5 D4 Bb2 C3 D3 D4 E3 C4 F3 A3 F2 G2 A2 C4 Bb2 D4 C3 E4 Bb3 A3 G3 F4 C3 E4 F4 E4:0.25 D4 C4 D4 C4 Bb3 A3 F3 E3 D3 Bb2 A2 G2 F2 F2:0.5"
      ] },
      { fr: "Annie Laurie, chanson écossaise", en: "Annie Laurie, Scottish song", temps: 820, voix: [
        "C3:0.25 C3 C4:0.5 C4 B3 A3 - A3 G3 E3 E3 D3:0.25 C3 E3:1 D3:0.5 E3:0.25 D3 C3:0.75 C3:0.25 C4:0.75 C4:0.25 B3:0.5 A3 - A3 G3:0.3333 F3 E3 E3:0.75 D3:0.25 C3:1 -:0.5 G3 C4:0.75 C4:0.25 D4:0.75 D4:0.25 E4:1 -:0.5 G3 C4:0.75 C4:0.25 D4:0.75 D4:0.25 E4:1 E4:0.5 D4 C4 B3 A3 C4:0.25 A3 G3:0.5 E3 E3:0.75 D3:0.25 C3 C4:0.5 E3:0.25 E3:0.5 D3 C3:1"
      ] }
    ],
    clavecin: [
      { fr: "Jean-Philippe Rameau, Les Sauvages", en: "Jean-Philippe Rameau, Les Sauvages", temps: 330, voix: [
        "Bb3:2 G3:1 Bb3:0.5 C4 A3:1 D3 F#3 A3 C4:2 -:0.5 A3 C4 D4 Bb3:1 D3 G3 Bb3 D4:2 G3:0.5 Bb3 D4 G4 Eb4 Eb4 D4 D4 C4 C4 D3:1 C3 D3 Eb3:2 -:1.5 E3:0.5 D3 -:3.5 D3:0.5 - G3:1 A3 D3 F#3 A3 C4:2 -:0.5 A3 C4 - Bb3:1 D3 G3 Bb3 D2 G2 Bb2 D3 C3 D3 Eb3 G3 - C4:0.5 Bb3 A3 G3 A3 F#3 G3:4",
        "G2:2 D3:0.5 G3 G2:1 D3:2 -:0.5 A3 C4 Eb4 F#2:1 A2 D3:0.5 - D2:1 G2:2 Bb2:0.5 D3 G3 Bb3 D2:1 G2 Bb2 D3 C4 Bb3 A3 Bb3:0.5 Bb3 C4:1 G3:0.5 G3 F#3 G3 G3:1 F#3:2 -:0.5 C4 Bb3 A3 Bb3:2 -:0.5 G3 Bb3 C4 -:2.5 A3:0.5 C4 Eb4 -:3.5 D4:0.5 -:4 D4:2 -:1 D4:0.5 G4 Eb4 Eb4 D4 D4 C4 C4 D3:1 C3 - D3 - G2:4",
        "-:20 C3:1 D3 Eb3 G3 A3:0.5 A3 Bb3:1 A3:2 A3:0.5 G3 F#3 -:2.5 G3:2 G2:1 - D3:2 - F#2:1 A2 D3:0.5 - D2:1 G2:2 Bb2:0.5 D3 G3 Bb3 -:2 G3:0.5 Bb3 -:1 C4 Bb3 A3 Bb3:0.5 Bb3 A3 D4 Eb4:1 - D4 -:4"
      ] },
      { fr: "Jean-Philippe Rameau, Gavotte", en: "Jean-Philippe Rameau, Gavotte", temps: 800, voix: [
        "C5:1 C5 B4 A4 A4 G#4 A4:2 A4:1 B4 C5 C5 B4 -:3 E5:1 C5 C4 C4 F4 F4 G4:2 C5:1 C5 C5:1.5 C5:0.5 C5:1 B4 C5:2",
        "A4:1 A4 D2:0.25 D3 D3 F3 D3 D3 D2 D3 E2 E3 E3 B3 D4:1 -:0.25 A3 A3 E4 A3 A3 - A3 - E3 E3 A3 - E3 E3 B3 - A3 A3 E4 E4:1 F4 F4 E4:0.5 -:1.5 E4:1 E4 G4 F4 A4 A4 B4:2 G5:1 E5 -:6",
        "E4:1 E4 F4 F4 E4 E4 E4:2 E4:1 G#4 A4 A4 - A4 G#4:0.5 -:1.5 G4:1 G4 A4 A4 F5 D5 F4:2 - A4:0.5 G4 F4 E4 D4:1 G4 G4:2",
        "A2:0.25 A3 A3 C4 A3 A3 A2 A3 D4:1 C4 B3 B3 C4:2 C4:1 E4 E4 A3:0.25 A3 - A3 D4:1 C4 B3:0.5 -:0.25 B3 -:0.75 E3:0.25 - C3 C3 G3 C3 C3 - C3 - F3 F3 A3 F3 F3 - F3 - D3 D3 F3 D3 D3 - D3 - G3 G3 D4 G3 G3 - G3 G3:1 G3 A3:0.5 G3 F3 E3 D3:1 G3:0.25 G3 G2 G3 C2 C3 C3 C4 C3 C3 C2 C3",
        "-:5 E3:0.25 E3 E2 E3 A2 -:1.25 A2:0.25 - A2 -:0.75 G#2:0.25 -:0.75 A2:0.25 -:1.25 A2:0.25 - D2 D3 D3 F3 D3 D3 D2 D3 E2 E3 E3 - E3 E3 E2 - C2 -:1.25 E2:0.25 - F2 -:1.25 F2:0.25 - D2 -:1.25 D2:0.25 - G2 -:1.25 G2:0.25 - E2 E3 E3 G3 E3 E3 E2 E3 F2 F3 F3 A3 - F3 F2 F3 G2 G3 G3 D4 F3:1 E3:2"
      ] },
      { fr: "Ludwig van Beethoven, La Lettre à Élise", en: "Ludwig van Beethoven, Für Elise", temps: 860, voix: [
        "E5:0.25 Eb5 E5 Eb5 E5 B4 D5 C5 A4:0.75 C4:0.25 E4 A4 B4:0.75 E4:0.25 G#4 B4 C5:0.75 E4:0.25 E5 Eb5 E5 Eb5 E5 B4 D5 C5 A4:0.75 C4:0.25 E4 A4 B4:0.75 E4:0.25 C5 B4 A4:1 E5:0.25 Eb5 E5 Eb5 E5 B4 D5 C5 A4:0.75 C4:0.25 E4 A4 B4:0.75 E4:0.25 G#4 B4 C5:0.75 E4:0.25 E5 Eb5 E5 Eb5 E5 B4 D5 C5 A4:0.75 C4:0.25 E4 A4 B4:0.75 E4:0.25 C5 B4 A4:2",
        "-:2 A2:0.25 E3 A3:1 E2:0.25 E3 G#3:1 A2:0.25 E3 A3:1 -:1.5 A2:0.25 E3 A3:1 E2:0.25 E3 G#3:1 A2:0.25 E3 A3:1 -:1.5 A2:0.25 E3 A3:1 E2:0.25 E3 G#3:1 A2:0.25 E3 A3:1 -:1.5 A2:0.25 E3 A3:1 E2:0.25 E3 G#3:1 A2:0.25 E3 A3:1.5"
      ] }
    ],
    flute: [
      { fr: "Joseph Bodin de Boismortier, Rigaudon", en: "Joseph Bodin de Boismortier, Rigaudon", temps: 400, voix: [
        "D4:1 G4:0.5 F#4 G4 A4 G4:1 D4 G4:3 D4:1 B3:0.5 C4 D4:1 B3:0.5 C4 D4:1 B3:0.5 C4 B3 A3 G3:1 B3 B3 A3 A3 B3:0.5 C4 D4:3 G4:1 D4 D4 D4 C4:0.5 B3 A3 G3 A3 B3 A3:1 G3:0.5 A3 B3 C4 B3 A3 G3 A3 B3 C4 D4 C4 D4 E4 D4:1 G4 B3 G4 G3:0.5 A3 B3 A3 G3:3"
      ] },
      { fr: "Joseph Bodin de Boismortier, Rondeau", en: "Joseph Bodin de Boismortier, Rondeau", temps: 480, voix: [
        "E4:1 A4:0.5 B4 C5 B4 A4 G#4 A4:2 E4:1 F4 E4 D4 C4 A3 E4 F4 E4 D4 C4 A3 B3 C4:0.5 D4 D4:1.5 C4:0.25 D4 E4:2 B4:1 C5 B4 A4 G#4:0.875 F#4:0.125 E4:1 A4 D4:0.5 F4 B3:1.5 A3:0.5 A3:2"
      ] },
      { fr: "Giuseppe Verdi, La donna è mobile", en: "Giuseppe Verdi, La donna è mobile", temps: 400, voix: [
        "D4:0.5 D4 D4 F4:0.375 Eb4:0.125 C4:1 C4:0.5 C4 C4 Eb4:0.375 D4:0.125 Bb3:1 D4:0.5 C4 Bb3 Bb3:0.375 A3:0.125 A3:1 C4:0.5 Bb3 G3 G3:0.375 F3:0.125 F3:1 D4:0.5 D4 D4 F4:0.375 Eb4:0.125 C4:1 C4:0.5 C4 C4 Eb4:0.375 D4:0.125 Bb3:1 D4:0.5 C4 Bb3 Bb3:0.375 A3:0.125 A3:1 C4:0.5 Bb3 G3 G3:0.375 F3:0.125 F3:1 C4:0.375 D4:0.125 C4:0.5 C4 F4:0.25 - C4:1 D4:0.375 Eb4:0.125 D4:0.5 D4 G4:0.25 - D4:1 F4:0.375 G4:0.125 F4:0.5 F4 G4:1 F4:0.5 Eb4:0.1667 F4 Eb4 D4:0.25 - C4 - Bb3:1"
      ] }
    ],
    orgue: [
      { fr: "Dietrich Buxtehude, Jesus Christus, unser Heiland BuxWV 198", en: "Dieterich Buxtehude, Jesus Christus, unser Heiland BuxWV 198", temps: 700, voix: [
        "D4:3.5 D4:0.5 D4:3.5 D4:0.5 C4:3.5 C4:0.5 D4:3.5 D4:0.5 E4:3.5 E4:0.5 D4:3.5 D4:0.5 - B3 C4:1 F3:0.5 G3 F3 E3 D3:1 B2 G3:2 A3:3.5 A3:0.5 A3:4",
        "-:0.5 C4 B3 A3 G3:1 B3:0.25 A3 G3 A3 B3:1 A3:0.5 G3 F3:1 A3:0.25 G3 F3 G3 A3:1 G3:0.5 F3 E3:1 A3:0.5 G3 F3:1 G3:0.5 A3 A3:0.25 G3 A3 G3 A3 G3 F3:0.5 E3 G3 A3 B3 C3 D3 E3 F3 G3:2 B3 C4:3.5 C4:0.5 B3:3.5 B3:0.5 - G3 A3:1 D3:2 -:0.5 D4 C4 B3 C4:2",
        "-:4.5 G4:0.5 F4 E4 D4:1 F4:0.25 E4 - E4 F4:1 E4:0.5 D4 C4:3.5 C4:0.5 B3:2 C4 C4 -:0.5 C4 B3 A3 G4 A4 G4 F4 E4:1 A3:0.5 G3 A3:2 -:0.5 A3 G3 F#3 E4 F4 E4 D4 C#4:1 F3:0.5 E3 F3:1 F3 E3:2 -:0.5 E3 F3 G3"
      ] },
      { fr: "Jan Pieterszoon Sweelinck, variations", en: "Jan Pieterszoon Sweelinck, variations", temps: 640, voix: [
        "F5:1 E5 D5 C5 Bb4 A4:1.5 G4:0.5 F4:1 F5 E5 D5 G5 E5 D5:2 -:1 F5 E5 D5 C5 Bb4 A4:1.5 G4:0.5 D4 G4 F5:1 E5 D5 -:0.5 G5:0.25 F5 E5:1 D5:3",
        "A4:1.5 G4:0.5 F4:1 E4 D4 C4:2 -:1 A4 G4 Bb4:2 A4:1 F#4:0.5 G4 A4:1 G4 F4 G4:1.5 D4:0.5 E4 F4:1 E4:0.5 F4:1 E4 F4 A4:0.5 B4 C5 B4 A4 D4:0.25 C4 B3:1 C#4:0.5 A4:0.25 G4 F#4:1 A4:0.5 E4 F#4:1",
        "D2:1 C#2 D2 A2:0.5 G2 F2 E2 F2:1.5 G2:0.5 A2 B2 C3 D3 E3 F3 G3 F3 E3 D3:1 C#3:0.5 D3:1 F3 E3 D3 C3 Bb2 A2 G2 F2:0.5 G2 A2:1 D2:2 E2:1 F#2 G2 A2 D3:0.5 C3:0.25 B2 F#2:0.5 A2 D2:1"
      ] },
      { fr: "Antonín Dvořák, Symphonie du Nouveau Monde, Largo", en: "Antonín Dvořák, New World Symphony, Largo", temps: 850, voix: [
        "E4:0.75 G4:0.25 G4:1 E4:0.75 D4:0.25 C4:1 D4:0.75 E4:0.25 G4:0.75 E4:0.25 D4:2 E4:0.75 G4:0.25 G4:1 E4:0.75 D4:0.25 C4:1 D4:0.5 E4 D4:0.75 C4:0.25 C4:2 E4:0.75 G4:0.25 G4:1 E4:0.75 D4:0.25 C4:1 D4:0.75 E4:0.25 G4:0.75 E4:0.25 D4:2 E4:0.75 G4:0.25 G4:1 C5:0.75 D5:0.25 E5:1 D5:0.75 C5:0.25 D5:0.5 C4 C4:2",
        "C4:4 B3 C4:2 C4 C4:1 B3 -:2 C4:4 B3 C4:1 D4 A4 G4 A4:1.5 A4:0.5 C5:2",
        "G3:4 F3 G3:2 G#3 A3:1 F3 E3:2 G3:4 F3:1 D3:0.75 E3:0.25 F3:2 G3:1 G3 C4:0.75 D4:0.25 E4:1 F4:1.5 F4:0.5 E4:2",
        "C3:4 C3 C3:2 E2 F2:1 G2 C3:2 C3:4 C3 C3:1 B2 E3 E3 F3:2 G3",
        "-:26 A2:1 G2 G2:2 C2"
      ] }
    ],
    vielle: [
      { fr: "Joseph Bodin de Boismortier, Passepied", en: "Joseph Bodin de Boismortier, Passepied", temps: 560, voix: [
        "C5:0.5 G4 A4 F4 G4 E4 G4 D4 D4:0.25 E4 F4:0.5 E4 C4 C5 G4 A4 F4 G4 E4 G4 D4 D4:0.25 E4 F4:0.5 E4:1 C5:0.5 G4 A4 F4 G4 E4 G4 D4 D4:0.25 E4 F4:0.5 E4 C4 C5 G4 A4 F4 G4 E4 G4 D4 D4:0.25 E4 F4:0.5 E4:1 G4:0.5 A4 B4 C5 G4 F4 E4 A4 G4 F4 E4:1 D4:0.5 G4 G4 G4 G4 A4:0.25 B4 C5:0.5 A4 D5:1 B4:0.5 G4 C5:1 F4 E4:0.5 E4:0.25 F4 G4:0.5 A4 D4:1 C4"
      ] },
      { fr: "Jean-Baptiste Lully, Bourrée", en: "Jean-Baptiste Lully, Bourrée", temps: 420, voix: [
        "A4:0.5 Bb4 C5:1 G4 A4 F4 E4 C4:2 F4:1 G4 A4 A4 G4:0.5 F4 G4 F4 E4 D4 C4:1 A4:0.5 Bb4 C5:1 Bb4:0.5 A4 Bb4:1 A4:0.5 G4 A4:1 G4:0.5 F4 G4 F4 E4 D4 E4:1 F4:0.5 G4 G4:1.5 F4:0.5 F4:3"
      ] },
      { fr: "Amazing Grace", en: "Amazing Grace", temps: 500, voix: [
        "C4:1 F4:2 A4:0.3333 G4 F4 A4:2 G4:1 F4:2 D4:1 C4:2 C4:1 F4:2 A4:0.3333 G4 F4 A4:2 G4:1 C5:5 A4:1 C5:1.5 A4:0.5 C5 A4 F4:2 C4:1 D4:1.5 F4:1 D4:0.5 C4:2 C4:1 F4:2 A4:0.3333 G4 F4 A4:2 G4:1 F4:5"
      ] }
    ]
  },
  /* Semaine 5 */ {
    luth: [
      { fr: "John Dowland, Flow my tears (1600), début", en: "John Dowland, Flow my tears (1600), opening", temps: 430, voix: [
        "D4:3 C4:0.5 Bb3 A3:2 F4:4 E4:1 D4 C#4:4 D4:2 A3:3 A3:1 C4 C4 Bb3:2 Bb3 A3:3 E4:1 F4:2 D4 E4 A3 Bb3:3 Bb3:0.5 Bb3 A3:2 F3 G3 Bb3 A3:3 A3:1 D3:4",
        "D3:4 D3 Bb3:3 Bb3:1 A3:3 A3:1 D3:3 D3:1 F3:3 F3:1 G3:2 G3 -:3 A3:1 D3:3 D4:0.5 D4 C4:2 C#4 D4:1 F4:1.5 E4:0.5 D4:1 C#4:2 F4 E4:1 D4 D4:3 C#4:0.5 B3 C#4:2 D4:4"
      ] },
      { fr: "John Dowland, My Lady Hunsdon’s Puffe", en: "John Dowland, My Lady Hunsdon’s Puffe", temps: 560, voix: [
        "G4:1 D5:0.5 - D5 - E5 - D5:1.5 C5:0.5 B4 A4 G4:1 G4 D5:0.5 - D5 - E5 - D5:1.5 C5:0.5 B4:1 D5 C5:1.5 C5:0.5 B4:1 A4:0.5 G4 A4:1.5 -:0.5 A4:1 G4:0.5 F#4 - F#4 G4:1.5 G4:0.5 F#4:1 G4:2 G4",
        "B3:3 G4:1 G4:2 G4 G3:3 C4:1 B3:1.5 C4:0.5 D4:1 F4 F4:2 G4 F#4:1.5 G4:0.5 F#4 E4 -:1 E4:0.5 -:1.5 D4 C4:0.5 B3:2 B3",
        "G3:3 C4:1 B3:1.5 C4:0.5 D4 C4 B3:1 B3:3 G4:1 G4:2 G4:1 A4 A4:2 D4 D4:3 D4:1 C4:1.5 B3:0.5 A3 G3 A3:1 G3:2 G3",
        "-:3 C3:1 G3:2 G2 -:3 C3:1 G3:3 D3:1 F3:2 G3 D3:3 B2:1 C3:2 D3 G2 G2"
      ] },
      { fr: "Amazing Grace", en: "Amazing Grace", temps: 520, voix: [
        "G4:1 -:2 G4:1 G4:2 F#4:1 G4:2 G4:1 G4:2 G4:1 -:2 G4:1 G4:2 A4:1 D5:5 D5:1 B4:2 B4:1 G3:2 D3:1 E3:1.5 G3:1 E3:0.5 G3:2 F#3:1 G3:2 B3:0.3333 A3 G3 B3:2 C4:1 C4:3 D4:2",
        "D4:1 D4:2 -:1 D4:2 D4:1 E4:2 -:1 D3:2 D3:1 G3:2 G3:1 B3:2 C4:1 D4:5 D4:1 D4:1.5 B3:0.5 D4 B3 D4:2 D4:1 -:2 E4:1 D3:2 D3:1 E3:2 -:3 A3:1 G3:5",
        "B3:1 B3:2 B3:0.3333 A3 G3 B3:2 C4:1 B3:2 C4:1 B3:2 D4:1 D4:2 -:1 D4:2 F#4:1 G4:3 F#4:2 -:1 G4:2 G4:1 G4:2 G4:1 G4:2 G4:1 G4:2 F#4:1 E4:2 G4:1 G4:2 F#4:1 G4:3 G4:2",
        "D3:1 G3:2 G3:1 -:2 A3:1 G3:2 E3:1 G3:2 B3:1 B3:2 B3:0.3333 A3 G3 -:2 A3:1 B3:3 A3:2 B3:1 G3:2 -:1 B3:2 B3:1 C4:2 C4:1 B3:2 D4:1 B3:2 E4:1 D4:2 D4:1 E4:3 B3:2",
        "-:46 G3:2"
      ] }
    ],
    viole: [
      { fr: "Jean-Sébastien Bach, Suite pour violoncelle n° 1, Prélude, joué à la viole", en: "Johann Sebastian Bach, Cello Suite No. 1, Prelude, on the viol", temps: 760, voix: [
        "G2:0.25 D3 B3 A3 B3 D3 B3 D3 G2 D3 B3 A3 B3 D3 B3 D3 G2 E3 C4 B3 C4 E3 C4 E3 G2 E3 C4 B3 C4 E3 C4 E3 G2 F#3 C4 B3 C4 F#3 C4 F#3 G2 F#3 C4 B3 C4 F#3 C4 F#3 G2 G3 B3 A3 B3 G3 B3 G3 G2 G3 B3 A3 B3 G3 B3 F#3 G2:3"
      ] },
      { fr: "Louis de Caix d’Hervelois, Sarabande", en: "Louis de Caix d’Hervelois, Sarabande", temps: 560, voix: [
        "D4:1 G3:0.75 A3:0.25 A3:0.75 G3:0.25 F#3:1.5 E3:0.5 D3:1 B3 B3:1.5 A3:0.5 A3:1.5 G3:0.25 F#3 G3:1 D3 B2:1.5 E3:0.5 E3:1.5 D3:0.5 E3 F#3:0.25 G3 F#3:0.5 E3 E3:1.5 D3:0.5 D3:3 D4:1 G3:0.75 A3:0.25 A3:0.75 G3:0.25 F#3:1.5 E3:0.5 D3:1 B3 B3:1.5 A3:0.5 A3:1.5 G3:0.25 F#3 G3:1 D3 B2:1.5 E3:0.5 E3:1.5 D3:0.5 E3 F#3:0.25 G3 F#3:0.5 E3 E3:1.5 D3:0.5 D3:3"
      ] },
      { fr: "Erik Satie, Gymnopédie n° 1", en: "Erik Satie, Gymnopédie No. 1", temps: 760, voix: [
        "F#4:1 A4 G4 F#4 C#4 B3 C#4 D4 A3:3 F#3:12"
      ] }
    ],
    clavecin: [
      { fr: "Georg Friedrich Haendel, Sarabande HWV 437", en: "George Frideric Handel, Sarabande HWV 437", temps: 500, voix: [
        "Bb4:2 Bb4 -:1 C5 A4:2 A4 - D5 D5 -:1 Eb5 C5:2 C5 -:1 D5 Eb5:2 Eb5 -:1 F5 D5:3 D5:1 G5 F#5 G5 A5 Bb5:2 A5:1 G5 G5:2 G5",
        "G3:2 G2 - F#3:3 Eb3:1 D3 C3 Bb2:2 Bb2 - A3:3 F3:1 Eb3 D3 C3 C4 A3 C4 F3 A3 Bb3:3 G3:1 Eb4:2 C4 D4 D3 G3 G2"
      ] },
      { fr: "Georg Friedrich Haendel, Passacaille HWV 432", en: "George Frideric Handel, Passacaglia HWV 432", temps: 620, voix: [
        "D5:0.75 Eb5:0.25 C5:0.75 D5:0.25 Eb5:0.75 Eb5:0.25 D5:0.75 Eb5:0.25 C5:0.75 F5:0.25 Eb5:0.75 F5:0.25 D5:0.75 D5:0.25 C5:0.75 D5:0.25 Bb4:0.75 Bb4:0.25 A4:0.75 Bb4:0.25 C5:0.75 C5:0.25 Bb4:0.75 C5:0.25 A4:0.75 D5:0.25 C5:0.75 D5:0.25 Bb4:0.5 A4 G4:1 D5:0.75 Eb5:0.25 C5:0.75 D5:0.25 Eb5:0.75 Eb5:0.25 D5:0.75 Eb5:0.25 C5:0.75 F5:0.25 Eb5:0.75 F5:0.25 D5:0.75 D5:0.25 C5:0.75 D5:0.25 Bb4:0.75 Bb4:0.25 A4:0.75 Bb4:0.25 C5:0.75 C5:0.25 Bb4:0.75 C5:0.25 A4:0.75 D5:0.25 C5:0.75 D5:0.25 Bb4:0.5 A4 G4:1",
        "Bb3:0.75 C4:0.25 A3:0.75 Bb3:0.25 C4:0.75 C4:0.25 Bb3:0.75 C4:0.25 A3:0.75 A3:0.25 G3:0.75 A3:0.25 Bb3:0.75 Bb3:0.25 A3:0.75 Bb3:0.25 G3:0.75 G3:0.25 F#3:0.75 G3:0.25 A3:0.75 A3:0.25 G3:0.75 A3:0.25 D4:1 D3 Bb2:2 G3 Eb3 F3 D3 Eb3 C3 F#3:0.75 F#3:0.25 E3:0.75 E3:0.25 G3:2",
        "G3:2 Eb3 F3 D3 Eb3 C3 F#3:0.75 F#3:0.25 E3:0.75 E3:0.25 G3:2 Bb3:0.75 C4:0.25 A3:0.75 Bb3:0.25 C4:0.75 C4:0.25 Bb3:0.75 C4:0.25 A3:0.75 A3:0.25 G3:0.75 A3:0.25 Bb3:0.75 Bb3:0.25 A3:0.75 Bb3:0.25 G3:0.75 G3:0.25 F#3:0.75 G3:0.25 A3:0.75 A3:0.25 G3:0.75 A3:0.25 D4:1 D3 Bb2:2"
      ] },
      { fr: "Johannes Brahms, Valse op. 39 n° 15", en: "Johannes Brahms, Waltz Op. 39 No. 15", temps: 430, voix: [
        "E4:1.5 C4:0.5 C4 -:1.5 E4:1 -:0.5 E4 F4:0.7708 G4:0.1042 F4:0.125 F4:1 A3 C2 C4 C4:0.5 -:1.5 A4:1 -:0.5 G4 A4:1.5 E4:0.5 E4 -:1.5 E4:1 Eb4 - E4 -:0.5 E4 E4:1.5 C4:0.5 C4 -:1.5 E4:1 -:0.5 E4 F4:0.7708 G4:0.1042 F4:0.125 F4:1 A3 C2 C4 C4:0.5 -:1.5 A4:1 -:0.5 G4 A4:1.5 E4:0.5 E4 -:1.5 E4:1 Eb4 E4 E4 E4:0.5 G4 G4:1.5",
        "C3:1 E4 -:0.5 E4 E4:1.5 C4:0.5 C4 -:1.5 E4:1 D4 E4:1.5 C4:0.5 G3:1 A2 E4 E4:0.5 -:1.5 A4:1 -:0.5 G4 B4 A4 G4:1 F#4 G4:1.5 B3:0.5 B3 -:1.5 E4:1 -:0.5 E4 E4:1.5 C4:0.5 C4 -:1.5 E4:1 D4 E4:1.5 C4:0.5 G3:1 A2 E4 E4:0.5 -:1.5 A4:1 -:0.5 G4 B4 A4 G4:1 F#4 G4:1.5 E4:0.5 G3:1 G2 B3:0.5",
        "-:1 C4 G3 C2 C4 G3 C3 A3 C4 - E4 -:0.5 E4 A4:1.5 E4:0.5 G3:1 A2 E4 G3 G2 B3 A3 E2 B3 G3 C3 C4 G3 C2 C4 G3 C3 A3 C4 - E4 -:0.5 E4 A4:1.5 E4:0.5 G3:1 A2 E4 G3 G2 B3 A3 E2 B3 B3 F4 F4:0.5"
      ] }
    ],
    flute: [
      { fr: "Jean-Sébastien Bach, Badinerie BWV 1067", en: "Johann Sebastian Bach, Badinerie BWV 1067", temps: 540, voix: [
        "B4:0.25 - D5 B4 F#4 - B4 F#4 D4 - F#4 D4 B3:1 F#3:0.25 B3 D4 B3 C#4 B3 C#4 B3 Bb3 C#4 E4 C#4 D4 - B3 - D4 -:0.75 B3:0.25 -:0.75 B3:0.25 -:0.75 B3:1 D4:0.25 - D4 - D4 - D4 - B4:0.5 D4:0.375 E4:0.125 D4:0.5 C#4 F#4:0.25 - F#4 - F#4 - F#4 - D5:0.5 F#4:0.375 G#4:0.125 F#4:0.5 F4 C#4:0.25 F#4 A4 F#4 G#4 F#4 G#4 F#4 F4 G#4 B4 G#4 A4 G#4 A4 G#4 F#4 A4 F#4 F4 F#4 B4 F#4 F4 F#4 C#5 F#4 F4 F#4 D5 F#4 F4 F#4 D5 C#5 B4 C#5 A4 G#4 F#4 A4:0.375 A4:0.125 G#4:0.5 F#4"
      ] },
      { fr: "Jean-Sébastien Bach, Sicilienne BWV 1031", en: "Johann Sebastian Bach, Siciliano BWV 1031", temps: 900, voix: [
        "D4:0.75 Eb4:0.25 D4:0.5 D4 G4 Eb4 C4:3 C4:0.75 D4:0.25 C4:0.5 C4 A4 C4 C4:0.25 Bb3:0.5 A3:0.25 G3:0.5 -:1.5 Bb3:0.5 D4 Eb4:1 C5:0.5 Eb4 Eb4 D4 - F4 Bb4 F4:1 G4:0.5 F4:1 Eb4:0.5 D4 C4:0.25 F4 A4 C5 Bb4 D5 C5 Bb4 A4 G4 F4 Eb4 D4:0.5"
      ] },
      { fr: "Down by the Salley Gardens, chanson irlandaise", en: "Down by the Salley Gardens, Irish song", temps: 430, voix: [
        "D4:0.5 E4 F#4:1 E4:0.5 D4 E4:1 F#4:0.5 A4 B4:2 A4:1 D5:0.5 A4 B4:1 A4:0.5 F#4 E4:1.5 D4:0.5 D4:3 D4:0.5 E4 F#4:1 E4:0.5 D4 E4:1 F#4:0.5 A4 B4:2 A4:1 D5:0.5 A4 B4:1 A4:0.5 F#4 E4:1.5 D4:0.5 D4:3 -:0.5 D5 D5:1 C#5:0.5 A4 B4:1 D5 C#5:2 A4:1 F#4:0.5 A4 B4:1 A4:0.5 F#4 A4 B4 D5 E5 D5:3 D4:0.5 E4 F#4:1 E4:0.5 D4 E4:1 F#4:0.5 A4 B4:2 A4:1 D5:0.5 A4 B4:1 A4:0.5 F#4 E4:1.5 D4:0.5 D4:3"
      ] }
    ],
    orgue: [
      { fr: "Georg Friedrich Haendel, Ombra mai fu (Largo)", en: "George Frideric Handel, Ombra mai fu (Largo)", temps: 640, voix: [
        "D4:4 C#4:1 B3:0.75 -:1.25 A3:1 A3 B3 C#4 D4:0.3333 E4 F#4 E4:3 B4:2 B4:0.75 A4:0.25 A4:3 G4:2 G4:0.75 F#4:0.25 F#4:3 D5:1 D5 C#5 B4 B4:0.75 A4:0.25 A4:1 A4:0.5 G#4 G#4:1.5 G#4:0.5 A4:1.5 B4:0.5 A4:1 G4:0.5 F#4 E4:1.5 D4:0.5 D4:1 A4:5",
        "A3:1 A3 A3 A3 A3 -:0.75 A3:0.25 A3:3 G3:1 G3 F#3 A3 A3 A3 D4 D4 D4 A3 A3 A3 C#4 C#4 C#4 D4 D4 D4 F#4 G4 A4 G4 G4 F#4 E4 E4 E4 E4 E4 A3 B3 E3 G3 F#3 -:2 A3:1 A3 A3",
        "F#3:1 F#3 F#3 G3 G3 G3:0.75 -:0.25 D3:1 D3 D3 -:3 C#3:1 C#3 C#3 D3 D3 D3 D3 D3 D3 A3 A3 A3 D3 D3 D3 D4 D4 D4 D4 D4 D4 D4 D4 D4 C#4 C#4 D4 D4 D4 C#4 -:3 F#3:1 F#3 F#3",
        "D2:1 D2 D2 E2 E2 E2 F#2 F#2 F#2 G2 E2 D2 A2 A2 A2 G2 G2 G2 F#2 F#2 F#2 E2 E2 E2 D2 D2 D2 D2 E2 F#2 G2 G2 A2 B2 B2 B2 A2 G2 F#2 G2 A2 A2 D2 -:2 D2:1 D2 D2"
      ] },
      { fr: "Georg Friedrich Haendel, Hornpipe (Water Music)", en: "George Frideric Handel, Hornpipe (Water Music)", temps: 320, voix: [
        "A3:2 D4 E4 F#4:1 F#2:2 A2:1 D3 F#2 A2 C#3:2 A3:1 A3 A3 A3 A3:2 C#4:1 D4 E4:0.5 D4 E4:1 -:2 A4:1 A4 A4 A4 G4:0.5 F#4 G4:1 G4 G4 G4 G4 F#4:0.5 E4 F#4:1 A4 A4 A4 A4 E4:0.5 D4 E4:1 E4 E4 D4 C#4:3 C#4:1 D4:3 D4:1 E4:3 D4:1 D4:2",
        "F#3:2 A3 C#4 D4:1 D4:2 E4:1 F#4 - E4 A4:2 A2:1 D3 F#2 A2 C#3:2 A3:1 A3 A3 C#4 -:2 C#4:1 C#4 C#4 D4:2 -:1 G2 E2 G2 A2:2 -:1 F#2 D2 F#2 G2:2 -:1 E2 G2 E2 A2:3 A2:1 D3:3 G2:1 E3:2 A3 A3",
        "D3:2 - A3 A3:1 A3:2 C#4:1 D4 D4 C#4 E4:2 E4:1 F#4 E4:0.5 - E4:1 A4:2 A2:1 D3 F#2 A2:2 -:1 A2 F#2 A2 B2:2 -:1 E3 G3 E3 A3:2 -:1 A3 A3 A3 B3:2 -:1 B3 B3 B3 A3:3 A3:1 A3:3 B3:1 D4:2 C#4 F#3",
        "D2:2 F#2 A2 D3:1 D3:2 A3:1 A3 A3 A3 A3:2 C#4:1 D4 -:0.5 D4 C#4:1 E4:2 E4:1 F#4 - A3 A3:2 F#3:1 A3 F#3 B3:2 -:1 B3 B3 B3 C#4:2 D4:1 D4 F#4 D4 F#4 G4:0.5 F#4 G4:1 G4 G4 G4 G4:3 A4:1 F#4 E4 F#4 G4 A2:2 A2 D3"
      ] },
      { fr: "Be Thou My Vision, air irlandais « Slane »", en: "Be Thou My Vision, Irish tune “Slane”", temps: 520, voix: [
        "G4:1 G4 A4:0.5 G4 E4:1 D4 D4:0.5 E4 G4:1 G4 A4 B4:2 D5:0.5 B4 A4:1 A4 A4 A4 B4 D5 E5 D5 B4 D5:3 E5:1 E5:0.5 F#5 G5 F#5 E5:1 D5 B4 D5 G4 F#4 E4:2 D4:1 G4 B4 D5 E5:0.5 D5 B4:1 G4:0.5 B4 A4:1 G4 G4 G4:3",
        "B3:3 C4:1 B3:2 B3 A3:1 B3:3 A3 A3 C4:1 B3:2 A3:3 C4 C4:1 B3:2 A3:1 B3 A3 C4:2 B3:1 B3:3 C4:1 B3:2 A3:1 B3:2 B3:3",
        "G3:3 G3:1 G3:2 G3 F#3:1 G3:3 F#3 F#3 G3:1 G3:2 F#3:3 G3 G3:1 G3:2 F#3:1 G3 F#3 G3:2 G3:1 G3:3 G3:1 G3:2 F#3:1 G3:2 G3:3",
        "D3:3 E3:1 D3:2 D3 D3:1 D3:3 D3 D3 E3:1 D3:2 D3:3 E3 E3:1 D3:2 D3:1 D3 D3 E3:2 D3:1 D3:3 E3:1 D3:2 D3:1 D3:2 D3:3",
        "G2:3 C2:1 G2:2 G2 D2:1 G2:3 D2 D2 C2:1 G2:2 D2:3 C2 C2:1 G2:2 D2:1 G2 D2 C2:2 G2:1 G2:3 C2:1 G2:2 D2:1 G2:2 G2:3"
      ] }
    ],
    vielle: [
      { fr: "Michael Praetorius, Spagnoletta (1612)", en: "Michael Praetorius, Spagnoletta (1612)", temps: 350, voix: [
        "F4:1 G#4:1.5 G4:0.5 G#4:1 Bb4:1.5 G#4:0.5 Bb4:1 C5:3 G#4:1.5 Bb4:0.5 C5:1 C#5:2 C5:1 Bb4:1.5 G#4:0.5 Bb4:1 C5:3 C5:2 C5:1 G#4:1.5 Bb4:0.5 C5:1 G#4:1.5 Bb4:0.5 C5:1 Bb4:3 Bb4:2 G#4:0.5 G4 F4:1.5 G4:0.5 G#4:1 G4:2 F4:1 E4:3 C4:2 C5:1 G#4:1.5 Bb4:0.5 C5:1 G#4:1.5 Bb4:0.5 C5:1 Bb4:3 Bb4:2 G#4:0.5 Bb4 C5:1.5 Bb4:0.5 G#4:1 G4:1.5 F4:0.5 G4:1 F4:3 F4:2"
      ] },
      { fr: "Michael Praetorius, Ballet des feus (1612)", en: "Michael Praetorius, Ballet des feus (1612)", temps: 430, voix: [
        "C4:1 D4:0.5 E4 F4 D4 E4 F4 G4 E4 F4:2 F4:1 C5 G4:0.5 A4 Bb4 A4 F4 G4 A4 Bb4 G4:2 G4:1 A4 Bb4 A4:0.5 G4 F4:1 G4 A4 G4:0.5 F4 E4:1 F4 G4 F4 G4:0.5 F4 E4:1 F4:2 F4:1"
      ] },
      { fr: "The Irish Washerwoman, gigue irlandaise", en: "The Irish Washerwoman, Irish jig", temps: 380, voix: [
        "A4:0.5 F4 F4 C4 F4 F4 A4 F4 A4 C5 Bb4 A4 Bb4 G4 G4 E4 G4 G4 Bb4 A4 Bb4 D5 C5 Bb4 A4 F4 F4 C4 F4 F4 A4 F4 A4 C5 Bb4 A4 Bb4 A4 Bb4 G4 C5 Bb4 A4 F4 F4 F4 - Bb4 A4 F4 F4 C4 F4 F4 A4 F4 A4 C5 Bb4 A4 Bb4 G4 G4 E4 G4 G4 Bb4 A4 Bb4 D5 C5 Bb4 A4 F4 F4 C4 F4 F4 A4 F4 A4 C5 Bb4 A4 Bb4 A4 Bb4 G4 C5 Bb4 A4 F4 F4 F4"
      ] }
    ]
  },
  /* Semaine 6 */ {
    luth: [
      { fr: "Antonio Vivaldi, Concerto pour luth RV 93, Largo", en: "Antonio Vivaldi, Lute Concerto RV 93, Largo", temps: 900, voix: [
        "F#4:2 A4:0.5 -:0.875 B4:0.125 A4:0.375 G4:0.125 F#4:2 A4:0.5 -:1 A4:0.5 A4:0.375 F#4:0.125 E4:0.375 D4:0.125 F#4:1 G4:0.5 G4 G4 G4 - F#4:0.25 -:0.5 E4:0.25 F#4 E4 F#4:0.5 F#4 F#4 F#4 - E4:0.25 -:0.5 D4:0.25 E4 D4 E4:0.5 E4 E4 E4:0.25 D4 E4:6 E4:1 E4:0.25 -:0.75 E4:1 E4 E4:2",
        "D4:2 E4 -:0.375 A4:0.125 -:0.375 F#4:0.125 A4:0.375 F#4:0.125 E4:0.375 D4:0.125 E4:2 F#4:1 A4 B4:4 A4 G#4:2 - A4:1 - A4 A4 A4 - A4 G#4 A4:2",
        "A3:1 A3 A3 A3 A3 A3 A3 A3 A3 A3 B3 F#4 E4:4 A3:1 A3 G#3 G#3 A3:2 A3:0.5 B3:0.25 A3 A3:0.5 B3:0.25 A3 A3:0.5 A3 A3 A3 A3:1 -:0.75 B3:0.25 A3:0.5 A3 B3:1 A3:2",
        "F#3:1 F#3 E3 E3 F#3 F#3 E3 E3 F#3 -:3 B3:1 B3 A3 A3 B3:0.5 B3 B3 B3 -:2.5 B3:0.25 A3 A3:0.5 B3:0.25 A3 - C#4 -:0.5 E4:1 E4 E4 -:0.75 F#4:0.25 -:1.25 E4:0.25 -:3.5",
        "-:0.375 F#4:0.125 G4:0.375 A4:0.125 -:0.375 F#4:0.125 A4:0.375 F#4:0.125 -:0.5 A3 - A3 -:1.5 D4:0.5 C#4:2 D4:1 D4:0.5 E4:0.375 D4:0.125 F#4:2 -:0.25 E4 - E4 E4:1 E4 E4 -:0.25 D4 - D4 D4:1 D4 D4 C#4:6 C#4:1 -:0.25 D4 -:1.25 C#4:0.25 E3:0.5 E3 -:2",
        "-:0.5 D4 D4:1 C#4:2 D4 -:0.5 A3 - A3 -:3 B3:1 C#4:0.5 C#4 C#4 C#4 -:2 D4:4 -:0.25 C#4 A3:0.5 -:0.25 C#4 A3:0.5 - A3 -:0.25 C#4 A3:0.5 -:0.25 B4 A4 B4 - B4 A4 B4 -:0.5 G#4:0.25 -:1.75 A4:0.25 -:0.75 G#4:0.5 -:2",
        "-:1.5 D4:0.5 -:0.375 C#4:0.125 D4:0.375 E4:0.125 C#4:1 -:0.5 D4 D4:1 - C#4 -:0.5 D4 -:0.375 F#4:0.125 D4:0.5 -:0.25 A4 B4 B4 B4 A4 B4 B4 B4 -:0.75 B4:0.25 -:1 G4:0.25 A4 A4 A4 G4 A4 A4 A4 -:0.75 A4:0.25 -:1 A4:0.25 B4 A4 G#4 F#4 -:1.5 E4:1 C#4:2 C#4:1 C#4 -:1.5 C#4:0.25 - C#4:1 - C#4:2"
      ] },
      { fr: "Antonio Vivaldi, Concerto pour luth RV 93, Allegro", en: "Antonio Vivaldi, Lute Concerto RV 93, Allegro", temps: 560, voix: [
        "A4:0.125 E4 D4:0.75 F#4:0.125 G4 F#4:0.75 A4:0.5 -:1.5 A4:0.125 E4 D4:0.75 F#4:0.125 G4 F#4:0.75 A4:0.5 -:1.5 A4:0.125 G4 F#4:0.75 A4:0.125 G4 F#4:0.75 E4:1 - A4:0.125 G4 F#4:0.75 A4:0.125 G4 F#4:0.75 D4:0.125 C#4 B3:0.75 D4:0.125 C#4 B3:0.75 G4:0.125 F#4 E4:0.75 G4:0.125 F#4 E4:0.75 C#4:0.125 B3 A3:0.75 C#4:0.125 B3 A3:0.75 F#4:1 -:0.5 F4 F4 E4 E4 F4:0.25 G4 F4:0.5 D4 D4 F4 F4 E4 E4 F4:0.25 G4 F4:0.5 D4 D4 D4 Eb4 Eb4 E4 E4 F4 F4 F#4 F#4 G4 G4 G#4 G#4 A4 - A4 - A4 -:1 G4:0.5 F#4:0.25 G4 A4 D4 E4 F#4 G4 C#4 D4 E4 F#4 F#4 E4 F#4 G4 C#4 D4:1",
        "F#4:0.125 G4 F#4:0.75 A4:0.125 E4 D4:0.75 E4:0.5 A3 A3 A3 F#4:0.125 G4 F#4:0.75 A4:0.125 E4 D4:0.75 E4:0.5 A3 A3 A3 -:2 A3:1 -:2 F#3:0.5 - B3 G3 B3 G3 -:1 E3:0.5 - A3 - A3 -:3 A2:0.5 A2 A2 D3 D3 D3 D3 D3 A2 A2 A2 D3 D3 D3 D3 C3 C3 Bb2 Bb2 A2 A2 D3 C3 Bb2 Bb2 E3 D3 C#3 D3 C#3 B2 A2 B2 C#3 A2 D3 D3 A2 A2 D3 D3 A2 A2 D3:1",
        "D3:0.5 D3 D3 D3 C#3 C#3 C#3 C#3 D3 D3 D3 D3 C#3 C#3 C#3 C#3 D3 D3 D3:0.25 E3 F#3 G3 -:2 F#3:0.5 D3 - D3 -:2 E3:0.5 C#3 - C#3 - A2 - A2 D3:1 -:0.5 D3 D3 C#3 C#3 G3 F3 F3 F3 F3 - E3 E3 G3 F3 F3 F3 F3 G3 G3 G3 G3 A3 A3 A3 A3 Bb3 D4 D4 E4 E4 F#4 E4 D4 C#4 D4 E4 C#4 D4:0.25 E4 F#4 F#4 C#4 D4 E4 E4 F#4 G4 A4 D4 C#4 D4 E4 E4 -:1"
      ] },
      { fr: "Londonderry Air (Danny Boy)", en: "Londonderry Air (Danny Boy)", temps: 560, voix: [
        "F#4:0.5 G4 A4 B4:1.5 A4:0.5 B4 E5 D5 B4 A4 G4 G3:1 C4 E4 - G3 B3 D4 - F#3 A3 D4 - G3 B3 D4 - E4:1.5 F#4:0.5 G4 A4 B4:1.5 C5:0.5 B4 A4 G4 A4 G4:4",
        "-:1.5 G2:4 C3 G2 D3 G2 C3 G2:2 -:1 F#3 - G3 B3 D4",
        "-:2.5 G3:1 B3 D4 - E4:1.5 G4:0.5 B4 C5 D5:1.5 E5:0.5 D5 B4 G4 B4 A4:2.5 F#4:0.5 G4 A4 B4:1.5 A4:0.5 B4 E5 D5 B4 A4 G4 G3:1 C4 E4 - G3 D3:2 G2:4"
      ] }
    ],
    viole: [
      { fr: "Marin Marais, Le Basque (1717)", en: "Marin Marais, Le Basque (1717)", temps: 560, voix: [
        "F4:0.5 F4 C4 D4 Bb3 C4 A3 Bb3 G3 A3 F3 G3 E3 F3:1.5 F4:0.5 F4 C4 D4 C4:0.25 Bb3 C4:0.5 Bb3:0.25 A3 Bb3:0.5 A3:0.25 G3 A3:0.5 G3:0.25 F3 C3:0.5 E3 F3:1.5 F4:0.5 C4 D4 Bb3 C4 A3 Bb3 G3 A3 F3 G3 E3 F3:1.5 F4:0.5 F4 C4 D4 C4:0.25 Bb3 C4:0.5 Bb3:0.25 A3 Bb3:0.5 A3:0.25 G3 A3:0.5 G3:0.25 F3 C3:0.5 E3 F3:1.5"
      ] },
      { fr: "Anonyme, variations sur la Folia", en: "Anonymous, variations on La Folia", temps: 440, voix: [
        "D3:0.5 E3:0.75 F#3:0.25 G3:0.75 F#3:0.25 G3:0.75 Bb3:0.25 A3:0.75 G3:0.25 F#3:0.75 E3:0.25 F#3:0.75 D3:0.25 E3:0.75 F#3:0.25 G3:0.75 F#3:0.25 G3:0.75 Bb3:0.25 A3:0.75 G3:0.25 A3:0.75 G3:0.25 A3:0.75 F3:0.25 G3:0.75 A3:0.25 Bb3:0.75 A3:0.25 Bb3:0.75 D4:0.25 C4:0.75 Bb3:0.25 A3:0.75 G3:0.25 A3:0.75 C4:0.25 Bb3:0.75 A3:0.25 G3:0.75 F#3:0.25 G3:0.75 Bb3:0.25 A3:0.75 G3:0.25 F#3:0.75 E3:0.25 F#3:0.75 D3:0.25 E3:0.75 F#3:0.25 G3:0.75 F#3:0.25 G3:0.75 Bb3:0.25 A3:0.75 G3:0.25 F#3:0.75 E3:0.25 F#3:0.75 D3:0.25 E3:0.75 F#3:0.25 G3:0.75 F#3:0.25 G3:0.75 Bb3:0.25 A3:0.75 G3:0.25 A3:0.75 G3:0.25 A3:0.75 F3:0.25 G3:0.75 A3:0.25 Bb3:0.75 A3:0.25 Bb3:0.75 D4:0.25 C4:0.75 Bb3:0.25 C4:0.75 Eb4:0.25 D4:0.5 C4 Bb3 A3 Bb3 A3:0.25 G3 Bb3:1 A3 G3:1.5"
      ] },
      { fr: "Korobeïniki, chanson russe", en: "Korobeiniki, Russian song", temps: 430, voix: [
        "A3:1 E3:0.5 F3 G3:1 F3:0.5 E3 D3:1 D3:0.5 F3 A3:1 G3:0.5 F3 E3:1.5 F3:0.5 G3:1 A3 F3 D3 D3:2 -:0.5 G3:1 Bb3:0.5 D4:1 C4:0.5 Bb3 A3:1.5 F3:0.5 A3:1 G3:0.5 F3 E3:1 E3:0.5 F3 G3:1 A3 F3 D3 D3:2"
      ] }
    ],
    clavecin: [
      { fr: "Christian Petzold, Menuet en sol (Petit livre d’Anna Magdalena Bach)", en: "Christian Petzold, Minuet in G (Notebook for Anna Magdalena Bach)", temps: 430, voix: [
        "D5:1 G4:0.5 A4 B4 C5 D5:1 -:2 E5:1 C5:0.5 D5 E5 F#5 G5:1 -:14 D5:1 -:2 D5:1 -:2 E5:1 C5:0.5 D5 E5 F#5 G5:1 -:14",
        "D4:2 - G4:1 G4 -:4 G4:1 G4 C5 D5:0.5 C5 B4 A4 B4:1 C5:0.5 B4 A4 G4 F#4:1 G4:0.5 A4 B4 G4:0.375 B4:0.125 A4:3 -:1 G4:0.5 A4 B4 C5 -:1 G4 G4 -:4 G4:1 G4 C5 D5:0.5 C5 B4 A4 B4:1 C5:0.5 B4 A4 G4 A4:1 B4:0.5 A4 G4 F#4 G4:3",
        "B3:2 A3:1 B3:3 C4 B3 A3 - D4:1 B3 - D4 -:0.5 C4 B3 A3 B3:2 A3:1 G3 B3 G3 C4:3 B3:1 C4:0.5 B3 A3 G3 A3:2 F#3:1 G3:2 B3:1 C4 D4 -:4",
        "G3:2 -:13 G3:3 -:2 G3:1 - D3:0.5 -:21.5 D3:1 G3:2 G2:1"
      ] },
      { fr: "Musette en ré (Petit livre d’Anna Magdalena Bach)", en: "Musette in D (Notebook for Anna Magdalena Bach)", temps: 560, voix: [
        "A5:1 G5:0.25 F#5 E5 D5 A5:1 G5:0.25 F#5 E5 D5 F#4 G4 A4 - G4 - F#4 - E4 - A4 - F#4 - D4 - A5:1 G5:0.25 F#5 E5 D5 A5:1 G5:0.25 F#5 E5 D5 F#4 G4 A4 - G4 - F#4 - E4 - A4 - D3:1 -:0.5 D3:0.25 -:0.75 D3:0.25 -:0.75 D3:0.25 -:0.75 D3:0.25 - F#3 G3 A3 - G3 - F#3 - E3 - A3 - F#3 - D3",
        "D2:0.25 - D3 - D2 - D3 - D2 - D3 - D2 - D3 - F#3 G3 A3 - G3 - F#3 - E3 - A3 - F#3 - D3 - D2 - D3 - D2 - D3 - D2 - D3 - D2 - D3 - F#3 G3 A3 - G3 - F#3 - E3 - A3 - D4:1 A5 G5:0.25 F#5 E5 D5 A5:1 G5:0.25 F#5 E5 D5 F#4 G4 A4 - G4 - F#4 - E4 - A4 - F#4 - D4",
        "-:15 A2:1 D2:0.25 -:0.75 D2:0.25 -:0.75 D2:0.25 -:0.75 D2:0.25 -:4.5"
      ] },
      { fr: "Erik Satie, Gymnopédie n° 1", en: "Erik Satie, Gymnopédie No. 1", temps: 680, voix: [
        "G3:3 -:1 A2:2 -:1 B2:2 D3:3 G3 -:1 A2:2 -:1 B2:2 D3:3 G3 -:1 A2:2 -:1 B2:2 D3:3",
        "-:1 F#4:2 -:1 F#4:2 -:1 F#4:2 -:1 F#4:2 -:1 F#5 A5 G5 F#5 C#5 B4 C#5 D5 - A2:2 -:1 B2:2 D3:3 G3 -:1 A2:2",
        "-:1 D4:2 -:1 C#4:2 -:1 D4:2 -:1 C#4:2 -:1 F#4:2 -:1 F#4:2 -:1 F#4:2 A4:3 -:1 F#4:2 -:1 F#4:2 -:1 F#4:2 -:1 F#4:2",
        "-:1 B2:2 D3:3 G3 -:1 A2:2 -:1 D4:2 -:1 C#4:2 -:1 D4:2 -:1 F#4:2 F#4:12",
        "-:13 B2:2 D3:3 G3 -:1 C#4:2 -:1 D4:2 -:1 C#4:2 -:1 D4:2 -:1 C#4:2"
      ] }
    ],
    flute: [
      { fr: "Georg Friedrich Haendel, Larghetto HWV 330", en: "George Frideric Handel, Larghetto HWV 330", temps: 560, voix: [
        "F#4:2 Eb4:1 B3:3 G#4:1 C#4 Eb4:0.5 E4 Eb4:3 Eb5 G#4 E5:2 C#5:1 Bb4:2 B4:1 C#5 Eb5 B4 G#4 F4 F#4 B4 G#4:1.5 F#4:0.5 F#4:3"
      ] },
      { fr: "Georg Friedrich Haendel, Verdi prati (Alcina)", en: "George Frideric Handel, Verdi prati (Alcina)", temps: 430, voix: [
        "A4:3 Bb4:1 A4:2 G4 F4:4 Bb4:2 A4:4 G4:1 F4 G4:4 A4:3 Bb4:1 A4 Bb4 G4:2 F4:4 G4:0.5 A4 Bb4:1 G4:4 F4:6"
      ] },
      { fr: "Antonín Dvořák, Humoresque", en: "Antonín Dvořák, Humoresque", temps: 760, voix: [
        "G3:0.5 -:0.25 A3 G3:0.5 -:0.25 A3 B3:0.5 -:0.25 D4 E4:0.5 -:0.25 D4 G4:0.5 -:0.25 F#4 A4:0.5 -:0.25 G4 F#4:0.5 -:0.25 A4 G4:0.5 -:0.25 E4 D4:0.5 -:0.25 D4 E4:0.5 -:0.25 D4 G4:0.5 -:0.25 E4 D4:0.5 -:0.25 B3 A3:4 G3:0.5 -:0.25 A3 G3:0.5 -:0.25 A3 B3:0.5 -:0.25 D4 E4:0.5 -:0.25 D4 G4:0.5 -:0.25 F#4 A4:0.5 -:0.25 G4 F#4:0.5 -:0.25 A4 G4:0.5 -:0.25 E4 D4:0.5 -:0.25 D4 G4:0.5 -:0.25 G3 A3:1 D4 G3:3"
      ] }
    ],
    orgue: [
      { fr: "Jean-Sébastien Bach, Petite fugue en sol mineur BWV 578", en: "Johann Sebastian Bach, Little Fugue in G minor BWV 578", temps: 600, voix: [
        "D5:1 A5 F5:1.5 E5:0.5 D5 F5 E5 D5 C#5 E5 A4:1 D5:0.5 A4 E5 A4 F5 E5:0.25 D5 E5:0.5 A4 D5 A4:0.25 D5 E5:0.5 A4:0.25 E5 F5:0.5 E5:0.25 D5 E5 A4 A5 G5 F5 E5 D5 F5 E5 D5 C#5 E5 D5 A4 D5 E5 F4 G4 A4 B4 C5 B4 A4 C5 E5:1 A4:0.5 E4 A4 - A4 - B4 A4 G#4 B4 E4:1 A4:0.5 E4 G#4:0.25 E5 D5 E5 C5:0.5 D5:0.25 E5 G#4 E5 D5 E5 C5 A4 G#4 A4 D5 A4 G#4 B4 E5 A4 G#4 A4 B4 A4 E5 D5 C5 B4 C5:0.5 B4:0.25 A4 B4:0.5 A4:0.25 E4 A4 B4 C5 D5 E5 F#5 G5 F5 G5 A5 G5 - Bb4:0.5 A4 D5 - D5:0.25 F5 E5:0.5 D5 C#5 D5:0.25 E5 D5:1 E4:0.25 -:0.75 F4:2",
        "-:20 A4:1 B4:0.25 A4 G#4 B4 C5:1.5 B4:0.5 C5:0.25 D5 C5 D5 D5:0.75 C5:0.125 D5 E5:0.25 D5 E5 F5 E5 D5 C5 B4 C5 E5 D5 E5 B4:0.5 E4 A4:0.25 E5 B4 A4 B4:0.5 E4 A4 E4:0.25 - B4:0.5 E4:0.25 A4 C5:0.5 B4:0.25 - D5 E4 G#4 A4 E4:0.5 A4:0.25 C5 D4:0.5 G#4:0.25 B4 C4:0.5 E4 A4 C5 Bb4 E5 -:0.25 F5 E5 G5 F5 E5 F5 G5 F5 E5 A4:0.5 G4:0.25 F4 G4 A4 G4 E5 A4:0.5 F4:0.25 D5 C#5 D5 - C#5 B4 C#5 D5:2",
        "-:46 D3:1 A3 D3:2"
      ] },
      { fr: "Petite fugue BWV 553, attribuée à Bach", en: "Little Fugue BWV 553, attributed to Bach", temps: 620, voix: [
        "G4:0.5 G4 G4 B4:1 -:0.5 A4 G4 G4 G4 F#4:0.25 G4 A4:1 -:0.5 G4 F#4 F#4 F#4 E4:0.25 F#4 G4 A4 G4 A4 B4:1.5 C4:0.5 C4 B3:0.25 C4 D4:1 -:0.5 C4 B3 D4 G4 F#4:0.25 G4 E4 F#4 E4 F#4 G4:2 F#4:1 G4:0.5 B4:0.25 A4 G4 B4 A4 G4 F#4 G4 F#4 G4 A4:1 B4:2 A3:1 -:0.5 G3 F#3 F#3 F#3 F#3 G3:0.25 A3 G3 A3 B3:1.5 C3:0.5 C3 B2:0.25 C3 D3:1 -:0.5 C3 B2 D3 G3 F#3:0.25 G3 G3 A3 E3 F#3 G3:1 A3:0.25 B3 A3 B3 C4:1 B3:0.25 C#4 B3 C#4 D4:1.5 E4:0.25 D4 C#4:0.75 D4:0.25 F#4:2",
        "-:8 D4:0.5 D4 D4 E4:1 -:0.5 D4 C4 E4 A4 G4:0.25 A4 F#4 G4 F#4 G4 A4:1.5 B3:0.5 B3 A3:0.25 B3 C4:0.5 G3:0.25 A3 B3 E4 D4 E4 C4:0.5 B3:0.25 A3 D4:0.5 C4 B3 D4:0.25 C4 B3 D4 C4 B3 D4 E4 D4 E4 F#4:1.5 G3:0.5 G3 F#3:0.25 G3 C#4 D4 E4 F#4 G4:1 A4:2 G4:1.5 F4:0.5 E4:1 E4 F#4:1.5 E4:0.5 D4:1 D4 E4 -:4 D3:1 E3:2 A3",
        "-:22 G3:0.5 G3 G3 B3:1 -:0.5 A3 G3 B3 E4 D4:0.25 E4 E4 F#4 C#4 D4 E4:1.5 F#4:0.25 E4 D4 E4 D4 C4 B3 C4 B3 C4 D4:1 - A3:0.5 G3:0.25 A3 A3 B3 A3 B3 C4:1 -:2 C3:1 B2:0.5 C3 D3:1 C3:0.5 D3 E3:1 F#3:0.5 G3:0.25 A3 A3:1 -:0.5 G3 D4:2",
        "-:30 D3:0.5 D3 D3 E3:1 -:0.5 D3 C3 E3 -:1 F#3:0.25 G3 F#3 G3 A3:1.5 B2:0.5 B2 A2:0.25 B2 E3 F#3 G3 A3 B3:1 F#3:0.25 G3 F#3 G3 A3:1 G3:0.25 A3 G3:0.5 A3 B3:0.25 F#3 A2:2 D2"
      ] },
      { fr: "Choral de saint Antoine (Haydn, Brahms)", en: "St Anthony Chorale (Haydn, Brahms)", temps: 640, voix: [
        "E5:0.75 F5:0.25 E5:0.5 E5 F5:1 E5 D5 C5 D5:0.75 E5:0.25 F5 D5 E5 C5 E5:1 D5:0.25 B3 C4 D4 C4:0.75 F4:0.25 G4:0.5 G4 A4:1 G4 B4:0.5 E4 E4:1 A4 C5:0.5 B4 D5:1 C5 E5:0.75 F5:0.25 E5:0.5 E5 F5:1 E5 D5 C5 D5:0.75 E5:0.25 F5 D5 E5 C5 E5:1 D5:0.25 B3 C4 D4 C4:0.75 F4:0.25 G4:0.5 G4 A4:1 G4 B4:0.5 E4 E4:1 A4 C5:0.5 B4 D5:1 C5",
        "G4:0.75 A4:0.25 G4:0.5 G4 A4:1 G4 B4:0.5 E4 E4:1 A4:1.5 A4:0.5 C5:1 B4:0.25 B4 C5 D5 E5:0.75 F5:0.25 E5:0.5 E5 F5:1 E5 D5 C5 D5:0.75 E5:0.25 C4:0.5 D4 F4:1 E4 G4:0.75 A4:0.25 G4:0.5 G4 A4:1 G4 B4:0.5 E4 E4:1 A4:1.5 A4:0.5 C5:1 B4:0.25 B4 C5 D5 E5:0.75 F5:0.25 E5:0.5 E5 F5:1 E5 D5 C5 D5:0.75 E5:0.25 C4:0.5 D4 F4:1 E4",
        "E4:0.75 F4:0.25 E4:0.5 E4 F4:1 E4 D4 C4 D4:1.5 D4:0.5 E4:1 D4:0.25 G4 A4 B4 G4:0.75 A4:0.25 E4:0.5 E4 C4:2 D4:1 C4 D4:0.75 E4:0.25 E4:0.5 B3 G3:1 G3 E4:0.75 F4:0.25 E4:0.5 E4 F4:1 E4 D4 C4 D4:1.5 D4:0.5 E4:1 D4:0.25 G4 A4 B4 G4:0.75 A4:0.25 E4:0.5 E4 C4:2 D4:1 C4 D4:0.75 E4:0.25 E4:0.5 B3 G3:1 G3",
        "C3:2 F3:1 C3 G2:0.5 G#2 A2 G2 F2:1 -:0.5 F#2 G2 G2 G2 - C3:2 F3:1 C3 G2:0.5 G#2 A2 G2 F2:1 G2:0.5 G2 C3 G2 C3:1 C3:2 F3:1 C3 G2:0.5 G#2 A2 G2 F2:1 -:0.5 F#2 G2 G2 G2 - C3:2 F3:1 C3 G2:0.5 G#2 A2 G2 F2:1 G2:0.5 G2 C3 G2 C3:1"
      ] }
    ],
    vielle: [
      { fr: "La Forlana, danse vénitienne", en: "La Forlana, Venetian dance", temps: 330, voix: [
        "C5:1 C5:1.5 Bb4:0.5 A4:1 G4:2 F4:1 F4:2 F4:1 F4:2 C5:1 C5:1.5 Bb4:0.5 A4:1 G4:2 F4:1 F4:2 F4:1 F4:2 C5:1 F4:2 F4:1 F4:1.5 G4:0.5 A4:1 G4:2 C4:1 C4:2 C5:1 F4:2 F4:1 F4:1.5 G4:0.5 A4:1 G4:2 C4:1 C4:2 C4:1 D4:1.5 E4:0.5 F4:1 F4:1.5 G4:0.5 E4:1 F4:2 F4:1 F4:2 C4:1 D4:1.5 E4:0.5 F4:1 F4:1.5 G4:0.5 E4:1 F4:2 F4:1 F4:2"
      ] },
      { fr: "Thoinot Arbeau, Belle qui tiens ma vie (1589)", en: "Thoinot Arbeau, Belle qui tiens ma vie (1589)", temps: 320, voix: [
        "F4:4 F4:2 E4 F4 G4 G#4:4 G#4:2 C5 Bb4 G#4 G#4 G4 G#4:4 F4 F4:2 E4 F4 G4 G#4:4 G#4:2 C5 Bb4 G#4 G#4 G4 G#4:4 G#4 G4:2 G4 F4 F4 E4:4 C4 D4:1 E4 F4:2 F4 E4 F4:4"
      ] },
      { fr: "Auld Lang Syne (Ce n’est qu’un au revoir)", en: "Auld Lang Syne", temps: 500, voix: [
        "C4:1 F4:1.5 F4:0.5 F4:1 A4 G4:1.5 F4:0.5 G4:1 A4 F4:1.5 F4:0.5 A4:1 C5 D5:3 D5:1 C5:1.5 A4:0.5 A4:1 F4 G4:1.5 F4:0.5 G4:1 A4 F4:1.5 D4:0.5 D4:1 C4 F4:3"
      ] }
    ]
  },
  /* Semaine 7 */ {
    luth: [
      { fr: "Gaspar Sanz, Folias (1674)", en: "Gaspar Sanz, Folias (1674)", temps: 480, voix: [
        "F4:1 E4 D4 C#4:1.5 B3:0.5 C#4:1 D4 E4 F4 E4:1.5 D4:0.5 C4:1 F4:3 E4:1.5 D4:0.5 C4:1 D4:3 C#4:1.5 B3:0.5 A3:1 F4 E4 D4 C#4:1.5 B3:0.5 C#4:1 F4 E4 F4 E4:1.5 D4:0.5 C4:1 F4:3 E4:1.5 D4:0.5 E4:1 F4 E4 C#4 F4 A4:0.5 G4 F4 E4 D4:3",
        "D3:3 A2 D3 C3 F3:1 G3 A3 C3:3 D3:1 C3 Bb2 A2:3 D3 A2 D3 C3 F3:1 G3 A3 C3:3 D3:1 A2:2 D3:1 -:2 A3:3",
        "-:48 D3:3"
      ] },
      { fr: "William Byrd, The Earl of Salisbury, pavane", en: "William Byrd, The Earl of Salisbury, pavan", temps: 760, voix: [
        "E4:1 A4:2 C5:1 B4:3 E4:1 F#4:0.75 G4:0.25 A4:2 G#4:1 A4:3 -:4",
        "A3:1.5 A3:0.5 E3:1 A3:2 G#3:0.5 F#3 G#3 A3 B3 C4 A3:2 B3 C#4:3 A3:1 A3:3",
        "A2:4 E3 D3:2 D3 E3:1.5 A3:0.5 E3:1 - E3:3",
        "-:9.5 C3:0.5 B2:2 A2:3 -:1 A2:3"
      ] },
      { fr: "Ludwig van Beethoven, Ode à la joie", en: "Ludwig van Beethoven, Ode to Joy", temps: 400, voix: [
        "A3:1 A3 Bb3 C4 C4 C4 C4 C4 -:2 F3:1 F3 A3:1.5 G3:0.5 G3:2 A3:1 A3 Bb3 C4 C4 C4 C4 C4 -:2 F3:1 F3 G3:1.5 F3:0.5 F3:2 G3:1 G3 A3 F2 C3 C3:0.5 C3 F3:1 F3 G3 A3:0.5 Bb3 A3:1 G3 - G3 C4 A3:2 A3:1 Bb3 C4 C4 C4 C4 C4 -:2 F3:1 F3 G3:1.5 F3:0.5 F3:2",
        "F3:1 F3 G3 A3 A3 Bb3 A3 G3 F3 F3 G3 A3 C4:1.5 C4:0.5 C4:2 - F3:1 F3 - G3 F3 G3 F3 F3 G3 A3 C4:1.5 C4:0.5 -:2 C4:1 C4 -:2 C4:1 C4:0.5 C4 -:2 C4:1 C4:0.5 C4 C#3:1 C#3 D3 G2 C3 -:3 F3:1 F3 - G3 F3 G3 F3 F3 G3 A3 C4:1.5 C4:0.5 -:2",
        "-:2 F3:1 F3 - G3 F3 C3 A2 A2 C3 - F3:1.5 C3:0.5 C3:2 F3:1 F3 G3 A3 A3 Bb3 A3 C3 A2 A2 C3 - C3:1.5 A2:0.5 A2:2 C3:1 C3 F3 F3 G3 A3:0.5 Bb3 A3:1 F2 C3 C3 F3 F3 F3 -:2 F3 F3:1 G3 A3 A3 Bb3 A3 C3 A2 A2 C3 - C3:1.5 A2:0.5 A2:2"
      ] }
    ],
    viole: [
      { fr: "Jean-Sébastien Bach, Sonate pour viole BWV 1027", en: "Johann Sebastian Bach, Viola da Gamba Sonata BWV 1027", temps: 720, voix: [
        "D4:9.5 C4:1.5 B3 A3 D4:0.5 F#3 G3:1.75 B3:0.25 A3 C#4 D4 A3 F#3 B3 A3 G3 F#3 E3 F#3:0.5 D3 E3:0.25 F#3:0.125 G3 F#3:0.5 A3:0.25 G3 F#3 E3 F#3 D3 A3:0.5 B3:0.25 C#4 C#4:0.5 D4:0.25 C#4 B3 A3 D4:0.5 A3 A3:0.25 B3:0.125 C4 B3:0.5 C4:0.25 B3 A3 G3 A3:0.5 D4 F#3:0.25 G3:0.125 A3 G3:2"
      ] },
      { fr: "Jean-Sébastien Bach, Sonate pour viole BWV 1027, suite", en: "Johann Sebastian Bach, Viola da Gamba Sonata BWV 1027, continued", temps: 720, voix: [
        "G3:0.5 A3:0.25 G3 F#3 E3 F#3 E3 D3 E3 F#3 G3 A3 G3 B3 A3 G3 F#3 E3:0.5 - E4:0.75 D4:0.25 F#4 E4 D4 C#4 D4:0.5 E4 F#4:0.75 E4:0.25 D4 C#4 D4 B3 C#4:1.75 B3:0.25 D4 C#4 E4 Eb4 F4:1 E4:0.75 G4:0.25 F#4 D4 E4 C4 D4:1.25 C4:0.125 D4 C#4:0.25 B3 B3 Bb3 Bb3 B3 B3 C4 Bb3:0.75 B3:0.25 B3:1 -:0.5 F#4:0.25 E4 D4 C4 B3:0.5 -:1 B3:0.25 A3 G3 F#3 E3:0.5 -:2 E4:0.25 D4 C#4 B3 A3:0.5 -:1 A3:0.25 G3"
      ] },
      { fr: "Antonín Dvořák, Symphonie du Nouveau Monde, Largo", en: "Antonín Dvořák, New World Symphony, Largo", temps: 850, voix: [
        "E4:0.75 G4:0.25 G4:1 E4:0.75 D4:0.25 C4:1 D4:0.75 E4:0.25 G4:0.75 E4:0.25 D4:2 E4:0.75 G4:0.25 G4:1 E4:0.75 D4:0.25 C4:1 D4:0.5 E4 D4:0.75 C4:0.25 C4:2 E4:0.75 G4:0.25 G4:1 E4:0.75 D4:0.25 C4:1 D4:0.75 E4:0.25 G4:0.75 E4:0.25 D4:2 - C4:0.75 D4:0.25 E4:1 F4:1.5 C4:0.5 C4:2"
      ] }
    ],
    clavecin: [
      { fr: "Louis-Claude Daquin, Le Coucou (1735)", en: "Louis-Claude Daquin, Le Coucou (1735)", temps: 560, voix: [
        "D3:1 -:0.5 F4 D4:1 -:0.5 F4 D4:1 -:0.5 F4 D4 E4 F4 G4 F4:1 -:0.25 A4 Bb4 A4 G4 G4 A4 G4 E5 - C#4:0.5 D4:1 -:0.25 F4 G4 F4 E4 E4 F4 E4 C5 - A3:0.5 Bb3:1 -:0.25 D4 E4 D4 C#4:0.5 D4 E4:0.125 D4 E4:0.25 F4:0.5 F4:0.125 E4 F4 E4:1.625 -:0.25 A4 Bb4 A4 D5 A4 Bb4 A4 F5 A4 Bb4 A4 D5 A4 Bb4 A4 F5 A4 Bb4 A4 D5 A4 Bb4 A4 F5:0.5 E5 D5:0.125 E5 D5:0.25 C#5:0.5 D5:0.25 A4 Bb4 A4 F5 - D4:0.5 E4:1 -:0.25 G4 A4 G4 F4 F4 G4 F4 D5 - Bb3:0.5 C4:1 -:0.25 E4 F4 E4 D4 D4 E4 D4 Bb4 - G3:0.5 A3 A2 A3 G3 F3 G3 A3 A2 A3:1.5",
        "-:0.25 A4 Bb4 A4 D5 A4 Bb4 A4 F5 A4 Bb4 A4 D5 A4 Bb4 A4 F5 A4 Bb4 A4 D5 A4 Bb4 A4 F5:0.5 E5 D5:0.125 E5 D5:0.25 C#5:0.5 D5:0.25 A4 Bb4 A4 F5 - D4:0.5 E4:1 -:0.25 G4 A4 G4 F4 F4 G4 F4 D5 - Bb3:0.5 C4:1 -:0.25 E4 F4 E4 D4 D4 E4 D4 Bb4 - G3:0.5 A3 F3 E3 D3 A3:0.25 E3 F3 G3 A3 G3 F3 E3 D3:1 -:0.5 F4 D4:1 -:0.5 F4 D4:1 -:0.5 F4 D4 E4 F4 G4 F4:1 -:0.25 A4 Bb4 A4 G4 G4 A4 G4 E5 - C#4:0.5 D4:1 -:0.25 F4 G4 F4 E4 E4 F4 E4 C5 - A3:0.5 Bb3:1 -:0.25 D4 E4 D4 C#4 D4 C#4 D4 E4 F4 G4 E4 A4:0.5 G4:0.25 F4 -:0.4167 E4:0.4583 D4:0.125 D4:1.5",
        "-:44 F3:1.5",
        "-:44 D3:0.25 A2 G2 A2 F2 A2"
      ] },
      { fr: "Jean-Sébastien Bach, Allemande BWV 816", en: "Johann Sebastian Bach, Allemande BWV 816", temps: 740, voix: [
        "B4:0.25 B4:0.75 C5:0.25 C5:0.75 B4:0.125 C5 D5:1.25 D5:0.25 F#5 G5 E5 G5 D5 G5 C5 B4 C5 A5 G3:1.25 F#3:0.25 E3 D3 C#3:1.5 C#3:0.5 D3:1.5 C3:0.5 B2:1 A2 G3:0.25 G2 B2 D3 G3:0.5 A3:0.25 B3 C4:0.5 G3 A3 B3 -:0.25 B3 G3 B3 E3:0.5 G3 A3:1.5 F#3:0.5 D3 E3 F#3 D3 G3:2.5 E3:0.5 A2 C#3 D3 G2 A2:0.75 F#4:2",
        "-:0.25 G3 B3 D4 G4:0.5 G4:0.25 F#4 E4 - D4 F#4 G4 B4:1 G4:1.5 F#4:0.5 C5:0.25 B4 A4 G4 B4:1.25 E5:0.25 E4:0.5 A4:1 G4:0.25 F#4 F#4:0.5 A4:1 D4:0.5 -:1 F#4:0.5 G4:1 -:1.5 E4:1 Eb4:0.5 E4:1 -:2 A4:0.25 G5 F#5 E5 F#5 A5 E5 A5 D5 C5 B4 A4 B4 D5 C5:0.5 B4 A4 G4:1.5 A4:0.25 G5 F#5 E5 F#5 D5 C#5:0.75 D5:2",
        "-:1.25 A3:1 B3:1.5 B3:0.5 C4 B3 A3:1 G4:0.5 B3 D4 G4 - A4:0.25 E5 G4 F#4 G4 E5 -:0.5 E4:0.25 D4 E4 F#4 G4 F#4 G4 A4 G4 A4 A4:0.75 G4:0.125 A4 B4:1.25 B4:0.25 E5 Eb5 E5 F#5 E5 F#5 F#5:0.75 E5:0.125 F#5 G5:1.25 F#5:0.25 E5 D5 C#5 E5 B4 E5 C#5:1 D5:2.5 A4:0.25 D5 G4 D5 F#4 D5 E4 D5 C#5 B4 C#5 E5 E4:0.5 D4:0.75 E4:0.25 F#4:0.5 G4:0.25 A4:2",
        "-:30 D3:2"
      ] },
      { fr: "Jacques Offenbach, le cancan d’Orphée aux Enfers (1858)", en: "Jacques Offenbach, Can-can from Orpheus in the Underworld (1858)", temps: 360, voix: [
        "C5:2 D5:0.5 F5 E5 D5 G5:1 G5 G5:0.5 A5 E5 F5 D5:1 D5 D5:0.5 F5 E5 D5 C5 C6 B5 A5 G5 F5 E5 D5 C5:2 D5:0.5 F5 E5 D5 G5:1 G5 G5:0.5 A5 E5 F5 D5:1 D5 D5:0.5 F5 E5 D5 C5 C6 B5 A5 G5 F5 E5 D5 C5:1 C5 C5:2",
        "C3:1 E4 - F4 - E4 - E4 - F4 - F4 - E4 - F4 - E4 - F4 - E4 - E4 - F4 - F4 - E4 - F4 E4 F4 E4:2",
        "-:1 G3 G2 G3 C3 G3 C3 G3 G2 G3 G2 G3 C3 G3 G2 G3 C3 G3 G2 G3 C3 G3 C3 G3 G2 G3 G2 G3 C3 G3 G2 G3 G3 G3 G3:2",
        "-:32 C3:1 G2 C2:2"
      ] }
    ],
    flute: [
      { fr: "Antonio Vivaldi, Concerto RV 443, Largo", en: "Antonio Vivaldi, Concerto RV 443, Largo", temps: 860, voix: [
        "E4:0.75 G4:0.25 B4:0.5 E4:0.75 G4:0.25 B4:0.5 E4:1.75 G4:0.25 F#4 E4 F#4:0.125 G4 A4 B4 C5:0.25 E5 C5 B4 B4 A4 A4 C5 A4 G4 F#4 E4 Eb4:0.75 E4:0.25 F#4:0.125 G4 A4 B4 Eb4:0.75 E4:0.25 F#4:0.125 G4 A4 B4 G4:0.75 F#4:0.25 E4:0.5 E4:1 B4:0.5 E5:1 B4:0.5 G4:0.75 F#4:0.25 E4:0.5 Bb4:0.25 F#4 E4 F#4 G4 F#4 Bb4 F#4 E4 F#4 G4 F#4 F#4:0.6042 G4:0.1875 E4:0.1042 F#4 G4 A4:0.1875 C5:0.1042 D5 E5:0.75 D5:0.25 C#5:0.5 D5:0.75 C#5:0.25 B4:0.5 C#5:0.75 B4:0.25 Bb4:0.5 B4:3"
      ] },
      { fr: "Il pastor fido (1737), Allegro", en: "Il pastor fido (1737), Allegro", temps: 560, voix: [
        "A4:0.5 D5 D5 D5 D5:0.25 E5 C#5:0.5 C#5:0.25 B4 A4:0.5 A4 B4 B4 B4 B4 A4 A4:0.25 G4 F#4:0.5 F#4:0.25 G4 A4:0.5 A4 A4 A4 G4 F#4:0.25 G4 E4:0.5 F#4:0.25 G4 F#4:0.5 E4:0.25 D4 C#4:0.5 D4 E4 A3:1 A4:0.5 D5 D5 D5 D5:0.25 E5 C#5:0.5 C#5:0.25 B4 A4:0.5 A4 B4 B4 B4 B4 A4 A4:0.25 G4 F#4:0.5 F#4:0.25 G4 A4:0.5 A4 A4 A4 G4 F#4:0.25 G4 E4:0.5 F#4:0.25 G4 F#4:0.5 E4:0.25 D4 E4:0.5 C#4 D4:1.5"
      ] },
      { fr: "The Ash Grove, chanson galloise", en: "The Ash Grove, Welsh song", temps: 460, voix: [
        "B3:1 E4 G#4 B4:0.5 A4 G#4:1 E4 E4 F#4 A4:0.5 G#4 F#4 E4 Eb4:1 B3 B3 E4 G#4:0.5 F#4 E4 Eb4 C#4:1 A3 C#4 B3 E4 Eb4 E4:2 B3:1 E4 G#4 B4:0.5 A4 G#4:1 E4 E4 F#4 A4:0.5 G#4 A4 E5 Eb5 C#5 B4:1 B3 E4 A4:0.5 G#4 E4 Eb4 C#4:1 A3 C#4 Eb4:0.5 E4 F#4 G#4 F#4:1 E4:2"
      ] }
    ],
    orgue: [
      { fr: "Jeremiah Clarke, Marche du prince de Danemark", en: "Jeremiah Clarke, Prince of Denmark’s March", temps: 470, voix: [
        "F5:1.875 A5:0.125 G5:1.5 D5:0.25 E5 F5:1.5 F5:0.5 F5:1 G5 C5 E5 F5 G5:0.5 C5 E5:1 C5 C5 C5 F5:1.875 A5:0.125 G5:1.5 D5:0.25 E5 F5:1.5 G5:0.5 F5:1 G5 C5 D5 C5 Bb4 A4:3",
        "C5:2 E5:1.5 F5:0.25 G5 A5:1.5 Bb5:0.5 A5:1 E5 F5 G5 A5 E5:0.5 F5 G5:1 G4 G4 G4 C5:1.875 F5:0.125 E5:1.5 F5:0.25 G5 A5:1.5 Bb5:0.5 A5:1 E5 F5:0.5 G5 F5 G5:0.375 A5:0.125 G5:1.5 F5:0.5 F5:3",
        "A3:1 C3 G3 C4 C4 A3 C4:0.5 A3 C4 G3 A3:1 C3 F3 G3 G3:0.5 E3 G3 C4 E3 G3 C4 G3 A3:1 C3 G3 C4 C4 A3 C4:0.5 A3 C4 G3 A3:1 Bb3 G3 E3 F3 C3 F3"
      ] },
      { fr: "Henry Purcell, Rondeau d’Abdelazer (1695)", en: "Henry Purcell, Rondeau from Abdelazer (1695)", temps: 430, voix: [
        "D4:2 F4 A4 D5:1 E5:0.5 F5 G5 F5 E5 D5 C#5:2 A5:1 D5:0.5 F5 A5 F5 D5:1 Bb5:2 G5:1 C5:0.5 E5 G5 E5 C5:1 A5:2 F5:1 Bb4:0.5 D5 F5 D5 Bb4:1 G5:2 E5:1 A4:0.5 C#5 E5 C#5 A4:1 F5:2 E5:0.5 F5 E5 D5 C#5:1 F5 E5:0.5 F5 E5 D5 C#4:1 F4 E4 G4 F4",
        "A3:2 D4 E4 F4:1 G4:0.5 A4 Bb4:2 E4 D4 F4:1 A4 D5:2 C4 E4:1 G4 C5:2 Bb3 D4:1 F4 Bb4:2 C#3:4 D3:2 G2 A2 Bb2 A2:4 D3:1",
        "D2:2 D3 C3 Bb2 G2 A2 F2:4 G2:2 E2:4 F2:2 D2 D3 E3 A3 C#4:1 E4 A4:2 Bb4:1 G4 E4 A4 G4:2 A4:1 D5 C#5:0.5 D5 E5 D5 D5:1"
      ] },
      { fr: "Oh When the Saints", en: "Oh When the Saints", temps: 360, voix: [
        "D4:1 F#4 G4 A4:4 -:1 D4 F#4 G4 A4:4 -:1 D4 F#4 G4 A4:2 F#4 D4 F#4 E4:4 -:2 F#4:1 E4 D2:8 G2:4 D2 D2 A2 D3:5",
        "-:3 A3:8 A3 A3 C#4 D4:2 D4:1 D4 F#4:2 A4 A4:1 G4:3 -:2 F#4:1 G4 A4:2 F#4 E4 E4 D2:5",
        "-:3 F#3:8 F#3 F#3 A3 A3 B3:4 A3 A3 C#4 D4:5",
        "-:3 D3:8 D3 D3 E3 F#3 G3:4 F#3 F#3 A3 A3:5",
        "-:3 D2:8 D2 D2 A2 D3 D3:4 D3 D3 E3 F#3:5"
      ] }
    ],
    vielle: [
      { fr: "Claude Gervaise, La Vénissienne", en: "Claude Gervaise, La Vénissienne", temps: 360, voix: [
        "F4:1.5 E4:0.5 F4:1 G4 G#4 C5:1.5 Bb4:0.5 G#4:1 G4 Bb4 Bb4 G#4 G4:0.5 F4 G4 G#4 Bb4 G4 G#4 Bb4 G#4 G4 F4 E4 F4 G4 G#4 Bb4 C5:1 Bb4 G#4 G4:0.5 F4 E4:1.5 F4:0.5 E4 F4 D4 F4 E4:4 G#4:3 G#4:1 G#4 C5:2 G4:0.5 G#4 Bb4:3 Bb4:1 Bb4:2 Bb4:1 G#4:0.5 G4 F4:1 C5 Bb4:0.5 G#4 G4 F4 E4:1 F4:2 E4:1 F4:3"
      ] },
      { fr: "Michael Praetorius, Bransle gentil (1612)", en: "Michael Praetorius, Bransle gentil (1612)", temps: 430, voix: [
        "F4:0.5 G4 A4:1.5 A4:0.5 G4:1 F4 E4 C4:0.5 - G4:1.5 F4:0.5 E4:2 D4 C4:1.2708 -:1.7292 F4:0.5 G4 A4:1.5 A4:0.5 G4:1 F4 E4 C4:0.5 - G4:1.5 F4:0.5 E4:2 D4 C4:1.2708"
      ] },
      { fr: "Sur le pont d’Avignon", en: "Sur le pont d’Avignon", temps: 380, voix: [
        "F4:1 F4 F4:2 G4:1 G4 G4:2 A4:1 Bb4 C5 F4 E4 F4 G4 C4 F4 F4 F4:2 G4:1 G4 G4:2 A4:1 Bb4 C5 F4 G4 E4 F4:2"
      ] }
    ]
  },
  /* Semaine 8 */ {
    luth: [
      MORCEAUX.luth[0],
      MORCEAUX.luth[1],
      { fr: "Johannes Brahms, Berceuse", en: "Johannes Brahms, Lullaby", temps: 520, voix: [
        "B3:0.5 D4:1 B3 B3:0.5 B3:1 D4 B3 B3:0.5 D4 G4:1 F#4:1.5 E4:0.5 E4:1 D4 D3 G2 -:0.5 D3:1 B3:0.5 C4:1 A3 A3:0.5 E4:1 E4:0.5 D4:1 F#4 G4 D4 G3:0.5 G3 G4:2 E4:0.5 E4 D4:2 B3:0.5 B3 C4:1 D4 E4:0.7708 B3:0.2292 D4:2 -:0.5 G4:1 C4:0.5 E4:1.5 E4:0.5 D4:2 B3:0.5 B3 C4:0.625 -:0.375 B3:1 C4:0.5 - D4",
        "D3:1 G2 B3 D3 G2 - D3 G2 D4 D3 G2 A3 A3:0.5 B3 C4:1 A3 A3:0.5 E4:1 A3 A3 C4:0.5 F#4 C4:1 F#4 A4 G4 B3 F4 E4:0.5 G4:1.5 -:1 G3:0.5 B3:1.5 G3:0.5 A3 D3 F#3 E3 F#3 D3 B3:2 D3:1 G2 C4 C3 G2 - D3 F#3:0.5 - G3 E4 - F#4 G4",
        "-:0.5 B3 D4:1.5 -:1 D4 G3 D3 - G4 G4 G4 F#4 F#4 - A3 A3 C4 C4 -:0.5 D3:1 G2 - D3 G2 - D3 G2 C4 C3 G2 - D3 F#3:0.5 F#3 A3 - A3 B2 G2:1 B3 -:0.5 F4:1 E4:0.5 G4:1.5 -:1 G3:0.5 B3:1.5 G3:0.5 A3 D4 D4:1 A3 B3:0.5",
        "-:1.5 G3:1 D3 B3 B3 - B3 B4 B4 B4 C5 C4 D4 C4 -:0.5 D3:1 G2 -:0.5 D3:1 - A3 C4 C4 B3 D4 G4 C4:0.5 E4:1.5 C4:0.5 B3 B3 D4:1.5 -:0.5 G2:1 -:0.5 C3 D3:1 G3:2 G3:0.5 G3 G4:2 E4:0.5 C4 B3 B3 D4:1.5 -:0.5 G2:1 - D3 G3:0.5",
        "-:46 G2:0.5"
      ] }
    ],
    viole: [
      MORCEAUX.viole[0],
      MORCEAUX.viole[1],
      { fr: "Loch Lomond, chanson écossaise", en: "Loch Lomond, Scottish song", temps: 560, voix: [
        "G3:1 C4 C4:0.5 D4 E4:1 D4:0.5 C4 D4:1 D4:0.5 C4 A3:1 G3:0.5 G3 C4:1 C4 C4 E4:0.5 G4 A4:2 G4:1.5 G4:0.5 A4:1 A4:0.5 G4 E4:1 E4:0.5 G4 F4 E4 D4 C4 A3:1 G3:0.5 G3 C4 C4 E4 G4 A4:1 G4:0.5 E4 D4:2 C4:1"
      ] }
    ],
    clavecin: [
      MORCEAUX.clavecin[0],
      MORCEAUX.clavecin[1],
      { fr: "Greensleeves", en: "Greensleeves", temps: 480, voix: [
        "E3:1 E4:2 F#4:1 G4:2 G4:1 F#4:2 D4:1 D3:1.5 E3:0.5 F#3:1 G3:2 B3:1 B3:2 B3:1 B3:2 C#4:1 D4:2 D4:1 E4:2 F#4:1 G4:2 G4:1 F#4:2 D4:1 D3:1.5 E3:0.5 F#3:1 G3:1.5 F#3:0.5 G3:1 B3:2 A3:1 G3:3 B3:2",
        "-:1 G3:2 A3:1 B3:1.5 C4:0.5 B3:1 A3:2 F#3:1 A3:2 D4:1 E4:2 E3:1 E3:1.5 Eb3:0.5 E3:1 F#3:3 B2:2 E3:1 G3:2 A3:1 B3:1.5 C4:0.5 B3:1 A3:2 F#3:1 A3:2 D4:1 B3:2 E3:1 Eb3 C#3 Eb3 E3:3 E3:2"
      ] }
    ],
    flute: [
      MORCEAUX.flute[0],
      MORCEAUX.flute[1],
      { fr: "Swallowtail Jig, gigue irlandaise", en: "Swallowtail Jig, Irish jig", temps: 380, voix: [
        "A3:0.5 B3 C4 A3 A3 E4 A3 A3 C4 A3 A3 E4 D4 C4 B3 G3 G3 D4 G3 G3 G4 F#4 G4 D4 C4 B3 C4 A3 A3 E4 A3 A3 C4 A3 A3 E4:1 F#4:0.5 G4 F#4 G4 D4 C4 D4 C4 A3 A3 A3 A3 B3 C4 A3 A3 E4 A3 A3 C4 A3 A3 E4 D4 C4 B3 G3 G3 D4 G3 G3 G4 F#4 G4 D4 C4 B3 C4 A3 A3 E4 A3 A3 C4 A3 A3 E4:1 F#4:0.5 G4 F#4 G4 D4 C4 D4 C4 A3 A3 A3"
      ] }
    ],
    orgue: [
      MORCEAUX.orgue[0],
      MORCEAUX.orgue[1],
      { fr: "Korobeïniki, chanson russe", en: "Korobeiniki, Russian song", temps: 300, voix: [
        "A4:1 E4:0.5 F4 G4:1 F4:0.5 E4 D4:1 D4:0.5 F4 A4:1 G4:0.5 F4 E4:1.5 F4:0.5 G4:1 A4 F4 D4 D4:2 -:0.5 G4:1 Bb4:0.5 D5:1 C5:0.5 Bb4 A4:1.5 F4:0.5 A4:1 G4:0.5 F4 E4:1 E4:0.5 F4 G4:1 A4 F4 D4 D4:2 A4 F4 G4 E4 F4 D4 C#4 E4 A4 F4 G4 E4 F4:1 A4 D5 D5 C#5:4 A4:1 - G4 -:2.5 F4:0.5 A4:1 G4:0.5 F4 E4:1.5 F4:0.5 G4:1 A4 F4 D4 D4:2 -:0.5 G4:1 Bb4:0.5 D5:1 C5:0.5 Bb4 A4:1.5 F4:0.5 A4:1 G4:0.5 F4 E4:1 E4:0.5 F4 G4:1 A4 F4 D4 D4:2",
        "D3:1 A2 D3 A2 D3 A2 D3 A3 E3 A2 E3 A3 D3 A2 D3:0.5 D3 E3 F3 G3:1 D3 G3 D3 F3 D3 F3 D3 E3 A2 E3 A3 D3 A2 D3:0.5 A2 B2 C#3 A3:4 G3 F3 E3 A3 G3 F3 E3:1 A3 C#4:2 -:1 E4:0.5 F4 -:1 F4:0.5 E4 D4:1 D4:0.5 -:1.5 A3:1 -:2 E3:1 A3 -:4 G3:1 - G3 - F3 - F3 - E3 - E3 A3 -:4",
        "-:32 D3:4 D3 D3 C#3 D3 D3 D3 - D3:1 A2 D3 A2 D3 A2 D3 - E3 A2 -:2 D3:1 A2 D3:0.5 D3 E3 F3 -:1 D3 - D3 - D3 - D3 - A2 -:2 D3:1 A2 D3:2"
      ] }
    ],
    vielle: [
      MORCEAUX.vielle[0],
      MORCEAUX.vielle[1],
      { fr: "Ludwig van Beethoven, Ode à la joie", en: "Ludwig van Beethoven, Ode to Joy", temps: 400, voix: [
        "A4:1 A4 Bb4 C5 C5 Bb4 A4 G4 F4 F4 G4 A4 A4:1.5 G4:0.5 G4:2 A4:1 A4 Bb4 C5 C5 Bb4 A4 G4 F4 F4 G4 A4 G4:1.5 F4:0.5 F4:2 G4:1 G4 A4 F4 G4 A4:0.5 Bb4 A4:1 F4 G4 A4:0.5 Bb4 A4:1 G4 F4 G4 C4:2 A4:1 A4 Bb4 C5 C5 Bb4 A4 G4 F4 F4 G4 A4 G4:1.5 F4:0.5 F4:2"
      ] }
    ]
  }
];
