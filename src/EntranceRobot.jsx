import React,{useLayoutEffect,useRef} from 'react';
import Bulb from './Bulb.jsx';
// Même logique qu'avant (mesure de la porte, vol, retournement) : seul le personnage change.
export default function EntranceRobot({gallery=false,era=-1}){
 const ref=useRef(null);
 useLayoutEffect(()=>{if(gallery)return;const el=ref.current, scene=el.closest('.entrance'), door=scene.querySelector('.double-door');function measure(){const a=scene.getBoundingClientRect(),b=door.getBoundingClientRect();el.style.setProperty('--door-x',`${b.left-a.left+b.width/2}px`);el.style.setProperty('--door-y',`${b.top-a.top+b.height*.48}px`)}measure();const ro=new ResizeObserver(measure);ro.observe(scene);ro.observe(door);return()=>ro.disconnect()},[gallery]);
 return <div className={gallery?"gallery-museo":"robot-flight"} ref={ref} aria-hidden="true"><div className="robot-shadow"/><div className="robot-jet"/><Bulb era={era} mood={gallery?'satisfait':'coucou'} talk={gallery} className="robot-body"/></div>
}
