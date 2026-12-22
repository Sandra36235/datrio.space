import assert from 'node:assert/strict';
const gradient={addColorStop(){}};
const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(o,k)=>k in o?o[k]:()=>{}});
globalThis.document={createElement:()=>({getContext:()=>ctx,width:256,height:256})};
const T=await import('../vendor/three.module.js');
const {createPoodle3D,posePoodle3D}=await import('../poodle3d.js?v=living-room-1');
const {route,walkable}=await import('../walk.js?v=living-room-1');
const dog=createPoodle3D();
for(const action of ['stand','sit','lick','stand']){
 for(let frame=0;frame<180;frame++)posePoodle3D(dog,frame/60,false,false,action,1/60);
 dog.updateWorldMatrix(true,true);
 const bounds=new T.Box3().setFromObject(dog);
 assert(Number.isFinite(bounds.min.y)&&bounds.min.y>-.06,action+': model below floor');
 dog.traverse(o=>{assert([...o.position,...o.quaternion,...o.scale].every(Number.isFinite),action+': invalid transform');});
 if(action==='lick'){
  const paw=dog.userData.rig.knees[0].getObjectByName('paw').getWorldPosition(new T.Vector3());
  const tongue=dog.userData.rig.tongue.getWorldPosition(new T.Vector3());
  assert(paw.distanceTo(tongue)<.15,'Raised paw must reach the mouth');
 }
 console.log(action+': grounded, finite transforms'+(action==='lick'?', paw reaches mouth':''));
}
assert(dog.userData.rig.sit<.001&&dog.userData.rig.lick<.001,'Pose must reset before walking');
assert(!walkable(6.05,-2.05),'New floor plant must block walking');
assert(route({x:2.6,z:2},{x:-5.6,z:-.7}).length>0,'Coffee route must remain reachable');
const {makeSalon,makeStudio}=await import('../rooms.js?v=living-room-1');
const {animateRoom}=await import('../room-life.js?v=living-room-1');
for(const room of [makeSalon(),makeStudio()]){
 assert(animateRoom(room,.016,false),'Ambient animation should run');
 assert(!animateRoom(room,.016,true),'Reduced motion should pause ambient animation');
 console.log(room.name||'studio', 'builds successfully');
}
console.log('Animation and navigation checks passed.');
const studio=makeStudio();studio.updateWorldMatrix(true,true);
assert(studio.getObjectByName('os-screen'),'Studio needs the clickable OS screen');
const me=studio.getObjectByName('sandra-back');assert(me,'Sandra must sit at the desk');
{const b=new T.Box3().setFromObject(me);assert(b.min.y>=-.01&&b.max.y>2,'Sandra sits on the chair, head above the desk ('+b.min.y.toFixed(2)+'..'+b.max.y.toFixed(2)+')');
 // A whole person: two legs whose feet rest on the floor, two arms with hands near the keyboard.
 for(const part of ['sandra-leg-l','sandra-leg-r','sandra-arm-l','sandra-arm-r'])assert(me.getObjectByName(part),'Sandra needs '+part);
 for(const side of ['l','r']){const f=new T.Box3().setFromObject(me.getObjectByName('sandra-leg-'+side));assert(f.min.y>=-.01&&f.min.y<.06,'Foot '+side+' rests on the floor ('+f.min.y.toFixed(2)+')')}
 // Knees fit under the desk top (underside at y 1.22).
 for(const side of ['l','r']){const th=me.getObjectByName('sandra-thigh-'+side);const k=new T.Box3().setFromObject(th);assert(k.max.y<1.2,'Thigh '+side+' clears the desk ('+k.max.y.toFixed(2)+')')}
 const kb=studio.getObjectByName('study-keyboard');assert(kb,'Keyboard named');const kp=new T.Vector3();kb.getWorldPosition(kp);
 for(const side of ['l','r']){const h=new T.Vector3();me.getObjectByName('sandra-hand-'+side).getWorldPosition(h);assert(h.distanceTo(kp)<.6,'Hand '+side+' rests near the keyboard ('+h.distanceTo(kp).toFixed(2)+')')}}
