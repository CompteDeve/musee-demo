import React from 'react';

// Museo, l'ampoule guide. Même personnage partout ; son costume change selon la période.
// era : -1 = tenue d'origine, 0 = 2006-2016, 1 = 2017-2026, 2 = 2027-2036, 3 = 2037-2045, 4 = 2046
const P = '/personnage/';

function Costume({ era, layer }) {
  if (era === 0) return layer === 'front' ? (
    <g>
      {/* lunettes pixel des années 2010, relevées sur le front */}
      <g transform="translate(78 44)" fill="#111">
        <rect x="0" y="0" width="100" height="6" /><rect x="6" y="6" width="34" height="12" /><rect x="60" y="6" width="34" height="12" />
        <rect x="12" y="18" width="22" height="6" /><rect x="66" y="18" width="22" height="6" />
        <rect x="12" y="8" width="6" height="6" fill="#fff" /><rect x="66" y="8" width="6" height="6" fill="#fff" />
      </g>
      {/* nœud papillon */}
      <g transform="translate(128 196)">
        <path d="M-4 -2 L-26 -14 L-26 14 L-4 2Z M4 -2 L26 -14 L26 14 L4 2Z" fill="#e2463f" stroke="#7a1c18" strokeWidth="2" />
        <rect x="-7" y="-7" width="14" height="14" rx="4" fill="#c9302a" stroke="#7a1c18" strokeWidth="2" />
      </g>
      {/* premier smartphone, en badge */}
      <g transform="translate(176 150) rotate(12)">
        <rect x="0" y="0" width="22" height="38" rx="5" fill="#222" stroke="#aaa" strokeWidth="1.5" />
        <rect x="3" y="5" width="16" height="25" rx="1" fill="#5fb3ff" /><circle cx="11" cy="34" r="2" fill="#666" />
      </g>
    </g>
  ) : null;
  if (era === 1) return layer === 'front' ? (
    <g>
      {/* lunettes de labo (ARN, CRISPR, James Webb) */}
      <g transform="translate(70 38)">
        <rect x="0" y="6" width="116" height="8" rx="4" fill="#2f8f65" />
        <rect x="8" y="0" width="44" height="22" rx="10" fill="#bff5df" fillOpacity=".55" stroke="#2f8f65" strokeWidth="4" />
        <rect x="64" y="0" width="44" height="22" rx="10" fill="#bff5df" fillOpacity=".55" stroke="#2f8f65" strokeWidth="4" />
        <path d="M16 6 h10" stroke="#fff" strokeWidth="3" strokeLinecap="round" /><path d="M72 6 h10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* badge ADN */}
      <g transform="translate(70 150)">
        <circle r="17" fill="#0f3a2a" stroke="#75c8a0" strokeWidth="3" />
        <path d="M-6 -11 C8 -5 -8 5 6 11 M6 -11 C-8 -5 8 5 -6 11" stroke="#9ff5cf" strokeWidth="2.5" fill="none" />
        <path d="M-4 -6 h8 M-4 0 h8 M-4 6 h8" stroke="#9ff5cf" strokeWidth="1.5" />
      </g>
    </g>
  ) : null;
  if (era === 2 && layer === 'all') return (
      /* jeune pousse : un futur qui repousse */
      <g transform="translate(128 14)">
        <path d="M0 0 C0 -14 2 -22 0 -32" stroke="#2fbf71" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M0 -20 C-18 -34 -34 -26 -38 -16 C-24 -10 -10 -12 0 -20Z" fill="#46e8a0" stroke="#1f8f55" strokeWidth="2" />
        <path d="M1 -28 C16 -46 34 -42 40 -32 C26 -24 12 -22 1 -28Z" fill="#46e8a0" stroke="#1f8f55" strokeWidth="2" />
      </g>
  );
  if (era === 2) return layer === 'front' ? (
    <g>
      {/* badge goutte d'eau + soleil */}
      <g transform="translate(184 158)">
        <circle r="18" fill="#0c3550" stroke="#69cde8" strokeWidth="3" />
        <path d="M0 -11 C-5 -3 -8 2 -8 5 a8 8 0 0 0 16 0 C8 2 5 -3 0 -11Z" fill="#6ff3ff" />
        <circle cx="9" cy="-9" r="5" fill="#ffd26b" />
      </g>
    </g>
  ) : null;
  if (era === 3) return layer === 'all' ? (
    <g>
      {/* casque d'astronaute en bulle (Mars) */}
      <circle cx="128" cy="108" r="112" fill="#bfe6ff" fillOpacity=".12" stroke="#dff3ff" strokeWidth="4" strokeOpacity=".85" />
      <path d="M52 60 A100 100 0 0 1 120 14" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" opacity=".55" />
      <path d="M44 82 A100 100 0 0 1 50 70" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity=".45" />
      <rect x="54" y="206" width="148" height="18" rx="9" fill="#cfd6e6" stroke="#8b95b0" strokeWidth="2" />
      <circle cx="128" cy="215" r="5" fill="#ff6b8a" />
      {/* petit drapeau de Mars */}
      <g transform="translate(206 120)"><rect x="0" y="0" width="3" height="52" fill="#ccc" /><path d="M3 2 h26 l-6 8 l6 8 h-26z" fill="#c4502e" /><circle cx="14" cy="10" r="3" fill="#ffd2b8" /></g>
    </g>
  ) : null;
  if (era === 4 && layer === 'back') return <ellipse cx="128" cy="30" rx="78" ry="16" fill="none" stroke="#ffd28a" strokeWidth="6" opacity=".5" />;
  if (era === 4 && layer === 'all') return (
    <g>
      {/* auréole dorée de 2046 et étoiles en orbite */}
      <path d="M50 30 A78 16 0 0 0 206 30" fill="none" stroke="#ffe7a8" strokeWidth="6" strokeLinecap="round" className="bulb-halo" />
      <g className="bulb-orbit" fill="#fff6c8">
        <path d="M30 120 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z" />
        <path d="M226 90 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z" />
        <path d="M214 200 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z" />
      </g>
    </g>
  );
  if (era === 4) return layer === 'front' ? (
    <g>
      {/* visière holographique */}
      <path d="M74 84 Q128 66 182 84 L178 118 Q128 104 78 118Z" fill="#ff8ad8" fillOpacity=".22" stroke="#ffb3e6" strokeWidth="2" />
    </g>
  ) : null;
  return null;
}

