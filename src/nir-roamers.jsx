import React,{useEffect,useState} from 'react';
import nir from './assets/roamers/nir.webp';
import mom from './assets/roamers/mom.webp';
import collie from './assets/roamers/collie.webp';
import smallDog from './assets/roamers/small-dog.webp';
import captain from './assets/roamers/captain.webp';
import {nextSurprise, surpriseDelay, SURPRISES} from './nir-roamers-schedule.js';
import './nir-roamers.css';

// The five little scenes are independent of the server/game clock.
// Faces are extracted from the approved illustrations; bodies are articulated SVG rigs.
function Limb({path,color,width=12,className,foot}){
  return <g className={className}><path d={path} fill="none" stroke="#291b38" strokeWidth={width+5} strokeLinecap="round" strokeLinejoin="round"/><path d={path} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"/>{foot&&<path d={foot} fill="#fff3d8" stroke="#291b38" strokeWidth="2.5" strokeLinejoin="round"/>}</g>;
}
function Person({x=0,y=0,who='nir',run=false,walkingDogs=false}){
  const woman=who==='mom',shirt=woman?'#cf4083':'#65478d',skin=woman?'#db9a71':'#e5ab7e',pants=woman?'#35304c':'#48526b';
  return <g transform={`translate(${x} ${y})`}><g className={`roamer-person ${run?'is-running':'is-walking'}`}>
    <ellipse cx="48" cy="153" rx="34" ry="5" fill="#150e23" opacity=".24"/>
    <g className="person-body">
      <Limb className="leg leg-back" path="M48 90 L43 118 L38 145" color={pants} width={13} foot="M28 142 Q39 138 45 143 L51 148 Q51 153 44 153 H27 Q23 149 28 142Z"/>
      <Limb className="arm arm-back" path="M43 53 L26 75 L33 91" color={skin} width={9}/>
      <Limb className="leg leg-front" path="M56 90 L62 117 L63 144" color={pants} width={15} foot="M58 142 L68 141 L81 147 Q85 152 77 153 H59 Q54 153 58 142Z"/>
      <path d="M33 47 Q48 42 62 48 Q75 53 73 74 L70 94 Q48 101 29 92 L28 64Q28 53 33 47Z" fill={shirt} stroke="#281b35" strokeWidth="3.5"/>
      <path d="M39 48 Q49 55 58 48 M34 91 Q49 95 65 91" fill="none" stroke="#ffffff" opacity=".25" strokeWidth="2.5"/>
      <path d="M45 37 L44 49 Q51 56 58 48 L56 37" fill={skin} stroke="#3c2935" strokeWidth="2"/>
      <g className="person-head"><image href={woman?mom:nir} x="20" y="0" width="59" height="53" preserveAspectRatio="xMidYMid meet"/></g>
      {walkingDogs?<g><path d="M67 56 L78 74 L98 68" stroke="#291b38" strokeWidth="14" fill="none" strokeLinecap="round"/><path d="M67 56 L78 74 L98 68" stroke={skin} strokeWidth="9" fill="none" strokeLinecap="round"/></g>:<Limb className="arm arm-front" path="M65 55 L77 77 L94 66" color={skin} width={10}/>}
    </g>
  </g></g>;
}
function Dog({x=0,y=0,size=1,small=false,walk=false,delay=0,mirror=false}){
  const fur=small?'#c7bdad':'#30303b',light=small?'#f2e6d4':'#f4eee6';
  return <g transform={`translate(${x} ${y}) scale(${mirror?-size:size} ${size})`} style={{'--gait-delay':`${delay}s`}}><g className={`roamer-dog ${walk?'dog-walk':'dog-run'}`}>
    <ellipse cx="50" cy="75" rx="44" ry="5" fill="#160e24" opacity=".22"/>
    <g className="dog-body">
      <g className="dog-tail"><path d={small?'M18 33 Q-5 15 7 6 Q19 1 23 17':'M17 34 Q-3 23 -5 9 Q5 17 24 21'} fill="none" stroke="#281c36" strokeWidth="11" strokeLinecap="round"/><path d={small?'M18 33 Q-5 15 7 6 Q19 1 23 17':'M17 34 Q-3 23 -5 9 Q5 17 24 21'} fill="none" stroke={fur} strokeWidth="8" strokeLinecap="round"/></g>
      <Limb className="dog-leg back-far" path="M22 44 L17 60 L23 73" color={fur} width={7}/>
      <Limb className="dog-leg front-far" path="M65 44 L61 60 L65 73" color={fur} width={7}/>
      <path d="M15 29 Q31 20 55 26 Q80 25 82 42 Q84 58 60 59 L31 59 Q13 56 13 43Z" fill={fur} stroke="#251b33" strokeWidth="3"/>
      <path d="M35 29 Q44 35 45 49 Q39 57 30 58 Q21 49 24 35Z" fill={light} opacity=".85"/>
      <path d="M65 29 Q79 29 82 43 L73 55 Q62 50 62 38Z" fill={light}/>
      <Limb className="dog-leg back-near" path="M27 48 L31 62 L27 74" color={light} width={9}/>
      <Limb className="dog-leg front-near" path="M69 48 L75 61 L77 73" color={light} width={9}/>
      <g className="dog-head"><path d="M77 29 L72 52" stroke="#b29b61" strokeWidth="5" strokeLinecap="round"/><g transform={!small?'translate(183 0) scale(-1 1)':undefined}><image href={small?smallDog:collie} x="66" y="6" width="51" height="49" preserveAspectRatio="xMidYMid meet"/></g><circle cx="83" cy="50" r="3.5" fill="#ffce56" stroke="#52394e" strokeWidth="1.5"/></g>
    </g>
  </g></g>;
}
function Dogs(){return <svg viewBox="-4 0 282 100" className="roamer-art" xmlns="http://www.w3.org/2000/svg"><g className="dog-chaser"><Dog x={9} y={16} size={.97}/></g><g className="dog-leader"><Dog x={153} y={26} size={.78} small delay={-.16}/></g></svg>}
function Walk(){return <svg viewBox="0 0 310 163" className="roamer-art"><Person x={7} y={2} walkingDogs/><path className="roamer-leash leash-a" d="M104 69 Q142 102 196 122"/><path className="roamer-leash leash-b" d="M104 69 Q167 85 248 119"/><Dog x={134} y={79} size={.83} walk/><Dog x={204} y={84} size={.72} small walk delay={-.25}/></svg>}
function Runners(){return <svg viewBox="0 0 210 162" className="roamer-art"><Person x={91} y={5} who="mom" run/><Person x={3} y={0} run/></svg>}
function Boat(){return <svg viewBox="0 0 245 175" className="roamer-art"><g className="boat-water"><path d="M0 151 Q15 141 30 151 T60 151 T90 151 T120 151 T150 151 T180 151 T210 151 T240 151 V166 H0Z" fill="#61bedc" opacity=".8"/><path d="M0 160 Q15 150 30 160 T60 160 T90 160 T120 160 T150 160 T180 160 T210 160 T240 160" fill="none" stroke="#d0f4ff" strokeWidth="4" strokeLinecap="round"/></g><g className="boat-rock"><path d="M121 18 V126" stroke="#8c6546" strokeWidth="5"/><path className="boat-sail" d="M117 19 Q107 72 61 116 H117Z" fill="#fff0cf" stroke="#4c3564" strokeWidth="2.5"/><path className="boat-sail" d="M126 29 Q165 61 172 110 H126Z" fill="#9977cf" stroke="#4c3564" strokeWidth="2.5"/><path d="M125 16 Q141 9 155 17 L125 27Z" fill="#ffcc5f"/><path d="M43 106 H84 L100 140 H40Z" fill="#6b478e" stroke="#382744" strokeWidth="3"/><image href={captain} x="41" y="59" width="58" height="62"/><g className="boat-wheel"><circle cx="94" cy="120" r="17" fill="#b97a41" stroke="#573a37" strokeWidth="3"/><path d="M94 100V140 M74 120H114 M80 106L108 134 M108 106L80 134" stroke="#f7bd63" strokeWidth="4" strokeLinecap="round"/><circle cx="94" cy="120" r="5" fill="#75482c"/></g><path d="M20 129 Q130 139 222 119 L199 149 Q139 169 54 151Z" fill="#f2e7d2" stroke="#372541" strokeWidth="4" strokeLinejoin="round"/><path d="M35 138 Q135 155 211 133" fill="none" stroke="#6b4b91" strokeWidth="7"/><path d="M56 148 Q137 163 198 145" fill="none" stroke="#c89a4f" strokeWidth="3"/></g><path className="water-front" d="M4 158 Q19 148 34 158 T64 158 T94 158 T124 158 T154 158 T184 158 T214 158 T244 158" stroke="#a9eaff" strokeWidth="5" fill="none" strokeLinecap="round"/></svg>}
function Oven({seconds}){const ready=seconds===0;return <div className={`roamer-oven-scene ${ready?'oven-ready':''}`}><div className="roamer-bread-clock" dir="rtl"><span>הילד השישי</span><strong dir="ltr">0:{String(seconds).padStart(2,'0')}</strong><small>{ready?'הלחם מוכן!':'עוד מעט מוציאים'}</small></div><svg viewBox="0 0 225 160" className="roamer-art"><g className="oven-shell"><rect x="12" y="13" width="130" height="139" rx="13" fill="#73627e" stroke="#2c213b" strokeWidth="4"/><rect x="20" y="22" width="114" height="27" rx="6" fill="#382b4b"/><rect x="29" y="29" width="44" height="12" rx="3" fill="#bde4aa"/><circle cx="96" cy="35" r="8" fill="#e9d9c6"/><circle cx="119" cy="35" r="8" fill="#e9d9c6"/><rect x="23" y="54" width="108" height="84" rx="8" fill="#442840" stroke="#292034" strokeWidth="3"/><rect x="29" y="60" width="96" height="70" rx="4" fill="#a85e38"/><path d="M31 114 H123 M31 120 H123" stroke="#e5b15b" strokeWidth="2"/><g className="oven-loaf"><ellipse cx="78" cy="111" rx="38" ry="4" fill="#382334" opacity=".55"/><path d="M42 105 Q41 74 76 74 Q109 74 114 103 Q109 113 78 113 Q45 113 42 105Z" fill="#cf803b" stroke="#673c31" strokeWidth="3"/><path d="M57 89 Q71 82 77 79 M75 94 Q89 85 93 81 M94 97 Q102 89 105 88" fill="none" stroke="#fff1c6" strokeWidth="4" strokeLinecap="round"/></g><g className="oven-door"><rect x="22" y="53" width="110" height="86" rx="8" fill="#45334e" fillOpacity=".12" stroke="#2e213f" strokeWidth="6"/><path d="M36 64H118" stroke="#f3e3c9" strokeWidth="6" strokeLinecap="round"/><path d="M35 71L68 98" stroke="#fff5e1" strokeWidth="3" opacity=".35"/></g></g><g className="oven-cook"><image href={nir} x="151" y="20" width="58" height="62"/><path d="M158 79 Q182 68 203 83 L211 145 H147Z" fill="#674b90" stroke="#362647" strokeWidth="3"/><path d="M155 90 L136 108 L111 105" stroke="#3b2942" strokeWidth="15" strokeLinecap="round" fill="none"/><path d="M155 90 L136 108 L111 105" stroke="#e9b78d" strokeWidth="10" strokeLinecap="round" fill="none"/><path d="M167 95 L199 95 L202 145 H163Z" fill="#e3c0a0" stroke="#65445e" strokeWidth="2"/></g></svg></div>}
const scenes={dogs:Dogs,walk:Walk,boat:Boat,bread:Oven,run:Runners};
export function AmbientRoamers({phase='home'}){
  const [event,setEvent]=useState(null),[seconds,setSeconds]=useState(0),[disabled,setDisabled]=useState(()=>{try{return localStorage.getItem('nir60-motion')==='off'}catch{return false}});
  useEffect(()=>{
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');let timer,hide,clock,stopped=false,previous;
    const clear=()=>{clearTimeout(timer);clearTimeout(hide);clearInterval(clock);setEvent(null)};
    const launch=()=>{if(stopped||disabled||motion.matches||document.hidden)return;const type=nextSurprise(previous);previous=type;const duration=SURPRISES[type].duration;const active={type,reverse:Math.random()<.5,lane:Math.random()<.5?'upper':'lower',key:Date.now()};setEvent(active);if(type==='bread'){const end=Date.now()+8000;setSeconds(8);clock=setInterval(()=>setSeconds(Math.max(0,Math.ceil((end-Date.now())/1000))),150)}hide=setTimeout(()=>{setEvent(null);clearInterval(clock);timer=setTimeout(launch,surpriseDelay())},duration)};
    const reset=()=>{clear();if(!stopped&&!disabled&&!motion.matches&&!document.hidden)timer=setTimeout(launch,surpriseDelay(true))};
    reset();document.addEventListener('visibilitychange',reset);motion.addEventListener('change',reset);
    return()=>{stopped=true;clearTimeout(timer);clearTimeout(hide);clearInterval(clock);document.removeEventListener('visibilitychange',reset);motion.removeEventListener('change',reset)};
  },[disabled]);
  const toggle=()=>setDisabled(old=>{const next=!old;try{localStorage.setItem('nir60-motion',next?'off':'on')}catch{}return next});
  const Scene=event&&scenes[event.type];
  return <><button type="button" className="roamer-toggle" onClick={toggle} aria-pressed={!disabled} title="אנימציות במשחק">{disabled?'הפעלת אנימציות':'כיבוי אנימציות'}</button>{event&&<div className={`roamer-layer roamer-phase-${phase}`} aria-hidden="true"><div key={event.key} className={`roamer-trip trip-${event.type} ${event.reverse?'trip-reverse':''} lane-${event.lane}`} style={{'--trip-duration':`${SURPRISES[event.type].duration}ms`}}><div className="roamer-direction"><Scene seconds={seconds}/></div></div></div>}</>;
}
