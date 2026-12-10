// The coffee corner: Road Coffee map, coffee in data, passport and the brew bar.
import {CAFES} from './cafes-data.js?v=2';
import {coffeeStats,METHODS,recipe} from './coffee-stats.js?v=2';

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const head=(n,h)=>`<div class="section-head"><div><div class="eyebrow">${n}</div><h2>${h}</h2></div></div>`;
const bars=(rows,label)=>{const max=Math.max(...rows.map(r=>r[1]));return `<div class="cc-bars" role="list" aria-label="${label}">`+rows.map(([k,v])=>`<div class="cc-bar" role="listitem" data-tip="${esc(k)}: ${v} ${v===1?'café':'cafés'}"><span class="cc-bar-k">${esc(k)}</span><span class="cc-bar-track"><span class="cc-bar-fill" style="width:${v/max*100}%"></span></span><b>${v}</b></div>`).join('')+'</div>'};

function loadLeaflet(){
 if(window.L)return Promise.resolve(window.L);
 const css=document.createElement('link');css.rel='stylesheet';css.href='vendor/leaflet/leaflet.css';document.head.append(css);
 return new Promise((ok,ko)=>{const s=document.createElement('script');s.src='vendor/leaflet/leaflet.js';s.onload=()=>ok(window.L);s.onerror=ko;document.head.append(s)});
}