let lego=0;studio.traverse(o=>{if(/^lego-/.test(o.name))lego++});assert.equal(lego,0,'No Lego left in the studio');
console.log('Studio: Sandra at the desk, OS screen ready');
const {activities,createActivities}=await import('../activities.js?v=activities-6');
const room=makeSalon(),player=new T.Group(),pu= createPoodle3D();room.add(player);player.add(pu);player.position.set(2.6,.04,2);
const scenes=createActivities(room,player,pu);
for(const [name,station] of Object.entries(activities)){
 assert(walkable(station.destination.x,station.destination.z),name+': destination blocked');
 assert(route(player.position,station.destination).length>0,name+': destination unreachable');
 player.position.set(station.destination.x,.04,station.destination.z);
 scenes.begin(name);scenes.arrive();
 for(let i=0;i<180;i++){const f=scenes.focus||station.focus;player.rotation.y=Math.atan2(f.x-player.position.x,f.z-player.position.z);scenes.update(1/60,false);posePoodle3D(pu,i/60,false,false,name==='coffee'?'brew':name,1/60);}
 if(name==='coffee'){
  const pressPaw=pu.userData.rig.knees[0].getObjectByName('paw').getWorldPosition(new T.Vector3()),handle=room.getObjectByName('aeropress-plunger').localToWorld(new T.Vector3(0,1.02,0));
  assert(pressPaw.distanceTo(handle)<.12,'Paw should push the AeroPress plunger');
  assert(room.getObjectByName('puyol-coffee-stool').visible,'Coffee stool did not appear');
  assert(room.getObjectByName('puyol-aeropress').visible,'AeroPress did not appear');
  assert(room.getObjectByName('aeropress-plunger').position.y<0,'AeroPress plunger did not move');
  const stool=room.getObjectByName('puyol-coffee-stool');
  assert(stool.position.x===station.destination.x,'Coffee stool is not aligned with Puyol');
 }
 if(name==='chess')assert(room.getObjectByName('interactive-chess-pawn').position.z!==2.2,'Chess piece did not move');
 if(name==='chess'){
  pu.updateWorldMatrix(true,true);
  const paw=pu.userData.rig.knees[1].getObjectByName('paw').getWorldPosition(new T.Vector3());
  const chin=pu.userData.rig.head.getObjectByName('lower-jaw').getWorldPosition(new T.Vector3());
  assert(paw.distanceTo(chin)<.22,'Chess paw should touch Puyol’s chin');
 }
 if(name==='music'){
  assert(room.getObjectByName('ukulele').scale.x<1,'Ukulele did not move');
  const uke=room.getObjectByName('ukulele').getWorldPosition(new T.Vector3()),chest=pu.getWorldPosition(new T.Vector3()).add(new T.Vector3(0,.5,0));
  assert(uke.distanceTo(chest)<.8,'Puyol should hold the ukulele against his chest');
  const neckPaw=pu.userData.rig.knees[1].getObjectByName('paw').getWorldPosition(new T.Vector3()),neck=room.getObjectByName('ukulele').localToWorld(new T.Vector3(0,1.3,.16));
  assert(neckPaw.distanceTo(neck)<.12,'Left paw should hold the ukulele neck');
 }
 if(name==='read'){
  assert(room.getObjectByName('kindle').scale.x>1,'Kindle was not picked up');
  assert(Math.abs(player.position.z+.6)<.01&&pu.position.y>.85,'Puyol did not climb onto the sofa');
 }
 scenes.end();
 if(name==='coffee'||name==='read'){
  assert(scenes.hopping,name+': Puyol should hop down instead of teleporting');
  assert(pu.position.y>.3,name+': Puyol vanished from his seat');
 }
 for(let i=0;i<90;i++){scenes.update(1/60,false);posePoodle3D(pu,3+i/60,false,false,'stand',1/60);}
 assert(!scenes.hopping,name+': hop down never finished');
 assert(!room.getObjectByName('puyol-coffee-stool').visible,name+': prop was not cleared');
 assert(Math.abs(player.position.z-station.destination.z)<.01&&pu.position.length()===0,name+': Puyol did not return to the floor');
}
console.log('All four interactive stations are reachable and restore their props.');

