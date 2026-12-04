import React, { useEffect, useRef } from 'react';

// Fond 3D de l'accueil : des étoiles qui viennent vers nous (projection en perspective sur un canvas).
// Quand la visite démarre (`fast`), on passe en « saut temporel » : les étoiles s'étirent en traits de lumière.
export default function Warp({ fast = false }) {
  const ref = useRef(null), speed = useRef(fast ? 1 : 0.06);
  const target = useRef(fast ? 1 : 0.06);
  useEffect(() => { target.current = fast ? 1 : 0.06; }, [fast]);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const COLORS = ['#6ff3ff', '#a98bff', '#e8c47a', '#ffffff'];
    const N = 420, stars = [];
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    const reset = (s, far) => { s.x = (Math.random() * 2 - 1); s.y = (Math.random() * 2 - 1); s.z = far ? 1 : Math.random(); s.pz = s.z; s.c = COLORS[(Math.random() * COLORS.length) | 0]; };
    for (let i = 0; i < N; i++) { const s = {}; reset(s, false); stars.push(s); }
    const resize = () => { dpr = Math.min(2, window.devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const ro = new ResizeObserver(resize); ro.observe(cv); resize();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(cv);
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      speed.current += (target.current - speed.current) * 0.04;
      const v = reduced ? 0 : speed.current * 0.02;
      ctx.fillStyle = `rgba(7, 10, 30, ${0.35 + (1 - speed.current) * 0.4})`;
      ctx.fillRect(0, 0, w, h);
      const cx = w / 2, cy = h * 0.46, f = Math.max(w, h) * 0.5;
      for (const s of stars) {
        s.pz = s.z; s.z -= v;
        if (s.z <= 0.02) { reset(s, true); continue; }
        const x = cx + (s.x / s.z) * f, y = cy + (s.y / s.z) * f;
        if (x < -50 || x > w + 50 || y < -50 || y > h + 50) { reset(s, true); continue; }
        const px = cx + (s.x / s.pz) * f, py = cy + (s.y / s.pz) * f;
        const size = Math.max(0.4, (1 - s.z) * 2.2), a = Math.min(1, (1 - s.z) * 1.4);
        ctx.globalAlpha = a; ctx.strokeStyle = s.c; ctx.fillStyle = s.c;
        if (speed.current > 0.2) { ctx.lineWidth = size; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke(); }
        else { ctx.beginPath(); ctx.arc(x, y, size * 0.6, 0, Math.PI * 2); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    };
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className="warp" aria-hidden="true" />;
}
