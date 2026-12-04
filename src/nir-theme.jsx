import React,{useEffect,useState} from 'react';
import birthday from './assets/birthday.png';
import captain from './assets/captain.png';
import bread from './assets/bread.png';
import market from './assets/market.png';
import pizza from './assets/pizza.png';
import bike from './assets/bike.png';
import dog from './assets/dog.png';
import carDog from './assets/carDog.png';
import recipes from './assets/recipes.png';
import family from './assets/family.png';
import restaurants from './assets/restaurants.png';
import running from './assets/running.png';
import windows from './assets/windows.png';
import world from './assets/world.png';
const illustrations={birthday,captain,bread,market,pizza,bike,dog,carDog,recipes,family,restaurants,running,windows,world};
const scenes={
 home:{art:['birthday','captain','bread','world','bike','family','carDog'],jokes:['אחי, ברוך הבא!','מזל שאמא רצתה הרבה.','חמישה ילדים. מחמצת אחת. אפס רגעים משעממים.','חיפה בלב, הפועל בנשמה.']},
 lobby:{art:['captain','family','running','world','bike','carDog'],jokes:['קפטן ניר מודיע: כל הצוות לעלות לסיפון!','הילד השישי כבר בחדר. איפה שאר הילדים?','אחי, הטיסה המשפחתית יוצאת כשכולם מגיעים.','מחכים לכולם. בינתיים מאכילים את המחמצת.']},
 caption:{art:['recipes','bread','pizza','running','windows','bike'],jokes:['אחי, הכיתוב צריך לתפוח יותר מהר מהמחמצת.','מתכון מהאינסטגרם: תמונה אחת, שתי כפיות צחוק.','הטאבון חם. גם המם צריך להיות לוהט.','הזמן רץ. כמעט כמו ניר ואשתו בבוקר.','שהכיתוב יבריק כמו החלונות.']},
 vote:{art:['market','restaurants','dog','carDog','windows'],jokes:['בורסת הממים פתוחה למסחר.','מם קורע? מניית הצחוקים בעלייה.','הפועל חיפה בלב. אבל כאן מצביעים בלי העדפות.','אחי, בלי הנחות. גם לא למשפחה.','מומחי המסעדות מעניקים כוכבים גם לממים.']},
 results:{art:['market','bread','restaurants','pizza','world','windows'],jokes:['הדו״ח הרבעוני של הצחוקים הגיע.','רווחים מחולקים לחמישה ילדים. המחמצת מקבלת קמח.','תשואה על ההומור: נבדקת בזמן אמת.','מישהו כאן הרוויח פיצה מהטאבון.']},
 final:{art:['family','birthday','carDog','world','running','bread'],jokes:['60 שנה, חמישה ילדים, ומחמצת אחת שהיא משפחה.','תיק ההשקעות הכי מוצלח של ניר: המשפחה.','אחי, עד 120!','האלוף זוכה בכבוד. המחמצת נשארת היורשת.']}
};
const logos={birthday:'ניר 60 • מהדורת יום הולדת',captain:'מועדון השייט של אחי',bread:'הילד השישי בע״מ',market:'בורסת הצחוקים',pizza:'הטאבון של ניר',bike:'ניר אקספרס',dog:'מועדון אוהבי הכלבים',carDog:'הנהגת הפרטית של ניר',recipes:'מטבח האינסטגרם',family:'משפחת ניר בע״מ',restaurants:'מומחי המסעדות',running:'מועדון ריצות הבוקר',windows:'חלונות מבריקים בע״מ',world:'אחי AIR'};
function useScene(phase,round=0,voteIndex=0){
 const [offset,setOffset]=useState(()=>Math.floor(Math.random()*1000));
 useEffect(()=>{if(!['home','lobby','results','final'].includes(phase))return;const timer=setInterval(()=>setOffset(n=>n+1),18000);return()=>clearInterval(timer)},[phase]);
 return {scene:scenes[phase]||scenes.home,index:offset+round*3+voteIndex};
}
export function NirSticker({kind,className=''}){return <img className={`nir-sticker ${className}`} src={illustrations[kind]||birthday} alt="" aria-hidden="true" decoding="async" draggable="false"/>}
export function NirScene({phase,round=0,voteIndex=0}){
 const {scene,index}=useScene(phase,round,voteIndex);
 return <div className={`nir-scene scene-${phase}`} aria-hidden="true">
  <div className="nir-float nir-float-a" key={`a-${phase}-${index}`}><NirSticker kind={scene.art[index%scene.art.length]}/><span className="nir-mini-logo">{logos[scene.art[index%scene.art.length]]}</span></div>
  <div className="nir-float nir-float-b" key={`b-${phase}-${index}`}><NirSticker kind={scene.art[(index+1)%scene.art.length]}/><span className="nir-mini-logo">{logos[scene.art[(index+1)%scene.art.length]]}</span></div>
 </div>
}

export function NirAside({phase,round=0,voteIndex=0}){
 const {scene,index}=useScene(phase,round,voteIndex);
 return <div className={`nir-aside aside-${phase}`}><NirSticker kind={scene.art[(index+2)%scene.art.length]}/><div className="nir-aside-copy"><span className="nir-mini-logo">{logos[scene.art[(index+2)%scene.art.length]]}</span><span className="nir-speech" key={`${phase}-${index}`}>{scene.jokes[(index+2)%scene.jokes.length]}</span></div></div>
}