// Datrio OS: six folders in Sandra's order, real links, a proper bookshelf.
{const fs=await import('node:fs');const {FOLDERS,BOOKS}=await import('../datrio-os-data.js');
 assert.deepEqual(FOLDERS.map(f=>f.name),['Tableros','Proyectos','Ideas ML','Fotos','Cursos','Libros'],'Folder order');
 for(const f of FOLDERS){assert(f.items.length>=2,f.name+' needs at least two items');
  for(const it of f.items){for(const h of [it.href,it.src].filter(Boolean)){if(/^(https?:|mailto:)/.test(h))continue;const file=h.split('#')[0];assert(fs.existsSync(new URL('../'+file,import.meta.url)),f.name+': missing '+file)}}}
 assert(BOOKS.length>=11,'At least 11 books');for(const b of BOOKS)for(const k of ['title','author','why','shelf'])assert(b[k],'Book field '+k+' missing in '+b.title);
 {const ra=FOLDERS.find(f=>f.name==='Proyectos').items[0];assert.equal(ra.name,'Retail Andino','Retail Andino leads Proyectos');assert(ra.kind==='link'&&ra.ext&&/^https:\/\/app\.powerbi\.com\/view\?r=eyJrIjoiYmNlNGQ0NTUt/.test(ra.href),'Retail Andino opens the public Power BI report');assert.equal(ra.ico,'pbi','Retail Andino shows a PBI badge, not GIT');const css=fs.readFileSync('datrio-os.css','utf8'),js=fs.readFileSync('datrio-os.js','utf8');assert(/\.os-ico-pbi::after\{content:'PBI'\}/.test(css)&&js.includes('it.ico||'),'PBI badge styled and used');}
 console.log('Datrio OS:',FOLDERS.length,'folders,',BOOKS.length,'books');}

// Datrio OS personality: meadow wallpaper, start menu with real links, notes and a cheeky trash bin.
{const fs=await import('node:fs');const os=await import('../datrio-os-data.js');
 assert(fs.existsSync(new URL('../'+os.WALLPAPER,import.meta.url)),'Wallpaper file missing');
 assert(os.START_MENU.length>=4,'Start menu needs entries');
 for(const it of os.START_MENU)if(it.href&&!/^(https?:|mailto:)/.test(it.href))assert(fs.existsSync(new URL('../'+it.href.split('#')[0],import.meta.url)),'Start menu: missing '+it.href);
 assert(os.NOTES.length>=2&&os.TRASH.length>=3,'Desktop needs sticky notes and a trash bin');
 console.log('Datrio OS personality:',os.START_MENU.length,'start items,',os.NOTES.length,'notes,',os.TRASH.length,'in the trash');}

