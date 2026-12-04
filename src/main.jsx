import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import inventions from './inventions.json';
import './style.css';
import './design.css';
import EntranceRobot from './EntranceRobot.jsx';
import HallRobot from './HallRobot.jsx';
import MuseumDecor from './MuseumDecor.jsx';
import Gyro from './Gyro.jsx';
import Warp from './Warp.jsx';
import TimeOrbit from './TimeOrbit.jsx';
import AboutAeon from './AboutAeon.jsx';
import MuseumShop from './MuseumShop.jsx';
import PinguGame from './PinguGame.jsx';
import {LANGS,UI,tr,fullDate} from './i18n.js';
import Icon,{ItemIcon} from './Icons.jsx';
import {sayText} from './speech.js';
const years=[2006,2016,2026,2036,2046];
// Chaque salle couvre une période : la salle 2006 montre 2006→2016, puis la salle 2016 montre 2017→2026, etc.
const PERIODS={2006:[2006,2016],2016:[2017,2026],2026:[2027,2036],2036:[2037,2045],2046:[2046,2046]};
const periodLabel=y=>{const [a,b]=PERIODS[y];return a===b?String(a):a+' – '+b};
const savedLang=(()=>{try{const l=localStorage.getItem('aeon-lang');return ['fr','en'].includes(l)?l:'fr'}catch{return 'fr'}})();
// Choisit la meilleure voix du navigateur pour la langue : d'abord l'accent exact (ar-SA, fr-FR, en-US),
// puis les voix naturelles (Microsoft Online/Natural, Google, Siri), puis n'importe quelle voix de la langue (ar-EG, fr-CA...).
const NICE=/natural|neural|online|google|premium|enhanced|siri/i;
const norm=l=>(l||'').toLowerCase().replace('_','-');
function pickVoice(list,L){const m=list.filter(v=>norm(v.lang).startsWith(L.tts));if(!m.length)return null;const score=v=>(norm(v.lang)===norm(L.voice)?2:0)+(NICE.test(v.name)?3:0)+(v.default?1:0);return [...m].sort((a,b)=>score(b)-score(a))[0]}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function HistoricalImage({art,lang}){const T=UI[lang],{title}=tr(art,lang);const [photo,setPhoto]=useState(null);useEffect(()=>{if(!art.article)return;const c=new AbortController();fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(art.article.replaceAll(' ','_')),{signal:c.signal}).then(r=>r.ok?r.json():null).then(d=>{if(d?.thumbnail?.source)setPhoto(d.thumbnail.source)}).catch(()=>{});return()=>c.abort()},[art.article]);return photo?<img src={photo} alt={title} onError={()=>setPhoto(null)}/>:art.image?<img src={'/images/'+art.image+'.svg'} alt={title}/>:<div className="poster" role="img" aria-label={title}><span className="poster-icon"><ItemIcon id={art.id} size={56} stroke={1.3}/></span><b>{title}</b><em>{fullDate(art,lang)}</em><small>{art.article?T.photoMissing:art.fiction?T.imagined:art.planned?T.planned:T.real}</small></div>}
function App(){
 const [entered,setEntered]=useState(false),[year,setYear]=useState(null),[selected,setSelected]=useState(0),[speaking,setSpeaking]=useState(false),[hidden,setHidden]=useState(false),[question,setQuestion]=useState(''),[reply,setReply]=useState(''),[visited,setVisited]=useState([]),[voiceError,setVoiceError]=useState('');
 const [finished,setFinished]=useState(false),[tour,setTour]=useState(false),[target,setTarget]=useState(2006),[phase,setPhase]=useState('idle'),[nextTarget,setNextTarget]=useState(null),[solo,setSolo]=useState(false);
 // Publicité jouable « Défi Pingu » : elle apparaît toute seule (comme les pubs de jeux), puis on revient au musée
 const [gameOpen,setGameOpen]=useState(false),[manualGame,setManualGame]=useState(false),[gameEver,setGameEver]=useState(false); useEffect(()=>{if(gameOpen)setGameEver(true)},[gameOpen]); const closeGame=React.useCallback(()=>{setGameOpen(false);setManualGame(false)},[]);
 const [shopOpen,setShopOpen]=useState(false),[shopEver,setShopEver]=useState(false); const busy=gameOpen||shopOpen;
 const lastAd=useRef(0); const AD_GAP=3*60*1000;   // au plus une publicité toutes les 3 minutes
 const adDue=()=>Date.now()-lastAd.current>AD_GAP;
 const openAd=()=>{lastAd.current=Date.now();window.speechSynthesis?.cancel();cancelSay.current?.();setGameOpen(true)};
 const [stopped,setStopped]=useState(true); const [returning,setReturning]=useState(false); const [resumeYear,setResumeYear]=useState(2006); const [introRun,setIntroRun]=useState(0); const [opening,setOpening]=useState(false),[helpOpen,setHelpOpen]=useState(false); const introTimer=useRef(null);
 useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!window.matchMedia('(pointer: fine)').matches)return;let raf=0,x=0,y=0;const root=document.documentElement;
  const move=e=>{x=(e.clientX/innerWidth)*2-1;y=(e.clientY/innerHeight)*2-1;if(!raf)raf=requestAnimationFrame(()=>{raf=0;root.style.setProperty('--tx',x.toFixed(3));root.style.setProperty('--ty',y.toFixed(3))})};
  addEventListener('pointermove',move,{passive:true});return()=>{removeEventListener('pointermove',move);cancelAnimationFrame(raf)}},[]);
 const [lang,setLang]=useState(savedLang); const T=UI[lang]; const L=LANGS.find(l=>l.code===lang);
 useEffect(()=>{document.documentElement.lang=L.html;document.documentElement.dir=L.dir;try{localStorage.setItem('aeon-lang',lang)}catch{}},[lang]);
 const [voices,setVoices]=useState([]);
 useEffect(()=>{if(!window.speechSynthesis)return;const up=()=>setVoices(speechSynthesis.getVoices());up();speechSynthesis.addEventListener?.('voiceschanged',up);const t=setTimeout(up,1200);return()=>{clearTimeout(t);speechSynthesis.removeEventListener?.('voiceschanged',up)}},[]);
 const voice=pickVoice(voices,L); const [voiceMode,setVoiceMode]=useState('');
 useEffect(()=>{document.body.classList.toggle('museum-outside',!entered);document.body.classList.toggle('museum-hide-helper',hidden); },[entered,hidden]);
 useEffect(()=>{if(entered||stopped||returning||busy)return;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;introTimer.current=setTimeout(()=>{setEntered(true);setOpening(false);setFinished(false);setTour(true);setTarget(resumeYear);setPhase('welcome')},reduced?0:10000);return()=>clearTimeout(introTimer.current)},[entered,introRun,stopped,returning,resumeYear,busy]);
 function enterNow(){clearTimeout(introTimer.current);setEntered(true);setOpening(false);setFinished(false);setTour(true);setTarget(2006);setPhase('welcome')}
 const room=(year?inventions.filter(i=>i.date>=PERIODS[year][0]&&i.date<=PERIODS[year][1]).sort((a,b)=>(a.day||String(a.date)).localeCompare(b.day||String(b.date))):[]).map(i=>{const x=tr(i,lang);return {...i,title:x.title,narration:x.text}}), item=room[selected], heading=useRef(null), speechId=useRef(0);

 function stop(){speechId.current++;cancelSay.current?.();cancelSay.current=null;try{window.speechSynthesis?.cancel()}catch{}setSpeaking(false)}
 const cancelSay=useRef(null);
 function go(y){stop();setYear(y);setSelected(0);setReply('');setVoiceError('');if(y)setVisited(v=>v.includes(y)?v:[...v,y])}
 function startTour(){setFinished(false);setVisited([]);setTarget(2006);setTour(true);setPhase('welcome')}
 function chooseDoor(y){setTarget(y);setPhase('approach')}
 function leaveRoom(next=null){setNextTarget(next);setTarget(year);go(null);setPhase('exit-open')}
 useEffect(()=>{if(!entered||year!==null||phase==='idle'||busy)return;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const steps={welcome:[3000,'approach'],approach:[900,'reach'],reach:[450,'open'],open:[750,'enter'],enter:[650,'arrived'],'exit-open':[750,'exit-walk'],'exit-walk':[650,'exit-close'],'exit-close':[500,'departed']};if(phase==='arrived'){go(target);setPhase('idle');return}if(phase==='departed'){if(returning){setPhase('return-home');return}if(adDue()){openAd();return}if(nextTarget){setTarget(nextTarget);setNextTarget(null);setPhase('approach')}else{setPhase('idle');setSolo(false);if(tour||visited.length>=years.length)setFinished(true);setTour(false)}return}if(phase==='return-home'){const timer=setTimeout(()=>{setEntered(false);setPhase('idle');setReturning(false);setIntroRun(n=>n+1)},reduced?0:1400);return()=>clearTimeout(timer)}const step=steps[phase];if(!step)return;const timer=setTimeout(()=>setPhase(step[1]),reduced?0:step[0]);return()=>clearTimeout(timer)},[entered,year,phase,target,nextTarget,tour,returning,busy]);
 useEffect(()=>{if(entered&&year===null&&phase==='approach'){document.querySelector(`[data-year="${target}"]`)?.scrollIntoView({block:'nearest',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}},[entered,year,phase,target]);
 useEffect(()=>{heading.current?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});return()=>window.speechSynthesis?.cancel()},[year]);
 const narration=item?`${selected===0?T.welcome(PERIODS[year][0],PERIODS[year][1],T.rooms[years.indexOf(year)])+' ':''}${item.title}. ${item.day?fullDate(item,lang)+'. ':''}${item.narration} ${item.fiction?T.fiction:item.planned?T.planNote:''}`:'';
 useEffect(()=>{if(!entered||!(tour||solo)||!year||!item||busy)return;let cancelled=false,timer,cancel;const duration=Math.max(9000,narration.split(/\s+/).length*460);
  const advance=()=>{if(cancelled)return;cancelled=true;clearTimeout(timer);cancel?.();setSpeaking(false);if(selected+1<room.length)setSelected(n=>n+1);else leaveRoom(tour?(years[years.indexOf(year)+1]??null):null)};
  const schedule=ms=>{clearTimeout(timer);timer=setTimeout(advance,ms)};
  const begin=setTimeout(()=>{if(cancelled)return;schedule(duration+8000);if(hidden){schedule(duration);return}
   cancel=cancelSay.current=sayText(narration,{voice,ttsLang:L.tts,
    onstart:m=>{if(cancelled)return;setSpeaking(true);setVoiceMode(m);setVoiceError('');schedule(Math.max(60000,duration*3))},
    onend:()=>{if(cancelled)return;setSpeaking(false);schedule(2500)},
    onerror:()=>{if(cancelled)return;setSpeaking(false);setVoiceError(T.voiceMissing);schedule(duration)}})},900);
  return()=>{cancelled=true;clearTimeout(begin);clearTimeout(timer);cancel?.();setSpeaking(false)}},[entered,tour,solo,year,selected,hidden,lang,voice?.name,busy]);
 function toggle(){const next=!hidden;setHidden(next);document.body.classList.toggle('museum-hide-helper',next);try{localStorage.setItem('museo-hidden',String(next))}catch{}if(next)stop()}
 function ask(e){e.preventDefault();const q=normalize(question);let a;if(/suivant|prochain|porte|annee/.test(q))a='Utilise les portes dans le hall ou les boutons de navigation de la salle.';else if(/son|voix|parle|audio/.test(q))a='Clique sur Écouter le guide. Vérifie le volume de ton appareil. Le texte reste toujours disponible.';else if(/retour|accueil|sortir/.test(q))a='Clique sur Retour au hall pour retrouver toutes les portes.';else if(/sante|invention|qui|inventeur|histoire|expliquer/.test(q)&&item)a=item.description;else if(/bonjour|salut/.test(q))a='Bonjour ! Je suis Museo, ton guide du temps.';else a='Je ne connais pas encore cette question. Essaie une question sur la visite, la voix ou l’invention de cette salle.';setReply(a);setQuestion('')}
 function resetVisit(){
  if(stopped||returning)return;
  clearTimeout(introTimer.current);stop();setStopped(true);setTour(false);setSolo(false);setFinished(false);
  setResumeYear(year??nextTarget??target);setNextTarget(null);
  if(!entered){setPhase('idle');setIntroRun(n=>n+1);return}
  setReturning(true);
  if(year!==null){setTarget(year);go(null);setPhase('exit-open')}
  else if(['exit-open','exit-walk','exit-close'].includes(phase)){} 
  else if(['open','enter','arrived'].includes(phase)){setPhase('exit-open')}
  else setPhase('return-home');
 }
 function freeEnter(){clearTimeout(introTimer.current);stop();setStopped(false);setEntered(true);setTour(false);setFinished(false);setTarget(2006);setNextTarget(null);setPhase('idle')}
 const canPick=entered&&year===null&&!returning&&!tour&&['idle','welcome'].includes(phase);
 function pickDoor(y){if(!canPick)return;stop();setTour(false);setSolo(true);setFinished(false);chooseDoor(y)}
 function fullTour(){stop();setSolo(false);setVisited([]);setFinished(false);setTour(true);setTarget(2006);setPhase('approach')}
 function pickWork(i){stop();setSelected(i)}
 function nextWork(){stop();if(selected+1<room.length)setSelected(selected+1);else leaveRoom(tour?(years[years.indexOf(year)+1]??null):null)}

 // carrousel de l'accueil : on entre dans le hall, puis Museo va directement à la porte choisie
 const pendingDoor=useRef(null);
 function startRoom(y){if(returning)return;pendingDoor.current=y;freeEnter();window.scrollTo({top:0,behavior:'instant'})}
 const doorTimer=useRef(null);
