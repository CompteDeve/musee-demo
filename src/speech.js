// =============================================================
//  AÉON — La voix de Museo, dans tous les cas
//  1. une voix installée dans le navigateur, si elle existe pour la langue ;
//  2. sinon (ou si elle ne démarre pas), une voix en ligne lue avec <audio> ;
//  3. si rien ne marche (pas d'internet), on prévient et la visite continue avec le texte.
// =============================================================

// Voix en ligne (Google Traduction), deux adresses : si la première refuse, on essaie la seconde.
// Il faut une connexion internet ; 200 caractères au plus par requête.
const ONLINE_TTS = [
  (lang, text) => `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${lang}&q=${encodeURIComponent(text)}`,
  (lang, text) => `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${lang}&q=${encodeURIComponent(text)}`,
];

// Coupe le texte en morceaux de phrases courtes (≤ max caractères)
export function chunks(text, max = 180) {
  const parts = text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?؟،,;؛:])\s+/);
  const out = [];
  let cur = '';
  for (const p of parts) {
    if ((cur + ' ' + p).trim().length <= max) { cur = (cur + ' ' + p).trim(); continue; }
    if (cur) out.push(cur);
    if (p.length <= max) { cur = p; continue; }
    cur = '';
    for (const w of p.split(' ')) { if ((cur + ' ' + w).trim().length > max) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  }
  if (cur) out.push(cur);
  return out;
}

// Parle `text`. Renvoie une fonction qui arrête la parole.
export function sayText(text, { voice, ttsLang, rate = 0.92, onstart, onend, onerror }) {
  let finished = false, mode = 'none', audio = null, startTimer = null, started = false;
  const start = () => { if (!started && !finished) { started = true; onstart?.(mode); } };
  const finish = ok => { if (finished) return; finished = true; clearTimeout(startTimer); ok ? onend?.() : onerror?.(); };

  const online = () => {
    if (finished) return;
    mode = 'online';
    const parts = chunks(text);
    let i = 0;
    const next = (source = 0) => {
      if (finished) return;
      if (i >= parts.length) return finish(true);
      const part = parts[i];
      audio = new Audio();
      audio.referrerPolicy = 'no-referrer';   // Google refuse souvent les lectures venant d'un autre site
      audio.preload = 'auto';
      audio.src = ONLINE_TTS[source](ttsLang, part);
      let failed = false;   // « onerror » et « play().catch » peuvent arriver tous les deux : on ne compte l'échec qu'une fois
      const me = audio;
      const fail = () => { if (finished || failed) return; failed = true; me.onended = me.onerror = null; try { me.pause(); } catch {} if (source + 1 < ONLINE_TTS.length) next(source + 1); else finish(false); };
      audio.onended = () => { i++; next(0); };
      audio.onerror = fail;
      audio.play().then(start).catch(fail);
    };
    next();
  };

  const synth = window.speechSynthesis;
  if (voice && synth && window.SpeechSynthesisUtterance) {
    mode = 'local';
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang; u.rate = rate;
    u.onstart = start;
    u.onend = () => { if (mode === 'local') finish(true); };
    u.onerror = () => { if (mode !== 'local') return; if (started) finish(false); else { mode = 'switch'; online(); } };
    try { synth.cancel(); synth.speak(u); } catch { mode = 'switch'; online(); }
    // certaines voix ne démarrent jamais : on passe à la voix en ligne
    startTimer = setTimeout(() => { if (!started && mode === 'local') { mode = 'switch'; try { synth.cancel(); } catch {} online(); } }, 2500);
  } else online();

  return () => {
    finished = true; clearTimeout(startTimer);
    if (audio) { audio.onended = audio.onerror = null; audio.pause(); audio.removeAttribute('src'); }
    if (mode === 'local' || mode === 'switch') { try { synth.cancel(); } catch {} }
  };
}
