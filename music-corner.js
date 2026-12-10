// The music corner: what she plays, spinning vinyls, concerts lived and concerts dreamed.
// To add a photo to a concert: put it in art/conciertos/ and set photo:'art/conciertos/name.webp'.
// Album art is Apple Music's official artwork (iTunes Search API), shown at 600×600 from Apple's CDN.
const art=p=>`https://is1-ssl.mzstatic.com/image/thumb/${p}/600x600bb.jpg`;
export const RECORDS=[
 {name:'Tan Biónica',album:"Obsesionario",cover:art('Music211/v4/03/f0/cd/03f0cdd2-87e2-ff9c-1e89-96f42974d230/8429006350216.jpg'),note:'Pop rock para cantar fuerte y sin vergüenza.',color:'#E8B9B5'},
 {name:'Rawayana',album:"Trippy Caribbean",cover:art('Music124/v4/e3/48/bb/e348bb56-d21d-2dc0-f69b-e0a04560d624/645789123559.jpg'),note:'Imposible escucharlos quieta.',color:'#FFEDAD'},
 {name:'Miranda!',album:"Sin Restricciones",cover:art('Music124/v4/f4/ab/f1/f4abf12c-145b-c1ad-242a-c0f4e3631da6/889845778585.jpg'),note:'Electropop sin culpa.',color:'#F29BB8'},
 {name:'Airbag',album:"Libertad",cover:art('Music211/v4/7c/bc/3b/7cbc3b13-5586-c6aa-f583-aa9aa6a037ff/198588643853.jpg'),note:'Guitarras al frente, como debe ser.',color:'#C8D9EC'},
 {name:'Gustavo Cerati',album:"Bocanada",cover:art('Music115/v4/23/e8/92/23e892a3-6194-2a6a-93aa-fa9010566824/mzi.aqelopve.jpg'),note:'No hace falta explicar nada.',color:'#B9A7E0'},
 {name:'Charly García',album:"Parte de la Religión",cover:art('Music115/v4/c8/50/23/c85023c0-d7e7-7462-2574-a7efe528f7da/mzi.uuvufkwr.jpg'),note:'Say no more.',color:'#F3C77A'},
 {name:'Fito Páez',album:"El Amor Después del Amor",cover:art('Music124/v4/ca/06/19/ca061956-688a-56fc-845e-9df14c6fcf14/mzi.gpiharyr.jpg'),note:'Poesía con piano. (Ver: mi sueño del piano.)',color:'#A8D5BA'}
];
export const CONCERTS=[
 {artist:'Bad Bunny',album:"Un Verano Sin Ti",cover:art('Music112/v4/3e/04/eb/3e04ebf6-370f-f59d-ec84-2c2643db92f1/196626945068.jpg'),city:'Lima',country:'Perú',note:''},
 {artist:'Juanes',album:"Mi Sangre",cover:art('Music126/v4/21/1d/ad/211dad4f-69f6-9ac3-4c3b-3116dd3de4d4/06UMGIM24053.rgb.jpg'),city:'Santa Cruz',country:'Bolivia',note:''},
 {artist:'Airbag',album:"Libertad",cover:art('Music211/v4/7c/bc/3b/7cbc3b13-5586-c6aa-f583-aa9aa6a037ff/198588643853.jpg'),city:'Cochabamba',country:'Bolivia',note:''},
 {artist:'Miranda!',album:"Sin Restricciones",cover:art('Music124/v4/f4/ab/f1/f4abf12c-145b-c1ad-242a-c0f4e3631da6/889845778585.jpg'),city:'Cochabamba',country:'Bolivia',note:''},
 {artist:'Sin Bandera',album:"Sin Bandera",cover:art('Music125/v4/04/ac/d3/04acd39a-c2da-401b-5210-524ac423cdf5/mzi.pzoyrwfo.jpg'),city:'Cochabamba',country:'Bolivia',note:''},
 {artist:'Tan Biónica',album:"Obsesionario",cover:art('Music211/v4/03/f0/cd/03f0cdd2-87e2-ff9c-1e89-96f42974d230/8429006350216.jpg'),city:'Cochabamba',country:'Bolivia',note:''},
 {artist:'Surfistas del Sistema',album:"Surfistas del Sistema",cover:art('Music/v4/17/e5/87/17e5875f-73ff-e43b-cbe3-5a417a61e843/888002301154.jpg'),city:'Cochabamba',country:'Bolivia',note:''},
 {artist:'Grillo Villegas',album:"Yo Es Otro",cover:art('Music127/v4/34/04/00/34040012-caef-2c06-026e-3c21e5991721/191061756866.jpg'),city:'La Paz',country:'Bolivia',times:'mil veces',note:'Perdí la cuenta.'},
 {artist:'Los Auténticos Decadentes',album:"Mi Vida Loca",cover:art('Music125/v4/a0/a2/0b/a0a20b30-731c-1292-615f-c46243b7dfdc/mzi.iybtusgw.jpg'),city:'',country:'',note:''},
 {artist:'Quirquiña',album:"2.5",cover:art('Music116/v4/cf/fc/1b/cffc1b34-1e07-3c81-13bc-6b458d47a014/197189405334.jpg'),city:'',country:'',note:''}
];
export const DREAMS=[
 {artist:'Conociendo Rusia',album:"Cabildo y Juramento",cover:art('Music114/v4/07/d3/2e/07d32e55-1ce9-68ea-9357-653c1a742a13/194491369545.jpg'),city:'',country:'',note:'En mi lista, primero.'},
 {artist:'Coldplay',album:"Music Of The Spheres",cover:art('Music116/v4/fe/87/2c/fe872c2b-1c12-1c71-48f4-81bd5de6314d/190296384646.jpg'),city:'',country:'Argentina',note:'En Argentina, algún día.'},
 {artist:"Los Cafres",album:"Suena la Alarma",cover:art('Music124/v4/1c/3c/cd/1c3ccd0b-7886-3dc0-6131-aecb78511fed/dj.frmdxbue.jpg'),city:'',country:'',note:''},
 {artist:"Bruno Mars",album:"24K Magic",cover:art('Music125/v4/e3/47/a0/e347a0cc-87ce-5d05-d560-176c7d48f66e/075679904119.jpg'),city:'',country:'',note:''},
 {artist:"Los Rumberos",album:"Piratas, Pero Románticos",cover:art('Music122/v4/d3/d9/3a/d3d93abf-1c0f-3c52-600c-801de59622c9/0.jpg'),city:'',country:'',note:''},
 {artist:"Rawayana",album:"Trippy Caribbean",cover:art('Music124/v4/e3/48/bb/e348bb56-d21d-2dc0-f69b-e0a04560d624/645789123559.jpg'),city:'',country:'',note:''},
 {artist:"CA7RIEL & Paco Amoroso",album:"No Me Sirve Más",cover:art('Music211/v4/19/f9/35/19f9352e-4d65-eb57-d7b5-18844d6f6e97/196873780382.jpg'),city:'',country:'',note:''},
 {artist:"El Zar",album:"Rio Hotel",cover:art('Music221/v4/32/01/80/320180e5-b852-54b2-a2aa-67640694178d/5063161115599_cover.jpg'),city:'',country:'',note:''},
 {artist:"Siddhartha",album:"Únicos",cover:art('Music114/v4/f8/86/17/f88617d5-d29c-b1c8-4447-baa6f7b32b40/886446006352.jpg'),city:'',country:'',note:''}
];

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const head=(n,h)=>`<div class="section-head"><div><div class="eyebrow">${n}</div><h2>${h}</h2></div></div>`;
const lastEm=n=>esc(n).replace(/(\S+)$/,'<em>$1</em>');
const place=c=>[c.city,c.country&&c.country!=='Bolivia'||!c.city?c.country:''].filter(Boolean).join(', ');

