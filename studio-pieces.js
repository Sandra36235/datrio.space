// The study ("Lo que hago"): desk, dashboard, whiteboard, real diplomas and
// small personal details, in the same palette as the salon.
import * as T from './vendor/three.module.js';

const P={wine:'#7a1f36',deep:'#5e0a24',butter:'#efd88e',butterDeep:'#d9bd62',peri:'#8fa4d6',periLight:'#c9d4f0',rose:'#e8b9b5',cream:'#f6eedc',ink:'#2f2a33',oak:'#c49663',oakLight:'#ddb58b',plum:'#5a2431'};
const cache=new Map();
function mat(color,rough=.6,metal=0){const k=color+rough+metal;if(!cache.has(k))cache.set(k,new T.MeshStandardMaterial({color,roughness:rough,metalness:metal}));return cache.get(k)}
function add(g,geo,m,x,y,z){const o=new T.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o}
const box=(g,w,h,d,m,x,y,z)=>add(g,new T.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(g,rt,rb,h,m,x,y,z,n=24)=>add(g,new T.CylinderGeometry(rt,rb,h,n),m,x,y,z);
const ball=(g,r,m,x,y,z)=>add(g,new T.SphereGeometry(r,20,14),m,x,y,z);
const grp=(g,x=0,y=0,z=0,ry=0)=>{const a=new T.Group();a.position.set(x,y,z);a.rotation.y=ry;g.add(a);return a};
function canvas(draw,w=512,h=512){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function picture(g,w,h,map,x,y,z,ry=0){const p=add(g,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.85}),x,y,z);p.rotation.y=ry;p.castShadow=false;return p}
const brass=new T.MeshStandardMaterial({color:'#c9a25e',metalness:.75,roughness:.3});
const velvet=()=>new T.MeshPhysicalMaterial({color:P.wine,roughness:.82,sheen:1,sheenColor:new T.Color('#c0486a'),sheenRoughness:.5});

/* -------------------------------------------------------------- titles */
// Sandra's real credentials (Universidad Privada Boliviana).
export const TITLES=[
 ['Licenciatura en','Ingeniería Industrial','y de Sistemas','2016 – 2020'],
 ['Master in Business Administration','Management','Analytics','2022 – 2024'],
 ['Diplomado en','Big Data &','Data Analytics','2021 – 2024'],
 ['Diplomado en','Sistemas de Información','Gerencial','2021 – 2022'],
 ['Diplomado en','Business Analytics','and Management','2021 – 2022']
];
const titleCache=[];
export function titleTexture(i){
 i%=TITLES.length;if(titleCache[i])return titleCache[i];
 const [kicker,l1,l2,years]=TITLES[i];
 return titleCache[i]=canvas((c,w,h)=>{
  c.fillStyle='#fffaf1';c.fillRect(0,0,w,h);
  c.strokeStyle='#7a1f36';c.lineWidth=6;c.strokeRect(16,16,w-32,h-32);
  c.strokeStyle='#d6b25e';c.lineWidth=2;c.strokeRect(30,30,w-60,h-60);
  c.textAlign='center';c.fillStyle='#7a6670';c.font='600 17px Georgia';c.fillText('UNIVERSIDAD PRIVADA BOLIVIANA',w/2,84);
  c.fillStyle='#d6b25e';c.fillRect(w/2-60,100,120,2);
  c.fillStyle='#5a4650';c.font='italic 22px Georgia';c.fillText(kicker,w/2,160);
  c.fillStyle='#3b2430';c.font='bold 34px Georgia';c.fillText(l1,w/2,214);c.fillText(l2,w/2,256);
  c.fillStyle='#7a6670';c.font='20px Georgia';c.fillText(years,w/2,306);
  c.strokeStyle='#bba79a';c.lineWidth=1.5;c.beginPath();c.moveTo(110,420);c.lineTo(w-110,420);c.stroke();
  // gold seal with burgundy ribbons
  c.fillStyle='#7a1f36';c.beginPath();c.moveTo(w/2-22,470);c.lineTo(w/2-36,540);c.lineTo(w/2-14,522);c.lineTo(w/2,544);c.lineTo(w/2+14,522);c.lineTo(w/2+36,540);c.lineTo(w/2+22,470);c.fill();
  c.fillStyle='#d6b25e';c.beginPath();for(let k=0;k<24;k++){const a=k/24*Math.PI*2,r=k%2?34:40;c.lineTo(w/2+Math.cos(a)*r,462+Math.sin(a)*r)}c.fill();
  c.fillStyle='#e8c870';c.beginPath();c.arc(w/2,462,24,0,7);c.fill();
 },512,620);
}
function titleFrame(g,i,x,y,z,w=.5){const h=w*620/512;box(g,w+.09,h+.09,.06,P.oak,x,y,z);box(g,w+.02,h+.02,.065,'#f3e7cf',x,y,z+.004);picture(g,w,h,titleTexture(i),x,y,z+.04)}

