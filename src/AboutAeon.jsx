import React from 'react';
import Icon from './Icons.jsx';

// Description de l'application, affichée dans le hall
const FEATURE_ICONS = ['landmark', 'award', 'volume', 'door', 'shield', 'bag'];
export default function AboutAeon({ T }) {
  return (
    <section className="about-aeon" aria-labelledby="about-title">
      <div className="about-head">
        <span className="about-badge"><Icon name="landmark" size={22} stroke={1.6} /></span>
        <div><p className="eyebrow">{T.aboutEyebrow}</p><h2 id="about-title">{T.aboutTitle}</h2></div>
      </div>
      <p className="about-text">{T.aboutText}</p>
      <ul className="about-features">
        {T.aboutFeatures.map((f, i) => (
          <li key={i}><Icon name={FEATURE_ICONS[i]} size={20} stroke={1.7} /><div><b>{f[0]}</b><span>{f[1]}</span></div></li>
        ))}
      </ul>
    </section>
  );
}
