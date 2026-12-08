// Pure math for the home page's intro video: which chapter is on screen and
// where the 3D camera should be. No DOM here, so Node can test it.

// Camera shots over the salon. angle/elevation orbit the focus point; zoom is
// the orthographic zoom (1 = whole room). night 1 = lamps-only intro lighting.
export const CHAPTERS=[
 {id:'intro',night:1,shot:{angle:.72,elevation:.64,zoom:1,focus:[0,1.6,0]}},
 {id:'cafe',night:0,shot:{angle:1.15,elevation:.5,zoom:2.1,focus:[-6.3,1.4,-2.5]}},
 {id:'musica',night:0,shot:{angle:.35,elevation:.45,zoom:2.1,focus:[3.5,1.2,-4.8]}},
 {id:'biblioteca',night:0,shot:{angle:.55,elevation:.5,zoom:1.8,focus:[-3.9,2,-4.7]}},
 {id:'puyol',night:0,shot:{angle:.85,elevation:.55,zoom:2.3,focus:[5.8,.5,2.5]}}
];

const clamp01=v=>Math.min(1,Math.max(0,v));
const smooth=t=>t*t*(3-2*t);
const lerp=(a,b,t)=>a+(b-a)*t;

// progress 0..1 over the whole film -> chapter index and progress inside it.
export function chapterAt(progress,count){
 const x=clamp01(progress)*count,index=Math.min(Math.floor(x),count-1);
 return {index,t:clamp01(x-index)};
}

// Each chapter holds its shot, then eases into the next during its last 35%.
const BLEND_FROM=.65;
export function shotAt(progress,chapters=CHAPTERS){
 const {index,t}=chapterAt(progress,chapters.length),a=chapters[index];
 const next=chapters[index+1];
 const s=next&&t>BLEND_FROM?smooth((t-BLEND_FROM)/(1-BLEND_FROM)):0;
 const b=next||a;
 return {
  angle:lerp(a.shot.angle,b.shot.angle,s),
  elevation:lerp(a.shot.elevation,b.shot.elevation,s),
  zoom:lerp(a.shot.zoom,b.shot.zoom,s),
  focus:a.shot.focus.map((v,i)=>lerp(v,b.shot.focus[i],s)),
  night:lerp(a.night,b.night,s)
 };
}

// Coming back from an interior page (#salon, #estudio) skips the intro and
// lands in that room to play; any other visit starts with the intro video.
export function chapterForHash(hash){
 if(hash==='#salon')return {mode:'free',room:'salon'};
 if(hash==='#estudio')return {mode:'free',room:'estudio'};
 return {mode:'intro',room:'salon'};
}

// The intro plays on a clock, like a short video.
export const INTRO_MS=17000;
export function introProgress(ms,total=INTRO_MS){return clamp01(ms/total)}

// The study's own short intro: the room, Sandra at her computer, the whiteboard
// and the diplomas.
export const STUDIO_MS=10000;
export const STUDIO_CHAPTERS=[
 {id:'estudio',night:0,shot:{angle:.72,elevation:.64,zoom:1,focus:[0,1.6,0]}},
 {id:'compu',night:0,shot:{angle:.12,elevation:.3,zoom:3.2,focus:[1.3,2.15,-.2]}},
 {id:'pizarra',night:0,shot:{angle:.45,elevation:.4,zoom:2.1,focus:[2.7,2.5,-3.9]}},
 {id:'diplomas',night:0,shot:{angle:.8,elevation:.38,zoom:2.4,focus:[-.6,3.05,-3.9]}}
];
