import { COLLECTION_I18N } from './collection-i18n.js';
import { FUTURE_I18N } from './future-i18n.js';
// =============================================================
//  AÉON — Langues : français, English
// =============================================================
export const LANGS = [
  // html : attribut lang de la page ; tts : langue de la voix
  { code: 'fr', label: 'Français', short: 'FR', dir: 'ltr', voice: 'fr-FR', tts: 'fr', html: 'fr' },
  { code: 'en', label: 'English', short: 'EN', dir: 'ltr', voice: 'en-US', tts: 'en', html: 'en' },
];

export const UI = {
  fr: {
    museum: 'Musée des réussites humaines', explore: 'Explorez le temps.',
    entranceText: 'Une traversée de quarante ans de découvertes, de courage et d’imagination.',
    startIn2006: 'Votre voyage commence en 2006.', resume: y => 'Reprise de la visite : salle ' + y + '.',
    threshold: '01 / LE SEUIL DU TEMPS', guided: 'Visite guidée', guidedHint: 'Museo vous fait visiter toutes les salles, une par une.',
    free: 'Choisir ma salle', freeHint: 'Entrez dans le hall et choisissez la période que vous voulez.',
    stop: 'Arrêter la visite', launch: 'Lancer la visite', visited: n => n + '/5 périodes visitées',
    expedition: 'EXPÉDITION TEMPORELLE · 2006 — 2046', hallTitle1: 'Chaque porte,', hallTitle2: 'une nouvelle époque.',
    hallChoose: 'Cliquez sur une porte : Museo vous y conduit.', hallTour: 'Museo vous accompagne dans le temps.',
    leaving: 'Museo vous raccompagne vers la sortie…', thanks: 'La visite est terminée. Merci et au revoir ! Retour à l’accueil…',
    futureNote: 'Les salles du futur sont des scénarios prospectifs imaginés par notre équipe, pas des prédictions.',
    shop: 'Boutique du musée', shopTitle: 'Boutique du musée AÉON', shopSub: 'Fiche produit Caméléon · défi Decathlon', shopBack: 'Retour au musée', shopFrame: 'Boutique du musée : fiche produit qui s’adapte à chaque article', shopFull: 'Ouvrir en pleine page', shopNote: 'Page en français',
    playPingu: 'Jouer avec notre Pingu', adBadge: 'Publicité', adTitle: 'Défi Pingu · KPS — L’aventure glacée', gameHelp: 'Flèches : bouger · Espace : sauter · F : lancer', adSkipIn: n => `Passer dans ${n} s`, adSkip: 'Passer', adWin: 'Défi réussi !', adLose: 'Défi perdu !', adStats: (f, s) => `Poissons ${f} · ${s} points`, adBack: n => `Retour au musée dans ${n} s…`, adBackNow: 'Retour au musée',
    real: 'Histoire réelle', imagined: 'Futur imaginé', planned: 'Programme prévu', planNote: 'Ce programme est officiellement prévu.', enterRoom: 'Entrer', roomOf: 'Salle',
    rooms: ['Les premiers pas', 'Notre présent', 'La transition totale', 'L’ère interplanétaire', 'Le monde de 2046'],
    roomDesc: ['Smartphones, Mars, CERN et Accord de Paris.', 'Trou noir, vaccins ARN, James Webb, IA.', 'IA émotionnelle, avions sans pilote, Lune et Mars.', 'Cités martiennes, fusion, IA sensibles.', 'Saturne, Encelade et la Terre jardin.'],
    works: n => n + ' œuvres', prev: 'Précédente', next: 'Suivante', listen: 'Écouter Museo', stopVoice: 'Arrêter la voix',
    backHall: 'Retour au hall', otherRooms: 'Changer de salle', allWorks: 'Toutes les œuvres de la salle',
    tourOn: 'Visite guidée en cours', pause: 'Pause', play: 'Visite guidée', fiction: 'Scénario prospectif imaginé par notre équipe.',
    photoMissing: 'Photographie indisponible', exit: 'SORTIE', by: 'Œuvre', of: 'sur', language: 'Langue',
    fullTour: 'Visite guidée complète', footer: '© 2026 AÉON · Tous droits réservés',
    voiceMissing: 'La voix ne peut pas jouer : vérifiez le son et la connexion internet. Le texte reste affiché.',
    voiceOn: 'Museo parle français', voiceOff: 'Voix indisponible', voiceOnline: 'voix en ligne',
    orbitEyebrow: 'Voyage 2006 → 2046', orbitTitle: 'Quarante ans autour de la Terre.',
    orbitText: 'Les cinq salles du musée tournent autour de notre planète. Choisissez une époque : Museo vous y conduit.',
    orbitEnter: 'Entrer',
    aboutEyebrow: 'À propos', aboutTitle: 'Le musée AÉON',
    aboutText: 'AÉON est un musée virtuel des réussites humaines, de 2006 à 2046. Cinq salles retracent quarante ans de découvertes. Les deux premières racontent l’histoire réelle, avec des dates vérifiées ; les trois suivantes présentent « ce que nous devenons » : les scénarios prospectifs de notre équipe, de 2027 à 2046. Museo, votre guide, présente chaque œuvre à voix haute, en français ou en anglais.',
    aboutFeatures: [['5 salles, 40 ans', 'De 2006 à 2046, une époque par porte.'], ['221 événements', '60 réels datés au jour près et 161 scénarios de notre équipe.'], ['Guide vocal', 'Museo parle français ou anglais selon votre choix.'], ['Deux façons de visiter', 'Visite guidée salle après salle, ou salle au choix.'], ['Accessible', 'Texte toujours affiché, clavier, mouvements réduits.'], ['Boutique du musée', 'Une fiche produit « caméléon » qui change d’interface et de discours selon l’article (défi Decathlon).']],
    voiceBye: 'Et voilà, la visite est terminée ! Vous avez vu toutes les salles, de 2006 à 2046. Merci d’être venus au musée AÉON. Au revoir, et à bientôt !',
    voiceEntrance: 'Bienvenue au musée AÉON. Je suis Museo, votre guide. Ensemble, traversons quarante ans de découvertes, de 2006 à 2046.',
    voiceHallFree: 'Bienvenue dans le hall du musée AÉON. Cliquez sur une porte : je vous accompagne dans la salle de votre choix.',
    voiceHallTour: 'C’est parti : de 2006 jusqu’à 2046 !',
    welcome: (a, b, room) => `Bienvenue dans la salle ${room}, ${a === b ? 'consacrée à ' + a : 'de ' + a + ' à ' + b}.`,
  },
  en: {
    museum: 'Museum of Human Achievements', explore: 'Explore time.',
    entranceText: 'A forty-year journey of discoveries, courage and imagination.',
    startIn2006: 'Your journey begins in 2006.', resume: y => 'Resuming the visit: room ' + y + '.',
    threshold: '01 / THE THRESHOLD OF TIME', guided: 'Guided tour', guidedHint: 'Museo takes you through every room, one after the other.',
    free: 'Choose my room', freeHint: 'Enter the hall and pick the period you want to see.',
    stop: 'Stop the visit', launch: 'Start the visit', visited: n => n + '/5 periods visited',
    expedition: 'TIME EXPEDITION · 2006 — 2046', hallTitle1: 'Every door,', hallTitle2: 'a new era.',
    hallChoose: 'Click a door: Museo will take you there.', hallTour: 'Museo guides you through time.',
    leaving: 'Museo walks you to the exit…', thanks: 'The visit is over. Thank you and goodbye! Back to the entrance…',
    futureNote: 'The future rooms are prospective scenarios imagined by our team, not predictions.',
    shop: 'Museum shop', shopTitle: 'AÉON museum shop', shopSub: 'Chameleon product page · Decathlon challenge', shopBack: 'Back to the museum', shopFrame: 'Museum shop: a product page that adapts to each item', shopFull: 'Open full page', shopNote: 'Page in French',
    playPingu: 'Play with our Pingu', adBadge: 'Ad', adTitle: 'Pingu Challenge · KPS — The icy adventure', gameHelp: 'Arrows: move · Space: jump · F: throw', adSkipIn: n => `Skip in ${n} s`, adSkip: 'Skip', adWin: 'Challenge won!', adLose: 'Challenge lost!', adStats: (f, s) => `Fish ${f} · ${s} points`, adBack: n => `Back to the museum in ${n} s…`, adBackNow: 'Back to the museum',
    real: 'Real history', imagined: 'Imagined future', planned: 'Planned programme', planNote: 'This programme is officially planned.', enterRoom: 'Enter', roomOf: 'Room',
    rooms: ['First steps', 'Our present', 'The total transition', 'The interplanetary era', 'The world of 2046'],
    roomDesc: ['Smartphones, Mars, CERN and the Paris Agreement.', 'Black hole, mRNA vaccines, James Webb, AI.', 'Emotional AI, pilotless planes, the Moon and Mars.', 'Martian cities, fusion, sentient AI.', 'Saturn, Enceladus and the garden Earth.'],
    works: n => n + ' works', prev: 'Previous', next: 'Next', listen: 'Listen to Museo', stopVoice: 'Stop voice',
    backHall: 'Back to the hall', otherRooms: 'Change room', allWorks: 'All works in this room',
    tourOn: 'Guided tour in progress', pause: 'Pause', play: 'Guided tour', fiction: 'A prospective scenario imagined by our team.',
    photoMissing: 'Photograph unavailable', exit: 'EXIT', by: 'Work', of: 'of', language: 'Language',
    fullTour: 'Full guided tour', footer: '© 2026 AÉON · All rights reserved',
    voiceMissing: 'The voice cannot play: check the sound and the internet connection. The text stays on screen.',
    voiceOn: 'Museo speaks English', voiceOff: 'Voice unavailable', voiceOnline: 'online voice',
    orbitEyebrow: 'Journey 2006 → 2046', orbitTitle: 'Forty years around the Earth.',
    orbitText: 'The five rooms of the museum orbit our planet. Choose an era: Museo will take you there.',
    orbitEnter: 'Enter',
    aboutEyebrow: 'About', aboutTitle: 'The AÉON museum',
    aboutText: 'AÉON is a virtual museum of human achievements, from 2006 to 2046. Five rooms trace forty years of discoveries. The first two tell real history, with verified dates; the next three show “what we become”: our team’s prospective scenarios, from 2027 to 2046. Museo, your guide, presents every work out loud, in French or in English.',
    aboutFeatures: [['5 rooms, 40 years', 'From 2006 to 2046, one era behind each door.'], ['221 events', '60 real ones dated to the day and 161 scenarios by our team.'], ['Voice guide', 'Museo speaks French or English, as you choose.'], ['Two ways to visit', 'A guided tour room after room, or the room of your choice.'], ['Accessible', 'Text always on screen, keyboard, reduced motion.'], ['Museum shop', 'A “chameleon” product page whose interface and wording change with each item (Decathlon challenge).']],
    voiceBye: 'And that’s it, the visit is over! You have seen every room, from 2006 to 2046. Thank you for coming to the AÉON museum. Goodbye, and see you soon!',
    voiceEntrance: 'Welcome to the AÉON museum. I am Museo, your guide. Together, let us travel through forty years of discoveries, from 2006 to 2046.',
    voiceHallFree: 'Welcome to the hall of the AÉON museum. Click a door: I will take you to the room of your choice.',
    voiceHallTour: 'Here we go: from 2006 to 2046!',
    welcome: (a, b, room) => `Welcome to the room ${room}, ${a === b ? 'devoted to ' + a : 'from ' + a + ' to ' + b}.`,
  },
};