export function mount(root){
 const s=coffeeStats(CAFES),tops=CAFES.filter(c=>c.top),cities=new Set(CAFES.map(c=>c.city||'Cochabamba')).size;
 const unique=[...new Map(CAFES.map(c=>[c.brand,c])).values()].sort((a,b)=>a.brand.localeCompare(b.brand));
 root.innerHTML=
  head('01 / Road Coffee','Mi mancha <em>cafetera</em>')+
  `<p class="lead">Cada punto es un café donde me senté a pedir algo y a conversar. Donde la mancha se pone más guinda, más veces volví a esa zona. ${cities===1?'Por ahora es Cochabamba, pero la idea es que se extienda por Bolivia.':'Empezó en Cochabamba y ya se está extendiendo por Bolivia.'}</p>
  <div class="cc-map-wrap"><div id="cc-map" class="cc-map" role="region" aria-label="Mapa de los cafés que visité en Cochabamba"><p class="cc-map-fallback">Cargando el mapa…</p></div>
   <div class="cc-map-badge"><b>${s.places}</b> cafés<br><b>${s.pins}</b> sucursales<br><b>${cities}</b> ${cities===1?'ciudad <span>(por ahora)</span>':'ciudades'}</div></div>`+
  head('02 / Mi café en datos','Un tablero <em>con aroma</em>')+
  `<div class="cc-kpis">
    <div class="cc-kpi"><span>Cafés distintos</span><b>${s.places}</b><small>${s.pins} sucursales en el mapa</small></div>
    <div class="cc-kpi"><span>Cadena favorita</span><b>${esc(s.topChain.name)}</b><small>${s.topChain.count} sucursales visitadas</small></div>
    <div class="cc-kpi"><span>Calle más cafetera</span><b>${esc(s.topStreet.name)}</b><small>${s.topStreet.count} cafés en la misma calle</small></div>
    <div class="cc-kpi"><span>El más lejano</span><b>${s.farthest.km} km</b><small>${esc(s.farthest.n)}, desde la plaza</small></div>
   </div>
   <div class="cc-charts">
    <figure class="cc-chart"><figcaption>Cafés por calle <small>las 5 con más</small></figcaption>${bars(s.streets,'Cafés por calle')}</figure>
    <figure class="cc-chart"><figcaption>Cafés por zona <small>centro: a menos de 1,2 km de la plaza</small></figcaption>${bars(s.zones,'Cafés por zona')}</figure>
   </div>
   <details class="cc-table"><summary>Ver la tabla de mis cafés</summary><table><thead><tr><th>Café</th><th>Calle</th></tr></thead><tbody>${CAFES.map(c=>`<tr><td>${esc(c.n)}</td><td>${esc(c.s||'—')}</td></tr>`).join('')}</tbody></table></details>`+
  head('03 / Pasaporte de café','Sellos <em>que ya tengo</em>')+
  `<p class="lead">Cada sello es una taza, una conversación y una excusa para salir. ${tops.length?'Los dorados son mis favoritos.':''} Si conoces uno que valga el viaje, cuéntamelo.</p>
  <div class="passport"><div class="stamps cc-stamps">${unique.map((c,i)=>`<span class="stamp filled${c.top?' top':''}" style="--r:${((i*37)%11)-5}deg"><b>${String(i+1).padStart(2,'0')}</b>${esc(c.brand)}</span>`).join('')}<span class="stamp"><b>${String(unique.length+1).padStart(2,'0')}</b>sello pendiente</span></div>
  <a class="card passport-cta" href="mailto:sandra36235@gmail.com?subject=Un%20caf%C3%A9%20para%20tu%20pasaporte"><div class="card-top"><span class="tag">Recomiéndame</span><span class="card-icon" aria-hidden="true">☕</span></div><h3>Un café para <em>mi pasaporte</em></h3><p>Dime cuál es, dónde queda y qué debería pedir. Si es fuera de Cocha, mejor: así crece la mancha.</p><span class="pill dark">Enviar recomendación <span>↗</span></span></a></div>`+
  head('04 / La barra','Prepara uno <em>conmigo</em>')+
  `<div class="cc-brew">
    <div class="cc-brew-tabs" role="tablist" aria-label="Método">${Object.entries(METHODS).map(([k,m],i)=>`<button role="tab" aria-selected="${!i}" data-m="${k}">${m.name}</button>`).join('')}</div>
    <div class="cc-brew-body">
     <div class="cc-recipe">
      <label class="cc-cups">Tazas <input type="range" min="1" max="4" value="1" id="cc-cups"><output id="cc-cups-out">1</output></label>
      <div class="cc-nums"><div><b id="cc-coffee"></b><span id="cc-coffee-l">g de café</span></div><div><b id="cc-water"></b><span>g de agua</span></div><div><b id="cc-temp"></b><span>°C</span></div></div>
      <p class="cc-grind">Molienda: <span id="cc-grind"></span></p>
     </div>
     <div class="cc-steps"><ol id="cc-steps"></ol>
      <div class="cc-timer"><span id="cc-clock" aria-live="polite">0:00</span><button class="pill" id="cc-go">Preparar <span>▶</span></button></div></div>
    </div>
    <p class="cc-brew-note" id="cc-note"></p>
   </div>
   <div class="chip-groups" style="margin-top:22px"><div><b>También en la barra</b><div class="chips"><span>Espresso</span><span>Chemex</span><span>Sifón</span><span>Moka</span><span>Prensa francesa</span></div></div><div><b>Siempre</b><div class="chips"><span>Cuñapés 🧀</span></div></div><div><b>Debilidad</b><div class="chips"><span>Cafés de autor</span></div></div></div>`;

 brewBar(root);
 tooltips(root);
 loadLeaflet().then(L=>drawMap(L,root.querySelector('#cc-map'))).catch(()=>{root.querySelector('.cc-map-fallback').textContent='El mapa no cargó. Abajo está la tabla con todos mis cafés.'});
}

