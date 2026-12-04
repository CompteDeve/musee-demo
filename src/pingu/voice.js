// =============================================================
//  Pingu parle ! (même moteur de voix que Museo : voix du navigateur, sinon voix en ligne)
//  Pingu lit les cartes « Le saviez-vous ? », annonce les mondes et commente la fin de partie.
//  En anglais, ces textes sont aussi affichés en anglais. Le code du jeu (game.js) n'est pas modifié.
// =============================================================
import { sayText } from '../speech.js';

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
  fr: { hello: 'Salut, je suis Pingu ! Relève mon défi : appuie sur Jouer, attrape les poissons et évite les virus.',
        fact: 'Le saviez-vous ?', world: 'Bienvenue dans le monde', win: 'Victoire ! Bravo, défi réussi. On retourne au musée !', lose: 'Perdu ! Ce n’est pas grave. On retourne au musée !',
        stats: (f, s) => `Poissons : ${f}. Score : ${s} points.`, of: ' sur ', voice: 'Voix de Pingu', on: 'activée', off: 'coupée', tl: { w1: 'Débuts', w2: '2008', w3: 'Aujourd\'hui', w4: 'Demain' } },
  en: { hello: 'Hi, I am Pingu! Take my challenge: press Play, catch the fish and avoid the viruses.',
        fact: 'Did you know?', world: 'Welcome to the world', win: 'Victory! Well done, challenge won. Back to the museum!', lose: 'Game over! Never mind. Back to the museum!',
        stats: (f, s) => `Fish: ${f}. Score: ${s} points.`, of: ' of ', voice: 'Pingu’s voice', on: 'on', off: 'off', tl: { w1: 'Beginnings', w2: '2008', w3: 'Today', w4: 'Tomorrow' } },
};
const plain = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/ /g, ' ').trim(); };

// host : le cadre du jeu ; opts.lang() : langue actuelle ; opts.voice() : voix locale choisie ; opts.active() : jeu ouvert ?
export function attachVoice(host, { lang, voice, active, onEnd }) {
  const $ = s => host.querySelector(s);
  let muted = false, cancel = null;
  const stop = () => { cancel?.(); cancel = null; };
  const say = text => { stop(); if (muted || !active() || !text) return; const L = lang(); cancel = sayText(text, { voice: voice(), ttsLang: L, rate: 1 }); };

  // bouton 🔊/🔇 dans le jeu
  const btn = document.createElement('button');
  btn.className = 'pingu-voice-btn'; btn.type = 'button';
  const paint = () => { const S = SAY[lang()]; btn.textContent = muted ? '🔇' : '🔊'; btn.title = `${S.voice} : ${muted ? S.off : S.on}`; btn.setAttribute('aria-label', btn.title); btn.setAttribute('aria-pressed', String(!muted)); };
  btn.addEventListener('click', () => { muted = !muted; if (muted) stop(); paint(); btn.blur(); });
  $('#game').appendChild(btn);

  // textes fixes du jeu dans la bonne langue (frise, titre de la carte)
  const kicker = $('#fact .kicker'), kickerFr = kicker?.textContent;
  const applyLang = () => {
    const L = lang(), S = SAY[L];
    if (kicker) kicker.textContent = L === 'en' ? S.fact : kickerFr;
    host.querySelectorAll('#timeline li').forEach(li => { if (S.tl[li.dataset.w]) li.textContent = S.tl[li.dataset.w]; });
    paint();
  };

  const obs = [];
  const watch = (el, attrs, fn) => { const o = new MutationObserver(fn); o.observe(el, { attributes: true, attributeFilter: attrs }); obs.push(o); };
  // carte « Le saviez-vous ? »
  watch($('#fact'), ['hidden', 'class'], () => {
    if ($('#fact').hidden) return;
    const S = SAY[lang()], year = $('#factYear').textContent;
    if (lang() === 'en' && EN_FACTS[year]) { $('#factYear').textContent = EN_FACTS[year][0]; $('#factTxt').innerHTML = EN_FACTS[year][1]; }
    say(`${S.fact} ${$('#factYear').textContent}. ${plain($('#factTxt').innerHTML)}`);
  });
  // passage d'une porte (nouvelle époque)
  watch($('#fade'), ['class'], () => {
    const fade = $('#fade'); if (!fade.classList.contains('show')) return;
    const S = SAY[lang()], b = fade.querySelector('b'), s = fade.querySelector('p span');
    if (lang() === 'en' && EN_WORLDS[b.textContent]) { const [t, sub] = EN_WORLDS[b.textContent]; b.textContent = t; s.textContent = sub; }
    say(`${S.world} ${b.textContent}. ${s.textContent}.`);
  });
  // fin de partie (gagnée ou perdue) → le musée affiche l'écran de fin puis revient
  watch($('#dlg'), ['open', 'class'], () => {
    const dlg = $('#dlg'); if (!dlg.open || $('#dTitle').hidden || !active()) return;
    const S = SAY[lang()], win = dlg.classList.contains('win'), fish = $('#stFish').textContent, score = $('#stScore').textContent;
    say(`${win ? S.win : S.lose} ${S.stats(fish.replace('/', S.of), score)}`);
    onEnd?.({ win, fish, score });
  });
  // « Jouer » coupe la présentation
  $('#dBtn').addEventListener('click', stop);

  return {
    open() { applyLang(); if (!$('#dTitle').hidden) return; say(SAY[lang()].hello); },
    stop,
    destroy() { stop(); obs.forEach(o => o.disconnect()); btn.remove(); },
  };
}
