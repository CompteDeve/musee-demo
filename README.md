# AÉON · Musée des réussites humaines

AÉON propose un voyage de 2006 à 2046 pour la Nuit de l’Info 2026. Au retour d’une expédition en 2046, le visiteur retrouve Museo et cinq portes temporelles. Les collections documentent des réalisations historiques et présentent les salles 2036 et 2046 comme des scénarios fictifs.

## Lancer et compiler

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Vite affiche l’adresse locale dans le terminal. La commande `npm run preview` sert le contenu de `dist/` après compilation.

## Parcours

- **Visite guidée** avec transitions, pause, reprise et arrêt. Les commandes manuelles permettent de reprendre la main depuis une salle ou depuis le hall.
- **Exploration libre** par les portes de la frise. Dans chaque salle, l’œuvre et son détail ouvrent les commentaires correspondants. Les fiches historiques renvoient à leurs sources.
- **Museo** répond à des intentions prédéfinies, par exemple « salle 2036 », « explique cette invention », « répète la narration » ou « mettre en pause ». Les réponses utilisent les données et règles locales.
- **Passeport temporel** avec salles, œuvres, badges, quiz, score, certificat symbolique et réinitialisation. La progression reste dans le navigateur via `localStorage`.
- **Construisons 2046** propose des choix sur l’énergie, l’eau, la santé, l’éducation et l’environnement. Le scénario résultant est fictif et illustratif.
- **Accessibilité** avec commandes natives, lien d’évitement, focus visible, fermeture des dialogues avec Échap et réglage des animations compatible avec la préférence système. Le texte reste disponible lorsque la voix est désactivée ou indisponible.

## Choix techniques

React 19, Vite, Tailwind CSS et CSS pour les scènes architecturales. Les collections sont dans `src/inventions.json`, les illustrations et le logo dans `public/`. L’application est statique et les fonctionnalités principales n’exigent ni backend ni clé API. La voix s’appuie sur la Web Speech API et son fonctionnement dépend du navigateur.

## Vercel

Dans les réglages du projet, choisissez le preset **Vite**, la racine du dépôt, la commande de build `npm run build` et le dossier de sortie `dist`. Les ressources publiques sont copiées à la racine du build et le musée utilise une seule URL. Aucune règle de réécriture ni variable d’environnement n’est nécessaire pour cette configuration. [Documentation Vite sur Vercel](https://vercel.com/docs/frameworks/frontend/vite)