/* --------------------------------------------------------- floor & rug */
export function studioRug(g){
 const t=canvas((c,w,h)=>{c.fillStyle='#f3ead9';c.fillRect(0,0,w,h);
  const bands=[['#7891cc',0],['#b4c3ea',.18],['#7891cc',.36],['#e8c260',.62]];
  for(const [col,off] of bands){c.fillStyle=col;c.beginPath();c.moveTo(0,h*(.25+off));for(let x=0;x<=w;x+=8)c.lineTo(x,h*(.25+off)+Math.sin(x/w*Math.PI*2.2+off*6)*h*.07);for(let x=w;x>=0;x-=8)c.lineTo(x,h*(.25+off)+h*.09+Math.sin(x/w*Math.PI*2.2+off*6+.4)*h*.07);c.fill()}
  for(let k=0;k<2400;k++){c.fillStyle=`rgba(255,255,255,${Math.random()*.08})`;c.fillRect(Math.random()*w,Math.random()*h,2,2)}},512,512);
 const shape=new T.Shape();const rx=3.2,rz=2.25;for(let k=0;k<=72;k++){const a=k/72*Math.PI*2,r=1+.03*Math.sin(a*5);const px=Math.cos(a)*rx*r,pz=Math.sin(a)*rz*r;k?shape.lineTo(px,pz):shape.moveTo(px,pz)}
 const geo=new T.ShapeGeometry(shape,1);const pos=geo.attributes.position,uv=geo.attributes.uv;for(let k=0;k<pos.count;k++)uv.setXY(k,(pos.getX(k)+rx)/(2*rx),(pos.getY(k)+rz)/(2*rz));
 const rug=add(g,geo,new T.MeshStandardMaterial({map:t,roughness:1}),.5,.03,.75);rug.rotation.x=-Math.PI/2;rug.castShadow=false;
 const rim=add(g,new T.ShapeGeometry(shape,1),'#e8dcc4',.5,.025,.75);rim.rotation.x=-Math.PI/2;rim.scale.set(1.025,1.025,1);rim.castShadow=false;
}

/* ------------------------------------------------------------ dashboard */
function dashboardTexture(){return canvas((c,w,h)=>{
 c.fillStyle='#fbf7ef';c.fillRect(0,0,w,h);
 c.fillStyle='#7a1f36';c.fillRect(0,0,w,34);c.fillStyle='#fbf1e1';c.font='bold 17px Georgia';c.fillText('datrio · tablero',16,23);
 c.fillStyle='#efe6d6';c.fillRect(0,34,58,h);for(let k=0;k<5;k++){c.fillStyle=k?'#c9b9a8':'#7a1f36';c.fillRect(18,58+k*40,22,22)}
 const kpi=(x,col)=>{c.fillStyle='#fff';c.fillRect(x,50,128,70);c.fillStyle=col;c.fillRect(x,50,6,70);c.fillStyle='#d8cfc3';c.fillRect(x+18,64,60,8);c.fillStyle='#3b2430';c.fillRect(x+18,84,84,20)};
 kpi(74,'#7a1f36');kpi(214,'#8fa4d6');kpi(354,'#d9bd62');
 c.fillStyle='#fff';c.fillRect(74,136,268,170);
 for(let k=0;k<7;k++){c.fillStyle=k%2?'#8fa4d6':'#7a1f36';const bh=40+((k*37)%90);c.fillRect(92+k*35,286-bh,22,bh)}
 c.fillStyle='#fff';c.fillRect(354,136,128,170);
 const seg=[['#7a1f36',.42],['#efd88e',.28],['#8fa4d6',.3]];let a0=-Math.PI/2;for(const [col,f] of seg){c.fillStyle=col;c.beginPath();c.moveTo(418,214);c.arc(418,214,48,a0,a0+f*Math.PI*2);c.fill();a0+=f*Math.PI*2}
 c.fillStyle='#fff';c.beginPath();c.arc(418,214,26,0,7);c.fill();
 c.fillStyle='#fff';c.fillRect(74,320,408,170);c.strokeStyle='#7a1f36';c.lineWidth=4;c.beginPath();
 [[90,460],[150,430],[210,445],[270,395],[330,405],[390,360],[460,345]].forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
 c.strokeStyle='#8fa4d6';c.setLineDash([8,6]);c.beginPath();[[90,470],[150,455],[210,450],[270,430],[330,420],[390,400],[460,390]].forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.setLineDash([]);
},512,512)}

