import React from 'react';
import inventions from './inventions.json';

// Icônes vectorielles à trait fin (style « line icons » 24×24), pour remplacer les emojis dans toute l'app.
// Chaque icône est une liste d'éléments SVG ; la couleur suit `currentColor`.
const P = d => ({ d });
const C = (cx, cy, r) => ({ circle: [cx, cy, r] });
const R = (x, y, w, h, rx = 0) => ({ rect: [x, y, w, h, rx] });
const E = (cx, cy, rx, ry, rot = 0) => ({ ellipse: [cx, cy, rx, ry, rot] });

const SPEAKER = 'M11 4.7a.7.7 0 0 0-1.2-.5L6.4 7.6A1.4 1.4 0 0 1 5.4 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.4a1.4 1.4 0 0 1 1 .4l3.4 3.4a.7.7 0 0 0 1.2-.5z';

export const ICON_PATHS = {
  // ---- œuvres ----
  syringe: [P('m18 2 4 4'), P('m17 7 3-3'), P('M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5'), P('m9 11 4 4'), P('m5 19-3 3'), P('m14 4 6 6')],
  smartphone: [R(5, 2, 14, 20, 2.5), P('M11 18h2')],
  satellite: [P('M13 7 9 3 5 7l4 4'), P('m17 11 4 4-4 4-4-4'), P('m8 12 4 4 6-6-4-4Z'), P('m16 8 3-3'), P('M9 21a6 6 0 0 0-6-6')],
  rover: [R(3.5, 9, 12, 5, 1.2), P('M13 9V5.5h3.5'), P('M15.5 11h3l2.5 3H15.5'), C(6, 17.5, 1.8), C(10.5, 17.5, 1.8), C(16, 17.5, 1.8)],
  atom: [C(12, 12, 1), P('M20.2 20.2c2-2 0-7.4-4.5-11.9S5.8 1.8 3.8 3.8s0 7.4 4.5 11.9 9.9 6.5 11.9 4.5Z'), P('M15.7 15.7c4.5-4.5 6.5-9.9 4.5-11.9s-7.4 0-11.9 4.5-6.5 9.9-4.5 11.9 7.4 0 11.9-4.5Z')],
  scissors: [C(6, 6, 3), C(6, 18, 3), P('M20 4 8.1 15.9'), P('M14.5 14.5 20 20'), P('M8.1 8.1 12 12')],
  comet: [C(16.5, 7.5, 3.5), P('M13.8 10.2 4 20'), P('M12.6 7.4 6 14'), P('M16.6 11.4 10 18')],
  globe: [C(12, 12, 10), P('M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20'), P('M2 12h20')],
  plane: [P('M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z')],
  waves: [P('M22 12h-2.5a2 2 0 0 0-1.9 1.5l-2.4 8.3a.25.25 0 0 1-.5 0L9.2 2.2a.25.25 0 0 0-.5 0L6.4 10.5A2 2 0 0 1 4.5 12H2')],
  blackhole: [E(12, 12, 10.5, 3.6, -18), C(12, 12, 3.6), P('M5 8.5c1.6-1 4-1.6 7-1.6')],
  shield: [P('M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z'), P('m9 12 2 2 4-4')],
  protein: [P('M4 18c1.5-4 4.5-4 5.5-1s4.5 3 5-1-2-6 1-8 4-2 4.5-4'), C(4, 18, 1.4), C(20, 4, 1.4), C(12, 15.5, 1.1)],
  drone: [P('M3 6h7'), P('M14 6h7'), P('M6.5 6v2.5'), P('M17.5 6v2.5'), R(8, 8.5, 8, 5.5, 2.5), P('M9.5 14 8 18'), P('M14.5 14l1.5 4'), P('M6.5 18h11')],
  telescope: [P('m10 12.5-6.2 1.3a.9.9 0 0 1-1.1-.7l-.5-2.2a1 1 0 0 1 .7-1.2l13.5-4.5'), P('m13.6 11.7 4.3-.9'), P('m16 21-3.1-6.2'), P('M16.5 5.9a2 2 0 0 1 1.4-2.4l1.1-.3a1 1 0 0 1 1.2.7l1.5 6.1a1 1 0 0 1-.7 1.2l-1.1.3a2 2 0 0 1-2.4-1.5z'), P('m6.2 8.6 1.1 4.5'), P('m8 21 3.1-6.2'), C(12, 13, 2)],
  target: [C(12, 12, 10), C(12, 12, 6), C(12, 12, 2)],
  droplet: [P('M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z')],
  award: [C(12, 8, 6), P('M15.5 12.9 17 22l-5-3-5 3 1.5-9.1')],
  bug: [P('m8 2 1.9 1.9'), P('M14.1 3.9 16 2'), P('M9 7.1v-1a3 3 0 1 1 6 0v1'), P('M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6'), P('M12 20v-9'), P('M6.5 9C4.6 8.8 3 7.1 3 5'), P('M6 13H2'), P('M3 21c0-2.1 1.7-3.9 3.8-4'), P('M21 5c0 2.1-1.6 3.8-3.5 4'), P('M22 13h-4'), P('M17.2 17c2.1.1 3.8 1.9 3.8 4')],
  sun: [C(12, 12, 4), P('M12 2v2'), P('M12 20v2'), P('m4.9 4.9 1.4 1.4'), P('m17.7 17.7 1.4 1.4'), P('M2 12h2'), P('M20 12h2'), P('m6.3 17.7-1.4 1.4'), P('m19.1 4.9-1.4 1.4')],
  battery: [P('M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2'), P('M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1'), P('m11 7-3 5h4l-3 5'), P('M22 11v2')],
  dna: [P('m10 16 1.5 1.5'), P('m14 8-1.5-1.5'), P('M15 2c-1.8 2-2.5 4-2.8 6'), P('m16.5 10.5 1 1'), P('m17 6-2.9-2.9'), P('M2 15c6.7-6 13.3 0 20-6'), P('m20 9 .9.9'), P('M3.1 14.1 4 15'), P('m6.5 12.5 1 1'), P('m7 18 2.9 2.9'), P('M9 22c1.8-2 2.5-4 2.8-6')],
  zap: [P('M4 14a1 1 0 0 1-.8-1.6l9.9-10.2a.5.5 0 0 1 .9.5l-1.9 6A1 1 0 0 0 13 10h7a1 1 0 0 1 .8 1.6l-9.9 10.2a.5.5 0 0 1-.9-.5l1.9-6A1 1 0 0 0 11 14z')],
  trees: [P('M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z'), P('M7 16v6'), P('M13 19v3'), P('M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5')],
  droplets: [P('M7 16.3c2.2 0 4-1.8 4-4 0-1.2-.6-2.3-1.7-3.2S7.3 6.8 7 5.3c-.3 1.5-1.1 2.8-2.3 3.8S3 11.1 3 12.3c0 2.2 1.8 4 4 4z'), P('M12.6 6.6A11 11 0 0 0 14 3c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a7 7 0 0 1-11.9 5')],
  planet: [C(12, 12, 6.5), E(12, 12, 11, 3.4, -22)],
  fish: [P('M6.5 12c.9-3.5 4.9-6 8.5-6s6.1 2.5 7 6c-.9 3.5-3.4 6-7 6s-7.6-2.5-8.5-6Z'), P('M18 12v.5'), P('M16 17.9a9.8 9.8 0 0 1 0-11.8'), P('M7 10.7C7 8 5.6 6 2.7 5.5c-1 1.5-1 5 .2 6.5-1.2 1.5-1.2 5-.2 6.5C5.6 18 7 16 7 13.3')],
  sprout: [P('M7 20h10'), P('M10 20c5.5-2.5.8-6.4 3-10'), P('M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z'), P('M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z')],
  tower: [P('M4.9 16.1C1 12.2 1 5.8 4.9 1.9'), P('M7.8 4.7a6.1 6.1 0 0 0-.8 7.5'), C(12, 9, 2), P('M16.2 4.8c2 2 2.3 5.1.8 7.5'), P('M19.1 1.9a10 10 0 0 1 0 14.1'), P('M9.5 18h5'), P('m8 22 4-11 4 11')],
  moon: [P('M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z')],
  landmark: [P('M10 18v-7'), P('M11.1 2.2a2 2 0 0 1 1.8 0l7.8 3.9c.5.2.3.9-.2.9H3.5c-.5 0-.7-.7-.2-.9z'), P('M14 18v-7'), P('M18 18v-7'), P('M3 22h18'), P('M6 18v-7')],
  rocket: [P('M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z'), P('m12 15-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z'), P('M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0'), P('M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5')],
  image: [R(3, 3, 18, 18, 2), C(9, 9, 2), P('m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21')],
  cloud: [P('M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z')],
  signal: [P('M2 20h.01'), P('M7 20v-4'), P('M12 20v-8'), P('M17 20V8'), P('M22 4v16')],
  building: [P('M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z'), P('M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2'), P('M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2'), P('M10 6h4'), P('M10 10h4'), P('M10 14h4'), P('M10 18h4')],
  tablet: [R(4, 2, 16, 20, 2.5), P('M11 18h2')],
  flask: [P('M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.6a1 1 0 0 0 .9 1.4h12.8a1 1 0 0 0 .9-1.4l-5.1-10.2a2 2 0 0 1-.2-.9V2'), P('M8.5 2h7'), P('M7 16h10')],
  cpu: [R(4, 4, 16, 16, 2), R(9, 9, 6, 6, 1), P('M15 2v2'), P('M15 20v2'), P('M2 15h2'), P('M2 9h2'), P('M20 15h2'), P('M20 9h2'), P('M9 2v2'), P('M9 20v2')],
  message: [P('M7.9 20A9 9 0 1 0 4 16.1L2 22Z'), P('M8 12h.01'), P('M12 12h.01'), P('M16 12h.01')],
  bot: [P('M12 8V4H8'), R(4, 8, 16, 12, 2), P('M2 14h2'), P('M20 14h2'), P('M15 13v2'), P('M9 13v2')],
  train: [P('M8 3.1V7a4 4 0 0 0 8 0V3.1'), P('m9 15-1-1'), P('m15 15 1-1'), P('M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z'), P('m8 19-2 3'), P('m16 19 2 3')],
  bridge: [P('M2 18h20'), P('M4 18v-7'), P('M20 18v-7'), P('M2 11c5-6 15-6 20 0'), P('M8 18v-5.5'), P('M12 18v-6.5'), P('M16 18v-5.5')],
  scale: [P('m16 16 3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1Z'), P('m2 16 3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1Z'), P('M7 21h10'), P('M12 3v18'), P('M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2')],
  bitcoin: [P('M11.8 19.1c4.9.9 6.1-6 1.2-6.9m-1.2 6.9-5.9-1m5.9 1-.3 2m1.5-8.9c4.9.9 6.1-6 1.2-6.9m-1.2 6.9-3.9-.7m5.1-6.2-5.9-1m5.9 1 .4-2M7.5 20.4l3.1-17.7')],
  // ---- interface ----
  play: [P('M6 4.5v15a1 1 0 0 0 1.5.9l12.4-7.5a1 1 0 0 0 0-1.8L7.5 3.6A1 1 0 0 0 6 4.5z')],
  door: [P('M13 4h3a2 2 0 0 1 2 2v14'), P('M2 20h3'), P('M13 20h9'), P('M10 12v.01'), P('M13 4.6v16.1a1 1 0 0 1-1.2 1L5 20V5.6a2 2 0 0 1 1.5-1.9l4-1A2 2 0 0 1 13 4.6Z')],
  volume: [P(SPEAKER), P('M16 9a5 5 0 0 1 0 6'), P('M19.4 18.4a9 9 0 0 0 0-12.8')],
  volumeLow: [P(SPEAKER), P('M16 9a5 5 0 0 1 0 6')],
  mute: [P(SPEAKER), P('m22 9-6 6'), P('m16 9 6 6')],
  arrowLeft: [P('m12 19-7-7 7-7'), P('M19 12H5')],
  arrowRight: [P('M5 12h14'), P('m12 5 7 7-7 7')],
  stop: [R(5, 5, 14, 14, 2.5)],
};

