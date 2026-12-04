# AÉON — Le musée des réussites humaines (2006 → 2046)

Musée virtuel réalisé pour **La Nuit de l'Info 2026** (20ᵉ édition).

**🌐 Voir l'application en ligne : [musee-demo-git-main-hafsas-projects-35e93602.vercel.app](https://musee-demo-git-main-hafsas-projects-35e93602.vercel.app/)**

On entre par une grande porte. **Museo**, notre guide (une ampoule mascotte qui change de costume à chaque époque), vole jusqu'à la porte et l'ouvre. On arrive dans un **hall à 5 portes**, une par époque. Chaque porte mène à une **salle immersive** où les œuvres sont exposées **deux cadres à la fois**. Museo les présente à voix haute, en **français** ou en **anglais**.

## Ce que contient l'application

### Le musée
- **5 salles thématiques** : *Les premiers pas* (2006–2016), *Notre présent* (2017–2026), *La transition totale* (2027–2036), *L'ère interplanétaire* (2037–2045) et *Le monde de 2046*.
- **221 œuvres datées** :
  - **60 événements réels** (2006–2026), avec leur date exacte et le badge *Histoire réelle* ;
  - **161 scénarios prospectifs** de l'équipe (2026–2046, volumes *Prospective Humaine*), avec le badge *Futur imaginé*, ou *Programme prévu* pour les programmes officiels (Artemis, ELT, LISA, ITER…).
- **Décor de vrai musée** : spots, moulures, vitrines, socles en marbre et sculptures en bronze, cordons, banc. Chaque œuvre a une icône professionnelle, et une photo Wikipédia quand elle existe.
- **Cartel** (panneau de texte) : badge, date exacte, texte complet, boutons *Précédente* et *Suivante*.

### Deux façons de visiter
- **Visite guidée** : Museo ouvre les salles une par une et présente chaque œuvre. À la fin, il dit *« La visite est terminée… Au revoir ! »* et revient à l'accueil.
- **Choisir ma salle** : on choisit une porte dans le hall ; à la fin de la salle, on revient au hall.
- **Arrêter la visite** ramène à l'accueil à tout moment.

### Voix et langues
- Français et anglais, pour les textes **et** la voix. Changer de langue relance la phrase dans la nouvelle langue.
- La voix marche dans tous les cas :
  1. la voix du navigateur ;
  2. sinon une voix en ligne ;
  3. sinon le texte seul.
- La voix d'accueil n'est jouée que sur la page d'accueil.

### Accueil en 3D, tourné vers 2046
- Saut temporel dans un champ d'étoiles en 3D, et chronosphère animée.
- **« Quarante ans autour de la Terre »** : une Terre holographique avec les 5 époques en orbite. Un clic sur une carte emmène dans la salle.
- La carte **« Le musée AÉON »** présente l'application (accueil, hall et salles).

### Défi Pingu (défi KPS · ESIEA Paris)
- Le jeu de plateforme **« Pingu · KPS — L'aventure glacée »**, jouable **directement dans la page** (sans iframe). Son niveau est fait de **balises HTML détournées** :
  - `section`/`article`/`header`/`nav`/`main` = roches ;
  - `button` = ascenseurs ;
  - `hr` = glace fragile ;
  - `abbr` = pics de glace ;
  - `mark` = ennemis ;
  - `a` = poissons ;
  - `kbd` = clé ;
  - `fieldset` = porte ;
  - `details` = coffre ;
  - `ul` = échelle ;
  - `dialog` + `form` = menus ;
  - `meter`/`progress` = vie et bouclier.
- Il apparaît **comme une publicité de jeu** : 25 s après l'arrivée sur l'accueil, puis entre deux salles. *Passer* est possible après 5 s. On peut aussi l'ouvrir avec le bouton **« Jouer avec notre Pingu »**, qui a Pingu pour logo.
- **Pingu parle** (français ou anglais) : il lit les cartes *« Le saviez-vous ? »* sur l'histoire de KPS et commente la partie.
- Partie gagnée ou perdue : écran de fin, puis **retour automatique au musée**.

### Boutique du musée (défi Decathlon · « Description Produit Caméléon »)
- Comme dans un vrai musée, la visite peut finir à la **boutique** : bouton **« Boutique du musée »** dans la barre du haut.
- C'est une **sous-page produit qui change selon l'article** :
  - son **interface** (simple ou technique) ;
  - son **discours** (court ou détaillé, niveau *Débutant* ou *Expert*) ;
  - ses **fonctions** (guide des tailles, géométrie du vélo, terrains, matériaux, seconde vie…).
- Trois articles : des **chaussettes RS 100**, un **vélo gravel**, et **TERRA·FLUX 46**, une chaussure imaginée pour **2046**.
- Le musée se met en pause pendant les achats et reprend au même endroit avec **« Retour au musée »**. La boutique a aussi sa propre adresse : `/boutique/`. Son code est celui du défi, sans aucune modification.

### Accessibilité
- Texte toujours affiché à côté de la voix.
- Navigation au clavier.
- `<html lang>` mis à jour selon la langue.
- Animations coupées si l'appareil demande moins de mouvements.
- Mise en page adaptée à toutes les tailles d'écran (téléphone, tablette, ordinateur), sans chevauchement.

## Lancer le projet

```bash
npm install
npm run dev
```

Version de production :

```bash
npm run build
npm run preview
```

## Technique

React 19 · Vite 6 · CSS (Tailwind 4 + `src/design.css`). Site statique, sans serveur ni base de données, déployé sur Vercel.

| Fichier | Rôle |
|---|---|
| `src/main.jsx` | Application : accueil, hall, salles, visites, voix |
| `src/i18n.js` | Textes français / anglais, format des dates |
| `src/inventions.json` | Les 221 œuvres |
| `src/collection-i18n.js`, `src/future-i18n.js` | Traductions anglaises des œuvres |
| `src/speech.js` | Voix de Museo |
| `src/Warp.jsx`, `src/TimeOrbit.jsx`, `src/Gyro.jsx` | Animations 3D de l'accueil |
| `src/MuseumDecor.jsx`, `src/Icons.jsx` | Décor du musée et icônes |
| `src/AboutAeon.jsx` | Carte « Le musée AÉON » |
| `src/PinguGame.jsx`, `src/pingu/` | Défi Pingu intégré dans la page (`game.js` = code du jeu, sans modification) |
| `src/MuseumShop.jsx`, `public/boutique/` | Boutique du musée (défi Decathlon, page Caméléon en JavaScript natif) |
| `scripts/` | Génération des données et du style du jeu |

Documentation complète : [`DOCUMENTATION.md`](DOCUMENTATION.md) (également en [`DOCUMENTATION.pdf`](DOCUMENTATION.pdf)).

## Crédits

- **Équipe** : conception du musée, volumes *Prospective Humaine* et jeu *Pingu*.
- **Mascotte Pingu** : association KPS (Kernel Panic Systems), ESIEA Paris.
- **Boutique** : articles d'après les fichiers du défi Decathlon ; TERRA·FLUX 46 est un concept de l'équipe, pas un produit Decathlon.
- **Événements réels** : documents *« Les Grands Développements de l'Humanité »* (2006–2016 et 2016–2026). Photos : Wikipédia / Wikimedia Commons.

© 2026 AÉON · Tous droits réservés.
