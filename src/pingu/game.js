(() => {
  // ---------- Pixel-art sprites (SVG générés) ----------
  const sprite = (rows, pal) => {
    let r = '';
    rows.forEach((row, y) => [...row].forEach((c, x) => {
      if (pal[c]) r += `<rect x='${x}' y='${y}' width='1.05' height='1.05' fill='${pal[c]}'/>`;
    }));
    return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${rows[0].length} ${rows.length}' shape-rendering='crispEdges'>${r}</svg>`)}")`;
  };
  const seal = sprite([
    '...LLLLLL...','..LLLLLLLL..','..LKLLLLKL..','.LLLLLLLLLL.','.LLMMMMMMLL.','.LLWLMMLWLL.',
    'LLLWLLLLWLLL','LLLWLLLLWLLL','LLLLLLLLLLLL','.LL..LL..LL.'], {L:'#5b78a8',K:'#0b1020',M:'#46608c',W:'#f4f2e6'});
  const fish = sprite([
    '..CCCCC...C','.CCCCCCC.CC','CKCCCCCCCCC','CCCCCCCCCC.','.SSSSSSS.CC','..SSSSS...S'],
    {C:'#3a6fd8',K:'#000',S:'#9ec6ff'});
  const spike = sprite(['...W...','..WWL..','..WWL..','.WWWLL.','.WWWLL.','WWWWLLL','WWWWLLL'], {W:'#e8fbff',L:'#8cc9de'});
  const tree = sprite([
    '..W.....W.','..B.W..BW.','..BB...B..','...B.WBB..','...BBB....','....BB....','....BB....',
    '....BB....','....BB....','...BBBB...'], {B:'#6b4a33',W:'#eef8fb'});
  const sign = sprite(['WWWWWWW.','OOOOOOOO','OKOKKOOO','OOOOOOO.','...O....','...O....'],
    {W:'#eef8fb',O:'#c98a4b',K:'#6b3d16'});
  const pine = sprite([
    '.....WW.....','....WGGW....','....GGGG....','...WGGGGW...','..GGGGGGGG..','...WGGGGW...',
    '..WGGGGGGW..','.GGGGGGGGGG.','..WGGGGGGW..','.WGGGGGGGGW.','GGGGGGGGGGGG','WWGGGGGGGGWW',
    '.....BB.....','.....BB.....'], {G:'#2f7d5b',W:'#f4fbff',B:'#6b4a33'});
  const virus = sprite([
    '.....RR.....','..R..RR..R..','...RGGGGR...','..GGGLGGGG..','RRGKGGGGKGRR','RRGGGGGGGGRR',
    '..GGGKKGGG..','..GLGGGGGG..','...RGGGGR...','..R..RR..R..','.....RR.....'],
    {R:'#ff3b6b',G:'#47d16c',L:'#a6f5b8',K:'#0b2a14'});
  const student = sprite(['..HHHH..','.HHHHHH.','.HSSSSH.','..SKSK..','..SSSS..','.BBBBBB.','BBBBBBBB','SBBBBBBS','.BBBBBB.','.JJ..JJ.','.JJ..JJ.','.KK..KK.'],
    {H:'#3b2a1a',S:'#f5c89a',K:'#222',B:'#2563eb',J:'#33475b'});
  const student2 = sprite(['..HHHH..','.HHHHHH.','HHSSSSHH','H.SKSK.H','..SSSS..','.RRRRRR.','RRRRRRRR','SRRRRRRS','.RRRRRR.','.JJ..JJ.','.JJ..JJ.','.KK..KK.'],
    {H:'#a0522d',S:'#f5c89a',K:'#222',R:'#e53935',J:'#33475b'});
  const seniorS = sprite(['..WWWW..','.WWWWWW.','.WSSSSW.','.SGSSGS.','..SSSS..','..SMMS..','.PPPPPP.','PPPPPPPP','SPPPPPPS','.PPPPPP.','.JJ..JJ.','.KK..KK.'],
    {W:'#e6e6e6',S:'#f5c89a',G:'#333',M:'#c97b63',P:'#8e24aa',J:'#4a4a4a',K:'#222'});
  const crystal = sprite(['...P...','..PLP..','..PLP..','.PPLPP.','.PPLPP.','PPPLPPP','PPPLPPP'], {P:'#9b6cff',L:'#e3d4ff'});

  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const game = $('#game'), level = $('#level'), pEl = $('#pingu');
  $('#tree').style.backgroundImage = tree;
  $('#sign').style.backgroundImage = sign;
  $$('a.fish').forEach(e => { e.style.backgroundImage = fish; e.addEventListener('click', ev => ev.preventDefault()); });
  $$('mark.seal').forEach(e => e.style.backgroundImage = seal);
  $$('.spikes').forEach(e => e.style.backgroundImage = spike);
  $$('.pine').forEach(e => e.style.backgroundImage = pine);
  $$('.crystal').forEach(e => e.style.backgroundImage = crystal);
  $$('.npc.student').forEach((e, i) => e.style.backgroundImage = e.classList.contains('s2') ? student2 : student);
  $$('.npc.senior').forEach(e => e.style.backgroundImage = seniorS);
  $$('.virus').forEach(e => e.style.backgroundImage = virus);
  $$('.world > *').forEach(e => e.dataset.tag = '<' + e.tagName.toLowerCase() + '>');
  $$('ul.ladder').forEach(u => { u.innerHTML = '<li></li>'.repeat(Math.round(u.offsetHeight / 20) || Math.round(parseInt(u.style.height) / 20)); });
  const allFish = () => $$('a.fish');

  // ---------- Mise à l'échelle écran ----------
  const fit = () => game.style.transform = `scale(${Math.min(innerWidth / 960, innerHeight / 540)})`;
  addEventListener('resize', fit); fit();

  // ---------- Objets lus depuis le DOM du monde actif ----------
  let world = $('#w1');
  const box = e => ({ el: e, x: e.offsetLeft, y: e.offsetTop, w: e.offsetWidth, h: e.offsetHeight });
  let eshots = [], ladders = [], balls = [], viruses = [], solids, seals, fishes, movers, fragiles, chests, flags, keysIt, gate, igloo, spikes, doors, W;
  function build() {
    const q = s => [...world.querySelectorAll(s)];
    W = +world.dataset.w;
    solids = q('.solid').map(e => {
      if (!e.dataset.x0) { e.dataset.x0 = e.offsetLeft; e.dataset.y0 = e.offsetTop; }
      const b = box(e);
      b.x0 = +e.dataset.x0; b.y0 = +e.dataset.y0; b.on = !e.classList.contains('open');
      b.dx = +e.dataset.dx || 0; b.dy = +e.dataset.dy || 0;
      b.period = +e.dataset.period || 1; b.trigger = !!e.dataset.trigger; b.t = 0; b.active = !b.trigger;
      b.fx = b.fy = 0; b.timer = 0;
      if (b.dx || b.dy) { b.x = b.x0; b.y = b.y0; e.style.left = b.x + 'px'; e.style.top = b.y + 'px'; }
      return b;
    });
    movers = solids.filter(s => s.el.classList.contains('mover'));
    fragiles = solids.filter(s => s.el.classList.contains('fragile'));
    gate = solids.find(s => s.el.classList.contains('gate'));
    q('mark.seal').forEach(e => { if (!e.dataset.x0) e.dataset.x0 = e.offsetLeft; });
    seals = q('mark.seal').map(e => Object.assign(box(e), { cd: 1.2 + Math.random() * 1.5, min: +e.dataset.min, max: +e.dataset.max, dir: 1, alive: !e.classList.contains('dead') }));
    fishes = q('a.fish').map(e => Object.assign(box(e), { got: e.classList.contains('got') }));
    spikes = q('.spikes').map(box);
    viruses = q('.virus').map(e => {
      if (!e.dataset.x0) { e.dataset.x0 = e.offsetLeft; e.dataset.y0 = e.offsetTop; }
      return Object.assign(box(e), { x0: +e.dataset.x0, y0: +e.dataset.y0, dx: +e.dataset.dx || 0, dy: +e.dataset.dy || 0,
        period: +e.dataset.period || 2, t: Math.random() * 3, alive: !e.classList.contains('dead') });
    });
    chests = q('details.chest').map(e => Object.assign(box(e), { used: e.open }));
    flags = q('label.flag').map(box);
    keysIt = q('kbd.key').map(e => Object.assign(box(e), { got: e.classList.contains('got') }));
    doors = q('.door').map(box);
    ladders = q('ul.ladder').map(box);
    factEls = q('span.fact').map(e => Object.assign(box(e), { seen: e.classList.contains('seen') }));
    parts = q('span.part').map(e => Object.assign(box(e), { got: e.classList.contains('got') }));
    const rc = world.querySelector('.recycler'); recycler = rc ? box(rc) : null;
    mice = q('span.mouse').map(e => Object.assign(box(e), { got: e.classList.contains('got') }));
    const sn = world.querySelector('.senior'); senior = sn ? box(sn) : null;
    trophies = q('span.trophy').map(e => Object.assign(box(e), { got: e.classList.contains('got') }));
    weapons = q('span.weapon').map(e => Object.assign(box(e), { got: e.classList.contains('got') }));
    const ig = world.querySelector('.igloo'); igloo = ig ? box(ig) : null;
  }

  // ---------- État du joueur ----------
  const P = { x: 40, y: 400, w: 26, h: 38, vx: 0, vy: 0, ground: false, on: null, face: 1, coyote: 0, buf: 0, boost: 0 };
  let parts = [], partsHeld = 0, recycler = null, mice = [], hasMouse = false, senior = null;
  let factEls = [], trophies = [], weapons = [], hasWeapon = false, onLadder = false, fireCd = 0;
  let hp = 3, score = 0, shield = 0, inv = 0, cp = { x: 40, y: 400 }, running = false, hasKey = false, cam = 0, busy = false;
  const keys = {};
  const G = 1900, SPD = 230, JUMP = 730;

  const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

  // ---------- Sons (Web Audio, aucun fichier à charger) ----------
  let actx = null;
  const tone = (f1, f2, dur, type = 'square', vol = 0.12, delay = 0) => {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const t = actx.currentTime + delay, o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur);
    } catch (e) {}
  };
  const SFX = {
    jump:   () => tone(300, 620, 0.15, 'square', 0.08),
    eat:    () => { tone(660, 990, 0.08, 'square', 0.1); tone(990, 1320, 0.1, 'square', 0.1, 0.08); tone(500, 300, 0.06, 'triangle', 0.15, 0.2); },
    stomp:  () => tone(220, 60, 0.2, 'sawtooth', 0.15),
    key:    () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.12, 'triangle', 0.14, i * 0.08)),
    gate:   () => tone(150, 600, 0.6, 'triangle', 0.15),
    shield: () => { tone(400, 1200, 0.35, 'sine', 0.15); tone(600, 1800, 0.35, 'sine', 0.08, 0.1); },
    block:  () => tone(1200, 300, 0.25, 'sine', 0.15),
    flag:   () => [392, 523, 659].forEach((f, i) => tone(f, f, 0.1, 'square', 0.1, i * 0.09)),
    lift:   () => tone(120, 240, 0.3, 'sawtooth', 0.08),
    crack:  () => tone(900, 100, 0.25, 'sawtooth', 0.07),
    hurt:   () => { tone(400, 120, 0.3, 'sawtooth', 0.16); tone(300, 90, 0.3, 'square', 0.08, 0.05); },
    fall:   () => tone(800, 80, 0.7, 'triangle', 0.15),
    bonk:   () => { tone(180, 120, 0.08, 'square', 0.14); [988, 1319].forEach((f, i) => tone(f, f, 0.12, 'square', 0.09, 0.06 + i * 0.08)); },
    sling:  () => { tone(90, 50, 0.15, 'sawtooth', 0.15); tone(200, 1400, 0.45, 'triangle', 0.12, 0.1); },
    pew:    () => tone(900, 250, 0.14, 'square', 0.06),
    throw:  () => tone(700, 300, 0.12, 'triangle', 0.1),
    zap:    () => { tone(1500, 200, 0.2, 'sawtooth', 0.1); tone(600, 2400, 0.15, 'square', 0.06, 0.08); },
    door:   () => { tone(200, 100, 0.25, 'square', 0.1); [262, 330, 392, 523, 659].forEach((f, i) => tone(f, f, 0.1, 'triangle', 0.1, 0.25 + i * 0.07)); },
    lose:   () => [392, 330, 262, 196].forEach((f, i) => tone(f, f * 0.97, 0.28, 'square', 0.12, i * 0.25)),
    win:    () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, f, 0.16, 'square', 0.11, i * 0.12)),
  };

  // ---------- Animations : texte flottant (<span>) et secousse ----------
  const pop = (txt, x, y, color = '#ffd34d') => {
    const el = document.createElement('span');
    el.className = 'pop'; el.textContent = txt; el.style.cssText = `left:${x}px;top:${y}px;color:${color}`;
    world.appendChild(el); setTimeout(() => el.remove(), 900);
  };
  const shake = () => { game.classList.remove('shake'); void game.offsetWidth; game.classList.add('shake'); };

  let time = 0;
  const fmt = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  function hud() {
    const af = allFish();
    $('#hp').value = hp; $('#score').textContent = score; $('#sh').value = shield;
    $('#invFish').textContent = '🐟 ' + af.filter(f => f.classList.contains('got')).length + ' / ' + af.length;
    $('#invKey').hidden = !hasKey || !$('fieldset.gate') || $('fieldset.gate').classList.contains('open');
    $('#invShield').hidden = shield <= 0; $('#invWeapon').hidden = !hasWeapon;
    $('#invParts').hidden = !partsHeld; $('#invParts').textContent = '♻ Pièces ' + partsHeld + '/3'; $('#invMouse').hidden = !hasMouse;
    pEl.classList.toggle('shield', shield > 0);
  }
  function hurt(kx) {
    if (inv > 0) return;
    if (shield > 0) { shield = 0; inv = 1; P.vy = -350; SFX.block(); pop('BLOQUÉ !', P.x - 20, P.y - 20, '#7ff'); hud(); return; }
    hp--; inv = 1.5; P.vy = -380; P.vx = kx * 200; P.boost = 0; SFX.hurt(); shake(); pop('-1 ❤', P.x, P.y - 20, '#ff5b5b'); hud();
    if (hp <= 0) end(false);
  }
  function reviveSeals() {
    for (const v of viruses) { v.el.classList.remove('dead'); v.alive = true; }
    for (const s of seals) {
      s.el.classList.remove('dead'); s.alive = true; s.dir = 1;
      s.x = +s.el.dataset.x0; s.el.style.left = s.x + 'px';
    }
  }
  function respawn() { P.x = cp.x; P.y = cp.y; P.vx = P.vy = 0; P.boost = 0; eshots.forEach(b => b.el.remove()); eshots = []; reviveSeals(); }


  // ---------- Histoire de KPS : cartes « Le saviez-vous ? » ----------
  const svg = b => `<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
  const FACTS = {
    '1999': { year: 'Les débuts', txt: '<b>Kernel Panic Systems</b> est l\'association d\'informatique et de cybersécurité de l\'<b>ESIEA</b>, sur le campus de Paris.',
      src: [['ESIEA – KPS : Kernel Panic Systems', 'https://www.esiea.fr/associations/lecole-association-kps/']],
      art: svg(`<rect width="200" height="120" fill="#fdf3dc"/><rect x="40" y="38" width="120" height="62" fill="#c9a77a"/><polygon points="30,40 100,12 170,40" fill="#8b2a1a"/>
        <rect x="88" y="66" width="24" height="34" fill="#5e3d21"/><rect x="52" y="50" width="22" height="16" fill="#9fd8ff"/><rect x="126" y="50" width="22" height="16" fill="#9fd8ff"/>
        <text x="100" y="34" font-size="11" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="bold">ESIEA</text>
        <circle cx="22" cy="86" r="7" fill="#f5c89a"/><rect x="16" y="93" width="12" height="18" rx="3" fill="#2563eb"/>
        <circle cx="178" cy="86" r="7" fill="#f5c89a"/><rect x="172" y="93" width="12" height="18" rx="3" fill="#e53935"/>
        <rect y="108" width="200" height="12" fill="#7fbf6a"/>`) },
    '2000': { year: 'L\'Internethon', txt: 'KPS est le <b>pionnier de l\'Internethon</b> (AFNeT) : elle a mis au point les méthodes pour <b>reconditionner</b> des ordinateurs destinés au recyclage et leur donner une <b>seconde vie</b>.',
      src: [['Wikipédia – Internethon', 'https://fr.wikipedia.org/wiki/Internethon']],
      art: svg(`<rect width="200" height="120" fill="#e8f7ec"/><rect x="30" y="30" width="60" height="46" rx="5" fill="#d8cfb8" stroke="#a89c80" stroke-width="4"/>
        <rect x="38" y="37" width="44" height="30" fill="#0f2a12"/><text x="60" y="58" font-size="16" text-anchor="middle" fill="#4dff6a">♻</text><rect x="48" y="78" width="24" height="8" fill="#a89c80"/>
        <path d="M100 55 h30" stroke="#2e7d32" stroke-width="6"/><polygon points="130,45 146,55 130,65" fill="#2e7d32"/>
        <circle cx="168" cy="48" r="9" fill="#f5c89a"/><rect x="158" y="58" width="20" height="30" rx="5" fill="#2563eb"/><rect x="150" y="74" width="36" height="22" rx="3" fill="#d8cfb8"/>
        <rect y="104" width="200" height="16" fill="#9ccc65"/>`) },
    '2008': { year: '2008', txt: 'Des étudiants de KPS créent <b>Clickissime</b>, un système basé sur <b>Linux</b> adapté aux <b>seniors</b>. Le <b>19 juin 2008</b>, le projet est récompensé par la <b>Fondation Stéria – Institut de France</b>.',
      src: [['Senioractu', 'https://www.senioractu.com/Clickissime-un-projet-visant-a-simplifier-l-acces-des-seniors-a-l-ordinateur-recompense_a9489.html'], ['Capgeris', 'https://www.capgeris.com/articles-350/le-projet-clickissime-simplifie-l-acces-des-seniors-a-l-ordinateur-a10701.htm']],
      art: svg(`<rect width="200" height="120" fill="#fff6e0"/><rect x="20" y="30" width="80" height="54" rx="5" fill="#33475b"/><rect x="26" y="36" width="68" height="42" fill="#9fd8ff"/>
        <text x="60" y="62" font-size="11" text-anchor="middle" fill="#12324a" font-family="sans-serif" font-weight="bold">CLIC !</text><rect x="50" y="84" width="20" height="10" fill="#33475b"/>
        <circle cx="128" cy="50" r="13" fill="#f5c89a"/><path d="M116 44 q12 -14 24 0" fill="#ddd"/><circle cx="123" cy="51" r="3" fill="none" stroke="#333"/><circle cx="133" cy="51" r="3" fill="none" stroke="#333"/>
        <rect x="114" y="64" width="28" height="36" rx="6" fill="#8e24aa"/><ellipse cx="108" cy="96" rx="9" ry="6" fill="#eee" stroke="#999"/>
        <path d="M164 40 h24 v12 a12 12 0 0 1 -24 0 z" fill="#ffc107"/><rect x="172" y="64" width="8" height="12" fill="#ffc107"/><rect x="166" y="76" width="20" height="6" fill="#c68a00"/>
        <text x="176" y="56" font-size="10" text-anchor="middle" fill="#fff" font-weight="bold">1</text>`) },
    '2012': { year: '2012', txt: 'Le <b>2 octobre 2012</b>, KPS reçoit <b>Richard Stallman</b>, fondateur du logiciel libre, pour une conférence à l\'ESIEA : « Le logiciel libre et votre liberté ».',
      src: [['LinuxFr.org', 'https://linuxfr.org/news/richard-stallman-en-conference-a-l-esiea-le-2-octobre']],
      art: svg(`<rect width="200" height="120" fill="#fff4e0"/><rect x="20" y="18" width="110" height="60" rx="4" fill="#33475b"/><rect x="26" y="24" width="98" height="48" fill="#fffbe9"/>
        <text x="75" y="44" font-size="10" text-anchor="middle" fill="#12324a" font-family="sans-serif" font-weight="bold">Logiciel libre</text><text x="75" y="60" font-size="9" text-anchor="middle" fill="#e53935" font-family="sans-serif">2 octobre 2012</text>
        <rect x="140" y="72" width="40" height="30" fill="#8b5a2b"/><circle cx="160" cy="46" r="10" fill="#f5c89a"/><path d="M150 44 q10 -16 20 0 v10 q-10 6 -20 0z" fill="#5a3a22"/><rect x="150" y="56" width="20" height="18" rx="4" fill="#c62828"/>
        <circle cx="30" cy="104" r="7" fill="#f5c89a"/><circle cx="55" cy="104" r="7" fill="#f5c89a"/><circle cx="80" cy="104" r="7" fill="#f5c89a"/><circle cx="105" cy="104" r="7" fill="#f5c89a"/>`) },
    'future': { year: 'Demain', src: [['Vision imaginée pour le jeu — pas un fait historique', '']], txt: 'Et la suite&nbsp;? L\'histoire de KPS continue avec <b>de nouveaux étudiants, de nouveaux projets</b>… et peut-être <b>toi</b>&nbsp;!',
      art: svg(`<rect width="200" height="120" fill="#0b0a24"/><path d="M0 95 L200 95" stroke="#ff3bd4" stroke-width="2"/>
        <path d="M100 95 L20 120 M100 95 L60 120 M100 95 L140 120 M100 95 L180 120 M0 104 H200 M0 114 H200" stroke="#7a3bff" stroke-width="1.5"/>
        <circle cx="100" cy="70" r="26" fill="#ff7a3b"/><rect x="70" y="72" width="60" height="4" fill="#0b0a24"/><rect x="70" y="80" width="60" height="5" fill="#0b0a24"/>
        <path d="M150 30 l8 -16 l8 16 z" fill="#3bf0ff"/><rect x="154" y="30" width="8" height="18" fill="#3bf0ff"/><path d="M152 48 l6 10 l6 -10 z" fill="#ffd34d"/>
        <circle cx="30" cy="20" r="1.5" fill="#fff"/><circle cx="60" cy="35" r="1" fill="#fff"/><circle cx="180" cy="60" r="1.5" fill="#fff"/>`) },
    'today': { year: 'Aujourd\'hui', txt: 'KPS fait découvrir la <b>programmation</b> et la <b>cybersécurité</b> : ateliers toute l\'année, aide à l\'installation de <b>Linux</b> et participation à la <b>Nuit de l\'Info</b>.',
      src: [['ESIEA – KPS : Kernel Panic Systems', 'https://www.esiea.fr/associations/lecole-association-kps/']],
      art: svg(`<rect width="200" height="120" fill="#1b1340"/><rect x="40" y="28" width="120" height="70" rx="6" fill="#2a2f45"/><rect x="47" y="35" width="106" height="56" fill="#0c1022"/>
        <text x="54" y="52" font-size="9" fill="#5cff8a" font-family="monospace">&gt; nmap kps.local</text><text x="54" y="66" font-size="9" fill="#5cff8a" font-family="monospace">&gt; firewall ON</text>
        <text x="54" y="80" font-size="9" fill="#ffd34d" font-family="monospace">&gt; Nuit de l'Info_</text><rect x="28" y="98" width="144" height="8" rx="3" fill="#3d4466"/>
        <path d="M176 18 l14 6 v12 c0 10 -7 16 -14 19 c-7 -3 -14 -9 -14 -19 v-12 z" fill="#2563eb"/><path d="M170 32 l5 5 9 -9" stroke="#fff" stroke-width="3" fill="none"/>
        <circle cx="20" cy="20" r="2" fill="#fff"/><circle cx="160" cy="110" r="1.5" fill="#fff"/><circle cx="30" cy="100" r="1.5" fill="#fff"/>`) },
  };
  let factOpen = false, factTimer = 0;
  function showFact(key) {
    const f = FACTS[key]; if (!f) return;
    factOpen = true; $('#fact').classList.remove('pop-in'); void $('#fact').offsetWidth; $('#fact').classList.add('pop-in');
    $('#factArt').innerHTML = f.art; $('#factYear').textContent = f.year; $('#factTxt').innerHTML = f.txt;
    $('#factSrc').innerHTML = (f.src || []).map(([t, u]) => u ? `<a href="${u}" target="_blank" rel="noopener">${t}</a>` : `<i>${t}</i>`).join(' · ').replace(/^/, f.src && f.src[0][1] ? 'Source : ' : '');
    $('#fact').hidden = false; SFX.flag();
    clearTimeout(factTimer); factTimer = setTimeout(closeFact, 8000); // reste 8 s, sauf si une autre la remplace
  }
  function closeFact() { clearTimeout(factTimer); if (!factOpen) return; $('#fact').hidden = true; factOpen = false; }

  // ---------- Changer de monde (portes) ----------
  function timeline(id) {
    let past = true;
    $$('#timeline li').forEach(li => {
      const now = li.dataset.w === id;
      if (now) past = false;
      li.className = now ? 'now' : past ? 'done' : '';
    });
  }
  function showWorld(id, x, y) {
    balls.forEach(b => b.el.remove()); balls = []; eshots.forEach(b => b.el.remove()); eshots = []; P.climb = false;
    world.classList.remove('active');
    world = $('#' + id); world.classList.add('active');
    game.dataset.world = id;
    timeline(id);
    build();
    P.x = x; P.y = y; P.vx = P.vy = 0; P.boost = 0; cp = { x, y };
    cam = Math.max(0, Math.min(W - 960, P.x - 400));
  }
  function enterDoor(d) {
    busy = true; keys.down = false; SFX.door();
    const fade = $('#fade');
    const to = $('#' + d.el.dataset.to);
    fade.querySelector('b').textContent = to.dataset.year; fade.querySelector('p span').textContent = to.dataset.sub;
    fade.classList.add('show');
    setTimeout(() => showWorld(d.el.dataset.to, +d.el.dataset.x, +d.el.dataset.y), 550);
    setTimeout(() => { fade.classList.remove('show'); busy = false; last = performance.now(); }, 1500);
  }

  function end(win) {
    running = false;
    if (win) SFX.win(); else SFX.lose();
    const af = allFish(), nf = af.filter(f => f.classList.contains('got')).length;
    const stars = !win ? 0 : nf === af.length ? 3 : nf >= af.length / 2 ? 2 : 1;
    $('#dlg').className = win ? 'win' : 'lose';
    if (win) timeline('end');
    $('#dTag').textContent = win ? 'Des débuts à aujourd\'hui' : 'Époque ' + world.dataset.year;
    $('#dTitle').textContent = win ? 'Victoire !' : 'Perdu !';
    $('#dStars').innerHTML = win ? [1, 2, 3].map(n => `<span class="${n <= stars ? 'on' : ''}">★</span>`).join('') : '';
    $('#stFish').textContent = nf + '/' + af.length; $('#stScore').textContent = score; $('#stTime').textContent = fmt(time);
    $('#dTag').hidden = $('#dTitle').hidden = $('#dStats').hidden = false; $('#dStars').hidden = !win;
    $('#dBtn').textContent = 'Rejouer';
    $('#dlg').open = true;
  }
  function reset() {
    time = 0; hp = 3; score = 0; shield = 0; inv = 0; hasKey = false; hasWeapon = false; partsHeld = 0; hasMouse = false;
    $$('.done,.happy,.busy,.raised').forEach(e => e.classList.remove('done', 'happy', 'busy', 'raised')); $$('.desk').forEach(e => e.classList.remove('on'));
    $$('span.trophy').forEach(t => t.classList.add('locked'));
    balls.forEach(b => b.el.remove()); balls = [];
    $$('.got,.dead,.gone,.crack,.open,.on,.used,.seen').forEach(e => e.classList.remove('got', 'dead', 'gone', 'crack', 'open', 'on', 'used', 'seen'));
    $$('details.chest').forEach(e => e.open = false); $$('label.flag input').forEach(e => e.checked = false);
    $$('fieldset.gate legend').forEach(e => e.textContent = '🔒');
    $$('mark.seal').forEach(e => { if (e.dataset.x0) e.style.left = e.dataset.x0 + 'px'; });
    showWorld('w1', 40, 400); reviveSeals(); hud();
  }

  // ---------- Boucle ----------
  function step(dt) {
    // Plateformes mobiles (<button>)
    for (const m of movers) {
      const ox = m.x, oy = m.y;
      if (m.active) m.t += dt;
      const k = (1 - Math.cos(m.t * 2 * Math.PI / m.period)) / 2;
      m.x = m.x0 + m.dx * k; m.y = m.y0 + m.dy * k;
      m.fx = m.x - ox; m.fy = m.y - oy;
      m.el.style.left = m.x + 'px'; m.el.style.top = m.y + 'px';
    }

    // Entrées
    const dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const slippery = P.on && P.on.el.classList.contains('slide');
    if (P.boost > 0) { P.boost -= dt; }
    else {
      const target = dir * SPD * (slippery ? 1.35 : 1);
      P.vx += (target - P.vx) * Math.min(1, dt * (slippery ? 1.6 : P.ground ? 14 : 6));
    }
    if (dir) P.face = dir;
    const cx = P.x + P.w / 2;
    const lad = ladders.find(l => cx > l.x - 4 && cx < l.x + l.w + 4 && P.y + P.h > l.y && P.y < l.y + l.h);
    onLadder = !!lad;
    if (lad && (keys.up || keys.down) && !P.climb) { P.climb = true; P.boost = 0; }
    if (!lad) P.climb = false;
    if (keys.jump) P.buf = 0.12; else P.buf -= dt;
    if (P.climb && P.buf > 0) { P.climb = false; P.coyote = 0.1; }
    P.coyote = P.ground ? 0.1 : P.coyote - dt;
    if (P.buf > 0 && P.coyote > 0) { P.vy = -JUMP; P.buf = 0; P.coyote = 0; keys.jump = false; SFX.jump(); }
    if (!keys.jumpHeld && P.vy < -250 && P.boost <= 0) P.vy = -250; // saut court si on relâche
    if (P.climb) {
      P.vy = keys.up ? -170 : keys.down ? 170 : 0; P.vx *= 0.6;
      if (P.y + P.h < lad.y + 2 && P.vy < 0) { P.y = lad.y - P.h; P.vy = 0; }
    } else P.vy = Math.min(P.vy + G * dt, 950);

    if (P.on && P.on.fx !== undefined) { P.x += P.on.fx; P.y += P.on.fy; }

    const live = solids.filter(s => s.on);
    P.x += P.vx * dt;
    for (const s of live) if (hit(P, s)) { if (P.vx > 0) P.x = s.x - P.w; else if (P.vx < 0) P.x = s.x + s.w; P.vx = 0; }
    P.y += P.vy * dt; P.ground = false; P.on = null;
    for (const s of live) if (hit(P, s)) {
      if (P.vy > 0) { P.y = s.y - P.h; P.ground = true; P.on = s; }
      else {
        P.y = s.y + s.h;
        // Bloc « ? » frappé par en dessous
        if (s.el.classList.contains('qblock') && !s.el.classList.contains('used')) {
          s.el.classList.add('used'); score += 10; SFX.bonk(); pop('+10 ⭐', s.x - 6, s.y - 24); hud();
        }
      }
      P.vy = 0;
    }
    if (P.x < 0) P.x = 0;
    if (P.x > W - P.w) P.x = W - P.w;

    // Lance-pierre
    if (P.on && P.on.el.classList.contains('sling')) {
      const s = P.on;
      P.vy = -(+s.el.dataset.power || 1150); P.vx = +s.el.dataset.vx || 380; P.boost = 0.95; P.face = Math.sign(P.vx);
      P.on = null; P.ground = false; SFX.sling();
      s.el.classList.remove('fire'); void s.el.offsetWidth; s.el.classList.add('fire');
    }

    // Activation <button> et glace <hr>
    if (P.on && P.on.trigger && !P.on.active) { P.on.active = true; P.on.el.classList.add('on'); SFX.lift(); }
    for (const f of fragiles) {
      if (P.on === f) { if (!f.timer) SFX.crack(); f.timer += dt; f.el.classList.add('crack'); }
      if (f.timer > 0.55 && f.on) {
        f.on = false; f.el.classList.add('gone');
        setTimeout(() => { f.on = true; f.timer = 0; f.el.classList.remove('gone', 'crack'); }, 3000);
      }
    }

    // Phoques <mark>
    for (const s of seals) {
      if (!s.alive) continue;
      s.x += s.dir * 55 * dt;
      if (s.x < s.min || s.x + s.w > s.max) s.dir *= -1;
      const dxP = (P.x + P.w / 2) - (s.x + s.w / 2), dyP = (P.y + P.h / 2) - (s.y + s.h / 2);
      const aim = Math.abs(dxP) < 380 && Math.abs(dyP) < 160;
      const face = aim ? Math.sign(dxP) : s.dir;
      s.el.style.left = s.x + 'px'; s.el.style.transform = face > 0 ? 'scaleX(-1)' : '';
      s.el.classList.toggle('aiming', aim);
      s.cd -= dt;
      if (aim && s.cd <= 0) {
        s.cd = 2 + Math.random() * 1.2;
        const len = Math.hypot(dxP, dyP) || 1, sp = 240;
        const el = document.createElement('span'); el.className = 'eshot'; world.appendChild(el);
        eshots.push({ el, x: s.x + s.w / 2 - 6 + face * 18, y: s.y + 10, w: 12, h: 12, vx: dxP / len * sp, vy: dyP / len * sp, life: 2.5 });
        SFX.pew();
      }
      if (hit(P, s)) {
        if (P.vy > 0 && P.y + P.h - s.y < 18) { s.alive = false; s.el.classList.add('dead'); P.vy = -480; score += 5; SFX.stomp(); pop('+5', s.x, s.y - 10); hud(); }
        else hurt(P.x < s.x ? -1 : 1);
      }
    }
    // Virus <div> : flottent et font mal
    for (const v of viruses) {
      if (!v.alive) continue;
      v.t += dt;
      const k = Math.sin(v.t * 2 * Math.PI / v.period);
      v.x = v.x0 + v.dx * k; v.y = v.y0 + v.dy * k;
      v.el.style.left = v.x + 'px'; v.el.style.top = v.y + 'px';
      if (hit(P, { x: v.x + 4, y: v.y + 4, w: v.w - 8, h: v.h - 8 })) {
        if (P.vy > 0 && P.y + P.h - v.y < 16) { v.alive = false; v.el.classList.add('dead'); P.vy = -480; score += 15; SFX.zap(); pop('+15 VIRUS ÉLIMINÉ', v.x - 30, v.y - 10, '#5cff8a'); hud(); }
        else hurt(P.x < v.x ? -1 : 1);
      }
    }
    // Projectiles des virus
    eshots = eshots.filter(b => {
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      let dead = b.life <= 0 || solids.some(s => s.on && hit(b, s));
      if (!dead && hit(P, b)) { hurt(b.vx > 0 ? 1 : -1); dead = true; }
      if (!dead) for (const sb of balls) if (hit(sb, b)) { dead = true; sb.life = 0; pop('PAF !', b.x - 10, b.y - 10, '#fff'); }
      if (dead) { b.el.remove(); return false; }
      b.el.style.left = b.x + 'px'; b.el.style.top = b.y + 'px';
      return true;
    });
    for (const s of spikes) if (hit(P, { x: s.x + 4, y: s.y + 8, w: s.w - 8, h: s.h - 8 })) hurt(-P.face);

    // Objets
    for (const f of fishes) if (!f.got && hit(P, f)) { f.got = true; f.el.classList.add('got'); score += 10; SFX.eat(); pop('+10 miam !', f.x - 10, f.y - 10); hud(); }
    for (const k of keysIt) if (!k.got && hit(P, k)) {
      k.got = hasKey = true; k.el.classList.add('got');
      $$('fieldset.gate legend').forEach(l => l.textContent = '🔓'); SFX.key(); pop('CLÉ !', k.x - 10, k.y - 10); hud();
    }
    if (gate && hasKey && gate.on && Math.abs(P.x - gate.x) < 60) { gate.on = false; gate.el.classList.add('open'); SFX.gate(); const kf = world.querySelector('.kpsflag'); if (kf) setTimeout(() => kf.classList.add('raised'), 400); hud(); }
    for (const c of chests) if (!c.used && hit(P, c)) { c.used = true; c.el.open = true; shield = 10; SFX.shield(); pop('BOUCLIER !', c.x - 20, c.y - 30, '#7ff'); hud(); }
    for (const f of flags) if (hit(P, f) && cp.x !== f.x) { cp = { x: f.x, y: f.y - 10 }; f.el.querySelector('input').checked = true; SFX.flag(); pop('SAUVEGARDE', f.x - 20, f.y - 20, '#9effa0'); }
    if (igloo && hit(P, { x: igloo.x + 50, y: igloo.y + 30, w: 50, h: 54 })) end(true);

    for (const f of factEls) if (!f.seen && hit(P, f)) { f.seen = true; f.el.classList.add('seen'); showFact(f.el.dataset.fact); return; }
    // 2000 : recyclage
    for (const p of parts) if (!p.got && hit(P, p)) { p.got = true; p.el.classList.add('got'); partsHeld++; SFX.eat(); pop('Pièce ' + partsHeld + '/3', p.x - 10, p.y - 14, '#9effa0'); hud(); }
    if (recycler && partsHeld > 0 && !recycler.el.classList.contains('done') && hit(P, recycler)) {
      recycler.el.classList.add('busy'); SFX.lift();
      const n = partsHeld; partsHeld = 0; score += n * 10; hud();
      pop('♻ ' + n + ' pièce(s) recyclée(s) +' + n * 10, recycler.x - 60, recycler.y - 24, '#9effa0');
      if ($$('#w1 span.part:not(.got)').length === 0) {
        recycler.el.classList.add('done'); hp = Math.min(3, hp + 1); score += 30;
        setTimeout(() => { SFX.win(); pop('💻 Ordinateur réparé et redistribué ! +1 ❤', recycler.x - 120, recycler.y - 50, '#ffd34d'); hud(); }, 500);
      }
      setTimeout(() => recycler.el.classList.remove('busy'), 900);
    }
    // 2008 : Clickissime
    for (const m of mice) if (!m.got && hit(P, m)) { m.got = true; hasMouse = true; m.el.classList.add('got'); SFX.key(); pop('Une souris pour le senior !', m.x - 60, m.y - 20, '#fff'); hud(); }
    if (senior && hasMouse && !senior.el.classList.contains('happy') && hit(P, senior)) {
      hasMouse = false; senior.el.classList.add('happy'); world.querySelector('.desk').classList.add('on');
      world.querySelectorAll('span.trophy.locked').forEach(t => t.classList.remove('locked'));
      SFX.flag(); pop('« CLIC ! Merci Pingu ! »', senior.x - 60, senior.y - 30, '#fff'); hud();
    }
    for (const t of trophies) if (!t.got && !t.el.classList.contains('locked') && hit(P, t)) {
      t.got = true; t.el.classList.add('got'); score += 50; SFX.win(); pop('🏆 Prix Fondation Stéria +50', t.x - 90, t.y - 20, '#ffd34d'); hud();
    }
    for (const w of weapons) if (!w.got && hit(P, w)) {
      w.got = true; hasWeapon = true; w.el.classList.add('got'); SFX.key(); pop('ARME : touche F !', w.x - 40, w.y - 20, '#bff'); hud();
    }
    fireCd -= dt;
    if (hasWeapon && keys.fire && fireCd <= 0) {
      fireCd = 0.35; SFX.throw();
      const el = document.createElement('span'); el.className = 'ball'; world.appendChild(el);
      balls.push({ el, x: P.x + (P.face > 0 ? P.w : -12), y: P.y + 12, w: 12, h: 12, vx: P.face * 560, vy: -120, life: 1.1 });
    }
    balls = balls.filter(b => {
      b.vy += 500 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      let dead = b.life <= 0 || solids.some(s => s.on && hit(b, s));
      for (const s of seals) if (s.alive && hit(b, s)) { s.alive = false; s.el.classList.add('dead'); score += 5; SFX.stomp(); pop('+5', s.x, s.y - 10); hud(); dead = true; }
      for (const v of viruses) if (v.alive && hit(b, v)) { v.alive = false; v.el.classList.add('dead'); score += 15; SFX.zap(); hud(); dead = true; }
      if (dead) { b.el.remove(); return false; }
      b.el.style.left = b.x + 'px'; b.el.style.top = b.y + 'px';
      return true;
    });

    // Portes : s'ouvrent automatiquement
    for (const d of doors) {
      const near = hit(P, { x: d.x + 6, y: d.y, w: d.w - 12, h: d.h });
      d.el.classList.toggle('near', near);
      if (near && !busy) { enterDoor(d); break; }
    }

    time += dt; $('#time').textContent = fmt(time);
    if (shield > 0) { shield = Math.max(0, shield - dt); hud(); }
    if (inv > 0) inv -= dt;
    if (P.y > 600) { if (inv <= 0) SFX.fall(); hurt(0); inv = 0.8; if (hp > 0) respawn(); }

    // Caméra
    cam += (Math.max(0, Math.min(W - 960, P.x - 400)) - cam) * Math.min(1, dt * 6);
  }

  function render() {
    level.style.transform = `translateX(${-cam}px)`;
    $$('.far').forEach(f => f.style.transform = `translateX(${-cam * 0.3}px)`);
    pEl.style.left = (P.x - cam - 4) + "px"; pEl.style.top = (P.y - 6) + "px";
    pEl.classList.toggle('flip', P.face < 0);
    pEl.classList.toggle('walk', P.ground && Math.abs(P.vx) > 20);
    pEl.classList.toggle('fly', P.boost > 0);
    pEl.classList.toggle('hurt', inv > 0 && (inv * 10 | 0) % 2 === 0);
  }

  // ---------- Neige ----------
  const cv = $('#snow'), ctx = cv.getContext('2d');
  const flakes = Array.from({ length: 70 }, () => ({ x: Math.random() * 960, y: Math.random() * 540, s: Math.random() * 2 + 1, v: Math.random() * 30 + 20 }));
  function snow(dt) {
    ctx.clearRect(0, 0, 960, 540);
    ctx.fillStyle = world.id === 'w3' ? 'rgba(220,200,255,.6)' : 'rgba(255,255,255,.75)';
    for (const f of flakes) {
      f.y += f.v * dt; f.x += Math.sin(f.y / 30) * 0.3;
      if (f.y > 540) { f.y = -4; f.x = Math.random() * 960; }
      ctx.fillRect(((f.x - cam * 0.6) % 960 + 960) % 960, f.y, f.s, f.s);
    }
  }

  let last = performance.now();
  function loop(t) {
    const dt = Math.min(0.033, (t - last) / 1000); last = t;
    if (running && !busy) step(dt);
    render(); snow(dt);
    requestAnimationFrame(loop);
  }
  showWorld('w1', 40, 400);
  if (/^#w[234]$/.test(location.hash)) showWorld(location.hash.slice(1), 60, 380); // accès direct pour tester
  hud(); requestAnimationFrame(loop);

  // ---------- Contrôles ----------
  const map = { ArrowLeft: 'left', KeyA: 'left', KeyQ: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'jump', ArrowUp: 'up', KeyW: 'up', KeyZ: 'up', KeyF: 'fire', KeyK: 'fire', ArrowDown: 'down', KeyS: 'down' };
  const press = (k, down) => {
    if (k === 'jump') { if (down && !keys.jumpHeld) keys.jump = true; keys.jumpHeld = down; }
    else if (k === 'up') { keys.up = down; if (!down || !onLadder) press('jump', down); }
    else if (k === 'x') { if (down) game.classList.toggle('xray'); }
    else keys[k] = down;
  };
  addEventListener('keydown', e => {
    if (factOpen && (e.code === 'Enter' || e.code === 'Escape')) { e.preventDefault(); closeFact(); return; }
    if (e.target.tagName === 'INPUT') { if (e.code === 'Enter') { e.preventDefault(); $('#dBtn').click(); } return; }
    if (e.code === 'KeyX') return press('x', true);
    if (e.code === 'Enter' && !running) return $('#dBtn').click();
    if (map[e.code]) { e.preventDefault(); press(map[e.code], true); }
  });
  addEventListener('keyup', e => { if (e.target.tagName === 'INPUT') return; if (map[e.code]) press(map[e.code], false); });
  $$('#pad button').forEach(b => {
    b.addEventListener('pointerdown', e => { e.preventDefault(); press(b.dataset.k, true); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => press(b.dataset.k, false)));
  });
  $('#factBtn').addEventListener('click', closeFact);
  $('#startForm').addEventListener('submit', e => e.preventDefault());
  $('#dBtn').addEventListener('click', () => { if ($('#dBtn').textContent === 'Rejouer') reset(); $('#dlg').open = false; $('#dBtn').blur(); running = true; last = performance.now(); });
})();