function drawMap(L,el){
 el.replaceChildren();
 const map=L.map(el,{scrollWheelZoom:false,zoomControl:true,attributionControl:true});
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
 // The stain: wide, soft circles that pile up where there are more cafés.
 for(const c of CAFES)L.circle([c.lat,c.lon],{radius:420,stroke:false,fillColor:'#8E1825',fillOpacity:.09,interactive:false}).addTo(map);
 const pins=CAFES.map(c=>L.circleMarker([c.lat,c.lon],{radius:c.top?10:7,weight:2,color:'#FFF8EE',fillColor:c.top?'#E7B53C':'#8E1825',fillOpacity:1})
  .bindPopup(`<b>${esc(c.n)}</b>${c.top?' <span title="Favorito">★</span>':''}${c.s?`<br>${esc(c.s)}`:''}${c.drink?`<br>☕ ${esc(c.drink)}`:''}${c.note?`<br><i>${esc(c.note)}</i>`:''}`).addTo(map));
 const FIT={paddingTopLeft:[28,60],paddingBottomRight:[28,130]};map.fitBounds(L.featureGroup(pins).getBounds(),FIT);
 const zoomOut=L.control({position:'topright'});zoomOut.onAdd=()=>{const b=L.DomUtil.create('button','cc-bolivia');b.type='button';b.textContent='Ver Bolivia';
  let wide=false;b.onclick=e=>{L.DomEvent.stop(e);wide=!wide;wide?map.flyTo([-16.6,-64.7],5):map.flyToBounds(L.featureGroup(pins).getBounds(),FIT);b.textContent=wide?'Volver a Cocha':'Ver Bolivia'};return b};
 zoomOut.addTo(map);
}

function brewBar(root){
 let m='v60',timer=null;
 const $=id=>root.querySelector('#'+id),cups=$('cc-cups');
 const fmt=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
 const notes={v60:'Limpia, precisa y un poco caprichosa. Cambias la molienda, el agua o el vertido y ya es otro café. Ciencia con aroma.',
  aeropress:'La navaja suiza del café: normal, invertida, suave o intensa. Si el resultado no te gusta, la culpa es tuya, no de ella.',
  matcha:'Tamizar, batir con el chasen, esperar la espuma. No es una bebida: es un ritual.'};
 function stop(){clearInterval(timer);timer=null;$('cc-go').innerHTML='Preparar <span>▶</span>';root.querySelectorAll('#cc-steps li').forEach(li=>li.classList.remove('now'))}
 function draw(){stop();const r=recipe(m,+cups.value),M=METHODS[m];
  $('cc-cups-out').textContent=cups.value;$('cc-coffee').textContent=r.coffee;$('cc-water').textContent=r.water;$('cc-temp').textContent=r.temp;
  $('cc-coffee-l').textContent=m==='matcha'?'g de matcha':'g de café';$('cc-grind').textContent=M.grind;$('cc-note').textContent=notes[m];
  const total=M.steps.reduce((a,s)=>a+s[1],0);$('cc-clock').textContent=fmt(total);
  $('cc-steps').innerHTML=M.steps.map(([t,sec,d])=>`<li><b>${t}</b> <small>${sec} s</small><span>${d}</span></li>`).join('')}
 root.querySelectorAll('.cc-brew-tabs button').forEach(b=>b.onclick=()=>{m=b.dataset.m;root.querySelectorAll('.cc-brew-tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));draw()});
 cups.oninput=draw;
 $('cc-go').onclick=()=>{if(timer){draw();return}
  draw();const steps=METHODS[m].steps,lis=[...root.querySelectorAll('#cc-steps li')];let i=0,left=steps.reduce((a,s)=>a+s[1],0),inStep=steps[0][1];
  lis[0].classList.add('now');$('cc-go').innerHTML='Parar <span>■</span>';
  timer=setInterval(()=>{left--;inStep--;$('cc-clock').textContent=fmt(Math.max(left,0));
   if(inStep<=0){lis[i].classList.remove('now');lis[i].classList.add('done');i++;if(i>=steps.length){clearInterval(timer);timer=null;$('cc-clock').textContent='¡Listo! ☕';$('cc-go').innerHTML='Otra vez <span>↺</span>';return}inStep=steps[i][1];lis[i].classList.add('now')}},1000)};
 draw();
}

function tooltips(root){
 const tip=document.createElement('div');tip.className='cc-tip';tip.hidden=true;document.body.append(tip);
 root.querySelectorAll('[data-tip]').forEach(el=>{
  el.addEventListener('pointerenter',()=>{tip.textContent=el.dataset.tip;tip.hidden=false});
  el.addEventListener('pointermove',e=>{tip.style.left=e.clientX+12+'px';tip.style.top=e.clientY-34+'px'});
  el.addEventListener('pointerleave',()=>tip.hidden=true)});
}