/* ----------------------------------------------------------------- desk */
export function studioDesk(g){
 const d=grp(g,0,0,0);d.name='study-desk';
 // Oak top on burgundy hairpin legs, with a fluted butter drawer unit.
 box(d,4.6,.1,1.7,P.oakLight,.6,1.3,.15);box(d,4.64,.035,1.74,P.oak,.6,1.24,.15);
 const legM=mat(P.deep,.4,.3);
 for(const x of [-1.55,2.75])for(const z of [-.55,.85]){for(const s of [-1,1]){const leg=cyl(d,.018,.018,1.26,legM,x+s*.06,.63,z,8);leg.rotation.z=s*.05}}
 const drawer=grp(d,-1.05,0,.15);box(drawer,.9,1.05,1.4,P.butter,0,.62,0);
 for(let k=0;k<9;k++)cyl(drawer,.026,.026,.98,P.butterDeep,-.38+k*.095,.62,.71,8);
 for(const y of [.95,.62,.29])box(drawer,.18,.035,.04,brass,0,y,.73);
 // Wide monitor with a datrio dashboard, on a slim brass arm.
 const mon=grp(d,1.3,0,-.45);mon.name='study-monitor';box(mon,2.3,1.36,.08,P.ink,0,2.28,0);
 const scr=add(mon,new T.PlaneGeometry(2.16,1.22),new T.MeshBasicMaterial({map:osTexture()}),0,2.28,.045);scr.castShadow=false;scr.name='os-screen';
 cyl(mon,.03,.03,.32,brass,0,1.5,-.06,10);box(mon,.5,.03,.32,brass,0,1.37,-.02);
 // Keyboard and mouse.
 const kb=grp(d,1.3,1.37,.5);kb.name='study-keyboard';box(kb,.95,.03,.3,'#efe7da',0,0,0);for(let k=0;k<4;k++)box(kb,.85,.008,.04,'#d8cfc0',0,.018,-.11+k*.07);
 ball(d,.055,'#efe7da',1.98,1.38,.55).scale.set(1,.5,1.4);
 // Open notebook with sticky notes and a pen.
 const nb=grp(d,.45,1.36,.62,-.18);box(nb,.32,.012,.44,'#fffaf1',-.165,0,0);box(nb,.32,.012,.44,'#fffaf1',.165,0,0);box(nb,.02,.016,.44,P.wine,0,0,0);
 for(let k=0;k<6;k++)box(nb,.24,.003,.008,'#c9bfb3',-.165,.008,-.15+k*.06);
 const pen=cyl(d,.01,.01,.26,P.wine,.75,1.375,.55,8);pen.rotation.z=Math.PI/2;pen.rotation.y=.4;
 for(const [x,z,col,r] of [[2.15,-.05,P.butter,.2],[2.35,.0,P.rose,-.15],[2.2,.18,P.periLight,.1],[-.75,.75,P.butter,-.2]]){const s=box(d,.2,.006,.2,col,x,1.36,z);s.rotation.y=r}
 // Butter dome desk lamp on a brass arm.
 const lamp=grp(d,-.95,1.35,-.35);cyl(lamp,.14,.16,.04,P.ink,0,.02,0);
 const arm1=cyl(lamp,.014,.014,.7,brass,.12,.36,0,8);arm1.rotation.z=-.35;const arm2=cyl(lamp,.014,.014,.55,brass,.36,.78,.05,8);arm2.rotation.z=.9;
 const shade=add(lamp,new T.SphereGeometry(.2,24,12,0,Math.PI*2,0,Math.PI/2),new T.MeshStandardMaterial({color:P.butter,roughness:.5,side:T.DoubleSide}),.58,.72,.08);shade.rotation.z=-.5;
 ball(lamp,.07,new T.MeshBasicMaterial({color:'#fff1c4'}),.62,.66,.08);
 // Mug (the room-life steam sits above it) and a pencil cup.
 cyl(d,.1,.085,.19,P.wine,2.35,1.45,.65);cyl(d,.082,.082,.007,'#473222',2.35,1.545,.65);
 const handle=add(d,new T.TorusGeometry(.055,.016,6,14),P.wine,2.45,1.46,.65);handle.rotation.y=Math.PI/2;
 cyl(d,.06,.055,.16,P.peri,-.7,1.43,-.45);for(let k=0;k<4;k++){const pc=cyl(d,.008,.008,.22,[P.butter,P.wine,P.rose,P.ink][k],-.7+Math.cos(k*1.6)*.025,1.56,-.45+Math.sin(k*1.6)*.025,6);pc.rotation.z=(k-1.5)*.08}
 // Little framed photo of Puyol on the desk.
 const pf=grp(d,2.05,1.36,-.5,-.35);box(pf,.26,.32,.03,P.oak,0,.16,0);const pp=box(pf,.21,.27,.005,'#fff',0,.16,.018);puyolPhoto(pp,'art/puyol/puyol-1.webp');
 const prop=box(pf,.03,.3,.02,P.oak,0,.15,-.07);prop.rotation.x=.4;
}
function puyolPhoto(mesh,src){if(typeof window==='undefined')return;new T.TextureLoader().load(new URL('./'+src,import.meta.url).href,t=>{t.colorSpace=T.SRGBColorSpace;mesh.material=new T.MeshStandardMaterial({map:t,roughness:.6})})}

