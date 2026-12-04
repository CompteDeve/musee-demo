---
title: "AÉON — Le musée des réussites humaines (2006 → 2046)"
subtitle: "Documentation du projet · La Nuit de l'Info 2026 (20ᵉ édition)"
lang: fr
---

# 1. En bref

**AÉON** est un musée virtuel des réussites de l'Humanité entre **2006 et 2046**, réalisé pour **La Nuit de l'Info 2026**.

On y entre par une grande porte. **Museo**, notre guide (une ampoule mascotte qui change de costume selon l'époque), vole jusqu'à la porte et l'ouvre. On arrive ensuite dans un **hall à 5 portes**, une par époque. Chaque porte mène à une **salle immersive** où les œuvres sont exposées **deux cadres à la fois**. Museo les présente à voix haute, **en français ou en anglais**.

Le site contient aussi le **Défi Pingu** (défi de l'association KPS) : un jeu de plateforme dont le niveau est fait **des balises HTML de la page**, jouable **directement dans la page du musée**.

Enfin, la **Boutique du musée** répond au défi **Decathlon** *« La Description Produit Caméléon »* : une fiche produit qui change d'interface, de discours et de fonctions selon l'article.

| | |
|---|---|
| Époques | 5 salles : 2006–2016, 2017–2026, 2027–2036, 2037–2045, 2046 |
| Collection | **221 œuvres** : 60 événements réels datés au jour près + 161 scénarios prospectifs de l'équipe |
| Langues | Français et anglais (textes **et** voix) |
| Visite | Visite guidée salle après salle, ou salle au choix |
| Défis | Pingu (KPS · ESIEA) et Description Produit Caméléon (Decathlon) |
| Technique | React 19 + Vite 6, sans serveur ni base de données |

# 2. Ce que demande le sujet 2026, et notre réponse

Le sujet raconte un voyage de vingt ans dans le futur, puis un retour en 2026. Il demande de **créer « votre musée des réussites de l'Humanité »** pour inspirer les générations futures. Le tableau reprend chaque point du sujet.

| Ce que demande le sujet | Ce que fait AÉON |
|---|---|
| Un **musée des réussites de l'Humanité** | Un musée virtuel complet : façade, hall, salles, décor de vrai musée (moulures, spots, vitrines, socles en marbre et sculptures en bronze, cordons, banc). |
| Couvrir la période **2006 → 2046** | 5 salles qui couvrent exactement 2006–2046. Le hall et la page d'accueil montrent les 5 époques. |
| **Inventions, découvertes, innovations, aventures humaines** | 221 fiches datées : espace (Artemis, James Webb, Mars), santé (vaccins ARN, CRISPR), climat (Accord de Paris), IA, énergie (fusion, ITER), éducation, société… |
| Ce qui s'est passé **entre 2006 et 2026** (le passé réel) | Salles 1 et 2 : **60 événements réels**, chacun avec sa date exacte (« 15 janvier 2006 ») et un badge **Histoire réelle**. Des photos Wikipédia s'affichent quand elles sont disponibles. |
| Les **découvertes du futur** aperçues en 2046 | Salles 3, 4 et 5 : **161 fiches** tirées de nos deux volumes *« Prospective Humaine »* (« ce que nous devenons »). Deux badges : **Futur imaginé** pour un scénario de l'équipe, **Programme prévu** pour un programme officiel (Artemis III, ELT, LISA, ITER…). |
| « **Visites guidées** » | **Visite guidée** : Museo ouvre les salles une par une, présente chaque œuvre à voix haute et passe seul à la suivante. À la fin, il dit au revoir et ramène à l'accueil. |
| « **Salles thématiques** » | Chaque époque est une salle avec son nom, sa couleur, ses vitrines et le costume de Museo : *Les premiers pas*, *Notre présent*, *La transition totale*, *L'ère interplanétaire*, *Le monde de 2046*. |
| « Collections insolites, **expositions** permanentes ou éphémères » | Collection permanente (les 5 salles). Le **Défi Pingu**, avec l'histoire de l'association KPS, apparaît comme une exposition éphémère jouable. |
| Un musée **ouvert à toutes et tous, accessible au plus grand nombre** | Bilingue, voix + texte toujours affiché, clavier, mouvements réduits, toutes tailles d'écran (voir la partie 7). |
| **Transmettre, inspirer**, donner envie de **construire l'avenir** | Le futur est présenté comme souhaitable mais imaginé (le badge et la voix le précisent). La carte « Le musée AÉON » explique la démarche. |
| « Faites-nous **rêver** » | Accueil en 3D : saut temporel dans les étoiles, Terre holographique avec les 5 époques en orbite, chronosphère. Entrée de salle en mouvement de caméra 3D. |

# 3. Le défi « Pingu » de KPS (ESIEA Paris)

## 3.1 Ce que demande le défi

> *« Et si votre page HTML n'était qu'un grand terrain de jeu ? »* Faire vivre une histoire au pingouin de KPS grâce à un **jeu ou mini-jeu directement au sein de la page HTML du défi principal**, en **détournant les éléments HTML** de la page (`<div>`, `<p>`, `<ul>`, `<form>`, `<button>`, `<span>`…) pour en faire des éléments de gameplay.

Éléments attendus :

1. un jeu ou mini-jeu fonctionnel et jouable **directement sur la page du défi principal** ;
2. une utilisation **créative et détournée des éléments HTML** comme composants du jeu ;
3. l'intégration de la mascotte **Pingu**, le pingouin de KPS.

## 3.2 Notre réponse

| Élément attendu | Réponse |
|---|---|
| Jouable **dans la page du défi principal** | Le jeu n'est **pas** dans une iframe ni dans une autre page. Son niveau HTML est placé **dans la page du musée AÉON** (`src/PinguGame.jsx`). Il s'ouvre par-dessus la visite, dans le même document. |
| **Éléments HTML détournés** | Tout le niveau est fait de balises HTML (voir le tableau 3.3). Le moteur du jeu lit la position de chaque balise dans la page pour calculer les collisions. |
| **Mascotte Pingu** | Pingu est le héros du jeu. C'est aussi le **logo** du bouton « Jouer avec notre Pingu », du bandeau du jeu et de l'écran de fin. Il **parle** (français ou anglais) : il se présente, lit les cartes « Le saviez-vous ? », annonce chaque monde et commente la fin de partie. |
| Faire **vivre une histoire** à Pingu | Pingu traverse l'histoire de KPS en 4 mondes : *Les débuts* (KPS à l'ESIEA, l'Internethon), *2008* (Clickissime pour les seniors), *Aujourd'hui* (code, cybersécurité, Nuit de l'Info) et *Demain*. Les cartes « Le saviez-vous ? » citent leurs sources. |

## 3.3 Les balises HTML détournées

| Balise HTML | Rôle dans le jeu |
|---|---|
| `<section>`, `<article>`, `<header>`, `<nav>`, `<main>` | Roches et plateformes |
| `<button>` | Ascenseurs et plateformes mobiles (« ▲ BUTTON ») |
| `<hr>` | Glace fragile qui se brise |
| `<abbr>` | Pics de glace |
| `<mark>` | Ennemis (phoques, virus) |
| `<a>` | Poissons à ramasser |
| `<kbd>` | Clé |
| `<fieldset>` + `<legend>` | Porte de glace verrouillée 🔒 |
| `<details>` + `<summary>` | Coffre qui donne un bouclier |
| `<label>` + `<input type="checkbox">` | Drapeau de sauvegarde |
| `<ul>` | Échelle |
| `<dialog>` + `<form>` | Menu de départ et écran de fin |
| `<meter>`, `<progress>` | Barre de vie, bouclier |

## 3.4 Comment le jeu apparaît

- **Comme une publicité de jeu** : il apparaît seul **25 secondes** après l'arrivée sur l'accueil, puis **en sortant d'une salle**, au plus une fois toutes les 3 minutes. Un badge **« Publicité »** s'affiche, et **« Passer »** devient possible après 5 secondes.
- **Avec le bouton « Jouer avec notre Pingu »** dans l'en-tête : on peut revenir au musée à tout moment.
- **À la fin de la partie, gagnée ou perdue** : un écran « Défi réussi ! » ou « Défi perdu ! » montre les poissons et le score, puis le **musée revient automatiquement** après 4 secondes.
- Pendant le jeu, le musée est **en pause** (voix, personnage, visite guidée). Il reprend exactement là où il était.

**Commandes** : flèches ou ZQSD pour bouger, Espace pour sauter, F pour lancer des boules de neige. Sur écran tactile, des boutons s'affichent.

## 3.5 Intégration technique

- `src/pingu/game.js` est **le code du jeu de l'équipe, sans modification**.
- `src/pingu/runGame.js` l'exécute dans la page, dans un « bac à sable » :
  - `document.querySelector` ne cherche que dans le cadre du jeu ; le jeu ne peut pas modifier le musée ;
  - le clavier n'est envoyé au jeu que lorsqu'il est ouvert, pour ne pas bloquer le défilement du musée ;
  - l'animation s'arrête quand le jeu est fermé ;
  - le jeu s'adapte à la taille de son cadre.
- `src/pingu/pingu.css` est le `game.css` d'origine, limité au cadre du jeu. Il est généré par `scripts/pingu_gen.py`.
- `src/pingu/voice.js` gère la voix de Pingu et l'anglais.
- `public/game/` contient une copie d'origine du jeu, jouable seule.

# 4. Le défi Decathlon : « La Description Produit Caméléon »

## 4.1 Ce que demande le défi

> *« En respectant le thème national de la Nuit de l'Info, intégrez de la manière la plus naturelle possible une sous-page « description de produit » qui métamorphose son interface, son discours et ses fonctionnalités selon l'article présenté : une simple paire de chaussettes et un vélo Gravel Van Rysel ultra-technique ne doivent plus partager le même moule figé ! »*

Le défi demande donc une **sous-page intégrée au projet principal**, pas un site à part.

## 4.2 Notre réponse : la Boutique du musée

Dans un vrai musée, la visite se termine par la **boutique**. AÉON a donc une **Boutique du musée**, ouverte par le bouton *Boutique du musée* (icône de sac) dans la barre du haut, à tout moment.

- On y trouve trois articles :
  - des **chaussettes RS 100** (article simple) ;
  - un **vélo gravel** (article très technique) ;
  - **TERRA·FLUX 46**, une chaussure de trail imaginée pour **2046**, qui relie la boutique au thème du musée.
- La page **change selon l'article** grâce à un « ADN produit » (complexité de 1 à 5, type d'achat, taille, réparabilité, seconde vie, usages) :
  - **interface** : thème et mise en page simples pour les chaussettes, mise en page technique et en couches pour le vélo ;
  - **discours** : un texte court et concret pour un article simple, un texte détaillé pour un article technique, et un choix *Débutant* ou *Expert* qui change la façon d'expliquer le produit ;
  - **fonctions** : chaque bloc ne s'affiche que s'il est utile (guide des tailles, géométrie et taille du cadre, terrains, matériaux, accessoires, choix du lot, seconde vie, avis…).
- Le panier, la commande, les réglages d'accessibilité et la lecture à voix haute font partie de la page.

## 4.3 Intégration dans AÉON

- La boutique s'ouvre **au-dessus du musée**, dans la même application. Le musée se met **en pause** : la voix de Museo s'arrête et la visite reprend au même endroit quand on clique sur **Retour au musée**.
- La boutique reste chargée après la première ouverture : le panier est conservé.
- La sous-page a aussi sa propre adresse : `/boutique/`.
- La carte « Le musée AÉON » présente la boutique parmi les fonctions de l'application.
- Le code de la page Caméléon (HTML, CSS et JavaScript natif, sans dépendance) est dans `public/boutique/`, **identique au code du défi, sans aucune modification**. Le musée l'ouvre tel quel ; seule la barre « Boutique du musée AÉON » avec le bouton *Retour au musée* appartient au musée.
- La page de la boutique est en français, même quand le musée est en anglais.

# 5. Le parcours du visiteur

1. **Accueil.** Une grande porte « AÉON · 2046 » et le titre *Explorez le temps*. Le visiteur a deux choix : **Visite guidée** ou **Choisir ma salle**. Museo souhaite la bienvenue ; cette voix n'existe que sur l'accueil. En dessous, la section 3D *« Quarante ans autour de la Terre »* : un clic sur une époque y emmène directement.
2. **Entrée.** Museo vole jusqu'à la porte, l'ouvre et entre.
3. **Hall.** Cinq portes, une par époque. En mode libre, on clique sur une porte : Museo y marche et l'ouvre. En visite guidée, les portes ne sont pas cliquables : Museo les ouvre une à une.
4. **Salle.** Deux cadres éclairés à la fois, avec leurs étiquettes et leurs dates. Le **cartel** (panneau de texte) affiche le badge, l'icône, la date exacte, le texte complet, ainsi que les boutons **Précédente** et **Suivante**. Museo lit chaque œuvre.
5. **Fin de salle.** En salle choisie, on retourne au hall. En visite guidée, Museo passe à la salle suivante.
6. **Fin de visite.** Quand tout a été vu, Museo dit : *« La visite est terminée… Au revoir, et à bientôt ! »* Il sort, et l'accueil revient.
7. **À tout moment**, la **Boutique du musée** peut être ouverte, et le bouton **Arrêter la visite** ramène à l'accueil, et la langue peut être changée (Museo recommence alors la phrase dans la nouvelle langue).

# 6. La collection

| Salle | Période | Contenu | Source |
|---|---|---|---|
| 1 · Les premiers pas | 2006–2016 | 28 événements réels | PDF « Les Grands Développements de l'Humanité 2006–2016 » |
| 2 · Notre présent | 2017–2026 | 36 fiches (32 réelles + 4 de 2026 issues du volume 1) | PDF « … 2016–2026 » + *Prospective Humaine* vol. 1 |
| 3 · La transition totale | 2027–2036 | 77 fiches | *Prospective Humaine* vol. 1 (équipe) |
| 4 · L'ère interplanétaire | 2037–2045 | 72 fiches | *Prospective Humaine* vol. 2 (équipe) |
| 5 · Le monde de 2046 | 2046 | 8 fiches | *Prospective Humaine* vol. 2 (équipe) |

- Chaque fiche a une **date exacte** (ou le mois quand la source ne donne que le mois), un titre, un texte, un domaine et une **icône** vectorielle.
- Les fiches sont triées par date.
- Toutes sont traduites en anglais : `src/collection-i18n.js` et `src/future-i18n.js`.
- Les fiches marquées « RÉEL 2026 » dans nos volumes ont été reprises telles quelles.

# 7. Accessibilité : « un musée ouvert à toutes et tous »

- **Deux langues, texte et voix** : français et anglais. La langue choisie est mémorisée, et la page indique la bonne langue (`<html lang>`) aux lecteurs d'écran.
- **Voix dans tous les cas**, avec trois solutions dans l'ordre :
  1. la voix installée dans le navigateur ;
  2. sinon une voix en ligne ;
  3. sinon le texte seul, avec un message clair.
- **Le texte est toujours affiché** : tout ce que Museo dit est écrit dans le cartel.
- **Navigation libre** : Précédente, Suivante, Arrêter la visite, choix de la salle.
- **Clavier** : tous les boutons sont des vrais `<button>`, les cadres s'ouvrent avec Entrée, et le focus va sur le titre de chaque nouvelle œuvre.
- **Mouvements réduits** : si l'appareil demande moins d'animations (`prefers-reduced-motion`), les animations 3D sont coupées.
- **Toutes tailles d'écran** : la salle garde ses proportions (16/9, et 3/4 sur téléphone avec un seul cadre). Rien ne se chevauche, de 390 px à 1920 px.
- **Contraste** : texte clair sur fond sombre et badges colorés.
- **Futur clairement signalé** : les scénarios sont marqués « Futur imaginé » et la voix précise « scénario prospectif imaginé par notre équipe ».

# 8. Architecture technique

- **Stack** : React 19, Vite 6, CSS (Tailwind 4 importé, styles principaux dans `src/design.css`). Pas de serveur ni de base de données : le site est statique.
- **Données** : `src/inventions.json` contient les 221 fiches.

| Fichier | Rôle |
|---|---|
| `src/main.jsx` | Application : accueil, hall, salles, visite guidée, voix |
| `src/i18n.js` | Textes français et anglais, format des dates |
| `src/inventions.json` | Les 221 fiches |
| `src/collection-i18n.js`, `src/future-i18n.js` | Traductions anglaises des fiches |
| `src/speech.js` | Voix de Museo (navigateur, puis voix en ligne) |
| `src/Icons.jsx` | Icônes vectorielles professionnelles |
| `src/MuseumDecor.jsx` | Décor de musée (vitrines, socles, sculptures…) |
| `src/Warp.jsx`, `src/TimeOrbit.jsx`, `src/Gyro.jsx` | Animations 3D de l'accueil |
| `src/AboutAeon.jsx` | Carte « Le musée AÉON » |
| `src/PinguGame.jsx` + `src/pingu/` | Défi Pingu intégré dans la page |
| `src/MuseumShop.jsx` + `public/boutique/` | Boutique du musée (défi Decathlon) |
| `public/personnage/`, `public/mascotte/` | Images de Museo et de ses costumes |
| `scripts/collection.py`, `scripts/pingu_gen.py` | Génération des données et du style du jeu |

# 9. Lancer le projet

```bash
npm install
npm run dev
```

Ensuite, ouvrir l'adresse affichée (par défaut `http://localhost:5173`). Pour la version de production :

```bash
npm run build
npm run preview
```

Le dossier `dist/` produit peut être hébergé sur n'importe quel hébergement statique.

# 10. Limites connues

- La **voix en ligne** et les **photos Wikipédia** demandent une connexion internet. Sans internet, le texte reste affiché, et une affiche avec icône remplace la photo.
- Certains navigateurs **bloquent le son avant le premier clic**. La phrase d'accueil est alors relancée au premier clic ou à la première touche.
- Les salles 2027–2046 présentent des **scénarios prospectifs**, pas des prédictions.

# 11. Crédits

- **Équipe** : conception du musée, page produit Caméléon, des volumes *Prospective Humaine* (2026–2036 et 2036–2046) et du jeu *Pingu · KPS — L'aventure glacée*.
- **Mascotte Pingu** : association **KPS (Kernel Panic Systems)**, ESIEA Paris.
- **Boutique** : chaussettes RS 100 et vélo gravel GRVL AF d'après les fichiers du défi Decathlon ; TERRA·FLUX 46 est un concept imaginé par l'équipe, pas un produit Decathlon.
- **Sources des événements réels** : documents « Les Grands Développements de l'Humanité » (2006–2016 et 2016–2026). Les photos viennent de Wikipédia et Wikimedia Commons.
- **Sujet** : La Nuit de l'Info 2026, 20ᵉ édition.

*© 2026 AÉON · Tous droits réservés.*
