// =============================================================
//  Lance le jeu « Pingu · KPS » DANS la page du musée (pas d'iframe).
//  game.js est exécuté tel quel, mais dans un « bac à sable » :
//  - document.querySelector(…) ne cherche que dans le cadre du jeu (il ne touche jamais au musée) ;
//  - les touches du clavier ne vont au jeu que lorsqu'il est ouvert ;
//  - l'animation se met en pause quand le jeu est fermé ;
//  - innerWidth / innerHeight = la taille du cadre du jeu (le jeu s'adapte à son cadre).
// =============================================================
import gameCode from './game.js?raw';

export function runGame(host) {
  const gate = { active: false };
  const resizeFns = [], winListeners = [];
  let pendingFrame = null;

  const doc = new Proxy(document, {
    get(target, key) {
      if (key === 'querySelector') return s => host.querySelector(s);
      if (key === 'querySelectorAll') return s => host.querySelectorAll(s);
      if (key === 'getElementById') return id => host.querySelector('#' + CSS.escape(id));
      const v = Reflect.get(target, key);
      return typeof v === 'function' ? v.bind(target) : v;
    },
  });
  const members = {
    document: doc,
    innerWidth: 0, innerHeight: 0,   // remplacés par des « getters » ci-dessous
    location: { hash: '' },
    addEventListener(type, fn, opts) {
      if (type === 'resize') { resizeFns.push(fn); return; }
      const wrapped = e => { if (gate.active) fn(e); };
      winListeners.push([type, wrapped, opts]);
      window.addEventListener(type, wrapped, opts);
    },
    requestAnimationFrame(cb) {
      if (gate.active) return window.requestAnimationFrame(cb);
      pendingFrame = cb; return 0;
    },
  };
  Object.defineProperty(members, 'innerWidth', { get: () => host.clientWidth || 960 });
  Object.defineProperty(members, 'innerHeight', { get: () => host.clientHeight || 540 });
  const scope = new Proxy(members, {
    has: (t, k) => k in t,
    get: (t, k) => (k === Symbol.unscopables ? undefined : t[k]),
  });
  // eslint-disable-next-line no-new-func
  new Function('scope', 'with (scope) {\n' + gameCode + '\n}')(scope);

  const ro = new ResizeObserver(() => resizeFns.forEach(f => f()));
  ro.observe(host);

  return {
    setActive(on) {
      gate.active = on;
      if (on) {
        resizeFns.forEach(f => f());
        if (pendingFrame) { const cb = pendingFrame; pendingFrame = null; window.requestAnimationFrame(cb); }
      }
    },
    destroy() { gate.active = false; ro.disconnect(); winListeners.forEach(([t, f, o]) => window.removeEventListener(t, f, o)); pendingFrame = null; },
  };
}