/* ---------------------------------------------------------------- chair */
// low: a lower seat and shorter back, sized for Sandra (thighs under the desk, back and hair visible).
export function studioChair(g,x=-.3,z=-1.4,ry=0,low=false){
 const ch=grp(g,x,0,z,ry);ch.name='study-chair';const v=velvet(),dy=0;
 const seat=add(ch,new T.CapsuleGeometry(.36,.4,6,16),v,0,.76,0);seat.rotation.z=Math.PI/2;if(low)seat.scale.set(.5,1,1.05);
 const back=add(ch,new T.CapsuleGeometry(.34,.5,6,16),v,0,low?.98:1.32,-.38);back.scale.set(1,low?.5:1,.42);
 for(const s of [-1,1]){box(ch,.06,.04,.42,P.ink,s*.46,.98+dy,-.02);box(ch,.04,.2,.04,P.ink,s*.46,.86+dy,-.12)}
 cyl(ch,.05,.05,.5+dy,'#cfc8c0',0,.42+dy/2,0,12);cyl(ch,.09,.09,.08,P.ink,0,.64+dy,0,12);
 for(let k=0;k<5;k++){const a=k/5*Math.PI*2;const leg=box(ch,.06,.05,.5,P.ink,Math.sin(a)*.24,.14,Math.cos(a)*.24);leg.rotation.y=a;ball(ch,.055,P.ink,Math.sin(a)*.48,.06,Math.cos(a)*.48)}
}

/* ----------------------------------------------------------- whiteboard */
// The whiteboard is about Sandra: her photo taped on the left, her "datos → decisiones" sketch on the right.
// To change the photo, replace art/sandra-foto.webp (portrait, about 4:5).
function drawBoard(c,w,h,photo){
 c.fillStyle='#fdfcf8';c.fillRect(0,0,w,h);
 // Polaroid with her photo, slightly tilted, two strips of tape.
 c.save();c.translate(200,250);c.rotate(-.05);
 c.fillStyle='rgba(59,36,48,.18)';c.fillRect(-112,-148,232,306);
 c.fillStyle='#fffdf7';c.fillRect(-118,-154,232,306);
 if(photo){const pw=204,ph=232,r=Math.max(pw/photo.width,ph/photo.height),sw=pw/r,sh=ph/r;c.drawImage(photo,(photo.width-sw)/2,(photo.height-sh)/2,sw,sh,-104,-140,pw,ph)}
 else{c.fillStyle='#e8b9b5';c.fillRect(-104,-140,204,232)}
 c.fillStyle='#7a1f36';c.font='italic 26px Georgia';c.textAlign='center';c.fillText('¡hola! soy Sandra',-2,130);
 c.globalAlpha=.75;c.fillStyle='#efd88e';c.save();c.translate(-80,-150);c.rotate(-.5);c.fillRect(-34,-11,68,22);c.restore();c.save();c.translate(80,-150);c.rotate(.45);c.fillRect(-34,-11,68,22);c.restore();c.globalAlpha=1;
 c.restore();
 // Her flow: datos → preguntas → decisiones, stacked on the right.
 c.strokeStyle='#7a1f36';c.lineWidth=4;c.lineJoin='round';c.textAlign='center';
 const node=(x,y,t)=>{c.strokeRect(x,y,170,50);c.fillStyle='#7a1f36';c.font='italic 24px Georgia';c.fillText(t,x+85,y+33)};
 const arrow=(x,y1,y2)=>{c.beginPath();c.moveTo(x,y1);c.lineTo(x,y2);c.moveTo(x,y2);c.lineTo(x-9,y2-12);c.moveTo(x,y2);c.lineTo(x+9,y2-12);c.stroke()};
 node(470,50,'datos');arrow(555,104,146);node(470,150,'preguntas');arrow(555,204,246);node(470,250,'decisiones');
 c.fillStyle='#3b2430';c.font='bold 21px Georgia';c.textAlign='left';c.fillText('sobre mí →',460,360);
 c.fillStyle='#7a6670';c.font='italic 20px Georgia';c.fillText('datos · docencia · café',460,392);
 for(const [x,y,col,r] of [[690,440,'#efd88e',-.08],[748,462,'#e8b9b5',.06],[700,470,'#c9d4f0',.1]]){c.save();c.translate(x,y);c.rotate(r);c.fillStyle=col;c.fillRect(-26,-24,52,48);c.restore()}
}
function boardTexture(){const t=canvas((c,w,h)=>drawBoard(c,w,h,null),808,512);if(typeof Image==='undefined')return t;const img=new Image();img.onload=()=>{drawBoard(t.image.getContext('2d'),808,512,img);t.needsUpdate=true};img.src='art/sandra-foto.webp?v=1';return t}
export function studioWhiteboard(g){
 const wb=grp(g,2.7,0,-4.0);wb.name='study-whiteboard';
 box(wb,3.0,1.95,.06,P.oak,0,2.55,0);picture(wb,2.86,1.81,boardTexture(),0,2.55,.04);
 box(wb,2.9,.05,.16,P.oak,0,1.56,.08);
 for(let k=0;k<4;k++){const mk=cyl(wb,.018,.018,.16,[P.wine,P.peri,P.butterDeep,P.ink][k],-.5+k*.22,1.6,.1,8);mk.rotation.z=Math.PI/2}
 box(wb,.12,.08,.06,'#e6dccd',.7,1.61,.1);
}