export default function Bulb({ era = -1, mood = 'neutre', talk = false, className = '' }) {
  return (
    <div className={`bulb era-${era} ${className}`} aria-hidden="true">
      <span className="bulb-aura" />
      <svg className="bulb-costume back" viewBox="0 0 256 256"><Costume era={era} layer="back" /></svg>
      <span className="robot-arm left-arm bulb-arm arm-g"><img className="down" src={P + 'bras-g-plie.png'} alt="" /><img className="up" src={P + 'bras-g-ouvert.png'} alt="" /></span>
      <span className="robot-arm right-arm bulb-arm arm-d"><img className="down" src={P + 'bras-d-plie.png'} alt="" /><img className="up" src={P + 'bras-d-ouvert.png'} alt="" /></span>
      <span className="robot-front bulb-front">
        <img className="bulb-face face-rest" src={P + mood + '.png'} alt="" />
        {talk && <img className="bulb-face face-talk" src={P + 'coucou.png'} alt="" />}
        <svg className="bulb-costume" viewBox="0 0 256 256"><Costume era={era} layer="front" /></svg>
      </span>
      <span className="robot-back bulb-back"><img className="bulb-face" src={P + 'dos.png'} alt="" /></span>
      <img className="bulb-lueur" src={P + 'lueur.png'} alt="" />
      <svg className="bulb-costume all" viewBox="0 0 256 256"><Costume era={era} layer="all" /></svg>
    </div>
  );
}
