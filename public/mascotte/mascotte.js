/* =========================================================
 *  MASCOTTE — la mascotte qui fonctionne et qui bouge (personne 2)
 *
 *  Installation (2 lignes, dans chaque page) :
 *    <link rel="stylesheet" href="mascotte/mascotte.css">
 *    <script src="mascotte/mascotte.js" data-nom="Fraisbot"></script>
 *
 *  Utilisation :
 *    Mascotte.parler("Bonjour !");
 *    Mascotte.parler("Erreur ici", { type: 'erreur', importance: 1, element: champ });
 * ========================================================= */
(function () {
  'use strict';

  /* ---------- Réglages ---------- */
  const script = document.currentScript;
  const DOSSIER_IMAGES = script ? script.src.replace(/[^/]*$/, '') + 'images/' : 'images/';
  const NOM = (script && script.dataset.nom) || 'Museo';
  const CLE = 'mascotte-reglages';
  const DEFAUT = { endormie: false, silenceJusqua: 0, niveau: 2, masques: [], position: null, voix: false };
  // Voix : Piper (gratuit, dans le navigateur). Réglages de la voix de Fraisbot :
  const VOIX_PIPER = {
    voix: (script && script.dataset.voixPiper) || 'fr_FR-siwis-medium', // voix de base
    vitesse: 1.2,            // plus haut = plus aigu (1.3 = très « dessin animé »)
    robot: 0.1,              // 0 = normal, 0.5 = très robot
    frequenceRobot: 40        // vibration de l'effet robot
  };
  const DOSSIER_MASCOTTE = script ? script.src.replace(/[^/]*$/, '') : '';

  // Piper a besoin de "onnxruntime-web" : on indique au navigateur où le trouver
  (function ajouterImportMap() {
    if (document.querySelector('script[type="importmap"]')) return;
    const carte = document.createElement('script');
    carte.type = 'importmap';
    carte.textContent = JSON.stringify({ imports: {
      'onnxruntime-web': 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/+esm'
    } });
    (document.head || document.documentElement).appendChild(carte);
  })();

  // Quelle image pour quelle situation
  const IMAGE_PAR_TYPE = {
    accueil: 'coucou', erreur: 'inquiet', aide: 'pensif',
    'bouton-bloque': 'confus', succes: 'bravo', info: 'neutre'
  };
  const IMAGE_PAR_EXPRESSION = {
    content: 'satisfait', pensif: 'pensif', inquiet: 'inquiet', endormi: 'endormi'
  };
  const IMAGES = ['neutre', 'coucou', 'pensif', 'inquiet', 'montre', 'confus',
                  'bravo', 'baille', 'endormi', 'surpris', 'satisfait'];
  /* ---------- Bouches : une configuration par expression ----------
   * Mesurées sur les images 256 × 256, en % de l'image (0 à 100).
   *   x, y      : centre de la bouche dessinée sur l'image
   *   largeur   : largeur de la bouche dessinée
   *   hauteur   : ouverture maximale quand la voix est forte
   *   courbe    : creux du trait (+ = sourire, − = bouche inquiète)
   *   rotation  : inclinaison de la bouche, en degrés
   *   forme :
   *     'sourire' / 'inquiet' : une ouverture sombre apparaît SOUS le trait dessiné
   *                             et suit sa courbe → l'émotion est conservée.
   *     'rond'                : la bouche en « o » grandit et rétrécit.
   *     'machoire'            : bouche déjà ouverte sur l'image → on étire le vrai
   *                             dessin de la bouche vers le bas (la mâchoire descend).
   *     'aucune'              : pas de bouche animée (yeux fermés, sommeil…).
   * Pour régler une bouche : modifier ses valeurs ici, rien d'autre.
   */
  const BOUCHES = Object.fromEntries(IMAGES.map(n => [n, n === 'endormi' ? {forme:'aucune'} : {forme:'sourire',x:50,y:56,largeur:10,hauteur:4,courbe:1.4,rotation:0}]));
  const SANS_BOUCHE = { forme: 'aucune' };

  // Types pour lesquels la mascotte marche jusqu'à l'élément concerné
  const TYPES_QUI_MONTRENT = ['erreur', 'aide', 'bouton-bloque'];
  // Image affichée quand Fraisbot arrive à côté du champ.
  // Vide = il garde l'émotion du message (inquiet, pensif, confus).
  // Mettre le nom d'une image (par exemple 'montre') pour en utiliser une autre.
  const IMAGE_EN_MONTRANT = 'montre';
  // Sens dans lequel le doigt pointe sur cette image : 'gauche' ou 'droite'
  const MONTRE_POINTE_VERS = 'gauche';
  // Types soumis à l'anti-spam (aides que l'utilisateur n'a pas demandées)
  const TYPES_ANTI_SPAM = ['aide', 'astuce'];
  const ANTI_SPAM_MS = 20000;

  const animationsReduites = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- État ---------- */
  let r = charger();
  const el = {};
  const attente = [];
  let imageCourante = '';
  let dernierConseil = 0;
  let idCourant = null;
  let minuteurBulle = null;
  let survol = false;
  let ailleurs = false;     // true = elle est partie montrer un champ
  let contexteAudio = null; // un seul contexte audio pour toute la page
  let voixEnPreparation = false;
  const bouche = { cible: 0, valeur: 0, boucle: 0, image: '' };

  /* ---------- Mémoire (localStorage) ---------- */
  function charger() {
    try {
      return Object.assign({}, DEFAUT, JSON.parse(localStorage.getItem(CLE)) || {});
    } catch (e) {
      return Object.assign({}, DEFAUT);
    }
  }
  function sauver() {
    try { localStorage.setItem(CLE, JSON.stringify(r)); } catch (e) { /* stockage bloqué */ }
  }

  /* ---------- Images ---------- */
  function changerExpression(nom) {
    if (!el.img || imageCourante === nom) return;
    el.img.src = DOSSIER_IMAGES + nom + '.svg';
    imageCourante = nom;
    el.root.dataset.expression = nom;
  }
  function prechargerImages() {
    IMAGES.forEach(function (nom) { new Image().src = DOSSIER_IMAGES + nom + '.svg'; });
  }
  function choisirImage(options) {
    return options.image ||
      IMAGE_PAR_TYPE[options.type] ||
      IMAGE_PAR_EXPRESSION[options.expression] ||
      'neutre';
  }

  /* ---------- Position ---------- */
  function taille() { return el.root.offsetWidth || 110; }

  function placer(x, y) {
    const t = taille();
    x = Math.min(Math.max(8, x), window.innerWidth - t - 8);
    y = Math.min(Math.max(8, y), window.innerHeight - t - 8);
    el.root.style.left = Math.round(x) + 'px';
    el.root.style.top = Math.round(y) + 'px';
    placerBulle(x, y);
  }

  function maison() {
    const t = taille();
    if (r.position) return r.position;
    return { x: window.innerWidth - t - 20, y: window.innerHeight - t - 20 };
  }

  function allerMaison() {
    const p = maison();
    el.root.classList.remove('miroir', 'm-cote-droite', 'm-cote-gauche');
    if (ailleurs) marcher();
    ailleurs = false;
    placer(p.x, p.y);
  }

  // La bulle s'ouvre du côté où il y a de la place
  function placerBulle(x, y) {
    const t = taille();
    el.root.classList.toggle('m-gauche', x + t / 2 < window.innerWidth / 2);
    el.root.classList.toggle('m-dessous', y < 230);
  }

  function marcher() {
    if (animationsReduites.matches) return;
    el.root.classList.add('marche');
    setTimeout(function () { el.root.classList.remove('marche'); }, 900);
  }

  function sauter() {
    if (animationsReduites.matches) return;
    el.root.classList.remove('saute');
    void el.root.offsetWidth; // relance l'animation
    el.root.classList.add('saute');
    setTimeout(function () { el.root.classList.remove('saute'); }, 500);
  }

  // Marche jusqu'à un élément et se place à côté, sans le cacher.
  // De préférence À DROITE (souvent vide dans un formulaire), sinon à gauche.
  function allerVers(cible, puis) {
    const zone = cible.getBoundingClientRect();
    if (zone.bottom < 0 || zone.top > window.innerHeight) return false; // pas visible
    const t = taille();
    let x;
    let miroir;
    if (zone.right + 12 + t <= window.innerWidth - 8) {
      x = zone.right + 12;                   // à droite : on retourne l'image pour montrer à gauche
      miroir = true;
    } else if (zone.left - t - 12 >= 8) {
      x = zone.left - t - 12;                // à gauche : elle montre vers la droite
      miroir = false;
    } else {
      return false;                          // pas de place : elle reste dans son coin
    }
    const y = zone.top + zone.height / 2 - t / 2;
    ailleurs = true;
    marcher();
    placer(x, y);
    const duree = animationsReduites.matches ? 0 : 900;
    setTimeout(function () {
      // miroir = true quand Fraisbot est à DROITE du champ (il doit montrer vers la gauche)
      const retourner = IMAGE_EN_MONTRANT && MONTRE_POINTE_VERS === 'gauche' ? !miroir : miroir;
      el.root.classList.toggle('miroir', retourner);
      // La bulle va sur le côté opposé au champ, pour ne pas le cacher
      const place = miroir ? window.innerWidth - (x + t) : x;
      el.root.classList.toggle('m-cote-droite', miroir && place > 250);
      el.root.classList.toggle('m-cote-gauche', !miroir && place > 250);
      if (IMAGE_EN_MONTRANT) changerExpression(IMAGE_EN_MONTRANT);
      if (puis) puis();
    }, duree);
    return true;
  }

  /* ---------- La bulle ---------- */
  function afficherBulle() {
    el.bulle.hidden = false;
    el.avatar.setAttribute('aria-expanded', 'true');
    placerBulle(el.root.offsetLeft, el.root.offsetTop);
    programmerFermeture();
  }

  function programmerFermeture() {
    clearTimeout(minuteurBulle);
    if (!el.menu.hidden) return; // menu ouvert : on ne ferme pas
    const longueur = el.texte.textContent.length;
    const duree = Math.min(15000, Math.max(5000, 3000 + longueur * 55));
    minuteurBulle = setTimeout(function () {
      if (survol || !el.menu.hidden) programmerFermeture();
      else cacherBulle();
    }, duree);
  }

  function cacherBulle() {
    const focusDedans = el.bulle.contains(document.activeElement);
    clearTimeout(minuteurBulle);
    arreterVoix();
    el.bulle.hidden = true;
    fermerMenu();
    el.avatar.setAttribute('aria-expanded', 'false');
    if (ailleurs) allerMaison();
    if (!r.endormie) changerExpression('neutre');
    // Si le focus était dans la bulle, il revient sur Fraisbot
    if (focusDedans) el.avatar.focus({ preventScroll: true });
  }

  /* ---------- Panneau Réglages ----------
   * Quand il est ouvert, la bulle devient un panneau : le message et ses
   * boutons sont masqués, et le focus va sur le titre (utile au clavier).
   */
  const AIDE_NIVEAU = {
    1: 'Seulement les erreurs importantes.',
    2: 'Les erreurs et les aides utiles.',
    3: 'Tous les conseils, pour découvrir l\u2019appli.'
  };
  const NOM_NIVEAU = { 1: 'peu', 2: 'normalement', 3: 'beaucoup' };

  function ouvrirMenu() {
    el.menu.hidden = false;
    el.bulle.classList.add('m-mode-reglages');
    el.boutonMenu.setAttribute('aria-expanded', 'true');
    clearTimeout(minuteurBulle);
    majMenu();
    afficherBulle();
    el.menuTitre.focus();
  }

  function fermerMenu(rendreFocus) {
    const etaitOuvert = !el.menu.hidden;
    const focusDedans = el.menu.contains(document.activeElement);
    el.menu.hidden = true;
    el.bulle.classList.remove('m-mode-reglages');
    el.boutonMenu.setAttribute('aria-expanded', 'false');
    // Le focus revient sur « Réglages » pour ne jamais se perdre
    if (etaitOuvert && (rendreFocus || focusDedans)) el.boutonMenu.focus({ preventScroll: true });
  }

  // Met le panneau à jour avec les réglages actuels
  function majMenu() {
    if (!el.menu) return;
    el.root.querySelectorAll('input[name="m-niveau"]').forEach(function (radio) {
      radio.checked = Number(radio.value) === r.niveau;
    });
    el.aideNiveau.textContent = AIDE_NIVEAU[r.niveau] || '';
    majBoutonVoix();

    const enPause = !r.endormie && Date.now() < r.silenceJusqua;
    el.etatPause.hidden = !enPause;
    if (enPause) {
      const fin = new Date(r.silenceJusqua);
      el.textePause.textContent = 'En silence jusqu\u2019à ' +
        fin.getHours() + ' h ' + String(fin.getMinutes()).padStart(2, '0') + '.';
    }

    const nbMasques = r.masques.length;
    el.boutonReafficher.hidden = nbMasques === 0;
    el.boutonReafficher.textContent = 'Réafficher les conseils masqués (' + nbMasques + ')';
  }

  /* ---------- Voix (Piper) ----------
   * Désactivée par défaut : l'utilisateur l'active dans les Réglages.
   * La bulle s'affiche TOUJOURS : la voix s'ajoute au texte, elle ne le remplace pas.
   * Le moteur (voix-piper.js) n'est chargé que si la voix est activée.
   */
  let moteurVoix = null;      // promesse du module
  let moduleVoix = null;      // module chargé
  let numeroLecture = 0;

  function chargerMoteurVoix() {
    if (!moteurVoix) {
      moteurVoix = import(DOSSIER_MASCOTTE + 'voix-piper.js').then(function (m) {
        moduleVoix = m;
        return m;
      });
      moteurVoix.catch(function () { moteurVoix = null; });
    }
    return moteurVoix;
  }

  function lireAVoixHaute(texte) {
    if (!r.voix) return;
    const numero = ++numeroLecture;
    chargerMoteurVoix().then(function (m) {
      if (numero !== numeroLecture) return;
      return m.dire(texte, VOIX_PIPER, {
        debut: function () { el.root.classList.add('parle'); },
        bouche: viserBouche,
        fin: function () {
          el.root.classList.remove('parle');
          fermerBouche();
        }
      });
    }).catch(function (e) {
      console.warn('[Mascotte] Voix indisponible :', e);
      el.root.classList.remove('parle');
      fermerBouche();
    });
  }

  function arreterVoix() {
    numeroLecture += 1;
    if (moduleVoix) moduleVoix.arreter();
    if (el.root) {
      el.root.classList.remove('parle');
      fermerBouche();
    }
  }

  /* ---------- Animation de la bouche, synchronisée sur la voix ----------
   * voix-piper.js envoie le volume (0 à 1) à chaque image.
   * 1. viserBouche()  : transforme le volume en ouverture voulue (on ignore le souffle).
   * 2. animerBouche() : se rapproche de cette ouverture en douceur
   *                     (s'ouvre vite, se referme plus lentement, comme une vraie bouche).
   * 3. dessinerBouche() : dessine la bouche adaptée à l'expression affichée.
   * Sans voix, la boucle s'arrête et la bouche reste celle de l'image.
   */
  function viserBouche(niveau) {
    const seuil = 0.08;
    bouche.cible = niveau < seuil ? 0 : Math.min(1, Math.pow((niveau - seuil) / 0.7, 0.8));
    lancerBouche();
  }

  function fermerBouche() {
    bouche.cible = 0;
    lancerBouche();
  }

  function lancerBouche() {
    if (!bouche.boucle && el.root) bouche.boucle = requestAnimationFrame(animerBouche);
  }

  function animerBouche() {
    const ecart = bouche.cible - bouche.valeur;
    bouche.valeur += ecart * (ecart > 0 ? 0.55 : 0.25);
    if (bouche.cible === 0 && bouche.valeur < 0.01) bouche.valeur = 0;
    dessinerBouche(bouche.valeur);
    bouche.boucle = (bouche.valeur > 0 || bouche.cible > 0) ? requestAnimationFrame(animerBouche) : 0;
  }

  function dessinerBouche(o) {
    const b = BOUCHES[imageCourante] || SANS_BOUCHE;
    el.root.style.setProperty('--m-ouverture', o.toFixed(3));
    const visible = o > 0.02 && b.forme !== 'aucune';
    el.bouche.style.visibility = visible ? 'visible' : 'hidden';
    if (!visible) return;

    const trait = b.forme === 'sourire' || b.forme === 'inquiet';
    el.boucheOuverte.style.display = trait ? '' : 'none';
    el.boucheRonde.style.display = b.forme === 'rond' ? '' : 'none';
    el.boucheMachoire.style.display = b.forme === 'machoire' ? '' : 'none';

    if (trait) {
      // Le haut suit le trait dessiné ; le bas descend selon le volume.
      const g = b.x - b.largeur / 2;
      const d = b.x + b.largeur / 2;
      const coin = b.y - b.courbe / 2;            // hauteur des coins de la bouche
      const ctrlHaut = b.y + b.courbe * 1.5;      // point de contrôle du trait
      const ctrlBas = ctrlHaut + 2 * b.hauteur * o;
      const chemin = 'M' + g + ' ' + coin +
        ' Q' + b.x + ' ' + ctrlHaut + ' ' + d + ' ' + coin +
        ' Q' + b.x + ' ' + ctrlBas + ' ' + g + ' ' + coin + ' Z';
      el.boucheCavite.setAttribute('d', chemin);
      el.boucheContour.setAttribute('d', chemin);
      el.boucheClip.setAttribute('d', chemin);
      const basMilieu = (coin + ctrlBas) / 2;
      el.boucheLangue.setAttribute('cx', b.x);
      el.boucheLangue.setAttribute('cy', basMilieu);
      el.boucheLangue.setAttribute('rx', b.largeur * 0.28);
      el.boucheLangue.setAttribute('ry', Math.max(0.01, b.hauteur * o * 0.45));
      el.boucheOuverte.setAttribute('transform', 'rotate(' + (b.rotation || 0) + ' ' + b.x + ' ' + b.y + ')');
    } else if (b.forme === 'rond') {
      el.boucheRonde.setAttribute('cx', b.x);
      el.boucheRonde.setAttribute('cy', b.y);
      el.boucheRonde.setAttribute('rx', b.largeur / 2 * (0.95 + 0.3 * o));
      el.boucheRonde.setAttribute('ry', b.hauteur / 2 * (0.95 + 0.6 * o));
    } else if (b.forme === 'machoire') {
      // On étire le vrai dessin de la bouche vers le bas, à partir de son bord haut.
      if (bouche.image !== imageCourante) {
        el.boucheImage.setAttribute('href', DOSSIER_IMAGES + imageCourante + '.svg');
        bouche.image = imageCourante;
      }
      const haut = b.y - b.hauteur / 2;
      const etirement = 1 + 0.3 * o;
      el.boucheMachoireClip.setAttribute('cx', b.x);
      el.boucheMachoireClip.setAttribute('cy', b.y + b.hauteur * 0.2);
      el.boucheMachoireClip.setAttribute('rx', b.largeur / 2 * 1.12);
      el.boucheMachoireClip.setAttribute('ry', b.hauteur / 2 * 1.5);
      el.boucheImage.setAttribute('transform',
        'translate(0 ' + haut + ') scale(1 ' + etirement + ') translate(0 ' + (-haut) + ')');
    }
  }

  function activerVoix() {
  // Créer et réveiller le contexte directement pendant le clic.
  const AudioCtx = window.AudioContext || window.webkitAudioContext;

  if (!AudioCtx) {
    console.error("Ce navigateur ne prend pas en charge Web Audio.");
    return;
  }

  // Un seul contexte audio, créé pendant le clic (sinon le navigateur bloque le son)
  contexteAudio = contexteAudio || new AudioCtx();
  const contexteUtilisateur = contexteAudio;
  const activationAudio = contexteUtilisateur.resume();

  r.voix = true;
  sauver();
  voixEnPreparation = true;
  majBoutonVoix('Je prépare ma voix… 0 %');
  changerExpression('pensif');

  chargerMoteurVoix()
    .then(function (m) {
      m.utiliserContexte(contexteUtilisateur);

      return activationAudio.then(function () {
        return m.preparer(VOIX_PIPER.voix, function (part) {
          if (part < 1) majBoutonVoix('Je prépare ma voix… ' + Math.round(part * 100) + ' %');
        });
      });
    })
    .then(function () {
      voixEnPreparation = false;
      majBoutonVoix();
      annoncer('Voix activée.');
      if (r.voix) {
        changerExpression('bravo');
        lireAVoixHaute('Voilà, maintenant je parle à voix haute !');
      }
    })
    .catch(function (e) {
      console.error("[Mascotte] Erreur de préparation vocale :", e);
      voixEnPreparation = false;
      r.voix = false;
      sauver();
      changerExpression('confus');
      majBoutonVoix('Impossible de charger la voix. Vérifie ta connexion Internet.', true);
      annoncer('Impossible de charger la voix.');
    });
}

  function desactiverVoix() {
    r.voix = false;
    sauver();
    arreterVoix();
    majBoutonVoix();
    changerExpression('satisfait');
    annoncer('Voix coupée.');
  }

  // Interrupteur de la voix + phrase d'état sous l'interrupteur
  function majBoutonVoix(etat, erreur) {
    if (!el.boutonVoix) return;
    el.boutonVoix.setAttribute('aria-checked', r.voix ? 'true' : 'false');
    el.boutonVoix.classList.toggle('m-en-cours', voixEnPreparation);
    el.etatVoix.classList.toggle('m-erreur', !!erreur);
    el.etatVoix.textContent = etat || (r.voix
      ? 'Activée : je lis mes messages à voix haute.'
      : 'Coupée : mes messages s\u2019affichent seulement.');
  }

  function annoncer(texte) {
    el.annonce.textContent = '';
    setTimeout(function () { el.annonce.textContent = NOM + ' : ' + texte; }, 50);
  }

  /* =========================================================
   *  parler() : LA fonction centrale.
   *  Elle décide si la mascotte a le droit de parler.
   * ========================================================= */
  function parler(texte, options) {
    options = options || {};
    if (!el.root) { attente.push([texte, options]); return false; }

    const importance = options.importance || 2;
    const id = options.id || texte;
    let raison = '';

    if (!options.force) {
      if (r.endormie) raison = 'endormie';
      else if (Date.now() < r.silenceJusqua) raison = 'silence';
      else if (importance > r.niveau) raison = 'niveau de bavardage';
      else if (r.masques.indexOf(id) !== -1) raison = 'conseil masqué';
      else if (TYPES_ANTI_SPAM.indexOf(options.type) !== -1 &&
               Date.now() - dernierConseil < ANTI_SPAM_MS) raison = 'anti-spam';
    }

    // Pour les tests : on signale chaque décision
    document.dispatchEvent(new CustomEvent('mascotte-a-parle', {
      detail: { texte: texte, options: options, affiche: !raison, raison: raison }
    }));
    if (raison) return false;

    if (TYPES_ANTI_SPAM.indexOf(options.type) !== -1) dernierConseil = Date.now();
    idCourant = options.force ? null : id;
    el.texte.textContent = texte;
    el.boutonMasquer.hidden = !idCourant;
    fermerMenu();
    annoncer(texte);
    if (options.muet) arreterVoix(); else lireAVoixHaute(texte);

    const image = choisirImage(options);
    const montrer = options.element && TYPES_QUI_MONTRENT.indexOf(options.type) !== -1;

    changerExpression(image);
    if (montrer && allerVers(options.element, afficherBulle)) return true;

    if (ailleurs) allerMaison();
    sauter();
    afficherBulle();
    return true;
  }

  /* ---------- Silence, sommeil, réveil ---------- */
  function majEtat() {
    const enPause = !r.endormie && Date.now() < r.silenceJusqua;
    el.root.classList.toggle('dort', r.endormie);
    el.root.classList.toggle('pause', enPause);
    el.avatar.setAttribute('aria-label', r.endormie
      ? NOM + ' dort. Appuie pour le réveiller.'
      : NOM + ", ta mascotte d'aide. Appuie pour lui parler.");
    majMenu();
  }

  function endormir() {
    arreterVoix();
    r.endormie = true;
    sauver();
    cacherBulle();
    majEtat();
    changerExpression('baille');
    setTimeout(function () { if (r.endormie) changerExpression('endormi'); }, 1300);
    annoncer('Je dors. Appuie sur moi pour me réveiller.');
  }

  function reveiller() {
    r.endormie = false;
    r.silenceJusqua = 0;
    sauver();
    majEtat();
    parler('Je suis réveillé ! Je reste discret, promis.', { force: true, image: 'surpris' });
    setTimeout(function () { if (imageCourante === 'surpris') changerExpression('neutre'); }, 1200);
  }

  function taire(minutes) {
    r.silenceJusqua = Date.now() + minutes * 60000;
    sauver();
    parler("D'accord, je me tais " + minutes + ' minutes.', { force: true, image: 'satisfait' });
    majEtat();
    setTimeout(majEtat, minutes * 60000 + 100);
  }

  function aideSurDemande() {
    const textePage = document.body.dataset.aidePage || '';
    parler('Coucou, je suis ' + NOM + ' ! ' +
      (textePage || 'Je suis là si tu as besoin.') +
      ' Tu peux me régler avec le bouton « Réglages ».', { force: true, image: 'coucou' });
  }

  /* ---------- Construction ---------- */
  function construire() {
    el.root = document.createElement('div');
    el.root.id = 'mascotte';
    el.root.innerHTML =
      '<div class="m-bulle" id="m-bulle" hidden>' +
        '<p class="m-texte"></p>' +
        '<div class="m-actions">' +
          '<button type="button" data-action="merci">Merci !</button>' +
          '<button type="button" data-action="masquer">Ne plus me dire ça</button>' +
          '<button type="button" class="m-bouton-reglages" data-action="menu" aria-expanded="false" aria-controls="m-menu">' +
            '<span aria-hidden="true">⚙</span> Réglages</button>' +
        '</div>' +
        '<div class="m-menu" id="m-menu" hidden>' +
          '<div class="m-menu-entete">' +
            '<p class="m-menu-titre" tabindex="-1"></p>' +
            '<button type="button" class="m-fermer" data-action="fermer-menu" aria-label="Fermer les réglages">' +
              '<span aria-hidden="true">✕</span></button>' +
          '</div>' +

          '<fieldset class="m-section">' +
            '<legend class="m-section-titre"></legend>' +
            '<div class="m-segments">' +
              '<input type="radio" name="m-niveau" id="m-niveau-1" value="1"><label for="m-niveau-1">Peu</label>' +
              '<input type="radio" name="m-niveau" id="m-niveau-2" value="2"><label for="m-niveau-2">Normal</label>' +
              '<input type="radio" name="m-niveau" id="m-niveau-3" value="3"><label for="m-niveau-3">Beaucoup</label>' +
            '</div>' +
            '<p class="m-aide" id="m-aide-niveau"></p>' +
          '</fieldset>' +

          '<div class="m-section">' +
            '<div class="m-ligne">' +
              '<span class="m-section-titre" id="m-titre-voix">Voix</span>' +
              '<button type="button" class="m-interrupteur" role="switch" aria-checked="false" ' +
                'aria-labelledby="m-titre-voix" aria-describedby="m-etat-voix" data-action="voix">' +
                '<span class="m-interrupteur-rond"></span></button>' +
            '</div>' +
            '<p class="m-aide" id="m-etat-voix" aria-live="polite"></p>' +
          '</div>' +

          '<div class="m-section">' +
            '<span class="m-section-titre">Faire une pause</span>' +
            '<div class="m-duo">' +
              '<button type="button" class="m-carte" data-action="taire">' +
                '<span class="m-carte-icone" aria-hidden="true">🤫</span>Silence 10 min</button>' +
              '<button type="button" class="m-carte" data-action="endormir">' +
                '<span class="m-carte-icone" aria-hidden="true">😴</span>Dormir</button>' +
            '</div>' +
            '<p class="m-aide m-etat-pause" hidden><span class="m-texte-pause"></span> ' +
              '<button type="button" class="m-lien" data-action="reprendre">Reprendre</button></p>' +
          '</div>' +

          '<div class="m-section m-section-plus">' +
            '<button type="button" class="m-lien" data-action="replacer">Remettre dans le coin</button>' +
            '<button type="button" class="m-lien" data-action="reafficher" hidden></button>' +
          '</div>' +
          '<p class="m-petit"><kbd>Échap</kbd> fermer · <kbd>Alt</kbd>+<kbd>Maj</kbd>+<kbd>P</kbd> dormir / réveiller</p>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="m-avatar" aria-controls="m-bulle" aria-expanded="false">' +
        '<span class="m-corps"><img alt="" draggable="false">' +
          '<svg class="m-bouche" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
            '<defs>' +
              '<clipPath id="m-clip-cavite"><path class="m-b-clip"/></clipPath>' +
              '<clipPath id="m-clip-machoire"><ellipse class="m-b-machoire-clip"/></clipPath>' +
            '</defs>' +
            '<g class="m-b-ouverte">' +
              '<path class="m-b-cavite"/>' +
              '<ellipse class="m-b-langue" clip-path="url(#m-clip-cavite)"/>' +
              '<path class="m-b-contour"/>' +
            '</g>' +
            '<ellipse class="m-b-rond"/>' +
            '<g class="m-b-machoire" clip-path="url(#m-clip-machoire)">' +
              '<image class="m-b-image" x="0" y="0" width="100" height="100" preserveAspectRatio="none"/>' +
            '</g>' +
          '</svg>' +
        '</span>' +
      '</button>' +
      '<div class="m-sr" role="status" aria-live="polite"></div>';

    el.bulle = el.root.querySelector('.m-bulle');
    el.texte = el.root.querySelector('.m-texte');
    el.menu = el.root.querySelector('.m-menu');
    el.boutonMenu = el.root.querySelector('[data-action="menu"]');
    el.boutonMasquer = el.root.querySelector('[data-action="masquer"]');
    el.avatar = el.root.querySelector('.m-avatar');
    el.img = el.root.querySelector('img');
    el.bouche = el.root.querySelector('.m-bouche');
    el.boucheOuverte = el.root.querySelector('.m-b-ouverte');
    el.boucheCavite = el.root.querySelector('.m-b-cavite');
    el.boucheContour = el.root.querySelector('.m-b-contour');
    el.boucheClip = el.root.querySelector('.m-b-clip');
    el.boucheLangue = el.root.querySelector('.m-b-langue');
    el.boucheRonde = el.root.querySelector('.m-b-rond');
    el.boucheMachoire = el.root.querySelector('.m-b-machoire');
    el.boucheMachoireClip = el.root.querySelector('.m-b-machoire-clip');
    el.boucheImage = el.root.querySelector('.m-b-image');
    el.bouche.style.visibility = 'hidden';
    el.annonce = el.root.querySelector('.m-sr');
    el.boutonVoix = el.root.querySelector('[data-action="voix"]');
    el.menuTitre = el.root.querySelector('.m-menu-titre');
    el.menuTitre.textContent = 'Réglages de ' + NOM;
    el.root.querySelector('.m-menu legend').textContent = NOM + ' parle…';
    el.aideNiveau = el.root.querySelector('#m-aide-niveau');
    el.etatVoix = el.root.querySelector('#m-etat-voix');
    el.etatPause = el.root.querySelector('.m-etat-pause');
    el.textePause = el.root.querySelector('.m-texte-pause');
    el.boutonReafficher = el.root.querySelector('[data-action="reafficher"]');
    majMenu();

    brancherEvenements();
    document.body.appendChild(el.root);

    changerExpression(r.endormie ? 'endormi' : 'neutre');
    majEtat();
    const p = maison();
    el.root.classList.add('glisse');
    placer(p.x, p.y);
    requestAnimationFrame(function () { el.root.classList.remove('glisse'); });
    prechargerImages();
    demarrerClignement();

    // Messages arrivés avant que la mascotte soit prête
    attente.splice(0).forEach(function (m) { parler(m[0], m[1]); });
  }

  /* ---------- Clignement des yeux (au repos) ---------- */
  function demarrerClignement() {
    setInterval(function () {
      if (imageCourante !== 'neutre' || !el.bulle.hidden || r.endormie || animationsReduites.matches) return;
      changerExpression('endormi'); // même pose, yeux fermés
      setTimeout(function () {
        if (imageCourante === 'endormi' && !r.endormie) changerExpression('neutre');
      }, 170);
    }, 4500);
  }

  /* ---------- Événements ---------- */
  function brancherEvenements() {
    // Boutons de la bulle
    el.root.addEventListener('click', function (e) {
      const bouton = e.target.closest('[data-action]');
      if (!bouton) return;
      switch (bouton.dataset.action) {
        case 'merci': cacherBulle(); break;
        case 'masquer':
          if (idCourant && r.masques.indexOf(idCourant) === -1) r.masques.push(idCourant);
          sauver();
          cacherBulle();
          break;
        case 'menu':
          if (el.menu.hidden) ouvrirMenu(); else { fermerMenu(true); programmerFermeture(); }
          break;
        case 'fermer-menu':
          fermerMenu(true);
          programmerFermeture();
          break;
        case 'reprendre':
          r.silenceJusqua = 0;
          sauver();
          majEtat();
          majMenu();
          annoncer('Je reprends : je peux de nouveau t\u2019aider.');
          break;
        case 'voix':
          if (r.voix) desactiverVoix(); else activerVoix();
          break;
        case 'taire': taire(10); break;
        case 'endormir': endormir(); break;
        case 'replacer':
          r.position = null;
          sauver();
          cacherBulle();
          allerMaison();
          break;
        case 'reafficher':
          r.masques = [];
          sauver();
          parler('Tous mes conseils sont de nouveau actifs.', { force: true, image: 'satisfait' });
          break;
      }
    });

    // Niveau de bavardage
    el.root.addEventListener('change', function (e) {
      if (e.target.name === 'm-niveau') {
        r.niveau = Number(e.target.value);
        sauver();
        majMenu();
        annoncer('Je parle ' + NOM_NIVEAU[r.niveau] + '. ' + AIDE_NIVEAU[r.niveau]);
      }
    });

    // La bulle reste ouverte quand on la survole ou qu'on l'utilise au clavier
    el.root.addEventListener('pointerenter', function () { survol = true; });
    el.root.addEventListener('pointerleave', function () { survol = false; });
    el.root.addEventListener('focusin', function () { survol = true; });
    el.root.addEventListener('focusout', function (e) {
      if (!el.root.contains(e.relatedTarget)) survol = false;
    });

    // Glisser-déposer + clic sur le personnage
    let glisse = null;
    let aBouge = false;
    el.avatar.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      glisse = { dx: e.clientX - el.root.offsetLeft, dy: e.clientY - el.root.offsetTop,
                 sx: e.clientX, sy: e.clientY };
      aBouge = false;
      el.avatar.setPointerCapture(e.pointerId);
    });
    el.avatar.addEventListener('pointermove', function (e) {
      if (!glisse) return;
      if (!aBouge && Math.hypot(e.clientX - glisse.sx, e.clientY - glisse.sy) < 6) return;
      if (!aBouge) { aBouge = true; el.root.classList.add('glisse'); }
      placer(e.clientX - glisse.dx, e.clientY - glisse.dy);
    });
    function finGlisse() {
      if (glisse && aBouge) {
        el.root.classList.remove('glisse');
        r.position = { x: el.root.offsetLeft, y: el.root.offsetTop };
        ailleurs = false;
        sauver();
      }
      glisse = null;
    }
    el.avatar.addEventListener('pointerup', finGlisse);
    el.avatar.addEventListener('pointercancel', finGlisse);
    el.avatar.addEventListener('click', function () {
      if (aBouge) { aBouge = false; return; }
      if (r.endormie) reveiller();
      else if (!el.bulle.hidden) cacherBulle();
      else aideSurDemande();
    });

    // Clavier
    document.addEventListener('keydown', function (e) {
      if (e.altKey && e.shiftKey && e.code === 'KeyP') {
        e.preventDefault();
        if (r.endormie) reveiller(); else endormir();
      } else if (e.key === 'Escape' && !el.menu.hidden) {
        fermerMenu(true);
        programmerFermeture();
      } else if (e.key === 'Escape' && !el.bulle.hidden) {
        cacherBulle();
      }
    });

    // Si la page bouge, elle revient dans son coin
    window.addEventListener('scroll', function () { if (ailleurs) allerMaison(); }, { passive: true });
    window.addEventListener('resize', function () {
      const p = ailleurs ? { x: el.root.offsetLeft, y: el.root.offsetTop } : maison();
      placer(p.x, p.y);
    });
  }

  /* ---------- Accès public ---------- */
  window.Mascotte = {
    nom: NOM,
    parler: parler,
    endormir: endormir,
    reveiller: reveiller,
    taire: taire,
    changerExpression: changerExpression,
    allerVers: function (element) { return el.root ? allerVers(element) : false; },
    allerMaison: function () { if (el.root) allerMaison(); },
    reglages: function () { return Object.assign({}, r); },
    // Pour tester une bouche sans voix : Mascotte.testerBouche('coucou', 0.8)
    testerBouche: function (expression, ouverture) {
      if (!el.root) return;
      if (expression) changerExpression(expression);
      bouche.cible = Math.max(0, Math.min(1, ouverture === undefined ? 1 : ouverture));
      lancerBouche();
    },
    bouches: BOUCHES,
    reinitialiser: function () {
      try { localStorage.removeItem(CLE); } catch (e) { /* rien */ }
      r = Object.assign({}, DEFAUT);
    }
  };

  if (document.body) construire();
  else document.addEventListener('DOMContentLoaded', construire);
})();