/* -------------------------------------------------------- diploma wall */
export function diplomaWall(g){
 const wall=grp(g,0,0,-4.02);wall.name='study-diplomas';
 [-1.8,-1.2,-.6,0,.6].forEach((x,i)=>titleFrame(wall,i,x,i%2?3.0:3.12,0,.5));
 box(wall,2.9,.04,.08,brass,-.6,3.62,.08);
}

/* ------------------------------------------------------------ corkboard */
export function corkboard(g){
 const cb=grp(g,-5.0,0,-2.0,Math.PI/2);cb.name='study-corkboard';
 const cork=canvas((c,w,h)=>{c.fillStyle='#c9a07a';c.fillRect(0,0,w,h);for(let k=0;k<5000;k++){c.fillStyle=Math.random()<.5?'#b88d66':'#d8b58e';c.fillRect(Math.random()*w,Math.random()*h,2,2)}
  for(const [x,y,col,r,lines] of [[60,60,'#efd88e',-.06,3],[250,50,'#e8b9b5',.05,2],[330,250,'#c9d4f0',-.04,3],[70,280,'#fffaf1',.03,4]]){c.save();c.translate(x,y);c.rotate(r);c.fillStyle=col;c.fillRect(0,0,150,130);c.fillStyle='#7a6670';for(let k=0;k<lines;k++)c.fillRect(16,30+k*24,110-k*14,5);c.fillStyle='#7a1f36';c.beginPath();c.arc(75,10,8,0,7);c.fill();c.restore()}
 },512,420);
 box(cb,1.7,1.25,.05,P.oak,0,2.45,0);picture(cb,1.6,1.15,cork,0,2.45,.03);
 const ph=box(cb,.34,.42,.008,'#fff',.42,2.62,.035);ph.rotation.z=.08;puyolPhoto(ph,'art/puyol/puyol-5.webp');
 ball(cb,.025,P.wine,.42,2.85,.05);
}

/* ---------------------------------------------------------------- cart */
export function rollingCart(g){
 const cart=grp(g,-3.75,0,1.65,.3);cart.name='study-cart';const m=mat(P.butter,.45,.1);
 for(const y of [.25,.62,.99]){box(cart,.82,.04,.56,m,0,y,0);box(cart,.82,.12,.03,m,0,y+.06,.27);box(cart,.82,.12,.03,m,0,y+.06,-.27);box(cart,.03,.12,.56,m,.4,y+.06,0);box(cart,.03,.12,.56,m,-.4,y+.06,0)}
 for(const x of [-.39,.39])for(const z of [-.26,.26]){cyl(cart,.016,.016,.95,m,x,.6,z,8);ball(cart,.045,P.ink,x,.06,z)}
 for(let k=0;k<4;k++){const b=box(cart,.06,.28,.22,[P.wine,P.peri,P.rose,P.oak][k],-.25+k*.08,.4,0);b.rotation.z=k===3?.3:0}
 cyl(cart,.12,.1,.18,P.cream,.18,1.1,0);for(let k=0;k<6;k++){const lf=ball(cart,.07,'#6d964e',.18+Math.cos(k)*.07,1.27+(k%3)*.04,Math.sin(k)*.07);lf.scale.set(.7,1.2,.7)}
 box(cart,.5,.05,.36,P.cream,.05,.68,0);box(cart,.46,.05,.34,P.peri,.05,.73,0);
}

/* ----------------------------------------------------------- Puyol's bed */
export function studyBed(g){
 const bed=grp(g,3.35,0,2.55);bed.name='study-bed';
 cyl(bed,.55,.57,.12,'#5e1624',0,.07,0,40);
 const ring=add(bed,new T.TorusGeometry(.48,.16,16,40),new T.MeshPhysicalMaterial({color:'#7a1f36',roughness:.85,sheen:1,sheenColor:new T.Color('#c0486a')}),0,.2,0);ring.rotation.x=Math.PI/2;
 cyl(bed,.42,.42,.08,'#e8b9b5',0,.17,0,32);
}

/* ------------------------------------------------- pouf and floor lamp */
export function studyCorner(g){
 const pouf=grp(g,-2.55,0,3.0);pouf.name='study-pouf';
 const p=add(pouf,new T.SphereGeometry(.42,32,20),velvet(),0,.3,0);p.scale.set(1,.62,1);
 const top=add(pouf,new T.TorusGeometry(.2,.035,8,24),mat(P.deep),0,.53,0);top.rotation.x=Math.PI/2;
 const fl=grp(g,4.55,0,-1.6);fl.name='study-floor-lamp';
 cyl(fl,.2,.24,.05,P.ink,0,.03,0);cyl(fl,.018,.018,2.1,brass,0,1.08,0,10);
 const sh=cyl(fl,.22,.36,.42,new T.MeshStandardMaterial({color:P.butter,roughness:.7,side:T.DoubleSide}),0,2.2,0,28);sh.material.transparent=false;
 ball(fl,.07,new T.MeshBasicMaterial({color:'#fff1c4'}),0,2.08,0);
 const glow=new T.PointLight('#ffdca0',.8,4,2);glow.position.set(0,2.0,0);fl.add(glow);
}

