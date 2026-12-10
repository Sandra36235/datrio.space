// Datrio OS: the desktop on Sandra's monitor, opened full screen in HTML.
// Icons, notes and windows can be dragged; windows minimise to the taskbar.
import {FOLDERS,BOOKS,SHELVES,DESKTOP_EXTRAS,WALLPAPER,START_MENU,NOTES,TRASH,NOW_PLAYING} from './datrio-os-data.js?v=7';
import {ICONS} from './datrio-os-icons.js?v=3';

let quoteTimer=0,fromRect=null,closing=false,root=null,onCloseCb=null,lastFocus=null,clockTimer=0,toastTimer=0,prevOverflow='',z=10,cascade=0,mood=0;
const wins=new Map();// key -> {el,tab,title}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const em=s=>esc(s).replace(/\*([^*]+)\*/g,'<em>$1</em>');
const ink=c=>['#efd88e','#c8d9ec','#8fa4d6','#ffedad'].includes(c.toLowerCase())?'#3D2722':'#fff';
const folderIcon=c=>`<span class="os-folder-ico" style="--f:${c}" aria-hidden="true"><i></i><b></b></span>`;
const fileIcon=k=>`<span class="os-file-ico os-ico-${k}" aria-hidden="true"></span>`;
const phone=()=>matchMedia('(max-width:640px)').matches;
const POS_KEY='datrio-os-pos';
function el(html){const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild}
function clock(){const c=root?.querySelector('.os-clock');if(c)c.textContent=new Date().toLocaleTimeString('es-BO',{hour:'2-digit',minute:'2-digit'})}
function loadPos(){try{return JSON.parse(sessionStorage.getItem(POS_KEY))||{}}catch{return{}}}
function savePos(id,x,y){const p=loadPos();p[id]=[x,y];try{sessionStorage.setItem(POS_KEY,JSON.stringify(p))}catch{}}

export function isOSOpen(){return !!root}

