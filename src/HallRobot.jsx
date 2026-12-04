import React,{useLayoutEffect,useRef} from 'react';
import Bulb from './Bulb.jsx';
export default function HallRobot({target,phase,era=0}){
 const ref=useRef(null);
 const idle=phase==='idle';
 useLayoutEffect(()=>{const el=ref.current, hall=el.closest('.hall');function measure(){const door=hall.querySelector(`[data-year="${target}"] .portal-frame`);if(!door||idle)return;const a=hall.getBoundingClientRect(),b=door.getBoundingClientRect();el.style.setProperty("--travel-x",`${b.left-a.left+b.width/2-35}px`);el.style.left=`${b.left-a.left+b.width/2}px`;el.style.top=`${b.top-a.top+b.height*.72}px`;el.style.width=`${Math.min(120,b.width*.78)}px`;}measure();const ro=new ResizeObserver(measure);ro.observe(hall);return()=>ro.disconnect()},[target,idle]);
 const back=['reach','open','enter'].includes(phase), arms=['reach','open','exit-open'].includes(phase);
 if(idle)return <div key="peek" ref={ref} className="hall-peek" aria-hidden="true"><div className="peek-character"><Bulb era={era} mood="coucou" className="peek-head bulb-peek"/><svg className="peek-tap" viewBox="0 0 150 150"><g stroke="#78e4ed" strokeWidth="3" strokeLinecap="round"><path d="M128 50l9 -6M131 62h10M128 74l9 6"/></g></svg></div><div className="peek-jamb"/></div>;
 return <div key="travel" ref={ref} className={'hall-robot '+phase+(back?' is-back':'')+(arms?' arms-up':'')} aria-hidden="true"><Bulb era={era} mood={arms?'coucou':'montre'}/></div>
}
