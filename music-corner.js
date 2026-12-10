// The music corner: what she plays, spinning vinyls, concerts lived and concerts dreamed.
// To add a photo to a concert: put it in art/conciertos/ and set photo:'art/conciertos/name.webp'.
export const RECORDS=[
 {name:'Tan Biónica',note:'Pop rock para cantar fuerte y sin vergüenza.',color:'#E8B9B5'},
 {name:'Rawayana',note:'Imposible escucharlos quieta.',color:'#FFEDAD'},
 {name:'Miranda!',note:'Electropop sin culpa.',color:'#F29BB8'},
 {name:'Airbag',note:'Guitarras al frente, como debe ser.',color:'#C8D9EC'},
 {name:'Gustavo Cerati',note:'No hace falta explicar nada.',color:'#B9A7E0'},
 {name:'Charly García',note:'Say no more.',color:'#F3C77A'},
 {name:'Fito Páez',note:'Poesía con piano. (Ver: mi sueño del piano.)',color:'#A8D5BA'}
];
export const CONCERTS=[
 {artist:'Bad Bunny',city:'Lima',country:'Perú',note:''},
 {artist:'Juanes',city:'Santa Cruz',country:'Bolivia',note:''},
 {artist:'Airbag',city:'Cochabamba',country:'Bolivia',note:''},
 {artist:'Miranda!',city:'Cochabamba',country:'Bolivia',note:''},
 {artist:'Sin Bandera',city:'Cochabamba',country:'Bolivia',note:''},
 {artist:'Tan Biónica',city:'Cochabamba',country:'Bolivia',note:''},
 {artist:'Surfistas del Sistema',city:'Cochabamba',country:'Bolivia',note:''},
 {artist:'Grillo Villegas',city:'La Paz',country:'Bolivia',times:'mil veces',note:'Perdí la cuenta.'},
 {artist:'Los Auténticos Decadentes',city:'',country:'',note:''},
 {artist:'Quirquiña',city:'',country:'',note:''}
];
export const DREAMS=[
 {artist:'Conociendo Rusia',city:'',country:'',note:'En mi lista, primero.'},
 {artist:'Coldplay',city:'',country:'Argentina',note:'En Argentina, algún día.'}
];

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const head=(n,h)=>`<div class="section-head"><div><div class="eyebrow">${n}</div><h2>${h}</h2></div></div>`;
const lastEm=n=>esc(n).replace(/(\S+)$/,'<em>$1</em>');
const place=c=>[c.city,c.country&&c.country!=='Bolivia'||!c.city?c.country:''].filter(Boolean).join(', ');

const vinyl=(r,i)=>`<a class="mc-record" href="https://open.spotify.com/search/${encodeURIComponent(r.name)}" target="_blank" rel="noopener noreferrer" style="--label:${r.color};--d:${(i%3)*-1.3}s" aria-label="Escuchar ${esc(r.name)} en Spotify">
 <span class="mc-sleeve" aria-hidden="true"><span class="mc-sleeve-n">${String(i+1).padStart(2,'0')}</span></span>
 <span class="mc-disc" aria-hidden="true"><span class="mc-label"><span>${esc(r.name)}</span></span></span>
 <span class="mc-info"><b>${lastEm(r.name)}</b><small>${esc(r.note)}</small><span class="mc-play">▶ Escuchar en Spotify</span></span></a>`;

const ticket=(c,i,dream)=>`<article class="mc-ticket${dream?' dream':''}${c.photo?' has-photo':''}" style="--t:${((i*53)%7)-3}deg">
 ${c.photo?`<img class="mc-photo" src="${esc(c.photo)}" alt="${esc(c.artist)} en vivo" loading="lazy">`:''}
 <div class="mc-ticket-main"><span class="mc-admit">${dream?'Boleto pendiente':'Admit one'}</span><h3>${lastEm(c.artist)}</h3>${c.note?`<p>${esc(c.note)}</p>`:''}</div>
 <div class="mc-stub"><span>${dream?'Algún día':place(c)||'En vivo'}</span>${c.times?`<b class="mc-times">${esc(c.times)}</b>`:`<b>${dream?'✦':'✓'}</b>`}</div></article>`;

export function mount(root){
 const cities=new Set(CONCERTS.map(c=>c.city).filter(Boolean)),countries=new Set(CONCERTS.map(c=>c.country).filter(Boolean));
 root.innerHTML=head('01 / Lo que toco','Cuerdas y <em>teclas</em>')+`<div class="cards two">
  <article class="card static"><div class="card-top"><span class="tag">Hace un par de años</span><span class="card-icon" aria-hidden="true">♪</span></div><h3><em>Ukelele</em></h3><p>Acordes, dedos adoloridos y canciones a medias que igual cuentan como canciones.</p></article>
  <article class="card static"><div class="card-top"><span class="tag">Próximo capítulo</span><span class="card-icon" aria-hidden="true">♫</span></div><h3><em>Piano</em></h3><p>Está en la lista de cosas que voy a hacer “cuando tenga tiempo”. O sea, pronto. O algún día.</p></article></div>`+
  head('02 / En mi tocadiscos','Lado <em>A</em>')+
  '<p class="lead">Rock argentino en general, y de vez en cuando algún talento ocasional. Toca un disco y ponlo a sonar.</p>'+
  `<div class="mc-records">${RECORDS.map(vinyl).join('')}</div>`+
  head('03 / En vivo','Conciertos <em>que viví</em>')+
  `<p class="lead">${CONCERTS.length} conciertos, ${cities.size} ciudades y ${countries.size} países. Grillo Villegas cuenta como uno, aunque fueron mil.</p>`+
  `<div class="mc-tickets">${CONCERTS.map((c,i)=>ticket(c,i,false)).join('')}</div>`+
  head('04 / Lista de deseos','Conciertos <em>soñados</em>')+
  `<div class="mc-tickets dreams">${DREAMS.map((c,i)=>ticket(c,i,true)).join('')}</div>`;
}
