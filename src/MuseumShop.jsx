import React, { useEffect, useRef } from 'react';
import Icon from './Icons.jsx';

// « Boutique du musée » : la sous-page du défi Decathlon (fiche produit Caméléon).
// Comme dans un vrai musée, la boutique est au bout de la visite : on y retrouve des articles
// d'hier, d'aujourd'hui et de 2046 (chaussettes, vélo gravel, concept TERRA·FLUX 46).
// La page (public/boutique/) est le code du défi, sans aucune modification. Elle change d'interface, de discours et de fonctions selon l'article.
// Elle s'ouvre au-dessus du musée, qui se met en pause, et reste chargée (le panier est gardé).
const START = '/boutique/index.html';
export default function MuseumShop({ open, T, lang, onClose }) {
  const back = useRef(null);
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => back.current?.focus({ preventScroll: true }), 150);
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; before?.focus?.({ preventScroll: true }); };
  }, [open, onClose]);
  return <div className={'shop-overlay' + (open ? ' is-open' : '')} role="dialog" aria-modal="true" aria-label={T.shopTitle} inert={!open}>
    <div className="shop-bar">
      <span className="shop-logo"><Icon name="bag" /></span>
      <div className="shop-titles"><strong>{T.shopTitle}</strong><small>{T.shopSub}{lang !== 'fr' ? ' · ' + T.shopNote : ''}</small></div>
      <a className="shop-full" href={START} target="_blank" rel="noopener">{T.shopFull}</a>
      <button ref={back} className="shop-back" onClick={onClose}><Icon name="arrowLeft" size={16} /><span>{T.shopBack}</span></button>
    </div>
    <iframe className="shop-frame" src={START} title={T.shopFrame} />
  </div>;
}