/* ------------------------------------------------- Datrio OS on screen */
export const OS_FOLDERS=['Tableros','Proyectos','Ideas ML','Fotos','Cursos','Libros'];
// The monitor shows the same desktop that opens in HTML: meadow, folders, notes, taskbar.
function osTexture(){return canvas((c,w,h)=>{
 const rr=(x,y,ww,hh,r)=>{c.beginPath();c.roundRect?c.roundRect(x,y,ww,hh,r):c.rect(x,y,ww,hh)};
 let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3f7fd9');g.addColorStop(.6,'#8fb9ec');g.addColorStop(1,'#d6e7f7');c.fillStyle=g;c.fillRect(0,0,w,h);
 c.fillStyle='rgba(255,255,255,.85)';[[190,90,90,24],[240,72,60,28],[640,60,120,22],[700,44,70,26]].forEach(([x,y,a,b])=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()});
 g=c.createLinearGradient(0,280,0,h);g.addColorStop(0,'#86cc4e');g.addColorStop(1,'#2f7d22');c.fillStyle=g;
 c.beginPath();c.moveTo(0,400);c.bezierCurveTo(200,280,450,270,640,340);c.bezierCurveTo(800,400,920,420,w,380);c.lineTo(w,h);c.lineTo(0,h);c.fill();
 c.globalAlpha=.3;c.fillStyle='#fff';c.font='italic 700 96px Georgia';c.textAlign='right';c.fillText('datrio',w-40,150);c.globalAlpha=1;
 // Same hand-drawn icons as Datrio OS, simplified: dashboard, rocket, crystal ball, polaroids, cap, books, CV, bin.
 const lab=['#FFEDAD','#C8D9EC','#e8b9b5'];
 const draw={
  Tableros(x,y){c.fillStyle='#FFF8EE';rr(x+16,y+6,72,58,9);c.fill();c.stroke();c.fillStyle='#8E1825';c.fillRect(x+18,y+8,68,12);[['#C8D9EC',16],['#FFEDAD',26],['#8E1825',36]].forEach(([col,hh],k)=>{c.fillStyle=col;c.fillRect(x+28+k*18,y+56-hh,12,hh);c.strokeRect(x+28+k*18,y+56-hh,12,hh)})},
  Proyectos(x,y){c.save();c.translate(x+52,y+36);c.rotate(.6);c.fillStyle='#FFEDAD';c.beginPath();c.moveTo(-8,26);c.lineTo(0,40);c.lineTo(8,26);c.fill();c.stroke();c.fillStyle='#FFF8EE';c.beginPath();c.ellipse(0,0,13,30,0,0,7);c.fill();c.stroke();c.fillStyle='#8E1825';c.beginPath();c.ellipse(0,-20,9,10,0,Math.PI,0);c.fill();c.fillStyle='#C8D9EC';c.beginPath();c.arc(0,2,6,0,7);c.fill();c.stroke();c.restore()},
  'Ideas ML'(x,y){c.fillStyle='#8E1825';c.beginPath();c.moveTo(x+32,y+56);c.lineTo(x+72,y+56);c.lineTo(x+78,y+70);c.lineTo(x+26,y+70);c.closePath();c.fill();c.stroke();c.fillStyle='#C8D9EC';c.beginPath();c.arc(x+52,y+32,25,0,7);c.fill();c.stroke();c.fillStyle='#FFEDAD';c.beginPath();c.arc(x+58,y+34,6,0,7);c.fill()},
  Fotos(x,y){c.save();c.translate(x+44,y+36);c.rotate(-.18);c.fillStyle='#e8b9b5';c.fillRect(-24,-26,44,52);c.strokeRect(-24,-26,44,52);c.restore();c.save();c.translate(x+60,y+36);c.rotate(.14);c.fillStyle='#FFF8EE';c.fillRect(-24,-28,48,58);c.strokeRect(-24,-28,48,58);c.fillStyle='#C8D9EC';c.fillRect(-18,-22,36,30);c.fillStyle='#6dbb45';c.fillRect(-18,0,36,8);c.restore()},
  Cursos(x,y){c.fillStyle='#6e1020';rr(x+30,y+34,44,22,10);c.fill();c.stroke();c.fillStyle='#8E1825';c.beginPath();c.moveTo(x+52,y+8);c.lineTo(x+92,y+28);c.lineTo(x+52,y+46);c.lineTo(x+12,y+28);c.closePath();c.fill();c.stroke();c.fillStyle='#FFEDAD';c.fillRect(x+76,y+32,6,26)},
  Libros(x,y){[['#FFEDAD',8],['#C8D9EC',26],['#8E1825',44]].forEach(([col,yy],k)=>{c.fillStyle=col;rr(x+14+(k===0?6:0),y+yy+6,70,17,4);c.fill();c.stroke()})},
  cv(x,y){c.fillStyle='#FFF8EE';c.beginPath();c.moveTo(x+28,y+4);c.lineTo(x+66,y+4);c.lineTo(x+80,y+18);c.lineTo(x+80,y+70);c.lineTo(x+28,y+70);c.closePath();c.fill();c.stroke();c.fillStyle='#8E1825';c.font='800 18px Segoe UI, Arial';c.textAlign='left';c.fillText('CV',x+36,y+32);c.fillStyle='#FFEDAD';c.beginPath();c.arc(x+76,y+62,10,0,7);c.fill();c.stroke()},
  trash(x,y){c.fillStyle='#C8D9EC';c.beginPath();c.moveTo(x+28,y+26);c.lineTo(x+78,y+26);c.lineTo(x+72,y+70);c.lineTo(x+34,y+70);c.closePath();c.fill();c.stroke();c.fillStyle='#8E1825';c.beginPath();c.ellipse(x+40,y+16,18,8,-.3,0,7);c.fill();c.stroke();c.fillStyle='#FFEDAD';c.beginPath();c.ellipse(x+40,y+13,18,8,-.3,0,7);c.fill();c.stroke()}};
 [...['Tableros','Proyectos','Ideas ML','Fotos','Cursos','Libros'],'cv','trash'].forEach((name,i)=>{const x=34+Math.floor(i/4)*124,y=16+(i%4)*120;
  c.lineWidth=4;c.strokeStyle='#3D2722';draw[name](x,y);
  const label=name==='cv'?'Mi CV.pdf':name==='trash'?'Papelera':name;
  c.font='700 17px Segoe UI, Arial';const tw=(c.measureText?.(label)?.width||label.length*9)+20;c.fillStyle=lab[i%3];rr(x+52-tw/2,y+80,tw,26,13);c.fill();c.lineWidth=3;c.stroke();
  c.fillStyle='#3D2722';c.textAlign='center';c.fillText(label,x+52,y+99)});
 [[w-260,40,'#FFEDAD',-.05],[w-450,90,'#C8D9EC',.04],[w-270,230,'#e8b9b5',-.03]].forEach(([x,y,col,r])=>{c.save();c.translate(x,y);c.rotate(r);
  c.fillStyle='#3D2722';c.fillRect(7,7,180,120);c.fillStyle=col;c.fillRect(0,0,180,120);c.lineWidth=4;c.strokeRect(0,0,180,120);
  c.fillStyle='rgba(61,39,34,.55)';for(let k=0;k<4;k++)c.fillRect(18,26+k*22,k===3?90:144,8);c.restore()});
 c.fillStyle='#3D2722';c.fillRect(0,h-56,w,56);c.fillStyle='#FFEDAD';c.fillRect(0,h-56,w,4);
 c.fillStyle='#8E1825';rr(12,h-46,150,38,19);c.fill();c.strokeStyle='#FFEDAD';c.lineWidth=3;c.stroke();
 c.fillStyle='#FFEDAD';c.font='italic 700 24px Georgia';c.textAlign='left';c.fillText('datrio ✦',32,h-19);
 c.textAlign='right';c.font='600 18px Segoe UI, Arial';c.fillText('09:41',w-20,h-21);
},1024,580)}