export function openOS({onClose,from}={}){
 if(root)return;closing=false;fromRect=from&&!reducedMotion()?from:null;onCloseCb=onClose||null;lastFocus=document.activeElement;
 const icons=[...FOLDERS.map((f,i)=>({id:'f'+i,html:`<span class="os-art">${ICONS[f.name]}</span><span>${esc(f.name)}</span>`,folder:i,tip:f.hint})),
  ...DESKTOP_EXTRAS.map((x,i)=>({id:'x'+i,html:`<span class="os-art">${ICONS.cv}</span><span>${esc(x.name)}</span>`,href:x.href,download:x.download,tip:'Mi CV, para descargar'})),
  {id:'trash',html:`<span class="os-art">${ICONS.trash}</span><span>Papelera</span>`,trash:true,tip:'Cosas que no volverán'}];
 root=el(`<div class="datrio-os" role="dialog" aria-modal="true" aria-label="Datrio OS, la compu de Sandra" style="--wall:url('${WALLPAPER}')">
  <main class="os-desk">
   <div class="os-icons">${icons.map(ic=>ic.href?`<a class="os-icon" data-id="${ic.id}" href="${ic.href}" ${ic.download?'download':''} title="${esc(ic.tip)}">${ic.html}</a>`:`<button type="button" class="os-icon" data-id="${ic.id}" ${ic.trash?'data-trash':`data-folder="${ic.folder}"`} title="${esc(ic.tip)}">${ic.html}</button>`).join('')}</div>
   ${NOTES.map(noteHTML).join('')}
   <section class="os-music playing" aria-label="Reproduciendo"><span class="os-vinyl" aria-hidden="true"><i></i></span>
    <span class="os-track"><small>Sonando ahora <span class="os-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></small><b>${esc(NOW_PLAYING.title)}</b><em>${esc(NOW_PLAYING.artist)}</em>
     <span class="os-progress" aria-hidden="true"><i></i></span></span>
    <span class="os-music-btns"><button type="button" class="os-play" aria-label="Pausar">❚❚</button><a href="${NOW_PLAYING.href}" target="_blank" rel="noopener" aria-label="Escuchar ${esc(NOW_PLAYING.title)} en Spotify">♫ ↗</a></span></section>
   <div class="os-toast" role="status">${phone()?'¡Hola! Bienvenid@ a mi compu. Toca lo que quieras: <em>no se rompe nada</em> (creo).':'¡Hola! Bienvenid@ a mi compu. Arrastra lo que quieras: <em>no se rompe nada</em> (creo).'}</div>
   <div class="os-layer"></div>
  </main>
  <nav class="os-start" hidden aria-label="Menú inicio"><div class="os-start-head"><img src="brand/datrio_avatar.svg?v=2" alt=""><span><b>Sandra Abasto</b><small>datos · docencia · café</small></span></div>
   ${START_MENU.map(s=>s.href?`<a href="${s.href}"><b>${esc(s.name)}</b><small>${esc(s.note)}</small></a>`:`<button type="button" data-action="${s.action}"><b>${esc(s.name)}</b><small>${esc(s.note)}</small></button>`).join('')}</nav>
  <footer class="os-taskbar"><button type="button" class="os-startbtn" aria-expanded="false" aria-label="Menú inicio"><img src="brand/datrio_logotipo_mantequilla.svg?v=2" alt="datrio"><span aria-hidden="true">✦</span></button>
   <div class="os-tabs"></div><span class="os-clock"></span><button type="button" class="os-exit">Salir ✕</button></footer>
 </div>`);
 document.body.append(root);prevOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
 clock();clockTimer=setInterval(clock,20000);
 root.querySelector('.os-exit').onclick=closeOS;
 const startBtn=root.querySelector('.os-startbtn'),menu=root.querySelector('.os-start');
 startBtn.onclick=()=>toggleStart(menu.hidden);
 const acts={'shutdown':shutdown,'home':goHome,'mail':openMail};menu.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{toggleStart(false);acts[b.dataset.action]?.()});
 root.querySelector('.os-desk').addEventListener('pointerdown',e=>{if(!menu.hidden&&!e.target.closest('.os-start'))toggleStart(false)});
 const music=root.querySelector('.os-music'),play=music.querySelector('.os-play');
 play.onclick=()=>{const on=music.classList.toggle('playing');play.textContent=on?'❚❚':'▶';play.setAttribute('aria-label',on?'Pausar':'Reproducir')};
 layoutIcons();
 root.querySelectorAll('.os-icon').forEach(ic=>draggable(ic,ic,()=>{if(ic.dataset.trash!==undefined)openTrash();else if(ic.dataset.folder)openFolder(+ic.dataset.folder)}));
 root.querySelectorAll('.os-sticky').forEach(n=>draggable(n,n,null));
 startQuotes();
 document.addEventListener('keydown',onKey,true);
 toastTimer=setTimeout(()=>root?.querySelector('.os-toast')?.classList.add('gone'),6000);
 // Grow out of the 3D monitor: start at the screen's rectangle, end full screen.
 if(fromRect){root.classList.add('zoom');root.style.transform=shrink(fromRect)}
 requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!root)return;root.classList.add('on');root.style.transform='';root.querySelector('.os-icon')?.focus({preventScroll:true})}));
}

export function closeOS(){
 if(!root||closing)return;
 if(fromRect){closing=true;root.classList.remove('on');root.style.transform=shrink(fromRect);setTimeout(finishClose,520);return}
 finishClose()}
function shrink(r){return `translate(${r.x}px,${r.y}px) scale(${r.w/innerWidth},${r.h/innerHeight})`}
function finishClose(){
 if(!root)return;closing=false;document.removeEventListener('keydown',onKey,true);clearInterval(clockTimer);clearInterval(quoteTimer);clearTimeout(toastTimer);
 root.remove();root=null;wins.clear();cascade=0;document.body.style.overflow=prevOverflow;
 lastFocus?.focus?.();const cb=onCloseCb;onCloseCb=null;cb?.();
}

function toggleStart(open){const menu=root.querySelector('.os-start'),b=root.querySelector('.os-startbtn');menu.hidden=!open;b.setAttribute('aria-expanded',String(open));if(open)menu.querySelector('a,button')?.focus()}