// Une icône par œuvre
export const ITEM_ICON = {
  hpv: 'syringe', iphone: 'smartphone', iss: 'satellite', curiosity: 'rover', higgs: 'atom', 'crispr-outil': 'scissors', philae: 'comet',
  paris: 'globe', solar: 'plane', ligo: 'waves', blackhole: 'blackhole', rna: 'shield', alphafold: 'protein', ingenuity: 'drone',
  webb: 'telescope', dart: 'target', crispr: 'droplet', nobel: 'award', malaria: 'bug', energy: 'sun', batterie: 'battery', grippe: 'dna',
  fusion: 'zap', muraille: 'trees', water: 'droplets', mars: 'planet', corail: 'fish', ferme: 'sprout', reseau: 'tower', space: 'moon', musee: 'landmark',
};

// les œuvres des salles 2006–2026 donnent leur icône dans inventions.json
inventions.forEach(i => { if (i.icon) ITEM_ICON[i.id] = i.icon; });

export default function Icon({ name, size = 20, stroke = 1.75, className = '', title }) {
  const parts = ICON_PATHS[name] || ICON_PATHS.image;
  return (
    <svg className={'icon ' + className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden={title ? undefined : 'true'} role={title ? 'img' : undefined}>
      {title && <title>{title}</title>}
      {parts.map((p, i) => p.d ? <path key={i} d={p.d} />
        : p.circle ? <circle key={i} cx={p.circle[0]} cy={p.circle[1]} r={p.circle[2]} />
        : p.rect ? <rect key={i} x={p.rect[0]} y={p.rect[1]} width={p.rect[2]} height={p.rect[3]} rx={p.rect[4]} />
        : <ellipse key={i} cx={p.ellipse[0]} cy={p.ellipse[1]} rx={p.ellipse[2]} ry={p.ellipse[3]} transform={`rotate(${p.ellipse[4]} ${p.ellipse[0]} ${p.ellipse[1]})`} />)}
    </svg>
  );
}

export const ItemIcon = ({ id, ...rest }) => <Icon name={ITEM_ICON[id]} {...rest} />;