/* --------------------------------------------- Sandra, seen from behind */
// Seated at the desk, facing the monitor (−z): the camera sees her back and long hair.
// Proportions follow a real seated person at the desk's scale (1 m ≈ 1.8 units):
// seat 0.96, knees ~1.0 above the floor, shoulders 1.92, head centre 2.24.
export function sandraBack(g,x=1.3,z=1.2){
 const s=grp(g,x,0,z);s.name='sandra-back';
 const blouse=new T.MeshPhysicalMaterial({color:'#fbf3e6',roughness:.72,sheen:.6,sheenColor:new T.Color('#ffffff')});
 const skin=mat('#e9b896',.6),jeans=mat('#46557a',.8),shoeM=mat('#f6f0e6',.6),soleM=mat('#8E1825',.6);
 const V=a=>new T.Vector3(...a);
 // A tapered limb from A to B with rounded joints at both ends.
 const seg=(parent,a,b,r1,r2,m,name)=>{const A=V(a),B=V(b),len=A.distanceTo(B);const o=add(parent,new T.CylinderGeometry(r2,r1,len,18,1),m,0,0,0);
  o.position.copy(A).lerp(B,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize());if(name)o.name=name;
  add(parent,new T.SphereGeometry(r1,16,12),m,...a);add(parent,new T.SphereGeometry(r2,16,12),m,...b);return o};
 // Pelvis resting on the cushion.
 const pelvis=add(s,new T.SphereGeometry(1,28,18),jeans,0,1.05,.04);pelvis.scale.set(.25,.14,.21);
 // Legs: thighs forward under the desk, shins down to the floor, sneakers flat on it.
 for(const [side,sx] of [['l',-1],['r',1]]){const leg=grp(s,0,0,0);leg.name='sandra-leg-'+side;
  const hip=[sx*.12,1.04,0],knee=[sx*.13,1.03,-.72],ankle=[sx*.14,.12,-.66];
  seg(leg,hip,knee,.1,.085,jeans,'sandra-thigh-'+side);seg(leg,knee,ankle,.08,.055,jeans);
  const shoe=add(leg,new T.CapsuleGeometry(.055,.16,6,12),shoeM,sx*.145,.06,-.76);shoe.rotation.x=Math.PI/2;shoe.scale.set(1.15,1,1);
  const sole=box(leg,.13,.025,.3,soleM,sx*.145,.0125,-.76);sole.castShadow=false}
 // Torso: a lathe profile (waist, bust, shoulders), slightly flattened front to back.
 const prof=[[.19,0],[.175,.15],[.2,.4],[.215,.55],[.205,.7],[.17,.8],[.09,.85],[.001,.87]].map(([r,y])=>new T.Vector2(r,y));
 const torso=add(s,new T.LatheGeometry(prof,32),blouse,0,1.08,.04);torso.scale.set(1.15,1,.68);
 for(const sx of [-1,1])add(s,new T.SphereGeometry(.085,16,12),blouse,sx*.23,1.89,.02);
 add(s,new T.CylinderGeometry(.052,.06,.18,16),skin,0,2.02,.02);
 const head=grp(s,0,2.24,0);add(head,new T.SphereGeometry(.2,28,20),skin,0,0,0).scale.set(.93,1.05,.98);
 // Arms: shoulder → elbow just past the desk edge → wrists and hands on the keyboard.
 for(const [side,sx] of [['l',-1],['r',1]]){const arm=grp(s,0,0,0);arm.name='sandra-arm-'+side;
  const sh=[sx*.24,1.9,-.02],el=[sx*.31,1.46,-.24],wr=[sx*.17,1.43,-.67];
  seg(arm,sh,el,.068,.056,blouse);seg(arm,el,wr,.054,.04,skin);
  const hand=add(arm,new T.SphereGeometry(.06,16,12),skin,sx*.155,1.415,-.75);hand.scale.set(.85,.45,1.3);hand.name='sandra-hand-'+side}
 // Hair: a rounded crown and a long wavy curtain with a U-shaped hem, strand texture and a cherry bow.
 const strands=canvas((c,w,h)=>{c.fillStyle='#4e2c20';c.fillRect(0,0,w,h);
  for(let i=0;i<90;i++){const xx=Math.random()*w,wd=3+Math.random()*7;c.strokeStyle=Math.random()<.55?'rgba(120,72,48,.35)':'rgba(40,20,14,.3)';c.lineWidth=wd;c.beginPath();c.moveTo(xx,0);
   for(let y=0;y<=h;y+=8)c.lineTo(xx+Math.sin(y*.03+i*.7)*10,y);c.stroke()}
  const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,220,180,0)');gr.addColorStop(.2,'rgba(255,220,180,.22)');gr.addColorStop(.32,'rgba(255,220,180,0)');gr.addColorStop(.6,'rgba(255,220,180,.1)');gr.addColorStop(.7,'rgba(255,220,180,0)');c.fillStyle=gr;c.fillRect(0,0,w,h)},256,256);
 if(strands&&strands.wrapS!==undefined){strands.wrapS=strands.wrapT=T.RepeatWrapping;strands.repeat?.set(2,1)}
 const hairM=new T.MeshStandardMaterial({color:'#ffffff',map:strands,roughness:.5,side:T.DoubleSide});
 const crown=add(head,new T.SphereGeometry(.228,32,22),hairM,0,.035,.028);crown.scale.set(1,1.04,1.05);
 const top=2.27,bot=1.5,H=top-bot,cur=new T.CylinderGeometry(.225,.32,H,48,20,true,-1.95,3.9),pos=cur.attributes.position,v=new T.Vector3();
 for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i);const t=(H/2-v.y)/H,th=Math.atan2(v.x,v.z);
  let r=Math.hypot(v.x,v.z)+Math.sin(t*8.5+th*1.5)*.024*t+Math.sin(th*9)*.005;
  if(t>.82)r-=(t-.82)/.18*.05;
  const drop=t*t*.14*Math.cos(th*.8);pos.setXYZ(i,Math.sin(th)*r,v.y-drop,Math.cos(th)*r)}
 cur.computeVertexNormals();const curtain=add(s,cur,hairM,0,(top+bot)/2,.03);curtain.scale.z=.82;
 const bowM=mat('#8E1825',.45),bow=grp(head,0,.1,.235);
 for(const sx of [-1,1]){const w=add(bow,new T.SphereGeometry(.062,16,12),bowM,sx*.062,0,0);w.scale.set(1.25,.8,.45);w.rotation.z=sx*.25}
 add(bow,new T.SphereGeometry(.03,12,10),bowM,0,0,.01);
 s.userData.head=head;return s}
