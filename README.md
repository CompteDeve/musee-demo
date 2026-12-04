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

## V24 — Français et anglais seulement

- L'arabe est retiré : le site propose **Français** et **English**. Museo parle dans les deux langues (voix du navigateur, sinon voix en ligne). Si une ancienne visite avait enregistré une autre langue, le site revient au français.

## V25 — Tout s'adapte à l'écran, rien ne se chevauche, animations 3D

- **Salle à proportions fixes** : la salle garde toujours le format 16/9 (3/4 sur téléphone). Toutes les tailles sont en `cqw` (pourcentage de la largeur de la salle), et chaque élément a sa zone : titre en haut, tableaux au milieu, étiquettes sous les cadres, vitrines et socles dans les coins, guide et banc en bas. Sur téléphone, un seul tableau est affiché à la fois.
- **Hall** : portes en grille centrée sur tablette (3 + 2) et sur téléphone (2 + 2 + 1). Le personnage qui regarde par la porte ne cache plus le titre.
- **Animations 3D** (désactivées si l'appareil demande moins d'animations) :
  - une chronosphère 3D (anneaux en rotation) à l'entrée ;
  - la grande porte et les portes du hall se tournent vers la souris ;
  - les portes du hall arrivent en 3D, l'une après l'autre ;
  - on entre dans la salle avec un mouvement de caméra 3D, et la salle suit légèrement la souris ;
  - les tableaux pivotent en 3D à chaque nouvelle paire ;
  - le panneau de texte bascule en 3D à chaque nouvel événement.

## V26 — Accueil 3D tourné vers 2046, description de l'application, voix dans la langue choisie

- **Saut temporel** (`src/Warp.jsx`) : un champ d'étoiles en 3D derrière la porte d'entrée. Quand la visite démarre, les étoiles s'étirent en traits de lumière, comme un passage en hyper-vitesse vers 2046.
- **« Quarante ans autour de la Terre »** (`src/TimeOrbit.jsx`) : sous l'entrée, une Terre holographique tourne, et les 5 salles sont en orbite autour d'elle en 3D. Les cartes restent face à l'écran ; plus elles sont loin, plus elles sont petites et pâles. Seules les cartes de devant sont cliquables. Un clic ouvre le hall : Museo va à la porte choisie et entre dans la salle. L'orbite s'arrête au survol de la souris et quand le clavier est dessus. La scène se réduit sur tablette et téléphone.
- **Description de l'application** (`src/AboutAeon.jsx`) : la carte « Le musée AÉON » présente le musée et ses 5 points forts. Elle s'affiche dans le hall et sous chaque salle de visite.
- **Voix dans la langue choisie** : Museo parle maintenant aussi à l'accueil et dans le hall, en plus des salles. En français il parle français, en anglais il parle anglais. Si on change de langue, il recommence dans la nouvelle. Si le navigateur bloque le son avant le premier clic, la phrase est relancée au premier clic ou à la première touche.
- L'horizon lumineux de l'accueil ne passe plus derrière le texte.

## V27 — « Ce que nous devenons » : les salles du futur d'après les deux volumes de l'équipe

- Les 11 anciens scénarios du futur sont remplacés par les fiches des deux volumes **« Prospective Humaine »** de l'équipe :
  - salle **2027 – 2036 « La transition totale »** : 77 fiches (volume 1) ;
  - salle **2037 – 2045 « L'ère interplanétaire »** : 72 fiches (volume 2) ;
  - salle **2046 « Le monde de 2046 »** : 8 fiches (volume 2) ;
  - salle **2017 – 2026** : 4 fiches de 2026 en plus (xénogreffe, COP31, puces neuromorphiques, IA à mémoire affective). Artemis II, Roman et Starship y étaient déjà.
- Les fiches 2036 du volume 2 répètent celles du volume 1 : elles ne sont gardées qu'une fois.
- Chaque fiche a sa date exacte (ou le mois quand le document ne donne que le mois, par ex. « septembre 2027 »), son domaine et une icône (cœur pour l'IA émotionnelle, stéthoscope pour la médecine, toque pour l'éducation, avion, voiture, cerveau, fusion…).
- Badges : **Futur imaginé** pour les scénarios (« Scénario prospectif imaginé par notre équipe »), **Programme prévu** pour les programmes officiels (Artemis III, ELT, Dragonfly, LISA, ITER…).
- Tout est traduit en anglais (`src/future-i18n.js`) : en English, Museo lit les 161 fiches en anglais.
- Les fiches de chaque salle sont triées par date exacte.
- La description du musée, les noms des salles et les vitrines suivent le nouveau contenu.

## V28 — « Jouer avec notre Pingu »

- Nouveau bouton **Jouer avec notre Pingu** dans l'en-tête, avant les langues (icône manette seule sur téléphone).
- Il ouvre le jeu de l'équipe **« Pingu · KPS — L'aventure glacée »** en plein écran, par-dessus le musée. Le jeu est dans `public/game/` : `game.js`, `game.css` et `pingu.png` sont **identiques** au code reçu. `index.html` a seulement une ligne de style et une ligne `<script src="voice.js">` en plus.
- **Voix de Pingu** (`public/game/voice.js`, même moteur que Museo : voix du navigateur, sinon voix en ligne) :
  - Pingu se présente à l'ouverture ;
  - il lit chaque carte « Le saviez-vous ? » ;
  - il annonce chaque nouveau monde ;
  - il commente la victoire ou la défaite, avec le score.
