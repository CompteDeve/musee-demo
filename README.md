# CHRONOS V3 — Musée immersif
React + Vite + Tailwind. Aucun backend ni clé API. Entrée monumentale, hall architectural, cinq salles, guides vocaux et Museo contextuel. Les salles futures sont fictives. Les avatars sont symboliques et les voix sont synthétiques.

npm install
npm run dev
npm run build

Vercel : preset Vite, sortie dist. Copier les fichiers dans le dépôt existant sans supprimer .git. La voix dépend du navigateur et doit être déclenchée par un clic.

V4 : introduction automatique (6,9 s), porte cliquable pour passer. Mascotte originale adaptée avec visuels SVG, voix Piper facultative dans ses réglages (Internet requis). Le panneau de questions reste disponible uniquement dans le musée.

# AÉON V6
Entrée sur clic, animation courte et facultative, aide sur demande. npm install puis npm run dev.

# AÉON V16 — Design
Même concept, même code, mêmes portes et même robot. Seul le design change :
nouveau fichier `src/design.css` (chargé après `style.css`), polices Unbounded / Inter / JetBrains Mono,
ciel étoilé, portes néon aux couleurs de chaque époque, cadres dorés et cartel (titre + année) dans les salles.

# AÉON V17 — Museo l'ampoule + salles par période
- Le robot est remplacé par **Museo l'ampoule** (images dans `public/personnage/`, composant `src/Bulb.jsx`).
  Même logique qu'avant : il vole jusqu'à la porte, se retourne, lève les bras, ouvre et entre ; dans le hall il passe
  la tête, frappe, marche jusqu'à la porte ; dans les salles il présente chaque œuvre et sa bouche bouge.
- **Même personnage, costume de chaque période** : 2006–2016 lunettes pixel, nœud papillon, premier smartphone ·
  2017–2026 lunettes de labo et badge ADN · 2027–2036 jeune pousse et badge eau/soleil ·
  2037–2045 casque d'astronaute et drapeau de Mars · 2046 auréole dorée, visière holographique, étoiles.
  Le casque, le culot et le filament prennent aussi la couleur de la porte.
- **Salles par période** : salle 2006 = 2006→2016, puis salle 2016 = 2017→2026, salle 2026 = 2027→2036,
  salle 2036 = 2037→2045, salle 2046 = 2046. La visite enchaîne automatiquement.
- 6 nouvelles œuvres réelles et 9 œuvres imaginées, avec illustrations dans `public/images/futur/`.

## V18 — Langues, salle au choix, vraie salle de musée

