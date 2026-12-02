import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import inventions from './inventions.json';
import './style.css';

function App() {
  const [recherche, setRecherche] = useState('');
  const [categorie, setCategorie] = useState('Toutes');
  const categories = ['Toutes', ...new Set(inventions.map(i => i.categorie))];
  const resultats = inventions.filter(i =>
    (categorie === 'Toutes' || i.categorie === categorie) &&
    i.titre.toLowerCase().includes(recherche.toLowerCase()));
  return <main className="mx-auto max-w-5xl px-5 py-12">
    <header className="mb-10"><p className="text-sm font-semibold tracking-widest text-cyan-300">PROJET DÉMO · 2006–2046</p><h1 className="mt-3 text-4xl font-bold sm:text-6xl">Musée du futur</h1><p className="mt-4 text-slate-300">Découvrez les réussites humaines et imaginez demain.</p></header>
    <section className="mb-8 flex flex-wrap gap-4" aria-label="Recherche et filtres">
      <label className="flex flex-1 flex-col gap-2">Rechercher<input className="rounded-lg border border-slate-500 bg-slate-800 p-3" value={recherche} onChange={e=>setRecherche(e.target.value)} placeholder="Une invention..."/></label>
      <label className="flex flex-col gap-2">Catégorie<select className="rounded-lg border border-slate-500 bg-slate-800 p-3" value={categorie} onChange={e=>setCategorie(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
    </section>
    <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">{resultats.map(i=><article key={i.id} className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800"><img className="w-full" src={`/images/${i.image}.svg`} alt=""/><div className="p-5"><p className="text-sm text-cyan-300">{i.annee} · {i.categorie}{i.fiction ? ' · Fiction' : ''}</p><h2 className="my-2 text-xl font-bold">{i.titre}</h2><p className="text-slate-300">{i.description}</p></div></article>)}{!resultats.length && <p>Aucun résultat.</p>}</section>
    <footer className="mt-12 border-t border-slate-700 pt-5 text-sm text-slate-400">Démo React · Vite · Tailwind CSS · JSON</footer>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