- **Langue** : le musée transmet sa langue au jeu. En français Pingu parle français ; en anglais il parle anglais, et les cartes, les mondes et la frise du jeu s'affichent aussi en anglais.
- Un bouton 🔊/🔇 dans le jeu coupe ou remet la voix.
- Pendant le jeu, Museo se tait et la visite est en pause. **Retour au musée** (ou Échap) ferme le jeu, et la visite reprend là où elle était.

## V29 — Le « Défi Pingu » devient une publicité jouable

- Plus de bouton dans l'en-tête : le jeu apparaît **tout seul**, comme les publicités de jeux dans les applications :
  - la première fois, **25 secondes** après l'arrivée sur l'accueil (si la visite n'a pas commencé) ;
  - ensuite, **en sortant d'une salle**, au plus une fois toutes les 3 minutes.
- Bandeau **« Publicité »** en haut. Le bouton **« Passer dans 5 s »** devient **« Passer »** après 5 secondes, comme une vraie pub.
- **À la fin de la partie, gagnée ou perdue** : un écran « Défi réussi ! » ou « Défi perdu ! » montre les poissons et le score. Le site du musée revient **automatiquement après 4 secondes** (ou tout de suite avec « Retour au musée »).
- Pendant la publicité, tout le musée est en pause : voix de Museo, marche du personnage, visite guidée. La visite reprend exactement là où elle était.
- Le code du jeu (`game.js`, `game.css`, `pingu.png`) reste identique. `voice.js` prévient le musée quand la partie se termine.

## V30 — Le Pingu comme logo

- Le bouton **« Jouer avec notre Pingu »** revient dans l'en-tête, avant les langues, avec **le Pingu de l'équipe comme logo** (`public/game/pingu.png`) à la place de l'icône manette. Sur téléphone, il ne montre que le Pingu.
- Le Pingu sert aussi de logo dans le bandeau du jeu et sur l'écran de fin (avec une médaille en cas de victoire).
- Ouvert avec le bouton, le jeu n'est pas une pub : pas de badge « Publicité », et « Retour au musée » marche tout de suite. La publicité automatique (25 s, puis entre deux salles) continue de fonctionner. Elle ne revient pas juste après une partie lancée avec le bouton.
- Fin de partie, gagnée ou perdue : retour automatique au musée après 4 secondes.

## V31 — Défi Pingu intégré DANS la page du défi principal (consigne du jury)

La consigne du défi KPS demande « un jeu ou mini-jeu fonctionnel et jouable directement sur la page du défi principal », fait d'éléments HTML détournés, avec la mascotte Pingu. Le jeu n'est donc plus dans une iframe : **il fait partie de la page du musée**.

- `src/pingu/markup.js` : le niveau du jeu, copié tel quel depuis `game/index.html`. Ce sont des balises HTML détournées : `section`/`article`/`header`/`nav`/`main` = roches, `button` = ascenseurs, `hr` = glace fragile, `abbr` = pics, `mark` = phoques/virus, `a` = poissons, `kbd` = clé, `fieldset` = porte, `details` = coffre, `label`+`input` = drapeau, `ul` = échelle, `dialog`+`form` = menu, `meter`/`progress` = vie et bouclier.
- `src/pingu/game.js` : **le code du jeu, identique** au fichier reçu.
- `src/pingu/runGame.js` exécute ce code dans la page :
  - le jeu ne voit que son propre cadre (il ne touche jamais au musée) ;
  - le clavier ne va au jeu que lorsqu'il est ouvert ;
  - l'animation est en pause quand on revient au musée.
- `src/pingu/pingu.css` : `game.css` limité au cadre du jeu, généré par `scripts/pingu_gen.py`. Les styles du musée n'agissent pas sur le jeu, et ceux du jeu n'agissent pas sur le musée.
- `src/pingu/voice.js` : la voix de Pingu (même moteur que Museo, français ou anglais selon la langue).
- On garde le reste :
  - le bouton « Jouer avec notre Pingu » (logo Pingu) ;
  - la publicité jouable (25 s après l'accueil, puis entre deux salles) ;
  - « Passer » après 5 s ;
  - l'écran de fin, puis le retour automatique au musée, gagné ou perdu.
- `public/game/` garde une copie d'origine du jeu, jouable seule (non utilisée par le musée).

## V32 — Voix d'accueil seulement à l'accueil, au revoir à la fin de la visite

- **Voix d'accueil** (« Bienvenue au musée AÉON… ») : elle ne parle que **sur la page d'accueil**. Elle se coupe tout de suite quand on lance la visite, qu'on entre dans le hall ou dans une salle, ou qu'on ouvre le jeu. Les phrases d'accueil du hall sont supprimées : dans les salles, seul le commentaire des œuvres est lu.
- **Fin de visite** : quand tout a été vu, Museo dit (en français ou en anglais) : « Et voilà, la visite est terminée ! Vous avez vu toutes les salles, de 2006 à 2046. Merci d'être venus au musée AÉON. Au revoir, et à bientôt ! ». Puis il sort, et la **page d'accueil** revient automatiquement. Tout a été vu dans deux cas :
  - à la fin de la visite guidée (dernière œuvre de la salle 2046) ;
  - après avoir fini la cinquième salle en choisissant soi-même ses salles.
- La voix d'accueil n'est pas rejouée juste après cet au revoir.

## V33 — Correction : images des cartes « Le saviez-vous ? »

- Les illustrations des cartes du jeu sont des dessins SVG. Elles avaient disparu depuis l'intégration du jeu dans la page : la remise à zéro des styles (`all: revert`) effaçait aussi la taille et les couleurs de leurs formes (`rect`, `circle`, `path`…).
- Les dessins SVG ne sont plus concernés par cette remise à zéro (`scripts/pingu_gen.py`), et les images s'affichent comme dans le jeu d'origine.
