import { COLLECTION_I18N } from './collection-i18n.js';
// =============================================================
//  AÉON — Langues : français, العربية, English
// =============================================================
export const LANGS = [
  // html : attribut lang de la page ; tts : langue de la voix
  { code: 'fr', label: 'Français', short: 'FR', dir: 'ltr', voice: 'fr-FR', tts: 'fr', html: 'fr' },
  { code: 'ar', label: 'العربية', short: 'ع', dir: 'rtl', voice: 'ar-SA', tts: 'ar', html: 'ar' },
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
    leaving: 'Museo vous raccompagne vers la sortie…', thanks: 'Merci pour votre visite ! Retour à l’accueil…',
    futureNote: 'Les salles futures sont des scénarios imaginaires, pas des prédictions.',
    real: 'Histoire réelle', imagined: 'Futur imaginé', enterRoom: 'Entrer', roomOf: 'Salle',
    rooms: ['Les premiers pas', 'Notre présent', 'Demain', 'Les horizons', 'Le monde de 2046'],
    roomDesc: ['Smartphones, Mars, CERN et Accord de Paris.', 'Trou noir, vaccins ARN, James Webb, IA.', 'Énergie propre, eau et forêts pour tous.', 'Mars, océans et fermes du futur.', 'La Lune et l’ouverture d’AÉON.'],
    works: n => n + ' œuvres', prev: 'Précédente', next: 'Suivante', listen: 'Écouter Museo', stopVoice: 'Arrêter la voix',
    backHall: 'Retour au hall', otherRooms: 'Changer de salle', allWorks: 'Toutes les œuvres de la salle',
    tourOn: 'Visite guidée en cours', pause: 'Pause', play: 'Visite guidée', fiction: 'Ce scénario est imaginaire.',
    photoMissing: 'Photographie indisponible', exit: 'SORTIE', by: 'Œuvre', of: 'sur', language: 'Langue',
    fullTour: 'Visite guidée complète', footer: '© 2026 AÉON · Tous droits réservés',
    voiceMissing: 'La voix ne peut pas jouer : vérifiez le son et la connexion internet. Le texte reste affiché.',
    voiceOn: 'Museo parle français', voiceOff: 'Voix indisponible', voiceOnline: 'voix en ligne',
    welcome: (a, b, room) => `Bienvenue dans la salle ${room}, ${a === b ? 'consacrée à ' + a : 'de ' + a + ' à ' + b}.`,
  },
  ar: {
    museum: 'متحف إنجازات البشرية', explore: 'اكتشف الزمن.',
    entranceText: 'رحلة عبر أربعين عامًا من الاكتشافات والشجاعة والخيال.',
    startIn2006: 'تبدأ رحلتك في عام 2006.', resume: y => 'استئناف الزيارة: قاعة ' + y + '.',
    threshold: '01 / عتبة الزمن', guided: 'جولة مع مرشد', guidedHint: 'يرافقك ميوزيو في جميع القاعات، واحدة تلو الأخرى.',
    free: 'اختر قاعتي', freeHint: 'ادخل إلى البهو واختر الحقبة التي تريد زيارتها.',
    stop: 'إيقاف الزيارة', launch: 'بدء الزيارة', visited: n => n + '/5 حقب تمت زيارتها',
    expedition: 'رحلة عبر الزمن · 2006 — 2046', hallTitle1: 'كل باب،', hallTitle2: 'حقبة جديدة.',
    hallChoose: 'انقر على باب: سيقودك ميوزيو إليه.', hallTour: 'ميوزيو يرافقك عبر الزمن.',
    leaving: 'ميوزيو يرافقك نحو المخرج…', thanks: 'شكرًا لزيارتك! العودة إلى المدخل…',
    futureNote: 'قاعات المستقبل سيناريوهات متخيَّلة، وليست تنبؤات.',
    real: 'تاريخ حقيقي', imagined: 'مستقبل متخيَّل', enterRoom: 'ادخل', roomOf: 'قاعة',
    rooms: ['الخطوات الأولى', 'حاضرنا', 'الغد', 'الآفاق', 'عالم 2046'],
    roomDesc: ['الهواتف الذكية، المريخ، سيرن واتفاق باريس.', 'ثقب أسود، لقاحات الحمض النووي الريبي، جيمس ويب، الذكاء الاصطناعي.', 'طاقة نظيفة، ماء وغابات للجميع.', 'المريخ والمحيطات ومزارع المستقبل.', 'القمر وافتتاح متحف إيون.'],
    works: n => n + ' أعمال', prev: 'السابق', next: 'التالي', listen: 'استمع إلى ميوزيو', stopVoice: 'إيقاف الصوت',
    backHall: 'العودة إلى البهو', otherRooms: 'تغيير القاعة', allWorks: 'جميع أعمال القاعة',
    tourOn: 'الجولة المرشدة جارية', pause: 'إيقاف مؤقت', play: 'جولة مع مرشد', fiction: 'هذا السيناريو متخيَّل.',
    photoMissing: 'الصورة غير متوفرة', exit: 'مخرج', by: 'العمل', of: 'من', language: 'اللغة',
    fullTour: 'جولة كاملة مع مرشد', footer: '© 2026 إيون · جميع الحقوق محفوظة',
    voiceMissing: 'تعذّر تشغيل الصوت: تحقّق من مكبّر الصوت والاتصال بالإنترنت. النص يبقى معروضًا.',
    voiceOn: 'ميوزيو يتكلم العربية', voiceOff: 'الصوت غير متوفر', voiceOnline: 'صوت عبر الإنترنت',
    welcome: (a, b, room) => `مرحبًا بكم في قاعة ${room}، ${a === b ? 'المخصّصة لعام ' + a : 'من عام ' + a + ' إلى عام ' + b}.`,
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
    leaving: 'Museo walks you to the exit…', thanks: 'Thank you for visiting! Back to the entrance…',
    futureNote: 'Future rooms are imagined scenarios, not predictions.',
    real: 'Real history', imagined: 'Imagined future', enterRoom: 'Enter', roomOf: 'Room',
    rooms: ['First steps', 'Our present', 'Tomorrow', 'Horizons', 'The world of 2046'],
    roomDesc: ['Smartphones, Mars, CERN and the Paris Agreement.', 'Black hole, mRNA vaccines, James Webb, AI.', 'Clean energy, water and forests for all.', 'Mars, oceans and farms of the future.', 'The Moon and the opening of AÉON.'],
    works: n => n + ' works', prev: 'Previous', next: 'Next', listen: 'Listen to Museo', stopVoice: 'Stop voice',
    backHall: 'Back to the hall', otherRooms: 'Change room', allWorks: 'All works in this room',
    tourOn: 'Guided tour in progress', pause: 'Pause', play: 'Guided tour', fiction: 'This scenario is imagined.',
    photoMissing: 'Photograph unavailable', exit: 'EXIT', by: 'Work', of: 'of', language: 'Language',
    fullTour: 'Full guided tour', footer: '© 2026 AÉON · All rights reserved',
    voiceMissing: 'The voice cannot play: check the sound and the internet connection. The text stays on screen.',
    voiceOn: 'Museo speaks English', voiceOff: 'Voice unavailable', voiceOnline: 'online voice',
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
  hpv: { ar: ['لقاح فيروس الورم الحليمي', 'في عام 2006، تمت الموافقة على أول اللقاحات ضد فيروس الورم الحليمي البشري. وهي تساعد على الوقاية من عدة أنواع من السرطان.'],
         en: ['HPV vaccination', 'In 2006, the first vaccines against the human papillomavirus were approved. They help prevent several cancers.'] },
  iphone: { ar: ['أول آيفون', 'في عام 2007، نشر أول آيفون الهواتف الذكية ذات الشاشة اللمسية وغيّر طريقة تواصلنا.'],
            en: ['The first iPhone', 'In 2007, the first iPhone made touchscreen smartphones popular and transformed communication.'] },
  iss: { ar: ['محطة الفضاء الدولية', 'يتيح التعاون الدولي مواصلة بناء محطة الفضاء وإجراء الأبحاث في المدار.'],
         en: ['International Space Station', 'International cooperation keeps building the space station and running research in orbit.'] },
  curiosity: { ar: ['كيوريوسيتي على المريخ', 'في عام 2012، هبطت المركبة كيوريوسيتي على المريخ لدراسة بيئته وقابليته للحياة في الماضي.'],
               en: ['Curiosity on Mars', 'In 2012, the Curiosity rover landed on Mars to study its environment and past habitability.'] },
  higgs: { ar: ['بوزون هيغز', 'في عام 2012، رصد الفيزيائيون في سيرن بوزون هيغز، الجسيم الذي يفسّر كتلة الجسيمات الأخرى.'],
           en: ['The Higgs boson', 'In 2012, physicists at CERN observed the Higgs boson, the particle that explains the mass of other particles.'] },
  'crispr-outil': { ar: ['المقص الجيني كريسبر', 'في عام 2012، وصفت إيمانويل شاربنتييه وجينيفر دودنا أداة كريسبر-كاس9، وهي أداة دقيقة لتعديل الحمض النووي.'],
                    en: ['CRISPR genetic scissors', 'In 2012, Emmanuelle Charpentier and Jennifer Doudna described CRISPR-Cas9, a precise tool to edit DNA.'] },
  philae: { ar: ['فيلة يهبط على مذنّب', 'في عام 2014، أنزلت البعثة الأوروبية روزيتا الروبوت فيلة على سطح مذنّب: سابقة في التاريخ.'],
            en: ['Philae lands on a comet', 'In 2014, the European Rosetta mission landed the Philae robot on a comet: a first in history.'] },
  paris: { ar: ['اتفاق باريس', 'في عام 2015، اعتمدت الدول اتفاقًا دوليًا لمكافحة تغيّر المناخ.'],
           en: ['The Paris Agreement', 'In 2015, countries adopted an international agreement to fight climate change.'] },
  solar: { ar: ['سولار إمبلس 2', 'في عام 2016، أكملت الطائرة سولار إمبلس 2 رحلتها حول العالم بفضل الطاقة الشمسية وحدها.'],
           en: ['Solar Impulse 2', 'In 2016, Solar Impulse 2 completed its flight around the world powered only by the sun.'] },
  ligo: { ar: ['موجات الجاذبية', 'في عام 2016، أُعلن عن أول رصد مباشر لموجات الجاذبية، فأصبحت هناك طريقة جديدة لرصد الكون.'],
          en: ['Gravitational waves', 'In 2016, the first direct detection of gravitational waves was announced: a new way to observe the universe.'] },
  blackhole: { ar: ['أول صورة لثقب أسود', 'في عام 2019، نشر تعاون دولي أول صورة لظل ثقب أسود.'],
               en: ['First image of a black hole', 'In 2019, an international collaboration published the first image of a black hole’s shadow.'] },
  rna: { ar: ['لقاحات كوفيد-19', 'في عام 2020، تمت الموافقة على أول لقاحات الحمض النووي الريبي المرسال ضد كوفيد-19، وهي تحمي من الحالات الخطيرة.'],
         en: ['COVID-19 vaccines', 'In 2020, the first mRNA vaccines against COVID-19 were approved. They help protect against severe illness.'] },
  alphafold: { ar: ['ألفا فولد والبروتينات', 'في عام 2020، تنبّأ الذكاء الاصطناعي ألفا فولد بشكل البروتينات وسرّع البحث في علم الأحياء.'],
               en: ['AlphaFold and proteins', 'In 2020, the AlphaFold AI predicted the shape of proteins and accelerated biology research.'] },
  ingenuity: { ar: ['أول طيران على المريخ', 'في عام 2021، نفّذت المروحية الصغيرة إنجينيويتي أول طيران بمحرّك على كوكب آخر.'],
               en: ['First flight on Mars', 'In 2021, the small Ingenuity helicopter made the first powered flight on another planet.'] },
  webb: { ar: ['تلسكوب جيمس ويب', 'في عام 2022، كشفت أولى الصور العلمية لتلسكوب جيمس ويب تفاصيل غير مسبوقة عن الكون.'],
          en: ['James Webb Telescope', 'In 2022, the first science images from the James Webb telescope revealed never-seen details of the universe.'] },
  dart: { ar: ['تحويل مسار كويكب', 'في عام 2022، اصطدم المسبار دارت بكويكب وغيّر مساره: أصبح الدفاع عن الكوكب حقيقة.'],
          en: ['Deflecting an asteroid', 'In 2022, the DART probe hit an asteroid and changed its path: planetary defence became real.'] },
  crispr: { ar: ['العلاج الجيني بكريسبر', 'في عام 2023، فتحت أولى الموافقات على علاج يستخدم كريسبر آفاقًا جديدة لبعض أمراض الدم.'],
            en: ['CRISPR gene therapy', 'In 2023, the first approvals of a CRISPR-based therapy opened new hope for some blood diseases.'] },
  nobel: { ar: ['جائزة نوبل في الطب', 'في عام 2023، كافأت جائزة نوبل في الطب الاكتشافات التي جعلت لقاحات الحمض النووي الريبي المرسال ممكنة.'],
           en: ['Nobel Prize in Medicine', 'In 2023, the Nobel Prize in Medicine rewarded the discoveries that made mRNA vaccines possible.'] },
  malaria: { ar: ['التطعيم ضد الملاريا', 'في عام 2024، بدأت عدة دول أفريقية إدراج التطعيم ضد الملاريا في برامجها الروتينية.'],
             en: ['Malaria vaccination', 'In 2024, several African countries began adding malaria vaccination to their routine programmes.'] },
  energy: { ar: ['التحوّل الطاقي', 'مع اقتراب عام 2026، يساهم تطوّر الطاقة الشمسية في الانتقال نحو أنظمة طاقة أقل انبعاثًا للكربون.'],
            en: ['Energy transition', 'Approaching 2026, the growth of solar power helps the move towards lower-carbon energy systems.'] },
  batterie: { ar: ['بطارية الملح', 'لنتخيّل بطاريات من الصوديوم، دون معادن نادرة، تخزّن شمس النهار لتضيء ليالي ملايين المنازل.'],
              en: ['The salt battery', 'Imagine sodium batteries, with no rare metals, storing daytime sunshine to light millions of homes at night.'] },
  grippe: { ar: ['اللقاح الشامل ضد الإنفلونزا', 'لنتخيّل لقاحًا واحدًا يحمي من جميع أنواع الإنفلونزا، دون جرعة جديدة كل شتاء.'],
            en: ['The universal flu vaccine', 'Imagine a single vaccine that protects against every flu, with no booster each winter.'] },
  fusion: { ar: ['أول محطة اندماج نووي', 'لنتخيّل محطة اندماج نووي تنتج كهرباء نظيفة دون ثاني أكسيد الكربون، كشمس صغيرة على الأرض.'],
            en: ['The first fusion power plant', 'Imagine a fusion plant producing clean electricity with no CO₂, like a little sun on Earth.'] },
  muraille: { ar: ['السور الأخضر العظيم', 'لنتخيّل حزامًا من الغابات طوله 8000 كيلومتر عبر أفريقيا، تزرعه الطائرات المسيّرة والقرويون، يوقف زحف الصحراء.'],
              en: ['The Great Green Wall', 'Imagine an 8,000 km belt of forests across Africa, planted by drones and villagers, stopping the desert.'] },
  water: { ar: ['ماء نظيف للجميع', 'لنتخيّل محطات شمسية محلية تجعل مياه الشرب في متناول مزيد من المجتمعات.'],
           en: ['Clean water for all', 'Imagine local solar stations bringing drinking water to many more communities.'] },
  mars: { ar: ['الخطوات الأولى على المريخ', 'لنتخيّل فريقًا دوليًا يمشي على المريخ ويزرع فيه أولى أوراق الخس.'],
          en: ['First steps on Mars', 'Imagine an international team walking on Mars and growing the first lettuces there.'] },
  corail: { ar: ['الشعاب المرجانية تولد من جديد', 'لنتخيّل شعابًا مرجانية تقاوم الحرارة، يعيد آلاف المتطوعين زراعتها، فتعود الحياة إلى المحيطات.'],
            en: ['Coral reefs are reborn', 'Imagine heat-resistant corals, replanted by thousands of volunteers, bringing the oceans back to life.'] },
  ferme: { ar: ['المزارع العمودية', 'لنتخيّل أبراجًا زراعية تُطعم المدن بكمية أقل بكثير من الماء ودون مبيدات.'],
           en: ['Vertical farms', 'Imagine farming towers feeding cities with far less water and no pesticides.'] },
  reseau: { ar: ['الإنترنت بين الكواكب', 'لنتخيّل شبكة ليزر بين الأرض والقمر والمريخ: يمكنك الاتصال بعائلتك على كوكب آخر.'],
            en: ['The interplanetary Internet', 'Imagine a laser network linking Earth, the Moon and Mars: you can call your family on another planet.'] },
  space: { ar: ['مختبر قمري مستدام', 'لنتخيّل مختبرًا قمريًا دوليًا يعيد تدوير مياهه ويستخدم الطاقات المتجددة.'],
           en: ['A sustainable lunar laboratory', 'Imagine an international lunar lab that recycles its water and runs on renewable energy.'] },
  musee: { ar: ['متحف إيون يفتح أبوابه', 'لنتخيّل متحف إنجازات البشرية، مفتوحًا للجميع، ليُلهم الأجيال القادمة.'],
           en: ['The AÉON museum opens', 'Imagine the museum of human achievements, open to everyone, to inspire future generations.'] },
};

// Renvoie le titre et le texte d'une œuvre dans la langue choisie
export function tr(item, lang) {
  if (lang !== 'fr' && ITEMS_I18N[item.id]?.[lang]) { const [t, d] = ITEMS_I18N[item.id][lang]; return { title: t, text: d }; }
  return { title: item.titre, text: item.description };
}

// Œuvres réelles 2006–2026 (d'après les PDF)
Object.assign(ITEMS_I18N, COLLECTION_I18N);

// Date exacte d'une œuvre dans la langue choisie (« 15 janvier 2006 », « 15 يناير 2006 », « January 15, 2006 »)
const DATE_LOCALE = { fr: 'fr-FR', ar: 'ar-u-nu-latn', en: 'en-US' };
export function fullDate(item, lang) {
  if (!item.day) return String(item.date);
  const [y, m, d] = item.day.split('-').map(Number);
  return new Intl.DateTimeFormat(DATE_LOCALE[lang] || 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, d));
}