// Icône de chaque œuvre (affichée sur l'affiche si la photo ne charge pas)
export const ICONS = {
  hpv: '💉', iphone: '📱', iss: '🛰️', curiosity: '🤖', higgs: '✨', 'crispr-outil': '✂️', philae: '☄️', paris: '🌍', solar: '☀️', ligo: '〰️',
  blackhole: '🕳️', rna: '🛡️', alphafold: '🧩', ingenuity: '🚁', webb: '🔭', dart: '🎯', crispr: '🩸', nobel: '🏅', malaria: '🦟', energy: '🔆',
  batterie: '🔋', grippe: '🧬', fusion: '⚡', muraille: '🌳', water: '💧', mars: '🔴', corail: '🪸', ferme: '🥬', reseau: '📡', space: '🌒', musee: '🏛️',
};

// Titres et textes des événements
export const ITEMS_I18N = {
  hpv: { en: ['HPV vaccination', 'In 2006, the first vaccines against the human papillomavirus were approved. They help prevent several cancers.'] },
  iphone: { en: ['The first iPhone', 'In 2007, the first iPhone made touchscreen smartphones popular and transformed communication.'] },
  iss: { en: ['International Space Station', 'International cooperation keeps building the space station and running research in orbit.'] },
  curiosity: { en: ['Curiosity on Mars', 'In 2012, the Curiosity rover landed on Mars to study its environment and past habitability.'] },
  higgs: { en: ['The Higgs boson', 'In 2012, physicists at CERN observed the Higgs boson, the particle that explains the mass of other particles.'] },
  'crispr-outil': { en: ['CRISPR genetic scissors', 'In 2012, Emmanuelle Charpentier and Jennifer Doudna described CRISPR-Cas9, a precise tool to edit DNA.'] },
  philae: { en: ['Philae lands on a comet', 'In 2014, the European Rosetta mission landed the Philae robot on a comet: a first in history.'] },
  paris: { en: ['The Paris Agreement', 'In 2015, countries adopted an international agreement to fight climate change.'] },
  solar: { en: ['Solar Impulse 2', 'In 2016, Solar Impulse 2 completed its flight around the world powered only by the sun.'] },
  ligo: { en: ['Gravitational waves', 'In 2016, the first direct detection of gravitational waves was announced: a new way to observe the universe.'] },
  blackhole: { en: ['First image of a black hole', 'In 2019, an international collaboration published the first image of a black hole’s shadow.'] },
  rna: { en: ['COVID-19 vaccines', 'In 2020, the first mRNA vaccines against COVID-19 were approved. They help protect against severe illness.'] },
  alphafold: { en: ['AlphaFold and proteins', 'In 2020, the AlphaFold AI predicted the shape of proteins and accelerated biology research.'] },
  ingenuity: { en: ['First flight on Mars', 'In 2021, the small Ingenuity helicopter made the first powered flight on another planet.'] },
  webb: { en: ['James Webb Telescope', 'In 2022, the first science images from the James Webb telescope revealed never-seen details of the universe.'] },
  dart: { en: ['Deflecting an asteroid', 'In 2022, the DART probe hit an asteroid and changed its path: planetary defence became real.'] },
  crispr: { en: ['CRISPR gene therapy', 'In 2023, the first approvals of a CRISPR-based therapy opened new hope for some blood diseases.'] },
  nobel: { en: ['Nobel Prize in Medicine', 'In 2023, the Nobel Prize in Medicine rewarded the discoveries that made mRNA vaccines possible.'] },
  malaria: { en: ['Malaria vaccination', 'In 2024, several African countries began adding malaria vaccination to their routine programmes.'] },
  energy: { en: ['Energy transition', 'Approaching 2026, the growth of solar power helps the move towards lower-carbon energy systems.'] },
  batterie: { en: ['The salt battery', 'Imagine sodium batteries, with no rare metals, storing daytime sunshine to light millions of homes at night.'] },
  grippe: { en: ['The universal flu vaccine', 'Imagine a single vaccine that protects against every flu, with no booster each winter.'] },
  fusion: { en: ['The first fusion power plant', 'Imagine a fusion plant producing clean electricity with no CO₂, like a little sun on Earth.'] },
  muraille: { en: ['The Great Green Wall', 'Imagine an 8,000 km belt of forests across Africa, planted by drones and villagers, stopping the desert.'] },
  water: { en: ['Clean water for all', 'Imagine local solar stations bringing drinking water to many more communities.'] },
  mars: { en: ['First steps on Mars', 'Imagine an international team walking on Mars and growing the first lettuces there.'] },
  corail: { en: ['Coral reefs are reborn', 'Imagine heat-resistant corals, replanted by thousands of volunteers, bringing the oceans back to life.'] },
  ferme: { en: ['Vertical farms', 'Imagine farming towers feeding cities with far less water and no pesticides.'] },
  reseau: { en: ['The interplanetary Internet', 'Imagine a laser network linking Earth, the Moon and Mars: you can call your family on another planet.'] },
  space: { en: ['A sustainable lunar laboratory', 'Imagine an international lunar lab that recycles its water and runs on renewable energy.'] },
  musee: { en: ['The AÉON museum opens', 'Imagine the museum of human achievements, open to everyone, to inspire future generations.'] },
};

// Renvoie le titre et le texte d'une œuvre dans la langue choisie
export function tr(item, lang) {
  if (lang !== 'fr' && ITEMS_I18N[item.id]?.[lang]) { const [t, d] = ITEMS_I18N[item.id][lang]; return { title: t, text: d }; }
  return { title: item.titre, text: item.description };
}

// Œuvres réelles 2006–2026 (d'après les PDF)
Object.assign(ITEMS_I18N, COLLECTION_I18N);
// Salles du futur 2026–2046 (d'après les deux volumes « Prospective Humaine »)
Object.assign(ITEMS_I18N, FUTURE_I18N);

// Date exacte d'une œuvre dans la langue choisie (« 15 janvier 2006 », « January 15, 2006 »)
const DATE_LOCALE = { fr: 'fr-FR', en: 'en-US' };
export function fullDate(item, lang) {
  if (!item.day) return String(item.date);
  const [y, m, d] = item.day.split('-').map(Number);
  if (!d) return new Intl.DateTimeFormat(DATE_LOCALE[lang] || 'fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, 1));
  return new Intl.DateTimeFormat(DATE_LOCALE[lang] || 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, d));
}
