import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import inventions from './inventions.json';
import EntranceRobot from './EntranceRobot.jsx';
import HallRobot from './HallRobot.jsx';
import { Passport, Future, readProgress, emptyProgress } from './Activities.jsx';
import './style.css';

const years = [2006, 2016, 2026, 2036, 2046];
const titles = ['Les premiers pas', 'L’énergie du changement', 'Notre présent', 'Le futur possible', 'Le monde de demain'];
const details = {
  hpv: { alt: 'Un flacon de vaccin stylisé', narration: 'La vaccination aide à prévenir plusieurs cancers liés au papillomavirus.' },
  solar: { alt: 'Des cellules photovoltaïques disposées en grille', narration: 'Les cellules photovoltaïques alimentent les moteurs électriques de cet avion.' },
  rna: { alt: 'Un brin ondulé représentant l’ARN messager', narration: 'Les vaccins à ARN messager donnent aux cellules des instructions pour produire un antigène.' },
  water: { alt: 'Une goutte d’eau suspendue', narration: 'Dans ce scénario imaginaire, le soleil fournit l’énergie nécessaire au traitement de l’eau.' },
  space: { alt: 'Un astre entouré de son orbite', narration: 'Dans ce futur imaginé, le recyclage de l’eau limite les ressources à transporter.' },
};
const steps = { welcome: [1800, 'approach'], approach: [900, 'reach'], reach: [450, 'open'], open: [750, 'enter'], enter: [650, 'arrived'], 'exit-open': [750, 'exit-walk'], 'exit-walk': [650, 'exit-close'], 'exit-close': [500, 'departed'] };
const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function App() {
  const [scene, setScene] = useState('entrance');
  const [year, setYear] = useState(null);
  const [selected, setSelected] = useState(0);
  const [target, setTarget] = useState(2006);
  const [nextTarget, setNextTarget] = useState(null);
  const [phase, setPhase] = useState('idle');
  const [tour, setTour] = useState(false);
  const [paused, setPaused] = useState(false);
  const [motionOff, setMotionOff] = useState(false);
  const [systemReduced, setSystemReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [voice, setVoice] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceError, setVoiceError] = useState('');
  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState('');
  const [progress, setProgress] = useState(readProgress);
  const heading = useRef(null);
  const dialog = useRef(null);
  const speechId = useRef(0);
  const voiceTimeout = useRef(null);
  const reduced = motionOff || systemReduced;
  const room = inventions.filter(art => art.annee === year);
  const isDetail = selected === room.length;
  const item = isDetail ? room[0] : room[selected];
  const detail = room.length === 1 && details[item?.id];
  const narration = isDetail ? detail?.narration : (item?.discours ?? item?.description);
  const index = years.indexOf(year);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    try { localStorage.setItem('aeon-passport', JSON.stringify(progress)); } catch { /* Storage is optional. */ }
  }, [progress]);

  useEffect(() => {
    if (scene === 'room' && item) {
      setProgress(previous => ({
        ...previous,
        rooms: [...new Set([...previous.rooms, year])],
        works: [...new Set([...previous.works, item.id])],
      }));
    }
  }, [scene, year, item]);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [scene, year]);

  function stopSpeech() {
    speechId.current++;
    clearTimeout(voiceTimeout.current);
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }

  function speak(text) {
    stopSpeech();
    if (!voice || !text) return;
    setVoiceError('');
    try {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) throw new Error();
      const id = speechId.current;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'fr-FR';
      utterance.rate = .92;
      utterance.onstart = () => { if (id === speechId.current) setSpeaking(true); };
      utterance.onend = () => {
        if (id !== speechId.current) return;
        clearTimeout(voiceTimeout.current);
        setSpeaking(false);
      };
      utterance.onerror = () => {
        if (id !== speechId.current) return;
        clearTimeout(voiceTimeout.current);
        setSpeaking(false);
        setVoiceError('Voix indisponible. La narration reste accessible à l’écrit.');
      };
      voiceTimeout.current = setTimeout(() => {
        stopSpeech();
        setVoiceError('La narration audio a expiré. Le texte reste disponible.');
      }, 45000);
      window.speechSynthesis.speak(utterance);
    } catch {
      stopSpeech();
      setVoiceError('Voix indisponible. La narration reste accessible à l’écrit.');
    }
  }

  useEffect(() => () => {
    speechId.current++;
    clearTimeout(voiceTimeout.current);
    window.speechSynthesis?.cancel();
  }, []);

  function startTour() {
    stopSpeech();
    setTour(true);
    setPaused(false);
    setTarget(2006);
    setNextTarget(null);
    setPhase('welcome');
    setScene(scene === 'entrance' && !reduced ? 'opening' : 'hall');
  }

  function hall() {
    stopSpeech();
    setTour(false);
    setPaused(false);
    setYear(null);
    setPhase('idle');
    setNextTarget(null);
    setScene('hall');
  }

  function chooseDoor(destination) {
    stopSpeech();
    setTour(false);
    setPaused(false);
    setYear(null);
    setTarget(destination);
    setNextTarget(null);
    setPhase('approach');
    setScene('hall');
  }

  function pause() {
    stopSpeech();
    setPaused(true);
  }

  function leaveRoom() {
    stopSpeech();
    setTarget(year);
    setNextTarget(years[index + 1] ?? null);
    setYear(null);
    setScene('hall');
    setPhase('exit-open');
  }

  useEffect(() => {
    if (paused) return;
    if (scene === 'opening') {
      const timer = setTimeout(() => setScene('hall'), reduced ? 0 : 4000);
      return () => clearTimeout(timer);
    }
    if (scene !== 'hall' || phase === 'idle') return;
    if (phase === 'arrived') {
      setSelected(0);
      setYear(target);
      setVoiceError('');
      setScene('room');
      setPhase('idle');
      return;
    }
    if (phase === 'departed') {
      if (nextTarget) {
        setTarget(nextTarget);
        setNextTarget(null);
        setPhase('approach');
      } else {
        setTour(false);
        setPhase('idle');
      }
      return;
    }
    const [delay, following] = steps[phase];
    const timer = setTimeout(() => setPhase(following), reduced ? 0 : delay);
    return () => clearTimeout(timer);
  }, [scene, phase, paused, reduced, target, nextTarget]);

  useEffect(() => {
    if (scene !== 'room' || !tour || paused || !narration) return;
    const speechTimer = setTimeout(() => speak(narration), 350);
    const timer = setTimeout(() => {
      if (selected + 1 < room.length + Number(Boolean(detail))) {
        stopSpeech();
        setSelected(selected + 1);
      } else leaveRoom();
    }, Math.max(12000, narration.split(/\s+/).length * 620));
    return () => {
      clearTimeout(speechTimer);
      clearTimeout(timer);
    };
  }, [scene, tour, paused, narration, year, selected, voice]);

  function ask(text) {
    const intent = normalize(text.trim());
    if (!intent) return;
    const destination = years.find(date => intent.includes(String(date)));
    const work = inventions.find(art => intent.includes(normalize(art.titre)) || intent.includes(art.id));
    if (destination && !/explique|invent|histoire|raconte/.test(intent)) {
      chooseDoor(destination);
      setReply(`Je vous conduis vers la salle ${destination}.`);
    } else if (/pause/.test(intent) && !/repr|continu/.test(intent)) {
      if (tour) pause();
      setReply(tour ? 'La visite guidée est en pause.' : 'Vous êtes en exploration libre.');
    } else if (/reprendre|continue/.test(intent)) {
      if (tour) setPaused(false);
      setReply(tour ? 'La visite guidée reprend.' : 'Lancez une visite guidée depuis le hall.');
    } else if (/retour|revenir|vers le hall/.test(intent)) {
      hall();
      setReply('Voici le hall et ses cinq portes temporelles.');
    } else if (/repete|narration|relis/.test(intent) && item) {
      if (tour && !paused) pause();
      setReply(narration);
      if (voice) speak(narration);
    } else if (work || destination || (/explique|invent|fonction|impact|pourquoi/.test(intent) && item)) {
      const art = work ?? inventions.find(entry => entry.annee === destination) ?? item;
      setReply(`${art.titre} · ${art.fiction ? 'Scénario fictif. ' : ''}${art.description}`);
    } else if (/suivant|precedent/.test(intent) && item) {
      const next = years[index + (/precedent/.test(intent) ? -1 : 1)];
      if (next) chooseDoor(next);
      setReply(next ? `Direction ${next}.` : 'Vous êtes à une extrémité de la collection. Le hall donne accès aux cinq salles.');
    } else {
      setReply('Choisissez une porte dans le hall ou dites « salle 2036 ». Dans une salle, essayez « explique cette invention » ou « répète la narration ».');
    }
    setQuestion('');
  }

  function openActivity() {
    if (tour) pause();
    else stopSpeech();
    dialog.current.showModal();
  }

  const [activity, setActivity] = useState('passport');
  const entrance = scene === 'entrance' || scene === 'opening';

  return (
    <div className={`app ${reduced ? 'reduce-motion' : ''} ${paused ? 'tour-paused' : ''}`}>
      <a className="skip-link" href="#museum">Aller au contenu</a>
      <header className="top">
        <div className="brand"><img src="/logo.svg" alt="" width="44" height="44" /><span>AÉON <small>Musée des réussites humaines</small></span></div>
        <nav aria-label="Visite et options" className="visit-actions">
          {tour && <><button onClick={paused ? () => setPaused(false) : pause}>{paused ? 'Reprendre' : 'Mettre en pause'}</button><button onClick={hall}>Arrêter la visite</button></>}
          <button aria-pressed={voice} onClick={() => { stopSpeech(); setVoice(!voice); }}>Voix {voice ? 'activée' : 'désactivée'}</button>
          <button aria-pressed={reduced} disabled={systemReduced} onClick={() => setMotionOff(!motionOff)}>Animations {reduced ? 'réduites' : 'actives'}</button>
          <button onClick={() => { setActivity('passport'); openActivity(); }}>Passeport · {progress.rooms.length}/5</button>
        </nav>
      </header>
      <main id="museum" tabIndex={-1}>
        {entrance && (
          <section className={`entrance cinematic ${scene === 'opening' ? 'opening' : 'idle'}`}>
            <div className="entrance-copy">
              <p className="eyebrow">EXPÉDITION TEMPORELLE · 2006 — 2046</p>
              <h1 ref={heading} tabIndex={-1}>AÉON<span>De retour de 2046.</span></h1>
              <p>Vous revenez d’un voyage en 2046. Traversez le musée avec Museo pour retrouver les découvertes qui ont façonné notre présent et imaginer les réussites de demain.</p>
              <div className="actions">
                {scene === 'entrance' ? <><button className="primary" onClick={startTour}>Commencer la visite guidée</button><button onClick={hall}>Explorer librement</button></> : <button onClick={() => { setScene('hall'); setPaused(false); }}>Passer l’introduction</button>}
              </div>
            </div>
            <div className="monument" aria-hidden="true"><span className="arch"><span className="arch-label">AÉON · 2046</span><span className="double-door"><i /><i /></span><span className="threshold" /></span><span className="steps" /></div>
            {!reduced && <EntranceRobot />}
          </section>
        )}
        {scene === 'hall' && (
          <section className="hall">
            <div className="intro">
              <p className="eyebrow">LE HALL DES ÉPOQUES</p>
              <h1 ref={heading} tabIndex={-1}>Cinq portes dans le temps</h1>
              <p role="status">{phase === 'idle' ? 'Choisissez une époque à explorer.' : `Passage ${phase.startsWith('exit') || phase === 'departed' ? 'depuis' : 'vers'} ${target}${paused ? ' en pause' : ''}.`}</p>
            </div>
            <div className="gallery-ceiling" aria-hidden="true" />
            <nav className="doors" aria-label="Frise chronologique de 2006 à 2046">{years.map((date, position) => (
              <button key={date} type="button" data-year={date} onClick={() => chooseDoor(date)} className={`portal p${position} ${target === date && ['open', 'enter', 'exit-open', 'exit-walk'].includes(phase) ? 'portal-open' : ''}`}>
                <span className="portal-frame"><span className="door-leaf twin left"><span className="door-handle" /></span><span className="door-leaf twin right"><span className="door-handle" /></span><span className="door-year hall-year">{date}</span><span className="portal-glow" /></span>
                <strong>{titles[position]}</strong><small>{date > 2026 ? 'Scénario fictif' : 'Histoire réelle'}</small>
              </button>
            ))}</nav>
            <HallRobot target={target} phase={['welcome', 'arrived', 'departed'].includes(phase) ? 'idle' : phase} />
            <div className="actions hall-actions">
              {!tour && <button onClick={startTour}>Lancer la visite guidée</button>}
              <button className="primary" onClick={() => { setActivity('future'); openActivity(); }}>Construisons 2046</button>
            </div>
          </section>
        )}
        {scene === 'room' && item && (
          <section className="room temporal-room" key={year}>
            <p className="eyebrow">{year} · {year > 2026 ? 'FUTUR IMAGINÉ' : 'ARCHIVES HISTORIQUES'}</p>
            <h1 ref={heading} tabIndex={-1}>{titles[index]}</h1>
            <nav className="actions" aria-label="Navigation entre les salles">
              <button onClick={hall}>Retour au hall</button>
              {index > 0 && <button onClick={() => chooseDoor(years[index - 1])}>Salle {years[index - 1]}</button>}
              {index < years.length - 1 && <button onClick={() => chooseDoor(years[index + 1])}>Salle {years[index + 1]}</button>}
            </nav>
            <div className="immersive-gallery">
              <span className="gallery-year" aria-hidden="true">{year}</span>
              <div className="gallery-wall">{room.map((art, position) => (
                <button key={art.id} className={`gallery-frame ${selected === position ? 'lit' : ''}`} aria-pressed={selected === position} onClick={() => { if (tour) pause(); else stopSpeech(); setSelected(position); }}>
                  <img src={`/images/${art.image}.svg`} alt="" width="480" height="360" decoding="async" /><span>{art.titre}</span>
                </button>
              ))}{detail && <button className={`gallery-frame detail-frame ${isDetail ? 'lit' : ''}`} aria-pressed={isDetail} onClick={() => { if (tour) pause(); else stopSpeech(); setSelected(room.length); }}>
                <img src={`/images/${item.id}-detail.svg`} alt={detail.alt} width="480" height="360" decoding="async" /><span>Voir le détail</span>
              </button>}</div>
              <div className="gallery-floor" aria-hidden="true" />
              <div className={`gallery-guide ${speaking ? 'explaining' : ''}`} style={{ '--position': detail ? (isDetail ? '75%' : '25%') : '50%' }}><EntranceRobot gallery /></div>
            </div>
            <article className="exhibit-copy">
              <p className="eyebrow">{item.categorie} · {item.fiction ? 'Scénario fictif' : (item.date ?? year)}</p>
              <h2>{item.titre}</h2>
              <p>{item.personne}</p>
              <p>{item.description}</p>
              {item.fonctionnement && <p><strong>Fonctionnement.</strong> {item.fonctionnement}</p>}
              {item.impact && <p><strong>Impact.</strong> {item.impact}</p>}
              {item.source && <a href={item.source}>Consulter la source de « {item.titre} »</a>}
              <blockquote><strong>Museo</strong><p>{narration}</p></blockquote>
              {voice && <button onClick={() => speaking ? stopSpeech() : speak(narration)}>{speaking ? 'Arrêter la narration' : 'Écouter la narration'}</button>}
              <p role="status">{voiceError}</p>
            </article>
          </section>
        )}
        {!entrance && <details className="museo-panel">
          <summary>Demander à Museo</summary>
          <p>Posez une question à Museo. Ses réponses s’appuient sur le parcours et les collections du musée.</p>
          <div className="actions">
            {['Conseils de navigation', 'Explique cette invention', 'Répète la narration', 'Mettre en pause'].map(prompt => <button key={prompt} onClick={() => ask(prompt)}>{prompt}</button>)}
          </div>
          <form className="ask" onSubmit={event => { event.preventDefault(); ask(question); }}>
            <label htmlFor="question">Votre question</label><input id="question" value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ex. salle 2036" required /><button>Envoyer</button>
          </form>
          <p role="status">{reply}</p>
        </details>}
      </main>
      <dialog ref={dialog} className="museum-dialog" aria-labelledby="activity-title">
        <form method="dialog"><button autoFocus>Fermer</button></form>
        {activity === 'passport' ? <Passport progress={progress} update={setProgress} restart={() => setProgress(emptyProgress())} /> : <Future />}
      </dialog>
      <footer>AÉON · Nuit de l’Info 2026</footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