// Icons start in columns down the left; saved positions win (desktop only).
function layoutIcons(){
 if(phone())return;
 const saved=loadPos(),desk=root.querySelector('.os-desk');
 const rows=Math.max(3,Math.floor((desk.clientHeight-40)/118));
 root.querySelectorAll('.os-icon').forEach((ic,i)=>{const p=saved[ic.dataset.id]||[24+Math.floor(i/rows)*124,20+(i%rows)*118];ic.style.left=p[0]+'px';ic.style.top=p[1]+'px'});
 const W=desk.clientWidth,H=desk.clientHeight,spots=[[W-250,26],[W-490,60],[W-540,Math.min(290,H*.48)],[W-250,Math.min(270,H*.46)]];
 root.querySelectorAll('.os-sticky').forEach((n,i)=>{const p=saved[n.dataset.id]||spots[i%4];n.style.left=p[0]+'px';n.style.top=p[1]+'px'});
}

// Drag with the pointer; a press without movement counts as a click (onTap).
function draggable(item,handle,onTap,isWin){
 handle.addEventListener('pointerdown',e=>{
  if(e.button>0||e.target.closest('.os-winbtns'))return;
  if(isWin)focusWin(item);
  if(phone()&&(isWin||item.classList.contains('os-icon')))return;
  if(isWin&&item.classList.contains('max'))return;
  const r=item.getBoundingClientRect(),desk=root.querySelector('.os-desk').getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top,sx=e.clientX,sy=e.clientY;let moved=false;
  const move=ev=>{if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<5)return;if(!moved){moved=true;item.classList.add('dragging')}
   const x=Math.min(Math.max(ev.clientX-desk.left-dx,-r.width+80),desk.width-60),y=Math.min(Math.max(ev.clientY-desk.top-dy,0),desk.height-40);item.style.left=x+'px';item.style.top=y+'px'};
  const up=()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);item.classList.remove('dragging');
   if(moved&&!isWin)savePos(item.dataset.id,parseFloat(item.style.left),parseFloat(item.style.top));item._dragged=moved};
  addEventListener('pointermove',move);addEventListener('pointerup',up);
 });
 if(onTap)item.addEventListener('click',e=>{if(item._dragged){item._dragged=false;e.preventDefault();return}if(item.tagName==='A')return;e.preventDefault();onTap()});
 else if(!isWin)item.addEventListener('click',e=>{if(item._dragged){item._dragged=false;e.preventDefault()}});
}

// Esc: start menu → top window → the OS.
function onKey(e){
 if(!root)return;
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();
  if(!root.querySelector('.os-start').hidden)return toggleStart(false);
  const top=topWin();if(top)return closeWin(top.dataset.key);return closeOS()}
 const viewer=topWin()?.querySelector('.os-viewer');
 if(viewer&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();viewer._step(e.key==='ArrowRight'?1:-1)}
}
function topWin(){let best=null;for(const {el} of wins.values())if(!el.classList.contains('min')&&(!best||+el.style.zIndex>+best.style.zIndex))best=el;return best}

function win(key,title,body,cls=''){
 const had=wins.get(key);if(had){restoreWin(key);return had.el}
 const w=el(`<section class="os-win ${cls}" role="dialog" aria-label="${esc(title)}" data-key="${esc(key)}"><header><strong>${esc(title)}</strong><span class="os-winbtns"><button type="button" class="os-min" aria-label="Minimizar ${esc(title)}">–</button><button type="button" class="os-max" aria-label="Maximizar ${esc(title)}">▢</button><button type="button" class="os-close" aria-label="Cerrar ${esc(title)}">✕</button></span></header><div class="os-body"></div></section>`);
 w.querySelector('.os-body').append(...(Array.isArray(body)?body:[body]));
 const desk=root.querySelector('.os-desk');
 if(!phone()){const n=cascade++%6;w.style.left=Math.max(12,Math.round(desk.clientWidth*.2)+n*34)+'px';w.style.top=(22+n*30)+'px'}
 w.querySelector('.os-close').onclick=()=>closeWin(key);
 w.querySelector('.os-min').onclick=()=>minWin(key);
 w.querySelector('.os-max').onclick=()=>{w.classList.toggle('max');focusWin(w)};
 w.querySelector('header').addEventListener('dblclick',e=>{if(!e.target.closest('.os-winbtns'))w.classList.toggle('max')});
 root.querySelector('.os-layer').append(w);
 const tab=el(`<button type="button" class="os-tab">${esc(title)}</button>`);
 tab.onclick=()=>{if(w.classList.contains('min'))restoreWin(key);else if(topWin()===w)minWin(key);else focusWin(w)};
 root.querySelector('.os-tabs').append(tab);
 wins.set(key,{el:w,tab,title});draggable(w,w.querySelector('header'),null,true);focusWin(w);
 w.querySelector('.os-close').focus();return w}