const vinyl=(r,i)=>`<a class="mc-record" href="https://open.spotify.com/search/${encodeURIComponent(r.name)}" target="_blank" rel="noopener noreferrer" style="--label:${r.color};--d:${(i%3)*-1.3}s" aria-label="Escuchar ${esc(r.name)} en Spotify">
 <span class="mc-sleeve" aria-hidden="true"><img class="mc-cover" src="${r.cover}" alt="" loading="lazy" width="300" height="300"><span class="mc-sleeve-n">${String(i+1).padStart(2,'0')}</span></span>
 <span class="mc-disc" aria-hidden="true"><span class="mc-label"><span>${esc(r.name)}</span></span></span>
 <span class="mc-info"><b>${lastEm(r.name)}</b><i class="mc-album">${esc(r.album)}</i><small>${esc(r.note)}</small><span class="mc-play">▶ Escuchar en Spotify</span></span></a>`;

const ticket=(c,i,dream)=>`<article class="mc-ticket${dream?' dream':''}${c.photo?' has-photo':''}" style="--t:${((i*53)%7)-3}deg;--cover:url('${c.cover}')">
 <img class="mc-cover mc-ticket-cover" src="${c.cover}" alt="Portada de ${esc(c.album)}, de ${esc(c.artist)}" loading="lazy" width="200" height="200">
 ${c.photo?`<img class="mc-photo" src="${esc(c.photo)}" alt="${esc(c.artist)} en vivo" loading="lazy">`:''}
 <div class="mc-ticket-main"><span class="mc-admit">${dream?'Boleto pendiente':'Admit one'} · <i>${esc(c.album)}</i></span><h3>${lastEm(c.artist)}</h3>${c.note?`<p>${esc(c.note)}</p>`:''}</div>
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
  `<div class="mc-tickets dreams">${DREAMS.map((c,i)=>ticket(c,i,true)).join('')}</div>`+
  '<p class="mc-credit">Portadas: Apple Music. Toca un disco para escucharlo en Spotify.</p>';
}
