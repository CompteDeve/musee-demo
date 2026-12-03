import React, { useState } from 'react';
import inventions from './inventions.json';

const questions = [
  { prompt: 'Pourquoi la vaccination contre le HPV est-elle une avancée ?', options: ['Elle purifie l’eau.', 'Elle aide à prévenir plusieurs cancers.', 'Elle stocke l’énergie solaire.'], correct: 1, explanation: 'La vaccination protège contre des infections à HPV qui peuvent provoquer certains cancers.' },
  { prompt: 'Quelle source d’énergie a permis le tour du monde de Solar Impulse ?', options: ['Le gaz naturel', 'L’énergie hydraulique', 'Le soleil'], correct: 2, explanation: 'Les cellules photovoltaïques de l’avion transforment la lumière du soleil en électricité.' },
  { prompt: 'Quel est le statut du laboratoire lunaire présenté dans la salle 2046 ?', options: ['Un scénario fictif', 'Un événement historique', 'Une prévision scientifique'], correct: 0, explanation: 'Le laboratoire de la collection est un scénario imaginé pour discuter de coopération et de recyclage.' },
];

export function emptyProgress() {
  return { rooms: [], works: [], answers: {} };
}

export function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem('aeon-passport'));
    return {
      rooms: [...new Set((saved?.rooms ?? []).filter(year => [2006, 2016, 2026, 2036, 2046].includes(year)))],
      works: [...new Set((saved?.works ?? []).filter(id => inventions.some(item => item.id === id)))],
      answers: Object.fromEntries(Object.entries(saved?.answers ?? {}).filter(([index, answer]) =>
        questions[index]?.options[answer] && Number.isInteger(answer))),
    };
  } catch {
    return emptyProgress();
  }
}

export function Passport({ progress, update, restart }) {
  const complete = questions.every((_, index) => Object.hasOwn(progress.answers, index));
  const score = questions.filter((question, index) => progress.answers[index] === question.correct).length;
  const [confirmReset, setConfirmReset] = useState(false);
  return <>
    <p className="eyebrow">CARNET DE BORD</p><h2 id="activity-title">Passeport temporel</h2>
    <p>{progress.rooms.length}/5 salles visitées · {progress.works.length}/{inventions.length} œuvres découvertes</p>
    <ul className="stamps">{[2006, 2016, 2026, 2036, 2046].map(year => <li key={year} className={progress.rooms.includes(year) ? 'stamped' : ''}>{year}<small>{progress.rooms.includes(year) ? 'Visitée' : 'À visiter'}</small></li>)}</ul>
    <h3>Œuvres découvertes</h3>
    {progress.works.length ? <ul>{inventions.filter(item => progress.works.includes(item.id)).map(item => <li key={item.id}>{item.titre}</li>)}</ul> : <p>Les œuvres s’inscrivent ici au fil de la visite.</p>}
    <h3>Badges</h3>
    <ul><li>Première traversée · {progress.rooms.length ? 'obtenu' : 'à obtenir'}</li><li>Collection complète · {progress.works.length === inventions.length ? 'obtenu' : 'à obtenir'}</li><li>Mémoire du futur · {complete && score === questions.length ? 'obtenu' : 'à obtenir'}</li></ul>
    <h3>Quiz des collections</h3>
    {questions.map((question, index) => (
      <fieldset key={question.prompt}>
        <legend>{question.prompt}</legend>
        <div className="actions">{question.options.map((option, answer) => (
          <button key={option} disabled={Object.hasOwn(progress.answers, index)} aria-pressed={progress.answers[index] === answer} onClick={() => update(previous => ({ ...previous, answers: { ...previous.answers, [index]: answer } }))}>{option}</button>
        ))}</div>
        <p role="status">{Object.hasOwn(progress.answers, index) && `${progress.answers[index] === question.correct ? 'Bonne réponse.' : 'À retenir.'} ${question.explanation}`}</p>
      </fieldset>
    ))}
    {complete && <p role="status">Score final · {score}/{questions.length}</p>}
    {complete && progress.rooms.length === 5 && <article className="certificate"><p className="eyebrow">CERTIFICAT SYMBOLIQUE · AÉON</p><h3>Explorateur du futur</h3><p>Vous avez traversé les cinq époques et terminé le quiz des collections.</p></article>}
    {confirmReset ? <div className="actions"><button onClick={() => { restart(); setConfirmReset(false); }}>Effacer ma progression</button><button onClick={() => setConfirmReset(false)}>Annuler</button></div> : <button onClick={() => setConfirmReset(true)}>Recommencer</button>}
  </>;
}