function focusWin(w){w.style.zIndex=++z;for(const v of wins.values())v.tab.classList.toggle('on',v.el===w&&!w.classList.contains('min'))}
function minWin(key){const v=wins.get(key);if(!v)return;v.el.classList.add('min');v.tab.classList.remove('on');const t=topWin();if(t)focusWin(t);v.tab.focus()}
function restoreWin(key){const v=wins.get(key);if(!v)return;v.el.classList.remove('min');focusWin(v.el)}
function closeWin(key){const v=wins.get(key);if(!v)return;v.el.remove();v.tab.remove();wins.delete(key);const t=topWin();if(t){focusWin(t);t.querySelector('.os-close').focus()}else root.querySelector('.os-icon')?.focus()}

function openFolder(i){
 const f=FOLDERS[i];if(f.name==='Libros')return openShelf(f);
 const list=el(`<div class="os-files"><p class="os-hint">${esc(f.hint)}</p><div class="os-grid"></div></div>`),grid=list.querySelector('.os-grid');
 const photos=f.items.filter(x=>x.kind==='photo');
 for(const it of f.items){
  let node;
  if(it.kind==='link')node=el(`<a class="os-file" href="${it.href}" ${it.ext?'target="_blank" rel="noopener"':''}>${fileIcon(it.ico||(it.ext?'web':'page'))}<span><b>${esc(it.name)}${it.ext?' ↗':''}</b><small>${esc(it.note||'')}</small></span></a>`);
  else if(it.kind==='photo'){node=el(`<button type="button" class="os-thumb"><img src="${it.src}" alt="${esc(it.caption)}" loading="lazy"><span>${esc(it.name)}</span></button>`);node.onclick=()=>openViewer(photos,photos.indexOf(it))}
  else{node=el(`<button type="button" class="os-file">${fileIcon('note')}<span><b>${esc(it.name)}.txt</b><small>Una nota corta</small></span></button>`);node.onclick=()=>openStory(it)}
  grid.append(node)}
 win('folder-'+i,f.name,list,f.name==='Fotos'?'os-photos':'');
}

function openStory(it){win('note-'+it.name,it.name+'.txt',el(`<article class="os-note"><h3>${em(it.title)}</h3><p>${esc(it.text)}</p></article>`),'os-small')}

function openViewer(photos,i){
 const v=el(`<div class="os-viewer"><button type="button" class="os-prev" aria-label="Foto anterior">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="os-next" aria-label="Foto siguiente">›</button></div>`);
 const show=()=>{const p=photos[i];v.querySelector('img').src=p.src;v.querySelector('img').alt=p.caption;v.querySelector('figcaption').textContent=p.caption+' · '+(i+1)+'/'+photos.length};
 v._step=d=>{i=(i+d+photos.length)%photos.length;show()};
 v.querySelector('.os-prev').onclick=()=>v._step(-1);v.querySelector('.os-next').onclick=()=>v._step(1);show();
 if(wins.get('viewer'))closeWin('viewer');
 win('viewer','Visor de fotos',v,'os-small os-view');
}

function openShelf(f){
 const wrap=el(`<div class="os-shelves"><p class="os-hint">Toca un libro para ver por qué lo recomiendo.</p></div>`);
 for(const s of SHELVES){const row=el(`<div class="os-shelf"><h3>${esc(s)}</h3><div class="os-books"></div></div>`),books=row.querySelector('.os-books');
  for(const b of BOOKS.filter(x=>x.shelf===s)){const sp=el(`<button type="button" class="os-spine" style="--b:${b.color};--t:${ink(b.color)}"><span>${esc(b.title)}</span></button>`);sp.onclick=()=>openBook(b);books.append(sp)}
  wrap.append(row)}
 win('shelf',f.name,wrap,'os-library');
}

function openBook(b){win('book-'+b.title,b.title,el(`<article class="os-note os-book" style="--b:${b.color};--t:${ink(b.color)}"><span class="os-cover" aria-hidden="true">${esc(b.title)}</span><div><h3>${esc(b.title)}</h3><p class="os-author">${esc(b.author)}</p><p>${esc(b.why)}</p></div></article>`),'os-small')}