// Living notes: rotating stoic quotes, Whitman's hinge, and a coffee invitation that really goes somewhere.
{const fs=await import('node:fs');const {NOTES}=await import('../datrio-os-data.js');
 const q=NOTES.find(n=>n.kind==='quotes');assert(q&&q.quotes.length>=5,'Need a rotating note with at least 5 quotes');
 for(const x of q.quotes)assert(x.text&&x.author,'Quote needs text and author');
 assert(q.quotes.filter(x=>/Marco Aurelio|Séneca|Epicteto/.test(x.author)).length>=4,'Mostly stoics');
 assert(NOTES.some(n=>/Whitman/.test(n.author||'')),'Whitman note');
 const c=NOTES.find(n=>n.kind==='coffee');assert(c&&c.href,'Coffee note with a link');assert(fs.existsSync(new URL('../'+c.href.split(/[?#]/)[0],import.meta.url)),'Coffee link target missing');
 console.log('Living notes:',q.quotes.length,'quotes, coffee ->',c.href);}

// Sandra's corrections: the exact Whitman line, Puyol remembered with love (no walks, no "he wants a cookie"),
// and hand-drawn icons for every folder, the CV and the trash bin.
{const os=await import('../datrio-os-data.js');const {ICONS}=await import('../datrio-os-icons.js');
 const w=os.NOTES.find(n=>/Whitman/.test(n.author||''));assert.equal(w.text,'Y la articulación más pequeña de mi mano avergüenza a las máquinas.');
 const all=JSON.stringify([os.NOTES,os.PUYOL_MOODS]);assert(!/sacar a Puyol|galleta|durmiendo|vigilando/i.test(all),'Puyol passed away: no walks or present-tense jokes');
 for(const k of [...os.FOLDERS.map(f=>f.name),'cv','trash'])assert(/^<svg[\s\S]*<\/svg>$/.test(ICONS[k]||''),'Icon missing for '+k);
 console.log('Icons:',Object.keys(ICONS).length,'· Whitman and Puyol fixed');}

// The desktop widget is a song now playing: «Kilómetros» by Los Caligaris, with a real place to listen.
{const os=await import('../datrio-os-data.js');const np=os.NOW_PLAYING;
 assert(np&&np.title==='Kilómetros'&&np.artist==='Los Caligaris','Now playing: Kilómetros, Los Caligaris');
 assert(/^https:\/\/open\.spotify\.com\//.test(np.href),'Listen link goes to Spotify');
 assert(!os.PUYOL_MOODS,'The Puyol widget is gone');
 console.log('Now playing:',np.title,'·',np.artist);}
{const fs=await import('node:fs');const {START_MENU}=await import('../datrio-os-data.js');const js=fs.readFileSync(new URL('../datrio-os.js',import.meta.url),'utf8');
 const by=n=>START_MENU.find(s=>s.name===n);
 assert.equal(by('Mi universo').action,'home','Mi universo closes the desktop instead of a same-page link');
 assert.equal(by('Escríbeme').action,'mail','Escríbeme opens a mail window, not a bare mailto');
 for(const a of ['home','mail','shutdown'])assert(js.includes(`'${a}'`)||js.includes(`"${a}"`),'Start menu handles '+a);
 assert(/mail\.google\.com\/mail\/\?view=cm/.test(js)&&/clipboard/.test(js),'Mail window offers Gmail and copy');
 for(const s of START_MENU)assert(s.href||s.action,'Start item does something: '+s.name);
 {const css=fs.readFileSync(new URL('../datrio-os.css',import.meta.url),'utf8');assert(/\.os-desk\{[^}]*isolation:isolate/.test(css),'Windows live in their own layer so the start menu is never behind them');}
 console.log('Start menu: every button does something');}
{const fs=await import('node:fs');const h=fs.readFileSync(new URL('../rincon.html',import.meta.url),'utf8');const chess=h.slice(h.indexOf("key==='chess'"),h.indexOf("key==='coffee'"));
 assert(/Proyectos de <em>BI<\/em>[^\n]*caso-retail-andino\.html/.test(chess),'Chess BI card opens the Retail Andino case');
 console.log('Chess: the BI card opens Retail Andino');}
{const fs=await import('node:fs');const {CAFES}=await import('../cafes-data.js');const {coffeeStats,recipe}=await import('../coffee-stats.js');
 assert.equal(CAFES.length,42,'All 42 café pins she marked');
 assert(CAFES.every(c=>c.lat<-17.3&&c.lat>-17.45&&c.lon<-66.1&&c.lon>-66.2&&c.n&&c.brand),'Every café has a name, a brand and sits in Cochabamba');
 const s=coffeeStats(CAFES);assert.equal(s.pins,42);assert.equal(s.places,32,'32 distinct cafés (BlackSoul, Capresso… have branches)');
 assert.deepEqual([s.topChain.name,s.topChain.count],['Capresso',4],'Capresso is the most visited chain');
 assert.deepEqual([s.topStreet.name,s.topStreet.count],['Fidel Anze',4],'Fidel Anze is the coffee street');
 assert(s.farthest.km>3&&s.farthest.km<8,'Farthest café is a few km from Plaza 14 de Septiembre');
 assert.deepEqual(recipe('v60',1),{coffee:15,water:250,temp:93},'V60 for one');assert.deepEqual(recipe('v60',2),{coffee:30,water:500,temp:93},'V60 scales');
 assert.equal(recipe('matcha',1).temp,80,'Matcha water at 80 °C');
 const h=fs.readFileSync(new URL('../rincon.html',import.meta.url),'utf8');const cof=h.slice(h.indexOf("key==='coffee'"),h.indexOf("key==='music'"));
 assert(/coffee-corner\.js/.test(cof),'Coffee corner loads its module');
 const js=fs.readFileSync(new URL('../coffee-corner.js',import.meta.url),'utf8');assert(/vendor\/leaflet\/leaflet\.js/.test(js)&&/openstreetmap|carto/i.test(js),'Map uses the bundled Leaflet with OSM attribution');
 assert(fs.existsSync(new URL('../vendor/leaflet/LICENSE',import.meta.url)),'Leaflet licence shipped');
 console.log('Coffee corner: map, data, passport and brew bar');}
{const {spawnSync}=await import('node:child_process');const r=spawnSync('python',['scripts/cafes-from-excel.py','--check'],{encoding:'utf8',env:{...process.env,PYTHONIOENCODING:'utf8'}});
 assert.equal(r.status,0,'cafes-data.js matches datos/mis-cafes.xlsx: '+(r.stdout||'')+(r.stderr||''));
 const {CAFES}=await import('../cafes-data.js?excel');assert(CAFES.every(c=>!('top' in c)||c.top===true),'top is only ever true');
 console.log('Cafés: the site data comes from the Excel');}
{const fs=await import('node:fs');const M=await import('../music-corner.js');
 assert.equal(M.CONCERTS.length,10,'Ten concerts lived');
 const bb=M.CONCERTS.find(c=>c.artist==='Bad Bunny');assert(bb&&bb.city==='Lima'&&bb.country==='Perú','Bad Bunny in Lima');
 assert(M.CONCERTS.find(c=>/Grillo Villegas/.test(c.artist)).times,'Grillo Villegas: many times');
 assert.deepEqual(M.DREAMS.map(d=>d.artist),['Conociendo Rusia','Coldplay','Los Cafres','Bruno Mars','Los Rumberos','Rawayana','CA7RIEL & Paco Amoroso','El Zar','Siddhartha'],'Dream concerts');
assert(/Argentina/.test(M.DREAMS[1].city+M.DREAMS[1].country),'Coldplay in Argentina');
 assert(M.RECORDS.length>=7&&M.RECORDS.every(r=>r.color&&r.name),'Every record has a label colour');
 const css=fs.readFileSync(new URL('../music-corner.css',import.meta.url),'utf8');assert(/@keyframes\s+cc-spin|@keyframes\s+mc-spin/.test(css)&&/prefers-reduced-motion/.test(css),'Vinyls spin, and stop for reduced motion');
 const h=fs.readFileSync(new URL('../rincon.html',import.meta.url),'utf8');const mus=h.slice(h.indexOf("key==='music'"),h.indexOf("key==='dog'"));assert(/music-corner\.js/.test(mus),'Music corner loads its module');
 console.log('Music: vinyls spin and concerts are on the wall');}
{const fs=await import('node:fs');const M=await import('../music-corner.js?covers');
 const art=/^https:\/\/is1-ssl\.mzstatic\.com\/image\/thumb\/.+\/600x600bb\.jpg$/;
 assert(M.RECORDS.every(r=>r.album&&art.test(r.cover)),'Every record shows its real album cover');
 assert(M.CONCERTS.every(c=>c.album&&art.test(c.cover))&&M.DREAMS.every(c=>art.test(c.cover)),'Every ticket carries the artist\'s album art');
 assert.equal(M.RECORDS.find(r=>r.name==='Gustavo Cerati').album,'Bocanada');
 const js=fs.readFileSync(new URL('../music-corner.js',import.meta.url),'utf8');assert(/class="mc-cover"/.test(js)&&/loading="lazy"/.test(js),'Covers are real <img> tags, loaded lazily');
 assert(/Apple Music/.test(js),'Cover credit shown');
 console.log('Music: real covers on sleeves and tickets');}
{const fs=await import('node:fs');const u=fs.readFileSync(new URL('../universe.js',import.meta.url),'utf8');
 const eo=u.slice(u.indexOf('function enterObject'),u.indexOf('function enterObject')+700);
 assert(/key==='tech'\)return chooseRoom\('estudio'\)/.test(eo),'The tech setup takes you to the study');
 assert(/key==='board'\)return aboutMe\(\)/.test(eo)&&/function aboutMe\(/.test(u),'The whiteboard opens "Sobre mí"');
 const sp=fs.readFileSync(new URL('../studio-pieces.js',import.meta.url),'utf8');assert(/art\/sandra-foto\.webp/.test(sp),'Her photo is pinned on the whiteboard');
 assert(fs.existsSync(new URL('../art/sandra-foto.webp',import.meta.url)),'Photo file exists');
 console.log('Study: tech leads here, and the whiteboard is about me');}
{const fs=await import('node:fs');const u=fs.readFileSync(new URL('../universe.js',import.meta.url),'utf8');const a=u.slice(u.indexOf('function aboutMe'),u.indexOf('// Sandra\'s computer'));
 for(const w of ['Sanat Pharma','Bata Group','estoiloca','Honestidad','ética','docs/CV-Sandra-Abasto.pdf'])assert(a.includes(w),'Sobre mí mentions '+w);
 console.log('Sobre mí: CV, values and voice');}
{const fs=await import('node:fs');const u=fs.readFileSync(new URL('../universe.js',import.meta.url),'utf8');
 assert(/\$\('#about'\)\.onclick=\(\)=>\{chooseRoom\('estudio'\);aboutMe\(\)\}/.test(u),'«Hola, soy yo» opens Sobre mí in the study');
 const a=u.slice(u.indexOf('function aboutMe'),u.indexOf('// Sandra\'s computer'));
 assert(a.includes('Cultivo la autarquía para compartir con libertad y la ataraxia para acompañar con serenidad.')&&!a.includes('misma cuerda'),'Her new quote');
 assert((a.match(/<span>/g)||[]).length>=12,'At least 12 skills in Cómo trabajo');
 console.log('Hola, soy yo: leads to Sobre mí, new quote and more skills');}
{const fs=await import('node:fs');const u=fs.readFileSync(new URL('../universe.js',import.meta.url),'utf8');const a=u.slice(u.indexOf('function aboutMe'),u.indexOf('// Sandra\'s computer'));
 assert(a.includes('el estoicismo y el epicurismo')&&a.includes('solamente <em>estoiloca</em>')&&!a.includes('me sale más bien'),'Her philosophy sentence');
 console.log('Sobre mí: stoicism and epicureanism');}
{const fs=await import('node:fs');const h=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');const u=fs.readFileSync(new URL('../universe.js',import.meta.url),'utf8');
 assert(!h.includes('worldbar')&&!h.includes('CUENTA ALGO'),'The rincón cards are gone from the home page');
 const c=h.indexOf('id="consultoria"');assert(c>0&&c<h.indexOf('object-shortcuts'),'Hablemos/consultoría sits right under the room');
 assert((h.match(/class="pack"/g)||[]).length>=4,'At least four starter packages');
 assert(!/\$\('#gallery-card'\)\.onclick/.test(u),'No handler left for the removed card');
 console.log('Home: consultoría packages replace the rincón cards');}
{const fs=await import('node:fs');const h=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');const u=fs.readFileSync(new URL('../universe.js',import.meta.url),'utf8');
 const c=h.slice(h.indexOf('id="consultoria"'),h.indexOf('object-shortcuts'));
 assert((c.match(/https:\/\/wa\.me\/59162222423\?text=/g)||[]).length>=5,'The main button and every package open WhatsApp');
 assert(/wa\.me\/59162222423\?text=[^"]*Caf%C3%A9%20de%20diagn%C3%B3stico/.test(c),'Each package says which one in the WhatsApp message');
 assert(c.includes('mailto:sandra36235@gmail.com'),'Email stays as a second way');
 assert(u.includes('wa.me/59162222423'),'Sobre mí also offers WhatsApp');
 console.log('Consultoría: WhatsApp with a prefilled message per package');}
{const fs=await import('node:fs');const p=new URL('../caso-retail-andino.html',import.meta.url);
 assert(fs.existsSync(p),'The Retail Andino case page exists');const c=fs.readFileSync(p,'utf8');
 for(const pg of ['Resumen','P&amp;L','Tendencias','Pronóstico','Tiendas','Categorías','Clientes','Inventario'])assert(c.includes(pg),'Case lists the report page '+pg);
 assert(/<iframe[^>]+app\.powerbi\.com\/view\?r=eyJrIjoiYmNlNGQ0NTUt/.test(c),'Case embeds the live report');
 assert(c.includes('wa.me/59162222423'),'Case ends with a WhatsApp call to action');
 const h=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');assert(h.includes('href="caso-retail-andino.html"'),'Consultoría links to the case');
 const r=fs.readFileSync(new URL('../rincon.html',import.meta.url),'utf8');assert(r.includes('caso-retail-andino.html'),'The chess BI card links to the case');
 console.log('Caso Retail Andino: page, live report and links');}
