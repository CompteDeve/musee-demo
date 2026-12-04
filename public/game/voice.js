// =============================================================
//  Pingu parle ! Voix du jeu, ajoutée sans toucher au code du jeu (game.js).
//  Langue : ?lang=fr ou ?lang=en (donnée par le musée AÉON).
//  1. voix installée dans le navigateur ; 2. sinon voix en ligne (Google) ; 3. sinon texte seul.
// =============================================================
(() => {
  const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'fr';
  document.documentElement.lang = lang;
  const $ = s => document.querySelector(s);

  // ---------- Textes en anglais (affichés et lus quand le musée est en anglais) ----------
  const EN_FACTS = {
    'Les débuts': ['The beginnings', '<b>Kernel Panic Systems</b> is the computer science and cybersecurity club of <b>ESIEA</b>, on the Paris campus.'],
    "L'Internethon": ['The Internethon', 'KPS is the <b>pioneer of the Internethon</b> (AFNeT): it developed the methods to <b>refurbish</b> computers headed for recycling and give them a <b>second life</b>.'],
    '2008': ['2008', 'KPS students create <b>Clickissime</b>, a <b>Linux</b>-based system designed for <b>seniors</b>. On <b>June 19, 2008</b>, the project is awarded by the <b>Stéria Foundation – Institut de France</b>.'],
    '2012': ['2012', 'On <b>October 2, 2012</b>, KPS welcomes <b>Richard Stallman</b>, founder of free software, for a talk at ESIEA: “Free software and your freedom”.'],
    "Aujourd'hui": ['Today', 'KPS introduces people to <b>programming</b> and <b>cybersecurity</b>: workshops all year round, help installing <b>Linux</b> and taking part in the <b>Nuit de l’Info</b>.'],
    'Demain': ['Tomorrow', 'What comes next? The story of KPS goes on with <b>new students, new projects</b>… and maybe <b>you</b>!'],
  };
  const EN_WORLDS = {
    'Les débuts': ['The beginnings', 'The computer science and cybersecurity club of ESIEA'],
    '2008': ['2008', 'Clickissime: easy computing for seniors'],
    "Aujourd'hui": ['Today', 'Programming, cybersecurity and the Nuit de l’Info'],
    'Demain': ['Tomorrow', 'The rest of the KPS story is yours to write'],
  };
  const SAY = {
    fr: { hello: 'Salut, je suis Pingu, la mascotte de KPS ! Appuie sur Jouer, puis attrape les poissons et évite les virus.',
          fact: 'Le saviez-vous ?', world: 'Bienvenue dans le monde', win: 'Victoire ! Bravo, tu as traversé toute l’histoire de KPS.', lose: 'Perdu ! Ce n’est pas grave, on réessaie ?',
          stats: (f, s) => `Poissons : ${f}. Score : ${s} points.`, voice: 'Voix de Pingu', on: 'activée', off: 'coupée' },
    en: { hello: 'Hi, I am Pingu, the KPS mascot! Press Play, then catch the fish and avoid the viruses.',
          fact: 'Did you know?', world: 'Welcome to the world', win: 'Victory! Well done, you went through the whole story of KPS.', lose: 'Game over! Never mind, shall we try again?',
          stats: (f, s) => `Fish: ${f}. Score: ${s} points.`, voice: 'Pingu’s voice', on: 'on', off: 'off' },
  }[lang];

  // ---------- Moteur de voix (même logique que Museo dans le musée) ----------
  const TTS = [
    (l, t) => `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${l}&q=${encodeURIComponent(t)}`,
    (l, t) => `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${l}&q=${encodeURIComponent(t)}`,
  ];
  const chunks = (text, max = 180) => {
    const out = []; let cur = '';
    for (const p of text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?,;:])\s+/)) {
      if ((cur + ' ' + p).trim().length <= max) cur = (cur + ' ' + p).trim(); else { if (cur) out.push(cur); cur = p.slice(0, max); }
    }
    if (cur) out.push(cur); return out;
  };
  const synth = window.speechSynthesis;
  let voices = [];
  const loadVoices = () => { try { voices = synth?.getVoices() || []; } catch { voices = []; } };
  loadVoices(); synth?.addEventListener?.('voiceschanged', loadVoices);
  const pickVoice = () => {
    const mine = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith(lang));
    const exact = mine.filter(v => v.lang.replace('_', '-').toLowerCase() === (lang === 'en' ? 'en-us' : 'fr-fr'));
    const pool = exact.length ? exact : mine;
    return pool.find(v => /natural|neural|online|google/i.test(v.name)) || pool[0] || null;
  };
  let muted = false, cancel = null;
  function say(text) {
    cancel?.(); cancel = null;
    if (muted || !text) return;
    let done = false, audio = null, timer = null, started = false, mode = 'none';
    const online = () => {
      if (done) return; mode = 'online';
      const parts = chunks(text); let i = 0;
      const next = (src = 0) => {
        if (done || i >= parts.length) return;
        audio = new Audio(); audio.referrerPolicy = 'no-referrer'; audio.src = TTS[src](lang, parts[i]);
        let failed = false; const me = audio;
        const fail = () => { if (done || failed) return; failed = true; me.onended = me.onerror = null; try { me.pause(); } catch {} if (src + 1 < TTS.length) next(src + 1); };
        audio.onended = () => { i++; next(0); }; audio.onerror = fail; audio.play().catch(fail);
      };
      next();
    };
    const v = pickVoice();
    if (v && synth && window.SpeechSynthesisUtterance) {
      mode = 'local';
      const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = 1; u.pitch = 1.25;   // voix un peu aiguë : c'est un pingouin !
      u.onstart = () => { started = true; };
      u.onerror = () => { if (mode === 'local' && !started) { mode = 'switch'; online(); } };
      try { synth.cancel(); synth.speak(u); } catch { online(); }
      timer = setTimeout(() => { if (!started && mode === 'local') { mode = 'switch'; try { synth.cancel(); } catch {} online(); } }, 2500);
    } else online();
    cancel = () => { done = true; clearTimeout(timer); if (audio) { audio.onended = audio.onerror = null; audio.pause(); } try { synth?.cancel(); } catch {} };
  }
  const plain = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/ /g, ' ').trim(); };

  // ---------- Bouton « voix » dans le jeu ----------
  const btn = document.createElement('button');
  btn.id = 'voiceBtn'; btn.type = 'button';
  const paint = () => { btn.textContent = muted ? '🔇' : '🔊'; btn.title = `${SAY.voice} : ${muted ? SAY.off : SAY.on}`; btn.setAttribute('aria-label', btn.title); btn.setAttribute('aria-pressed', String(!muted)); };
  btn.addEventListener('click', () => { muted = !muted; if (muted) { cancel?.(); cancel = null; } paint(); btn.blur(); });
  paint(); $('#game').appendChild(btn);
  if (lang === 'en') {
    const k = $('#fact .kicker'); if (k) k.textContent = SAY.fact;
    const TL = { w1: 'Beginnings', w2: '2008', w3: 'Today', w4: 'Tomorrow' };
    document.querySelectorAll('#timeline li').forEach(li => { if (TL[li.dataset.w]) li.textContent = TL[li.dataset.w]; });
  }

  // ---------- Pingu réagit à ce qui se passe dans le jeu ----------
  // carte « Le saviez-vous ? »
  new MutationObserver(() => {
    const card = $('#fact'); if (card.hidden) return;
    const year = $('#factYear').textContent;
    if (lang === 'en' && EN_FACTS[year]) { $('#factYear').textContent = EN_FACTS[year][0]; $('#factTxt').innerHTML = EN_FACTS[year][1]; }
    say(`${SAY.fact} ${$('#factYear').textContent}. ${plain($('#factTxt').innerHTML)}`);
  }).observe($('#fact'), { attributes: true, attributeFilter: ['hidden', 'class'] });
  // passage d'une porte (nouvelle époque)
  new MutationObserver(() => {
    const fade = $('#fade'); if (!fade.classList.contains('show')) return;
    const b = fade.querySelector('b'), s = fade.querySelector('p span');
    if (lang === 'en' && EN_WORLDS[b.textContent]) { const [t, sub] = EN_WORLDS[b.textContent]; b.textContent = t; s.textContent = sub; }
    say(`${SAY.world} ${b.textContent}. ${s.textContent}.`);
  }).observe($('#fade'), { attributes: true, attributeFilter: ['class'] });
  // fin de partie (victoire ou défaite)
  new MutationObserver(() => {
    const dlg = $('#dlg'); if (!dlg.open || $('#dTitle').hidden) return;
    const win = dlg.classList.contains('win');
    say(`${win ? SAY.win : SAY.lose} ${SAY.stats($('#stFish').textContent.replace('/', lang === 'en' ? ' of ' : ' sur '), $('#stScore').textContent)}`);
  }).observe($('#dlg'), { attributes: true, attributeFilter: ['open', 'class'] });
  // accueil : Pingu se présente (au premier geste si le navigateur bloque le son)
  let greeted = false;
  const hello = () => { if (greeted) return; greeted = true; say(SAY.hello); };
  setTimeout(hello, 600);
  $('#dBtn').addEventListener('click', () => { if (!greeted) greeted = true; cancel?.(); cancel = null; });
  // Échap (sans carte ouverte) : retour au musée
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('#fact').hidden && parent !== window) parent.postMessage('aeon:close-game', location.origin); });
  // le musée peut couper la voix en fermant le jeu
  addEventListener('pagehide', () => cancel?.());
  addEventListener('message', e => { if (e.origin === location.origin && e.data === 'aeon:stop-voice') { cancel?.(); cancel = null; } });
})();
