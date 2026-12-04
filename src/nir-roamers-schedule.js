export const SURPRISES=Object.freeze({dogs:{duration:8500},walk:{duration:12000},boat:{duration:12500},bread:{duration:12500},run:{duration:9000}});
export function nextSurprise(previous,random=Math.random){const choices=Object.keys(SURPRISES).filter(type=>type!==previous);return choices[Math.min(choices.length-1,Math.floor(random()*choices.length))]}
export function surpriseDelay(first=false,random=Math.random){return first?7000+Math.floor(random()*6000):20000+Math.floor(random()*20001)}
