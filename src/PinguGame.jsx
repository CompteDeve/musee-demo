import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icons.jsx';
import markup from './pingu/markup.js';
import { runGame } from './pingu/runGame.js';
import { attachVoice } from './pingu/voice.js';
import './pingu/pingu.css';

// « Défi Pingu » : le jeu de l'équipe, joué DIRECTEMENT dans la page du musée (défi de la Nuit de l'Info).
// Le niveau est fait de balises HTML détournées (section = roche, button = ascenseur, hr = glace fragile…).
// - il apparaît comme une publicité jouable (ou avec le bouton « Jouer avec notre Pingu ») ;
// - « Passer » après 5 secondes (pas d'attente si on l'a ouvert soi-même) ;
// - fin de partie, gagnée ou perdue : écran de fin, puis retour automatique au musée.
// Le jeu reste chargé dans la page : il est seulement mis en pause quand on revient au musée.
const SKIP_AFTER = 5, BACK_AFTER = 4;
export default function PinguGame({ open, manual = false, T, lang, voice, onClose }) {
  const host = useRef(null), game = useRef(null), pingu = useRef(null);
  const langRef = useRef(lang), voiceRef = useRef(voice), openRef = useRef(open);
  langRef.current = lang; voiceRef.current = voice; openRef.current = open;
  const [skipIn, setSkipIn] = useState(0);
  const [result, setResult] = useState(null);      // null | { win, fish, score }
  const [backIn, setBackIn] = useState(BACK_AFTER);

  // une seule fois : le niveau HTML est posé dans la page, puis game.js le fait vivre
  useEffect(() => {
    host.current.innerHTML = markup;
    game.current = runGame(host.current);
    pingu.current = attachVoice(host.current, { lang: () => langRef.current, voice: () => voiceRef.current, active: () => openRef.current, onEnd: r => setResult(r) });
    return () => { pingu.current?.destroy(); game.current?.destroy(); };
  }, []);

  // ouverture / fermeture
  useEffect(() => {
    game.current?.setActive(open);
    if (open) {
      setResult(null); setBackIn(BACK_AFTER); setSkipIn(manual ? 0 : SKIP_AFTER);
      document.body.style.overflow = 'hidden';
      pingu.current?.open();
      const before = document.activeElement;
      const t = setTimeout(() => host.current?.focus({ preventScroll: true }), 200);
      return () => { clearTimeout(t); document.body.style.overflow = ''; pingu.current?.stop(); before?.focus?.({ preventScroll: true }); };
    }
  }, [open, manual]);

  useEffect(() => { if (!open || skipIn <= 0) return; const t = setTimeout(() => setSkipIn(n => n - 1), 1000); return () => clearTimeout(t); }, [open, skipIn]);
  useEffect(() => {
    if (!open || !result) return;
    if (backIn <= 0) { onClose(); return; }
    const t = setTimeout(() => setBackIn(n => n - 1), 1000); return () => clearTimeout(t);
  }, [open, result, backIn, onClose]);

  return (
    <section className={'pingu-overlay' + (open ? ' is-open' : '')} role="dialog" aria-modal={open} aria-hidden={!open} aria-label={T.adTitle} inert={!open}>
      <div className="pingu-bar">
        {!manual && <span className="ad-badge">{T.adBadge}</span>}
        <span className="pingu-title"><img className="pingu-logo" src="/game/pingu.png" alt="" /> {T.adTitle}</span>
        <span className="pingu-help">{T.gameHelp}</span>
        {!result && <button className="pingu-close" onClick={onClose} disabled={skipIn > 0} aria-live="polite">
          {skipIn > 0 ? T.adSkipIn(skipIn) : manual ? <><Icon name="arrowLeft" size={16} /> {T.adBackNow}</> : <>{T.adSkip} <Icon name="arrowRight" size={16} /></>}
        </button>}
      </div>
      <div className="pingu-stage">
        {/* le jeu, dans la page : chaque objet du niveau est une balise HTML */}
        <div ref={host} className="pingu-host" tabIndex={-1} lang="fr" />
        {result && (
          <div className="ad-end" role="status">
            <div className={'ad-end-card ' + (result.win ? 'win' : 'lose')}>
              <span className="ad-end-icon"><img className="pingu-logo" src="/game/pingu.png" alt="" />{result.win && <i className="ad-end-star"><Icon name="award" size={18} /></i>}</span>
              <h2>{result.win ? T.adWin : T.adLose}</h2>
              <p>{T.adStats(result.fish, result.score)}</p>
              <p className="ad-back">{T.adBack(backIn)}</p>
              <button onClick={onClose}>{T.adBackNow} <Icon name="arrowRight" size={16} /></button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
