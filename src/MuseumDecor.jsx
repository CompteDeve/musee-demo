import React from 'react';
import Icon from './Icons.jsx';

// Le décor d'une vraie salle de musée : spots au plafond, moulures, lambris, cordons de velours,
// banc, vitrines avec un objet de la période, socles et sculptures.
const RELICS = [
  { icon: 'smartphone', label: { fr: 'Téléphone, 2007', ar: 'هاتف، 2007', en: 'Phone, 2007' } },
  { icon: 'dna', label: { fr: 'Modèle d’ADN, 2020', ar: 'نموذج الحمض النووي، 2020', en: 'DNA model, 2020' } },
  { icon: 'battery', label: { fr: 'Batterie au sel, 2028', ar: 'بطارية الملح، 2028', en: 'Salt battery, 2028' } },
  { icon: 'rocket', label: { fr: 'Fusée martienne, 2038', ar: 'صاروخ المريخ، 2038', en: 'Mars rocket, 2038' } },
  { icon: 'moon', label: { fr: 'Roche lunaire, 2046', ar: 'صخرة قمرية، 2046', en: 'Moon rock, 2046' } },
];
const RELICS_2 = [
  { icon: 'satellite', label: { fr: 'Maquette de l’ISS', ar: 'نموذج محطة الفضاء', en: 'ISS model' } },
  { icon: 'telescope', label: { fr: 'Miroir de télescope', ar: 'مرآة تلسكوب', en: 'Telescope mirror' } },
  { icon: 'droplets', label: { fr: 'Filtre solaire à eau', ar: 'مرشح ماء شمسي', en: 'Solar water filter' } },
  { icon: 'fish', label: { fr: 'Corail régénéré', ar: 'مرجان متجدد', en: 'Regrown coral' } },
  { icon: 'landmark', label: { fr: 'Maquette d’AÉON', ar: 'نموذج متحف إيون', en: 'AÉON model' } },
];

function Vitrine({ relic, lang, side }) {
  return (
    <div className={'vitrine vitrine-' + side} aria-hidden="true">
      <div className="vitrine-glass"><span className="vitrine-object"><Icon name={relic.icon} size={44} stroke={1.4}/></span><span className="vitrine-shine" /></div>
      <div className="vitrine-base"><span dir={lang === 'ar' ? 'rtl' : 'ltr'}>{relic.label[lang]}</span></div>
    </div>
  );
}

// Socle de musée en marbre avec une sculpture en bronze (à gauche une sphère en orbite, à droite une forme taillée)
function Sculpture({ side }) {
  const g = 'sc-' + side;
  return (
    <svg className={'sculpture sculpture-' + side} viewBox="0 0 80 170" aria-hidden="true">
      <defs>
        <linearGradient id={g + '-marble'} x1="0" x2="1"><stop offset="0" stopColor="#c9c6bf" /><stop offset=".45" stopColor="#f4f2ec" /><stop offset="1" stopColor="#a9a59c" /></linearGradient>
        <radialGradient id={g + '-bronze'} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#f6dca0" /><stop offset=".45" stopColor="#b88a3e" /><stop offset="1" stopColor="#5a3d17" /></radialGradient>
        <linearGradient id={g + '-shard'} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f1d18f" /><stop offset=".5" stopColor="#a7772f" /><stop offset="1" stopColor="#4f3412" /></linearGradient>
      </defs>
      {side === 'l' ? (
        <g>
          <rect x="38" y="52" width="4" height="22" fill="#6b4d22" />
          <circle cx="40" cy="38" r="17" fill={`url(#${g}-bronze)`} />
          <ellipse cx="40" cy="38" rx="31" ry="8" fill="none" stroke="#d9b56a" strokeWidth="2.2" transform="rotate(-18 40 38)" />
        </g>
      ) : (
        <g>
          <path d="M40 6 L58 40 L46 74 L30 74 L22 34 Z" fill={`url(#${g}-shard)`} />
          <path d="M40 6 L46 74 L30 74 Z" fill="#00000026" />
        </g>
      )}
      <rect x="9" y="74" width="62" height="9" rx="1.5" fill={`url(#${g}-marble)`} />
      <rect x="14" y="83" width="52" height="82" fill={`url(#${g}-marble)`} />
      <rect x="14" y="83" width="52" height="6" fill="#0000001a" />
      <rect x="28" y="104" width="24" height="8" rx="1" fill="#c9a24e" />
      <rect x="9" y="163" width="62" height="7" rx="1.5" fill="#9d998f" />
    </svg>
  );
}

function Bench() {
  return (
    <svg className="bench" viewBox="0 0 260 70" aria-hidden="true">
      <rect x="6" y="12" width="248" height="18" rx="6" fill="#5b3a24" />
      <rect x="6" y="12" width="248" height="6" rx="3" fill="#7a5134" />
      <rect x="20" y="30" width="10" height="36" rx="3" fill="#2a2a33" /><rect x="230" y="30" width="10" height="36" rx="3" fill="#2a2a33" />
      <rect x="20" y="40" width="220" height="5" rx="2" fill="#2a2a33" />
    </svg>
  );
}

function Stanchions() {
  const posts = [6, 33, 67, 94];
  return (
    <svg className="stanchions" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
      {[0, 1, 2].map(i => <path key={i} d={`M${posts[i]} 6 Q${(posts[i] + posts[i + 1]) / 2} 13 ${posts[i + 1]} 6`} stroke="#9e1b2c" strokeWidth="4" fill="none" vectorEffect="non-scaling-stroke" />)}
      {posts.map(x => <g key={x}><rect x={x - .35} y="5" width=".7" height="15" fill="#c9a24e" /><circle cx={x} cy="5" r="1" fill="#f1d27a" /></g>)}
    </svg>
  );
}

export default function MuseumDecor({ era = 0, lang = 'fr', roomName, selectedSide = 0 }) {
  return (
    <div className="museum-decor" aria-hidden="true">
      <div className="crown-molding" />
      <div className="track-rail" />
      <span className={'spot spot-l ' + (selectedSide === 0 ? 'on' : '')}><i /></span>
      <span className={'spot spot-r ' + (selectedSide === 1 ? 'on' : '')}><i /></span>
      <div className="wall-texture" />
      <div className="wainscot"><i /><i /><i /><i /><i /><i /></div>
      <div className="baseboard" />
      <Vitrine relic={RELICS[era]} lang={lang} side="l" />
      <Vitrine relic={RELICS_2[era]} lang={lang} side="r" />
      <Sculpture side="l" /><Sculpture side="r" />
      <Stanchions />
      <Bench />
      <div className="floor-reflection" />
    </div>
  );
}
