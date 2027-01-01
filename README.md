# Site web de l'ARMA

Site de l'Association Romande de Musique Ancienne, prévu pour arma-musique.ch.

- **Dates des concerts et des jams** : `agenda.js`. C'est le seul fichier à modifier pour annoncer un événement.
- **Textes** : `index.html`, en français et en anglais.
- **Images** : dossier `img`.

Il n'y a rien à installer ni à compiler : ouvrir `index.html` dans un navigateur suffit pour voir le site.

## Administration

La page `admin/` (arma-musique.ch/admin/) permet de modifier les textes, photos, dates, membres, pages et le menu. Elle ne contient aucun secret : pour publier, il faut une clé GitHub « fine-grained » limitée à ce dépôt, chiffrée par un mot de passe sur l'appareil de la personne. Pour retirer un accès, supprimer la clé dans GitHub. `apercu-admin.html` est son aperçu isolé.

Elle relit et réécrit `index.html`, `agenda.js` et `membres.js` : garder les couples `lang="fr"` puis `lang="en"` côte à côte, et les listes `const NOM = …` en valeurs simples.