useEffect(()=>{if(pendingDoor.current&&canPick&&phase==='idle'&&!doorTimer.current){const y=pendingDoor.current;doorTimer.current=setTimeout(()=>{doorTimer.current=null;pendingDoor.current=null;stop();setSolo(true);setFinished(false);chooseDoor(y)},650)}},[canPick,phase]);
 // Museo parle aussi à l'entrée et dans le hall, toujours dans la langue choisie
 useEffect(()=>{if(entered||!stopped||busy||lastAd.current)return;const t=setTimeout(()=>{if(!lastAd.current)openAd()},25000);return()=>clearTimeout(t)},[entered,stopped,busy]);
const greeted=useRef(new Set());const gestured=useRef(false);const [gesture,setGesture]=useState(0);
 // La voix d'accueil n'existe que sur la page d'accueil : elle se coupe dès qu'on lance la visite ou qu'on va ailleurs
 const onHome=!entered&&!returning&&stopped&&!finished;
 useEffect(()=>{let text=null,key='',cancelHome=null;
  if(onHome){text=T.voiceEntrance;key='entrance-'+lang}
  if(!text||hidden||busy||greeted.current.has(key))return;
  const t=setTimeout(()=>{greeted.current.add(key);cancelHome=sayText(text,{voice,ttsLang:L.tts,onstart:()=>setSpeaking(true),onend:()=>setSpeaking(false),onerror:()=>{setSpeaking(false);
   // le navigateur bloque souvent le son avant le premier clic : on réessaie au premier geste
   if(!gestured.current){greeted.current.delete(key);const go=()=>{gestured.current=true;removeEventListener('pointerdown',go);removeEventListener('keydown',go);setGesture(n=>n+1)};addEventListener('pointerdown',go);addEventListener('keydown',go)}}})},450);
  return()=>{clearTimeout(t);cancelHome?.();setSpeaking(false)}},[onHome,lang,voice?.name,hidden,gesture,busy]);
 function launchVisit(){if(!stopped||returning)return;setStopped(false);setFinished(false);setIntroRun(n=>n+1)}
 useEffect(()=>{if(!finished||busy)return;let done=false,cancelBye=null;
  const home=()=>{if(done)return;done=true;cancelBye?.();setSpeaking(false);setResumeYear(2006);setVisited([]);setStopped(true);setFinished(false);setReturning(true);setPhase('return-home')};
  const started=Date.now();
  // « La visite est terminée… au revoir ! » puis Museo sort et l'accueil revient
  const t0=setTimeout(()=>{cancelBye=sayText(T.voiceBye,{voice,ttsLang:L.tts,onstart:()=>setSpeaking(true),onend:()=>setTimeout(home,Math.max(800,3500-(Date.now()-started))),onerror:()=>setTimeout(home,Math.max(0,6000-(Date.now()-started)))})},600);
  const safety=setTimeout(home,25000);
  return()=>{done=true;clearTimeout(t0);clearTimeout(safety);cancelBye?.();setSpeaking(false)}},[finished,busy]);
 const [freshHall,setFreshHall]=useState(false), seenHall=useRef(false);
 useEffect(()=>{if(!entered){seenHall.current=false;return}if(year===null&&['idle','welcome'].includes(phase)&&!seenHall.current){seenHall.current=true;setFreshHall(true);const t=setTimeout(()=>setFreshHall(false),1700);return()=>clearTimeout(t)}},[entered,year,phase]);
 const era=year?years.indexOf(year):0;
 return <div className="app">
 <header className="top">
  <div className="brand"><img src="/logo.svg" alt=""/><span>AÉON <small>{T.museum}</small></span></div>
  {entered&&<span className="progress">{T.visited(visited.length)}</span>}
  <div className="top-right">
   <button className="play-pingu" onClick={()=>{lastAd.current=Date.now();stop();setManualGame(true);setGameOpen(true)}}><img className="pingu-logo" src="/game/pingu.png" alt=""/><span>{T.playPingu}</span></button>
   <button className="open-shop" onClick={()=>{stop();setShopEver(true);setShopOpen(true)}}><Icon name="bag"/><span>{T.shop}</span></button>
   <div className="lang-switch" role="group" aria-label={T.language}>{LANGS.map(l=><button key={l.code} lang={l.code} className={l.code===lang?'on':''} aria-pressed={l.code===lang} title={l.label} onClick={()=>{stop();setLang(l.code)}}>{l.short}<span>{l.label}</span></button>)}</div>
   <div className="visit-actions"><button className="stop-visit" onClick={resetVisit} disabled={stopped||returning}>{T.stop}</button></div>
  </div>
 </header>
 <main>
 {!entered?<><section className={'entrance cinematic '+(!stopped?'auto-entry':'')} key={introRun}>
   <Warp fast={!stopped}/>
   <div className="entrance-copy"><Gyro/><p className="eyebrow">{T.museum}</p><h1>AÉON<span>{T.explore}</span></h1><p>{T.entranceText}</p>
    {stopped&&<><p role="status">{resumeYear===2006?T.startIn2006:T.resume(resumeYear)}</p>
     <div className="entry-choices">
      <button className="entry-card primary-card" onClick={launchVisit}><b><Icon name="play" size={18}/> {T.guided}</b><span>{T.guidedHint}</span></button>
      <button className="entry-card" onClick={freeEnter}><b><Icon name="door" size={18}/> {T.free}</b><span>{T.freeHint}</span></button>
     </div></>}
   </div>
   <div className="monument" aria-hidden="true"><span className="arch"><span className="arch-label">AÉON · 2046</span><span className="double-door"><i/><i/></span><span className="threshold"/></span><span className="steps"/></div>
   {!stopped&&<EntranceRobot/>}<span className="entrance-caption">{T.threshold}</span></section>
   <TimeOrbit T={T} years={years} periodLabel={periodLabel} onPick={startRoom}/></>
 :year===null?<section className={"hall "+(phase==='return-home'?'return-home':'')+(freshHall?' fresh':'')}>
   <div className="intro"><p className="eyebrow">{T.expedition}</p><h1 ref={heading} tabIndex={-1}>{T.hallTitle1}<br/>{T.hallTitle2}</h1>
    <p role="status">{returning?T.leaving:finished?T.thanks:tour?T.hallTour:T.hallChoose}</p>
    {!tour&&!returning&&<button className="tour-btn" onClick={fullTour} disabled={!canPick}><Icon name="play" size={16}/> {T.fullTour}</button>}</div>
   <div className="gallery-ceiling" aria-hidden="true"/>
   <div className="doors">{years.map((y,i)=><button type="button" key={y} data-year={y} disabled={!canPick} onClick={()=>pickDoor(y)} aria-label={`${T.roomOf} ${periodLabel(y)} — ${T.rooms[i]}`} className={'portal p'+i+(canPick?' pickable':'')+(target===y&&['open','enter','exit-open','exit-walk'].includes(phase)?' portal-open':'')}>
     <span className="portal-frame"><span className="door-leaf twin left"><span className="door-handle"/></span><span className="door-leaf twin right"><span className="door-handle"/></span><span className="door-year hall-year">{y}<em className="door-range">{periodLabel(y)}</em></span><span className="portal-glow"/><span className="enter-chip">{T.enterRoom} <Icon name={L.dir==='rtl'?'arrowLeft':'arrowRight'} size={14} stroke={2.2}/></span></span>
     <strong>{T.rooms[i]}</strong><small>{y>=2026?T.imagined:T.real}</small><span className="door-desc">{T.roomDesc[i]}</span></button>)}</div>
   <HallRobot target={target} era={years.indexOf(target)} phase={phase==='welcome'?'idle':phase}/>
   <p className="hall-note">{T.futureNote}</p>
   <AboutAeon T={T}/></section>
 :<><section className={'immersive-gallery museum-room era-'+era} key={year} dir="ltr" aria-label={`${T.roomOf} ${periodLabel(year)}`}>
    <MuseumDecor era={era} lang={lang} roomName={T.rooms[era]} selectedSide={selected%2}/>
    <div className="gallery-year" aria-label={periodLabel(year)}>{periodLabel(year)}<small className="gallery-room">{T.rooms[era]}{year>=2026?' · '+T.imagined:''}</small></div>
    <div className="gallery-wall">{room.map((art,i)=>Math.floor(i/2)===Math.floor(selected/2)&&<figure key={i} className={'gallery-frame '+(selected===i?'lit':'')} onClick={()=>pickWork(i)} role="button" tabIndex={0} onKeyDown={e=>e.key==='Enter'&&pickWork(i)} aria-label={art.title}><HistoricalImage art={art} lang={lang}/><figcaption className="plaque" dir={L.dir}><b>{art.title}</b><span>{fullDate(art,lang)}</span></figcaption></figure>)}</div>
    <div className="gallery-floor"/>
    <div className={'gallery-guide '+(speaking?'explaining':'')} style={{'--position':selected%2===0?'25%':'75%'}}><EntranceRobot gallery era={era}/></div>
    <div className={'voice-chip '+(voiceError?'missing':speaking?'talking':'')} dir={L.dir} role="status"><Icon name={voiceError?'mute':speaking?'volume':'volumeLow'} size={16}/>{voiceError?T.voiceOff:T.voiceOn}{!voiceError&&<small>{voiceMode==='online'||(!voice&&!voiceMode)?T.voiceOnline:voice?voice.name.replace(/\s*\(.*?\)|Microsoft |Google | Online| - .*$/g,'').trim():''}</small>}</div>
    <span className="sr-gallery" aria-live="polite">{narration}</span></section>
   {item&&<section className={'room-panel solo-panel era-'+era}>
    <article className="cartel" key={item.id}>
     <div className="cartel-top"><span className={'badge-kind '+(item.fiction?'is-future':item.planned?'is-planned':'')}>{item.fiction?T.imagined:item.planned?T.planned:T.real}</span><span className="cartel-count">{T.by} {selected+1} {T.of} {room.length}</span>{tour&&<span className="tour-live"><i className="live-dot"/>{T.tourOn}</span>}</div>
     <h2 ref={heading} tabIndex={-1}><span className="cartel-icon" aria-hidden="true"><ItemIcon id={item.id} size={28} stroke={1.6}/></span>{item.title}</h2>
     <p className="cartel-date">{fullDate(item,lang)} · {T.rooms[era]}</p>
     <p className="cartel-text">{item.narration}{item.fiction?<em> {T.fiction}</em>:item.planned?<em> {T.planNote}</em>:null}</p>
     {voiceError&&<p className="voice-error"><Icon name="mute" size={15}/> {voiceError}</p>}
     <div className="cartel-actions">
      <button onClick={()=>pickWork(selected-1)} disabled={selected===0}><Icon name={L.dir==='rtl'?'arrowRight':'arrowLeft'} size={17}/> {T.prev}</button>
      <button className="primary" onClick={nextWork}>{T.next} <Icon name={L.dir==='rtl'?'arrowLeft':'arrowRight'} size={17}/></button>
     </div>
    </article>
   </section>}
   <AboutAeon T={T}/>
   </>}
 </main><footer>{T.footer}</footer>
 {shopEver&&<MuseumShop open={shopOpen} T={T} lang={lang} onClose={()=>setShopOpen(false)}/>}
 {gameEver&&<PinguGame open={gameOpen} T={T} lang={lang} voice={voice} manual={manualGame} onClose={closeGame}/>}</div>
}
createRoot(document.getElementById('root')).render(<App/>);