const choices = [
  { label: 'Énergie', icon: '☀', paths: [
    ['Micro-réseaux renouvelables', 'Les quartiers échangent leur surplus solaire. Le stockage aide à traverser les heures sans soleil.'],
    ['Rénovation des bâtiments', 'Les bâtiments consomment moins grâce à l’isolation. Le financement des travaux détermine qui en bénéficie.'],
  ] },
  { label: 'Eau', icon: '≈', paths: [
    ['Réparer les réseaux', 'Les villes perdent moins d’eau dans les canalisations. La surveillance et l’entretien restent nécessaires.'],
    ['Réutiliser l’eau traitée', 'Les jardins et certaines industries utilisent de l’eau recyclée. Le niveau de traitement doit correspondre à chaque usage.'],
  ] },
  { label: 'Santé', icon: '+', paths: [
    ['Déployer des cliniques mobiles', 'Les soignants atteignent les zones isolées. Les consultations doivent pouvoir être suivies dans la durée.'],
    ['Investir dans la prévention', 'Le dépistage et l’information rapprochent les services des habitants. L’accompagnement facilite l’accès aux soins.'],
  ] },
  { label: 'Éducation', icon: '◇', paths: [
    ['Ouvrir les ressources scolaires', 'Les enseignants partagent des cours adaptables. Des versions hors ligne aident là où la connexion est limitée.'],
    ['Créer des ateliers intergénérationnels', 'Habitants, artisans et élèves transmettent leurs savoirs. Des lieux accessibles permettent de se rencontrer.'],
  ] },
  { label: 'Environnement', icon: '❋', paths: [
    ['Restaurer les zones humides', 'Les zones humides retiennent une partie des eaux de crue et abritent des espèces. Leur restauration prend du temps.'],
    ['Relier les espaces verts', 'Des corridors facilitent le déplacement d’espèces entre leurs habitats. Leur efficacité dépend de leur continuité.'],
  ] },
];

export function Future() {
  const [decisions, setDecisions] = useState({});
  const complete = Object.keys(decisions).length === choices.length;
  return <>
    <p className="eyebrow">EXPOSITION SPÉCIALE</p><h2 id="activity-title">Construisons 2046</h2>
    <p>Simulation fictive et illustrative, sans valeur de prédiction scientifique. Choisissez une priorité dans chaque domaine pour composer votre scénario.</p>
    <div className="future-map" aria-label="Carte de votre scénario">
      {choices.map(({ label, icon, paths }) => <div key={label} className={Object.hasOwn(decisions, label) ? 'chosen' : ''}><span aria-hidden="true">{icon}</span><strong>{label}</strong><small>{paths[decisions[label]]?.[0] ?? 'À décider'}</small></div>)}
    </div>
    {choices.map(({ label, paths }) => <fieldset key={label}><legend>{label}</legend>
      {paths.map(([name], index) => <label className="future-choice" key={name}><input type="radio" name={label} checked={decisions[label] === index} onChange={() => setDecisions(previous => ({ ...previous, [label]: index }))} /> {name}</label>)}
      <p role="status">{paths[decisions[label]]?.[1]}</p>
    </fieldset>)}
    <p role="status">{Object.keys(decisions).length}/5 décisions</p>
    {complete && <article className="certificate"><h3>Votre scénario de 2046</h3><ul>{choices.map(({ label, paths }) => <li key={label}><strong>{label} · {paths[decisions[label]][0]}.</strong> {paths[decisions[label]][1]}</li>)}</ul></article>}
    <button onClick={() => setDecisions({})}>Réinitialiser les décisions</button>
  </>;
}
