import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icons.jsx';

// « Voyage 2006 → 2046 » : les 5 salles tournent en 3D autour d'une Terre holographique.
// Chaque carte reste face à l'écran ; plus elle est loin, plus elle est petite, sombre et floue.
// Seules les cartes de devant sont cliquables : rien ne se superpose.
const ERA_ICONS = ['smartphone', 'telescope', 'zap', 'rocket', 'landmark'];
const R = 340;            // profondeur de l'orbite (px, avant mise à l'échelle)
const PERSP = 1100;       // distance de la caméra
const TILT = 0.16;        // inclinaison de l'orbite (vue un peu d'en haut)

export default function TimeOrbit({ T, years, periodLabel, onPick }) {
  const [paused, setPaused] = useState(false);
  const cards = useRef([]);
  const angle = useRef(0);
  const pausedRef = useRef(false);
  const stage = useRef(null), scaler = useRef(null), rx = useRef(440);
  pausedRef.current = paused;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf, last = performance.now();
    const place = () => {
      const n = cards.current.length;
      cards.current.forEach((el, i) => {
        if (!el) return;
        const a = angle.current + (i / n) * Math.PI * 2;
        const x = Math.sin(a) * rx.current, z = Math.cos(a) * R, y = z * TILT;
        const s = PERSP / (PERSP - z);                 // perspective
        const depth = (z + R) / (2 * R);               // 0 = au fond, 1 = devant
        el.style.transform = `translate(-50%, -50%) translate(${x * s}px, ${y * s}px) scale(${s})`;
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.opacity = String(0.28 + depth * 0.72);
        el.style.filter = depth < 0.5 ? `blur(${(0.5 - depth) * 3}px) saturate(.6)` : 'none';
        el.style.pointerEvents = depth > 0.45 ? 'auto' : 'none';
        el.tabIndex = 0;
      });
    };
    const tick = now => {
      const dt = Math.min(64, now - last); last = now;
      if (!pausedRef.current && !reduced && !document.hidden) angle.current -= dt * 0.00018;
      place();
      raf = requestAnimationFrame(tick);
    };
    // la scène s'adapte à la largeur : même dessin, plus petit, et orbite plus serrée sur mobile
    const fit = () => {
      const w = stage.current?.clientWidth || 1100;
      const k = Math.max(0.5, Math.min(1, w / 1150));
      rx.current = Math.max(200, Math.min(440, w / k / 2 - 150));
      if (scaler.current) scaler.current.style.transform = `scale(${k})`;
    };
    const ro = new ResizeObserver(fit); if (stage.current) ro.observe(stage.current); fit();
    place();
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  // au clavier, la carte qui reçoit le focus vient devant
  const focusCard = i => { const n = years.length; angle.current = -(i / n) * Math.PI * 2; setPaused(true); };

  return (
    <section className="time-orbit" aria-labelledby="orbit-title">
      <div className="orbit-copy">
        <p className="eyebrow">{T.orbitEyebrow}</p>
        <h2 id="orbit-title">{T.orbitTitle}</h2>
        <p>{T.orbitText}</p>
      </div>
      <div className="orbit-stage" ref={stage} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onBlur={() => setPaused(false)}>
        <div className="orbit-scale" ref={scaler}>
          <div className="orbit-path" aria-hidden="true" />
          <div className="holo-globe" aria-hidden="true">
            <div className="globe-spin">
              {[0, 30, 60, 90, 120, 150].map(a => <span key={a} className="meridian" style={{ '--a': a + 'deg' }} />)}
            </div>
            <span className="globe-core" />
            <span className="globe-ring" />
          </div>
          {years.map((y, i) => (
            <button key={y} ref={el => (cards.current[i] = el)} type="button" className={'orbit-card p' + i}
              onClick={() => onPick(y)} onFocus={() => focusCard(i)}
              aria-label={`${T.roomOf} ${periodLabel(y)} — ${T.rooms[i]}`}>
              <span className="orbit-icon"><Icon name={ERA_ICONS[i]} size={26} stroke={1.6} /></span>
              <b>{periodLabel(y)}</b>
              <strong>{T.rooms[i]}</strong>
              <small>{T.roomDesc[i]}</small>
              <em>{T.orbitEnter} <Icon name="arrowRight" size={14} stroke={2.2} /></em>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