- **3 langues** : Français, العربية (lecture de droite à gauche, police Cairo) et English. Le sélecteur est en haut à droite et le choix est mémorisé. Les 31 œuvres sont traduites (titre et texte), et Museo lit le texte dans la langue choisie si le navigateur a une voix pour elle.
- **Choisir sa salle** : à l'entrée, « Visite guidée » (toutes les salles, l'une après l'autre) ou « Choisir ma salle ». Dans le hall, on clique sur une porte : Museo s'y rend et entre (même animation qu'avant). Dans une salle, des boutons permettent d'aller directement dans une autre salle ou de revenir au hall.
- **Nom et texte des événements** : sous la salle, un cartel affiche l'icône, le titre, la date, le texte et le type (histoire réelle ou futur imaginé), avec les boutons Précédente / Écouter / Suivante. La liste de toutes les œuvres de la salle est cliquable.
- **Une vraie salle de musée** (`src/MuseumDecor.jsx`) : rail et spots au plafond qui éclairent le tableau commenté, moulures, lambris, plinthe, parquet, cadres dorés avec passe-partout et cartels blancs, cordons de velours rouge, banc, plantes, panneau « Sortie » et deux vitrines par salle avec un objet de la période.
- Le concept est inchangé : la porte d'entrée, le personnage qui ouvre la porte, le hall aux 5 portes et les salles immersives.

## V19 — Deux façons de visiter, salle épurée

- **Une seule salle** : à l'entrée, « Choisir ma salle », puis on clique sur une porte du hall. Museo entre dans cette salle, présente toutes ses œuvres, puis revient au hall pour qu'on choisisse une autre porte.
- **Visite guidée** : Museo visite les salles l'une après l'autre, de 2006 à 2046, jusqu'à la sortie. On peut l'interrompre avec « Arrêter la visite ».
- Supprimés : le panneau de texte sous chaque salle, le panneau « Sortie » et le bouton « Lancer la visite ».

## V20 — Museo parle la langue choisie

- En français, Museo parle avec une voix française. En arabe, avec une voix arabe. En anglais, avec une voix anglaise. Si on change de langue pendant qu'il parle, il recommence tout de suite dans la nouvelle langue.
- Le site choisit la meilleure voix du navigateur : l'accent exact d'abord (fr-FR, ar-SA, en-US), puis les voix naturelles (Microsoft Online/Natural, Google, Siri), puis n'importe quelle voix de la langue (ar-EG, fr-CA…).
- En entrant dans chaque salle, Museo dit une phrase d'accueil dans la langue choisie.
- En haut à gauche de la salle, une étiquette indique la voix utilisée. S'il n'y a pas de voix pour la langue sur l'appareil, elle explique quoi faire.
- Conseil pour l'arabe : **Microsoft Edge** a des voix arabes naturelles intégrées (Hamed, Zariyah). Sous Chrome sur Windows, il faut ajouter la langue arabe dans Paramètres › Heure et langue › Voix.

## V21

- En-tête : la langue et « Arrêter la visite » sont à gauche, le logo est à droite (en français, en arabe et en anglais).
- Pied de page : « © 2026 AÉON · Tous droits réservés » (traduit dans les 3 langues).
- Visite guidée : les portes du hall ne sont plus cliquables et le bouton « Entrer » n'apparaît plus, car le personnage ouvre lui-même les salles l'une après l'autre. Les portes sont cliquables seulement avec « Choisir ma salle ».
- Dans chaque salle, un panneau sous les tableaux affiche ce que dit Museo : nom, date et texte de l'événement, avec deux boutons, Précédente et Suivante. Après la dernière œuvre, « Suivante » mène à la salle suivante (visite guidée) ou ramène au hall (une seule salle).

## V22 — Museo parle dans tous les cas, hassaniya, icônes professionnelles

- **4 langues** : Français, العربية, **الحسانية (hassaniya)** et English. Le hassaniya est écrit en lettres arabes (`src/hassaniya.js` : interface et 31 événements) et lu par une voix arabe. À faire relire par un locuteur natif.
- **La voix marche dans tous les cas** (`src/speech.js`) :
  1. une voix installée dans le navigateur, si elle existe pour la langue (voix naturelles en priorité) ;
  2. sinon, ou si cette voix ne démarre pas en 2,5 s, une **voix en ligne** (Google Traduction, lue par un lecteur audio, phrase par phrase). Il faut une connexion internet ;
  3. sans internet et sans voix installée, un message s'affiche et la visite continue avec le texte.
  L'étiquette en haut à gauche de la salle indique la voix utilisée.
- **Icônes** : tous les emojis sont remplacés par des icônes vectorielles à trait fin (`src/Icons.jsx`) : une icône par événement, les objets des vitrines, les boutons, la voix, les flèches.

## V23 — Contenu des PDF, voix fiable en arabe et en anglais, salle professionnelle

- **Salles 2006–2016 (28 œuvres) et 2017–2026 (32 œuvres)** : grands jalons tirés des deux PDF « Les Grands Développements de l'Humanité », avec leur **date exacte** (« 15 janvier 2006 », « 15 يناير 2006 », « January 15, 2006 »). Ils sont traduits en arabe et en anglais (`src/collection-i18n.js`). Pour régénérer les données : `scripts/collection.py`.
- **Voix** : en arabe et en anglais, Museo parle comme en français. Il utilise d'abord la voix du navigateur, sinon une voix en ligne. La lecture en ligne se fait sans « referrer » (sinon Google peut la refuser) et a une deuxième adresse de secours pour chaque phrase. Museo lit aussi la date de chaque événement.
- **Hassaniya retiré** (si une ancienne visite l'avait enregistré, le site revient au français).
- **Salle** : les plantes sont remplacées par des socles en marbre avec des sculptures en bronze.