function openTrash(){win('trash','Papelera',el(`<div class="os-files"><p class="os-hint">Cosas que borré y no extraño. <em>¿Vaciar la papelera?</em> No: me recuerdan lo que no quiero repetir.</p><ul class="os-trash">${TRASH.map(t=>`<li>${fileIcon('x')}<span><b>${esc(t.name)}</b><small>${esc(t.why)}</small></span></li>`).join('')}</ul></div>`),'os-small')}

function goHome(){closeOS();setTimeout(()=>{if(location.hash!=='#salon')location.hash='salon'},560)}
function openMail(){const to=START_MENU.find(s=>s.action==='mail').email,sub='Hola%20Sandra';
 const box=el(`<article class="os-note os-mail"><h3>¿Hablamos? <em>sin formalidades.</em></h3><p>Escríbeme a <b class="os-mail-addr">${esc(to)}</b>. Respondo, lo prometo.</p>
  <div class="os-mail-acts"><a class="os-cta" href="https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${sub}" target="_blank" rel="noopener">Escribir en Gmail ↗</a><button type="button" class="os-cta os-copy">Copiar correo</button></div>
  <a class="os-mail-app" href="mailto:${to}?subject=${sub}">o abrir mi app de correo</a></article>`);
 const copy=box.querySelector('.os-copy');copy.onclick=()=>{const done=()=>{copy.textContent='¡Copiado! ✦'};if(navigator.clipboard?.writeText)navigator.clipboard.writeText(to).then(done,()=>pick());else pick();
  function pick(){const r=document.createRange();r.selectNodeContents(box.querySelector('.os-mail-addr'));const s=getSelection();s.removeAllRanges();s.addRange(r);copy.textContent='Seleccionado: Ctrl+C'}};
 win('mail','Escríbeme',box,'os-small')}
function shutdown(){const box=el(`<article class="os-note"><h3>¿Apagar? <em>Jamás.</em></h3><p>Las ideas no tienen botón de off. Pero si ya te vas, te acompaño a la salida.</p><button type="button" class="os-cta">Salir del escritorio</button></article>`);box.querySelector('.os-cta').onclick=closeOS;win('shutdown','Apagar',box,'os-small')}

// Sticky notes: a rotating stoic quote, Whitman, a coffee invitation, a reminder.
function noteHTML(n,i){
 const base=`class="os-sticky os-${n.kind}" data-id="n${i}" style="--c:${n.color};--r:${n.rot}deg;--d:${i*.7}s"`;
 if(n.kind==='quotes')return `<div ${base} role="button" tabindex="0" aria-label="Siguiente frase"><small class="os-sticky-label">${esc(n.label)} ✦</small><p class="os-q"></p><cite></cite><span class="os-dots-q">${n.quotes.map(()=>'<i></i>').join('')}</span></div>`;
 if(n.kind==='coffee')return `<div ${base}><b class="os-cup" aria-hidden="true"><i></i><i></i><i></i></b><p class="os-big">${esc(n.text)}</p><small>${esc(n.sub)}</small><a class="os-cta" href="${n.href}">${esc(n.cta)} ↗</a></div>`;
 return `<div ${base}><p>${esc(n.text)}</p>${n.author?`<cite>— ${esc(n.author)}</cite>`:''}</div>`}
function startQuotes(){
 const note=root.querySelector('.os-quotes');if(!note)return;const qs=NOTES.find(n=>n.kind==='quotes').quotes;let k=Math.floor(Math.random()*qs.length);
 const show=(flip)=>{const q=qs[k];const set=()=>{note.querySelector('.os-q').textContent='«'+q.text+'»';note.querySelector('cite').textContent='— '+q.author;note.querySelectorAll('.os-dots-q i').forEach((d,x)=>d.classList.toggle('on',x===k))};
  if(!flip||reducedMotion())return set();note.classList.remove('flip');void note.offsetWidth;note.classList.add('flip');setTimeout(set,220)};
 const next=()=>{k=(k+1)%qs.length;show(true)};
 note.addEventListener('click',()=>{if(note._dragged)return;next();clearInterval(quoteTimer);quoteTimer=setInterval(next,9000)});
 note.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();next()}});
 show(false);if(!reducedMotion())quoteTimer=setInterval(next,9000)}
function reducedMotion(){return matchMedia('(prefers-reduced-motion: reduce)').matches}
