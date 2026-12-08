// Phone layer for the home page.
// 1) A compact header: the logo plus one «Menú» sticker that opens the nav.
// 2) «Rincones»: each corner of the room in close-up, full screen, one after
//    another like stories. Swipe or tap to move, «Entrar» opens the corner.
// The 3D camera does the close-ups (api.setShot), so nothing is duplicated.

const CORNERS={
 salon:[
  ['coffee',{angle:1.15,elevation:.5,zoom:2.1,focus:[-6.3,1.4,-2.5]}],
  ['toolbox',{angle:1.2,elevation:.5,zoom:2.2,focus:[-6.1,1.2,1.3]}],
  ['books',{angle:.55,elevation:.5,zoom:1.8,focus:[-3.9,2,-4.7]}],
  ['tech',{angle:.6,elevation:.45,zoom:2.2,focus:[-2.6,1.8,-4.6]}],
  ['titles',{angle:.6,elevation:.4,zoom:2.4,focus:[-2.6,3.1,-5.2]}],
  ['music',{angle:.35,elevation:.45,zoom:2.1,focus:[3.5,1.2,-4.8]}],
  ['chess',{angle:.75,elevation:.6,zoom:2.2,focus:[.1,.8,1.8]}],
  ['dog',{angle:.85,elevation:.55,zoom:2.3,focus:[5.8,.5,2.5]}]
 ],
 estudio:[
  ['computer',{angle:.12,elevation:.3,zoom:3.2,focus:[1.3,2.15,-.2]}],
  ['board',{angle:.45,elevation:.4,zoom:2.1,focus:[2.7,2.5,-3.9]}],
  ['degrees',{angle:.8,elevation:.38,zoom:2.4,focus:[-.6,3.05,-3.9]}],
  ['dog',{angle:.5,elevation:.5,zoom:2.6,focus:[2.5,.6,2.3]}]
 ]
};
const STEP_MS=6500;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function startMobile(api){
 // ---------- compact header ----------
 const bar=document.querySelector('.topbar');
 if(bar&&!bar.querySelector('.menu-toggle')){
  const nav=bar.querySelector('nav');nav.id='topnav';
  const t=document.createElement('button');t.type='button';t.className='menu-toggle';t.setAttribute('aria-expanded','false');t.setAttribute('aria-controls','topnav');t.innerHTML='Menú <span aria-hidden="true">✦</span>';
  bar.append(t);
  // On phones «Hola, soy yo» lives inside the menu panel; on wider screens it goes back.
  const about=bar.querySelector('.about-link'),home=about?.nextSibling,mq=matchMedia('(max-width:720px)');
  const place=()=>{if(!about)return;if(mq.matches){if(about.parentElement!==nav)nav.append(about)}else if(about.parentElement===nav){bar.insertBefore(about,t)}};
  mq.addEventListener?.('change',place);place();
  const setOpen=on=>{document.body.classList.toggle('menu-open',on);t.setAttribute('aria-expanded',String(on));t.innerHTML=on?'Cerrar <span aria-hidden="true">✕</span>':'Menú <span aria-hidden="true">✦</span>'};
  t.addEventListener('click',()=>setOpen(!document.body.classList.contains('menu-open')));
  bar.addEventListener('click',e=>{if(e.target.closest('nav button, .about-link'))setOpen(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
 }

 // ---------- Rincones ----------
 const stage=document.querySelector('.film-stage');if(!stage)return;
 const open=document.createElement('button');open.type='button';open.className='corners-open';open.innerHTML='Rincones <span aria-hidden="true">✦</span>';
 stage.append(open);
 const box=document.createElement('div');box.className='corners';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label','Rincones de mi universo');
 box.innerHTML=`<div class="corners-bars"></div><button type="button" class="corners-close" aria-label="Cerrar rincones">✕</button>
 <div class="corners-hint" aria-hidden="true">Desliza ← →</div>
 <article class="corners-card" aria-live="polite"><span class="corners-kick"></span><h2></h2><p></p>
 <div class="corners-actions"><button type="button" class="corners-prev" aria-label="Rincón anterior">←</button><button type="button" class="corners-enter">Entrar ↗</button><button type="button" class="corners-next" aria-label="Rincón siguiente">→</button></div></article>`;
 stage.append(box);
 const bars=box.querySelector('.corners-bars'),card=box.querySelector('.corners-card');
 let list=[],i=0,timer=0,room='salon';

 function show(n){
  i=Math.max(0,Math.min(list.length-1,n));const [key,shot]=list[i],d=api.data[key];
  api.setShot(shot);
  card.querySelector('.corners-kick').textContent=String(i+1).padStart(2,'0')+' · '+(key==='dog'?'Puyol':d.name);
  card.querySelector('h2').innerHTML=esc(d.title).replace(/^(\S+\s+\S+)(.*)$/,(m,a,b)=>b.trim()?`${a}<em>${b}</em>`:m);
  card.querySelector('p').textContent=d.text;
  card.querySelector('.corners-enter').textContent=key==='dog'?'Conoce a Puyol ♥':'Entrar ↗';
  card.classList.remove('pop');void card.offsetWidth;card.classList.add('pop');
  [...bars.children].forEach((b,j)=>{b.className=j<i?'done':j===i?'on':''});
  clearTimeout(timer);if(i<list.length-1&&!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setTimeout(()=>show(i+1),STEP_MS);
 }
 function start(){
  room=api.getActive();list=CORNERS[room]||CORNERS.salon;
  bars.innerHTML=list.map(()=>'<i><b></b></i>').join('');bars.style.setProperty('--step',STEP_MS+'ms');
  api.setTourMode(true);document.body.classList.add('cornering');box.hidden=false;
  try{sessionStorage.setItem('datrio-corners-hint','1')}catch{}
  show(0);box.querySelector('.corners-close').focus({preventScroll:true});
 }
 function stop(){clearTimeout(timer);box.hidden=true;document.body.classList.remove('cornering');api.setTourMode(false);open.focus({preventScroll:true})}
 open.addEventListener('click',start);
 box.querySelector('.corners-close').addEventListener('click',stop);
 box.querySelector('.corners-prev').addEventListener('click',()=>show(i-1));
 box.querySelector('.corners-next').addEventListener('click',()=>i<list.length-1?show(i+1):stop());
 box.querySelector('.corners-enter').addEventListener('click',()=>{const key=list[i][0];clearTimeout(timer);box.hidden=true;document.body.classList.remove('cornering');api.setTourMode(false);api.enterObject(key)});
 addEventListener('keydown',e=>{if(box.hidden)return;if(e.key==='Escape')stop();if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});

 // Swipe left/right anywhere outside the card; a tap on the left third goes back.
 let sx=0,sy=0,down=false;
 box.addEventListener('pointerdown',e=>{if(e.target.closest('.corners-card,.corners-close'))return;down=true;sx=e.clientX;sy=e.clientY;clearTimeout(timer)});
 box.addEventListener('pointerup',e=>{if(!down)return;down=false;const dx=e.clientX-sx,dy=e.clientY-sy;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))show(dx<0?i+1:i-1);
  else if(Math.abs(dx)<8&&Math.abs(dy)<8)show(e.clientX<innerWidth/3?i-1:i+1);
  else show(i)});
 box.addEventListener('pointercancel',()=>{if(down){down=false;show(i)}});
}
