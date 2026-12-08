// Datrio OS: the desktop on Sandra's monitor, opened full screen in HTML.
import {FOLDERS,BOOKS,SHELVES,DESKTOP_EXTRAS,DOCK} from './datrio-os-data.js?v=1';

let root=null,onCloseCb=null,lastFocus=null,clockTimer=0,prevOverflow='';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const em=s=>esc(s).replace(/\*([^*]+)\*/g,'<em>$1</em>');
const folderIcon=(color)=>`<span class="os-folder-ico" style="--f:${color}" aria-hidden="true"><i></i><b></b></span>`;
// Light covers get dark lettering.
const ink=c=>['#efd88e','#c8d9ec','#8fa4d6','#ffedad'].includes(c.toLowerCase())?'#3D2722':'#fff';
const fileIcon=k=>`<span class="os-file-ico os-ico-${k}" aria-hidden="true"></span>`;

function el(html){const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild}
function clock(){const c=root?.querySelector('.os-clock');if(c)c.textContent=new Date().toLocaleTimeString('es-BO',{hour:'2-digit',minute:'2-digit'})}

export function isOSOpen(){return !!root}

export function openOS({onClose}={}){
 if(root)return;onCloseCb=onClose||null;lastFocus=document.activeElement;
 root=el(`<div class="datrio-os" role="dialog" aria-modal="true" aria-label="Datrio OS, la compu de Sandra">
  <header class="os-bar"><strong>Datrio OS</strong><span class="os-clock"></span><button type="button" class="os-exit">Salir ✕</button></header>
  <main class="os-desk">
   <h2 class="os-hello">Mi <em>escritorio</em></h2>
   <div class="os-icons">${FOLDERS.map((f,i)=>`<button type="button" class="os-icon" data-folder="${i}">${folderIcon(f.color)}<span>${esc(f.name)}</span></button>`).join('')}
    ${DESKTOP_EXTRAS.map(x=>`<a class="os-icon" href="${x.href}" ${x.download?'download':''}>${fileIcon('pdf')}<span>${esc(x.name)}</span></a>`).join('')}</div>
   <div class="os-layer"></div>
  </main>
  <nav class="os-dock" aria-label="Accesos">${DOCK.map(d=>`<a href="${d.href}">${esc(d.name)}</a>`).join('')}</nav>
 </div>`);
 document.body.append(root);prevOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
 clock();clockTimer=setInterval(clock,20000);
 root.querySelector('.os-exit').onclick=closeOS;
 root.querySelectorAll('[data-folder]').forEach(b=>b.onclick=()=>openFolder(+b.dataset.folder));
 document.addEventListener('keydown',onKey,true);
 requestAnimationFrame(()=>{root?.classList.add('on');root?.querySelector('.os-icon')?.focus()});
}

export function closeOS(){
 if(!root)return;document.removeEventListener('keydown',onKey,true);clearInterval(clockTimer);
 root.remove();root=null;document.body.style.overflow=prevOverflow;
 lastFocus?.focus?.();const cb=onCloseCb;onCloseCb=null;cb?.();
}

// Esc closes the top layer only: card/photo → window → the OS.
function onKey(e){
 if(!root)return;
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();const layers=root.querySelectorAll('.os-win');if(layers.length)closeWin(layers[layers.length-1]);else closeOS();return}
 const viewer=root.querySelector('.os-viewer');
 if(viewer&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();viewer._step(e.key==='ArrowRight'?1:-1)}
}

function closeWin(w){const opener=w._opener;w.remove();opener?.focus?.()}

function win(title,body,cls=''){
 const layer=root.querySelector('.os-layer');
 const w=el(`<section class="os-win ${cls}" role="dialog" aria-label="${esc(title)}"><header><span class="os-dots" aria-hidden="true"><i></i><i></i><i></i></span><strong>${esc(title)}</strong><button type="button" class="os-close" aria-label="Cerrar ${esc(title)}">✕</button></header><div class="os-body"></div></section>`);
 w._opener=document.activeElement;w.querySelector('.os-body').append(...(Array.isArray(body)?body:[body]));
 w.querySelector('.os-close').onclick=()=>closeWin(w);layer.append(w);w.querySelector('.os-close').focus();return w}

function openFolder(i){
 const f=FOLDERS[i];root.querySelectorAll('.os-win').forEach(w=>w.remove());
 if(f.name==='Libros')return openShelf(f);
 const list=el(`<div class="os-files"><p class="os-hint">${esc(f.hint)}</p><div class="os-grid"></div></div>`),grid=list.querySelector('.os-grid');
 const photos=f.items.filter(x=>x.kind==='photo');
 for(const it of f.items){
  let node;
  if(it.kind==='link')node=el(`<a class="os-file" href="${it.href}" ${it.ext?'target="_blank" rel="noopener"':''}>${fileIcon(it.ext?'web':'page')}<span><b>${esc(it.name)}${it.ext?' ↗':''}</b><small>${esc(it.note||'')}</small></span></a>`);
  else if(it.kind==='photo'){node=el(`<button type="button" class="os-thumb"><img src="${it.src}" alt="${esc(it.caption)}" loading="lazy"><span>${esc(it.name)}</span></button>`);node.onclick=()=>openViewer(photos,photos.indexOf(it))}
  else{node=el(`<button type="button" class="os-file">${fileIcon('note')}<span><b>${esc(it.name)}</b><small>Nota</small></span></button>`);node.onclick=()=>openStory(it)}
  grid.append(node)}
 win(f.name,list,f.name==='Fotos'?'os-photos':'');
}

function openStory(it){win(it.name+'.txt',el(`<article class="os-note"><h3>${em(it.title)}</h3><p>${esc(it.text)}</p></article>`),'os-small')}

function openViewer(photos,i){
 const v=el(`<div class="os-viewer"><button type="button" class="os-prev" aria-label="Foto anterior">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="os-next" aria-label="Foto siguiente">›</button></div>`);
 const show=()=>{const p=photos[i];v.querySelector('img').src=p.src;v.querySelector('img').alt=p.caption;v.querySelector('figcaption').textContent=p.caption+' · '+(i+1)+'/'+photos.length};
 v._step=d=>{i=(i+d+photos.length)%photos.length;show()};
 v.querySelector('.os-prev').onclick=()=>v._step(-1);v.querySelector('.os-next').onclick=()=>v._step(1);show();
 win('Fotos',v,'os-small os-view');
}

function openShelf(f){
 const wrap=el(`<div class="os-shelves"><p class="os-hint">Toca un libro para ver por qué lo recomiendo.</p></div>`);
 for(const s of SHELVES){const row=el(`<div class="os-shelf"><h3>${esc(s)}</h3><div class="os-books"></div></div>`),books=row.querySelector('.os-books');
  for(const b of BOOKS.filter(x=>x.shelf===s)){const sp=el(`<button type="button" class="os-spine" style="--b:${b.color};--t:${ink(b.color)}"><span>${esc(b.title)}</span></button>`);sp.onclick=()=>openBook(b);books.append(sp)}
  wrap.append(row)}
 win(f.name,wrap,'os-library');
}

function openBook(b){win(b.title,el(`<article class="os-note os-book" style="--b:${b.color};--t:${ink(b.color)}"><span class="os-cover" aria-hidden="true">${esc(b.title)}</span><div><h3>${esc(b.title)}</h3><p class="os-author">${esc(b.author)}</p><p>${esc(b.why)}</p></div></article>`),'os-small')}
