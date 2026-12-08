// «Lo que hago»: a close-up worktable full of brick-built ideas, with Sandra as a
// big minifig building the next one. Everything is made from primitives; studs are
// instanced per colour so the whole table stays light on phones.
import * as T from './vendor/three.module.js';
import {createPoodle3D} from './poodle3d.js?v=pastel-21';

export const LEGO_KEYS=['dashboards','routes','pricing','etl','robot','forecast','teaching','trackmiau','eusebios','idea'];
const U=.16,PH=.064,BH=PH*3;
const K={cherry:'#8E1825',red:'#C23A3A',columbia:'#C8D9EC',blue:'#5B86C5',butter:'#FFEDAD',yellow:'#F2C94C',chocolate:'#3D2722',paper:'#FFF8EE',white:'#FBFAF6',green:'#6FAE5B',grass:'#9CCB7E',gray:'#A9ABAE',dark:'#4A4D52',orange:'#E58A3A',skin:'#F2C9A0',hair:'#4A2A20',oak:'#C49663',pink:'#F2A7B5',card:'#C99A64'};
const mats=new Map();
const plastic=c=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.32,metalness:0}));return mats.get(c)};
const unitBox=new T.BoxGeometry(1,1,1),studGeo=new T.CylinderGeometry(.048,.048,.034,12),roundGeo=new T.CylinderGeometry(.5,.5,1,20);
function mesh(g,geo,m,x=0,y=0,z=0){const o=new T.Mesh(geo,typeof m==='string'?plastic(m):m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;g.add(o);return o}
const block=(g,w,h,d,c,x,y,z)=>{const o=mesh(g,unitBox,c,x,y,z);o.scale.set(w,h,d);return o};
function label(text,bg,fg,w=256,h=128,font='700 64px Segoe UI, Arial'){
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
 if(x&&x.fillRect){x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.font=font;x.textAlign='center';x.textBaseline='middle';String(text).split('\n').forEach((l,i,a)=>x.fillText(l,w/2,h/2+(i-(a.length-1)/2)*h/a.length*.9))}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,roughness:.5})}

// A kit builds bricks inside one group and adds their studs at the end as instanced meshes.
function kit(g){
 const studs=new Map();
 const k={
  // w,d in studs; h in plates (3 = one brick); x,z = centre; y = bottom. Returns the mesh.
  brick(w,d,h,c,x,y,z,o={}){const m=block(g,w*U-.004,h*PH,d*U-.004,c,x,y+h*PH/2,z);
   if(o.studs!==false){const list=studs.get(c)||[];for(let i=0;i<w;i++)for(let j=0;j<d;j++)list.push([x+(i-(w-1)/2)*U,y+h*PH+.017,z+(j-(d-1)/2)*U]);studs.set(c,list)}return m},
  round(r,h,c,x,y,z,stud=true){const m=mesh(g,roundGeo,c,x,y+h/2,z);m.scale.set(r*2,h,r*2);if(stud){const l=studs.get(c)||[];l.push([x,y+h+.017,z]);studs.set(c,l)}return m},
  finish(){const q=new T.Object3D();for(const [c,list] of studs){const im=new T.InstancedMesh(studGeo,plastic(c),list.length);list.forEach((p,i)=>{q.position.set(...p);q.updateMatrix();im.setMatrixAt(i,q.matrix)});im.castShadow=true;im.receiveShadow=true;g.add(im)}studs.clear()}
 };return k}
const sub=(g,x=0,y=0,z=0,ry=0)=>{const s=new T.Group();s.position.set(x,y,z);s.rotation.y=ry;g.add(s);return s};

// ---------- the builds ----------
function dashboards(g,life){const k=kit(g);k.brick(8,5,1,K.paper,0,0,0);
 const tile=block(g,1.05,.62,.04,K.chocolate,0,.55,-.33);block(g,.95,.52,.01,K.columbia,0,.55,-.305);for(let i=0;i<4;i++)block(g,.06,.1+i*.08,.012,i%2?K.cherry:K.yellow,-.3+i*.2,.36+(.1+i*.08)/2,-.298);
 k.brick(1,1,3,K.chocolate,0,PH,-.33,{studs:false});
 const bars=[[K.cherry,4],[K.blue,6],[K.yellow,5],[K.green,7]].map(([c,n],i)=>{const s=sub(g,-.42+i*.28,PH,.12),kk=kit(s),bricks=[];for(let b=0;b<n;b++)bricks.push(kk.brick(1,2,3,c,0,b*BH,0,{studs:false}));
  const cap=sub(s);mesh(cap,studGeo,c,0,.017,-U/2);mesh(cap,studGeo,c,0,.017,U/2);return{bricks,cap,n,phase:i*.7}});
 k.finish();life.push(t=>{for(const b of bars){const shown=Math.max(1,Math.round((.55+.45*Math.sin(t*.7+b.phase))*b.n));b.bricks.forEach((m,i)=>m.visible=i<shown);b.cap.position.y=shown*BH}});tile.name='dash-screen'}

function routes(g,life){const k=kit(g);k.brick(10,8,1,K.grass,0,0,0,{studs:false});
 const road=[[-.56,-.4],[.56,-.4],[.56,.4],[-.56,.4]];const R=K.dark;
 block(g,1.28,.012,.16,R,0,PH+.006,-.4);block(g,1.28,.012,.16,R,0,PH+.006,.4);block(g,.16,.012,.96,R,-.56,PH+.006,0);block(g,.16,.012,.96,R,.56,PH+.006,0);
 for(const [x,z] of [[-.25,-.05],[.3,.12]]){k.brick(2,2,1,K.paper,x,PH,z);k.brick(2,2,3,K.white,x,PH*2,z,{studs:false});k.brick(2,2,1,K.cherry,x,PH*2+BH,z)}
 for(const [x,z,c] of [[-.56,-.4,K.cherry],[.56,.4,K.yellow],[.56,-.4,K.blue]]){mesh(g,roundGeo,K.white,x,PH+.12,z).scale.set(.02,.24,.02);const p=mesh(g,new T.SphereGeometry(.06,12,10),c,x,PH+.27,z);p.name='pin'}
 const truck=sub(g,0,PH+.012,0),tk=kit(truck);tk.brick(2,1,3,K.cherry,.08,0,0);tk.brick(2,1,4,K.butter,-.16,0,0,{studs:false});block(truck,.06,.06,.17,K.columbia,.19,.13,0);
 for(const x of [-.17,.12])for(const z of [-.09,.09]){const w=mesh(truck,roundGeo,K.chocolate,x,.035,z);w.scale.set(.07,.03,.07);w.rotation.x=Math.PI/2}tk.finish();
 k.finish();const per=road.length;life.push(t=>{const f=(t*.18)%1*per,i=Math.floor(f),u=f-i,a=road[i],b=road[(i+1)%per];truck.position.x=a[0]+(b[0]-a[0])*u;truck.position.z=a[1]+(b[1]-a[1])*u;truck.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0])})}

function pricing(g,life){const k=kit(g);k.brick(3,6,1,K.chocolate,0,0,0,{studs:false});
 k.brick(3,2,6,K.cherry,0,PH,-.32);k.brick(3,2,4,K.cherry,0,PH,0);k.brick(3,2,2,K.cherry,0,PH,.32);k.brick(3,1,2,K.white,0,PH+PH*4,.04,{studs:false});
 for(let i=0;i<3;i++)block(g,.4,.02,.035,K.white,0,PH+PH*4+.13+0,.0-.08+i*.08).visible=true;
 const tag=sub(g,.42,.62,.3,-.3);const t=block(tag,.36,.22,.03,plastic(K.butter),0,0,0);const face=mesh(tag,new T.PlaneGeometry(.34,.2),label('-20%',K.butter,K.cherry),0,0,.017);face.castShadow=false;
 const cord=mesh(g,roundGeo,K.chocolate,.3,.55,.05);cord.scale.set(.012,.5,.012);cord.rotation.z=.9;
 k.finish();life.push(tt=>{tag.rotation.z=Math.sin(tt*1.6)*.12;tag.rotation.y=-.3+Math.sin(tt*.9)*.15});t.name='price-tag'}

function etl(g,life){const k=kit(g);
 for(const x of [-.8,.6])k.brick(1,2,6,K.dark,x,0,0,{studs:false});
 block(g,1.9,.06,.3,K.chocolate,0,PH*6+.03,0);for(let i=0;i<7;i++){const r=mesh(g,roundGeo,K.gray,-.85+i*.28,PH*6+.03,0);r.scale.set(.07,.31,.07);r.rotation.x=Math.PI/2}
 for(let i=0;i<5;i++)k.brick(1,2,3,[K.cherry,K.yellow,K.blue,K.green,K.orange][i],-1.25+(i%2)*.16,i>2?BH:0,-.15+Math.floor(i/2)*.17%0.34);
 for(let i=0;i<3;i++)k.round(.24,BH,K.columbia,1.32,i*BH,0,i===2);block(g,.5,.02,.5,K.blue,1.32,BH*3+.01,0).visible=false;
 const tag=mesh(g,new T.PlaneGeometry(.38,.14),label('SQL',K.columbia,K.chocolate,256,96,'800 60px Segoe UI'),1.32,BH*1.5,.245);tag.castShadow=false;
 const riders=[K.cherry,K.yellow,K.blue,K.green].map((c,i)=>{const s=sub(g,0,PH*6+.06,0),kk=kit(s);kk.brick(2,1,3,c,0,0,0);kk.finish();return{s,phase:i/4}});
 k.finish();life.push(t=>{for(const r of riders){const f=(t*.16+r.phase)%1;r.s.position.x=-.9+f*2.05;const drop=Math.max(0,(f-.86)/.14);r.s.position.y=PH*6+.06-drop*.05;r.s.scale.setScalar(1-drop*.9)}})}

function robot(g,life){const k=kit(g);k.brick(4,3,1,K.dark,0,0,0);
 for(const x of [-.1,.1])k.brick(1,1,6,K.gray,x,PH,0,{studs:false});
 k.brick(4,2,9,K.columbia,0,PH*7,0,{studs:false});const panel=block(g,.34,.2,.02,K.chocolate,0,PH*7+.32,.17);
 const lights=[K.cherry,K.yellow,K.green].map((c,i)=>{const m=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.4,roughness:.3});return mesh(g,new T.SphereGeometry(.03,10,8),m,-.09+i*.09,PH*7+.32,.185)});
 k.brick(3,2,6,K.gray,0,PH*16,0);const eye=new T.MeshStandardMaterial({color:'#1d1d1f',roughness:.2});for(const x of [-.1,.1])mesh(g,new T.SphereGeometry(.045,12,10),eye,x,PH*16+.2,.165);
 const ant=mesh(g,roundGeo,K.dark,0,PH*22+.12,0);ant.scale.set(.02,.22,.02);const bulb=mesh(g,new T.SphereGeometry(.05,12,10),new T.MeshStandardMaterial({color:K.butter,emissive:K.yellow,emissiveIntensity:.6}),0,PH*22+.26,0);
 const armL=sub(g,-.37,PH*15,0),armR=sub(g,.37,PH*15,0);for(const a of [armL,armR]){block(a,.12,.42,.12,K.gray,0,-.2,0);const h=mesh(a,new T.TorusGeometry(.06,.022,8,14,4.6),K.dark,0,-.44,0);h.rotation.y=Math.PI/2}
 k.finish();life.push(t=>{armR.rotation.z=2.3+Math.sin(t*4)*.35;armL.rotation.z=-.15+Math.sin(t*1.2)*.05;bulb.material.emissiveIntensity=.5+Math.abs(Math.sin(t*2))*.8;lights.forEach((m,i)=>m.material.emissiveIntensity=(Math.sin(t*3+i*2)>0)?1:.15)});panel.name='robot-panel'}

function forecast(g,life){const k=kit(g);k.brick(4,4,1,K.chocolate,0,0,0,{studs:false});k.round(.22,BH,K.cherry,0,PH,0,false);k.round(.16,PH,K.butter,0,PH+BH,0,false);
 const ball=mesh(g,new T.SphereGeometry(.34,28,20),new T.MeshPhysicalMaterial({color:K.columbia,transparent:true,opacity:.42,roughness:.05,clearcoat:1,depthWrite:false}),0,PH+BH+PH+.31,0);ball.castShadow=false;
 const arrow=sub(g,0,PH+BH+PH+.31,0);for(let i=0;i<4;i++)block(arrow,.07,.07,.07,K.cherry,-.16+i*.09,-.12+i*.07,0);const head=mesh(arrow,new T.ConeGeometry(.07,.13,4),K.cherry,.2,.17,0);head.rotation.z=-.9;
 const sparks=[0,1,2].map(i=>mesh(g,new T.OctahedronGeometry(.035),new T.MeshStandardMaterial({color:K.yellow,emissive:K.yellow,emissiveIntensity:.5}),0,.6,0));
 k.finish();life.push(t=>{arrow.rotation.y=Math.sin(t*.8)*.6;arrow.position.y=PH+BH+PH+.31+Math.sin(t*1.4)*.03;sparks.forEach((s,i)=>{const a=t*.9+i*2.1;s.position.set(Math.cos(a)*.45,.45+Math.sin(t*1.3+i)*.18,Math.sin(a)*.45);s.rotation.y=t*2})})}

function teaching(g,life){const k=kit(g);
 for(const x of [-.36,.36])k.brick(1,1,15,K.chocolate,x,0,-.1,{studs:false});
 block(g,.86,.58,.05,K.chocolate,0,.62,-.08);const board=mesh(g,new T.PlaneGeometry(.78,.5),label('datos → ideas\ny = f(x)','#2F4A3A','#FFF8EE',512,320,'600 64px Segoe UI'),0,.62,-.05);board.castShadow=false;
 k.brick(4,3,3,K.cherry,.05,0,.3);k.brick(4,3,3,K.blue,.0,BH,.3,{studs:false});
 const cap=sub(g,.02,BH*2,.3);block(cap,.38,.03,.38,K.chocolate,0,.15,0);mesh(cap,roundGeo,K.chocolate,0,.07,0).scale.set(.2,.14,.2);
 const tassel=sub(cap,.15,.16,.15);block(tassel,.02,.14,.02,K.yellow,0,-.07,0);
 k.finish();life.push(t=>{tassel.rotation.z=Math.sin(t*2)*.25;cap.rotation.y=Math.sin(t*.5)*.08})}

function trackmiau(g,life){const k=kit(g);
 k.brick(3,3,9,K.card,.25,0,-.05,{studs:false});block(g,.49,.025,.49,'#B88654',.25,PH*9+.012,-.05);
 const lab=mesh(g,new T.PlaneGeometry(.4,.16),label('TrackMiau',K.paper,K.cherry,384,128,'800 58px Segoe UI'),.25,.36,.196);lab.castShadow=false;
 const cat=sub(g,-.25,0,.1,.5),ck=kit(cat);ck.brick(2,3,6,K.orange,0,0,0,{studs:false});ck.brick(2,2,5,K.orange,0,PH*6,.08,{studs:false});
 for(const x of [-.08,.08]){const e=mesh(cat,new T.ConeGeometry(.055,.1,4),K.orange,x,PH*11+.05,.08);e.rotation.y=Math.PI/4}
 const eye=new T.MeshStandardMaterial({color:'#1d1d1f',roughness:.2});for(const x of [-.07,.07])mesh(cat,new T.SphereGeometry(.024,10,8),eye,x,PH*8.5,.245);mesh(cat,new T.SphereGeometry(.02,8,6),K.pink,0,PH*7.6,.25);
 const tail=sub(cat,0,PH*3,-.24);block(tail,.06,.36,.06,K.orange,0,.16,0);ck.finish();
 k.finish();life.push(t=>{tail.rotation.x=-.5+Math.sin(t*2.4)*.35;cat.rotation.y=.5+Math.sin(t*.6)*.1})}

function eusebios(g,life){const k=kit(g);k.brick(5,4,1,K.paper,0,0,0,{studs:false});
 for(const x of [-.28,.28])k.brick(1,3,12,K.cherry,x,PH,0,{studs:false});k.brick(5,1,12,K.cherry,0,PH,-.24,{studs:false});k.brick(4,3,3,K.cherry,0,PH,.04,{studs:false});
 block(g,.48,.03,.12,K.white,0,PH+BH+.015,.2);
 k.brick(6,5,2,K.butter,0,PH*13,0);
 const clock=sub(g,0,PH*15+.2,0);mesh(clock,roundGeo,K.chocolate,0,0,0).scale.set(.36,.06,.36);clock.children[0].rotation.x=Math.PI/2;const face=mesh(clock,new T.CircleGeometry(.15,24),K.paper,0,0,.032);face.castShadow=false;
 const hm=sub(clock,0,0,.036),mm=sub(clock,0,0,.04);block(hm,.022,.09,.01,K.chocolate,0,.04,0);block(mm,.016,.13,.01,K.cherry,0,.06,0);
 const ticket=mesh(g,new T.PlaneGeometry(.26,.13),label('#042 · SLA ✓',K.paper,K.chocolate,384,192,'700 52px Segoe UI'),0,PH+BH+.09,.28);ticket.rotation.x=-.5;
 k.finish();life.push(t=>{mm.rotation.z=-t*1.2;hm.rotation.z=-t*.1;ticket.position.y=PH+BH+.09+Math.max(0,Math.sin(t*.8))*.03})}

function idea(g,life){const k=kit(g);const cols=[K.cherry,K.yellow,K.blue,K.green,K.butter,K.orange];
 k.brick(2,4,3,K.blue,-.05,0,0);k.brick(2,2,3,K.yellow,-.05,BH,-.08);k.brick(1,2,3,K.cherry,.03,BH*2,-.08);
 const loose=[[.4,.25,.4],[.55,-.15,1.2],[-.45,.3,2.1],[-.55,-.25,.7],[.25,.42,2.7],[-.3,.5,1.6]];
 loose.forEach(([x,z,r],i)=>{const s=sub(g,x,0,z,r);const kk=kit(s);kk.brick(i%3?2:1,i%2?2:1,3,cols[i],0,0,0);kk.finish()});
 const lamp=sub(g,.48,0,-.28);mesh(lamp,roundGeo,K.gray,0,.06,0).scale.set(.1,.12,.1);
 const bulb=mesh(lamp,new T.SphereGeometry(.11,18,14),new T.MeshStandardMaterial({color:K.butter,emissive:K.yellow,emissiveIntensity:.8,roughness:.2}),0,.22,0);
 const held=sub(g,.03,BH*3+.35,-.08),hk=kit(held);hk.brick(1,2,3,K.green,0,0,0);hk.finish();
 k.finish();life.push(t=>{bulb.material.emissiveIntensity=.55+.45*Math.abs(Math.sin(t*1.7))+(Math.sin(t*9)>.97?.6:0);const f=(t*.25)%1,down=f<.5?f*2:1-(f-.5)*2;held.position.y=BH*3+.02+(1-down)*.32});
 g.userData.held=held}

// ---------- Sandra, a big minifig ----------
function sandra(g,life){
 const skin=plastic(K.skin),shirt=plastic(K.white),hair=plastic(K.hair);
 const chair=block(g,1.5,1.7,.12,K.cherry,0,.45,-.52);chair.name='chair-back';
 // Trapezoid torso, wider at the hips.
 const tg=unitBox.clone();const p=tg.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0)p.setX(i,p.getX(i)*.74);tg.computeVertexNormals();
 const torso=mesh(g,tg,shirt,0,.25,0);torso.scale.set(1.24,1.05,.56);
 block(g,.26,.16,.02,K.cherry,.24,.45,.285);block(g,.3,.05,.02,K.columbia,-.22,.5,.285);
 mesh(g,roundGeo,skin,0,.82,0).scale.set(.32,.1,.32);
 const head=sub(g,0,.87,0);mesh(head,roundGeo,skin,0,.32,0).scale.set(.66,.62,.66);mesh(head,roundGeo,skin,0,.68,0).scale.set(.34,.1,.34);
 const ink=plastic('#2A1A16');for(const x of [-.12,.12]){const e=mesh(head,new T.SphereGeometry(.035,10,8),ink,x,.4,.325);e.scale.z=.4}
 for(const x of [-.13,.13])block(head,.09,.018,.01,ink,x,.49,.32).rotation.z=x>0?-.2:.2;
 const smile=mesh(head,new T.TorusGeometry(.1,.016,6,16,Math.PI),ink,0,.25,.322);smile.rotation.z=Math.PI;
 for(const x of [-.2,.2]){const c=mesh(head,new T.CircleGeometry(.05,14),new T.MeshStandardMaterial({color:K.pink,transparent:true,opacity:.55}),x,.29,.334);c.castShadow=false}
 // Long brown hair: a cap, a side-parted fringe and a curtain down the back.
 const cap=mesh(head,new T.SphereGeometry(.37,24,14,0,Math.PI*2,0,Math.PI/2),hair,0,.5,0);cap.scale.set(1,.75,1);
 const fringe=mesh(head,new T.SphereGeometry(.37,20,10,-.2,Math.PI*1.1,Math.PI/2.6,.5),hair,0,.5,.01);fringe.rotation.y=-.2;
 const back=mesh(head,new T.CylinderGeometry(.38,.5,1.5,24,1,true,Math.PI*.55,Math.PI*.9),hair,0,-.18,-.02);back.material.side=T.DoubleSide;
 for(const x of [-.37,.37]){const lock=block(head,.13,1.35,.24,hair,x,-.12,.06);lock.rotation.z=x>0?-.07:.07;const tip=block(head,.16,.3,.22,hair,x*1.12,-.78,.1);tip.rotation.z=x>0?-.2:.2}
 // Arms reach forward over the table towards «la próxima idea».
 const arms=[-1,1].map(s=>{const a=sub(g,s*.55,.66,0);const up=block(a,.2,.62,.22,shirt,0,-.28,0);up.rotation.x=0;
  const fore=sub(a,0,-.55,0);block(fore,.18,.2,.5,shirt,0,0,.2);const hand=mesh(fore,new T.TorusGeometry(.09,.04,8,14,4.4),skin,0,0,.52);hand.rotation.y=Math.PI/2;hand.rotation.x=Math.PI/2;
  a.rotation.x=-.55;a.rotation.z=s*-.12;return a});
 life.push(t=>{head.rotation.y=Math.sin(t*.45)*.14;head.rotation.z=Math.sin(t*.3)*.04;const f=(t*.25)%1,down=f<.5?f*2:1-(f-.5)*2;arms.forEach((a,i)=>a.rotation.x=-.55-(1-down)*.18+(i?Math.sin(t*1.1)*.03:0))});
}

// ---------- room ----------
const FONT={D:['1110','1001','1001','1001','1001','1001','1110'],A:['0110','1001','1001','1111','1001','1001','1001'],T:['11111','00100','00100','00100','00100','00100','00100'],R:['1110','1001','1001','1110','1010','1001','1001'],I:['111','010','010','010','010','010','111'],O:['0110','1001','1001','1001','1001','1001','0110']};
function mosaic(g){const word='DATRIO',cols=[];for(const ch of word){FONT[ch][0].split('').forEach((_,x)=>cols.push(FONT[ch].map(r=>r[x]==='1')));cols.push(Array(7).fill(false))}cols.pop();
 const W=cols.length+4,H=11,px=U,base=block(g,W*px,H*px,.06,K.butter,0,0,0);base.name='mosaic';
 const on=[];cols.forEach((c,x)=>c.forEach((v,y)=>{if(v)on.push([(x+2-(W-1)/2)*px,((H-1)/2-2-y)*px])}));
 const q=new T.Object3D(),pix=new T.InstancedMesh(unitBox,plastic(K.cherry),on.length);on.forEach(([x,y],i)=>{q.position.set(x,y,.045);q.scale.set(px-.006,px-.006,.03);q.updateMatrix();pix.setMatrixAt(i,q.matrix)});g.add(pix);
 const st=new T.InstancedMesh(studGeo,plastic(K.butter),W*H);let n=0;q.scale.set(1,1,1);q.rotation.set(Math.PI/2,0,0);for(let x=0;x<W;x++)for(let y=0;y<H;y++){const lit=on.some(o=>Math.abs(o[0]-(x-(W-1)/2)*px)<.01&&Math.abs(o[1]-((H-1)/2-y)*px)<.01);q.position.set((x-(W-1)/2)*px,((H-1)/2-y)*px,lit?.077:.047);q.updateMatrix();st.setMatrixAt(n++,q.matrix)}
 g.add(st);
 const lit=new T.InstancedMesh(studGeo,plastic(K.cherry),on.length);on.forEach(([x,y],i)=>{q.position.set(x,y,.077);q.updateMatrix();lit.setMatrixAt(i,q.matrix)});g.add(lit);st.count=W*H}

const LAYOUT={teaching:[-4.35,-1.85,.25],dashboards:[-3.45,.95,.2],routes:[-1.95,-.85,.15],pricing:[-1.15,1.45,-.5],idea:[0,-1.75,0],forecast:[1.05,1.3,0],etl:[2.3,-.75,-.12],eusebios:[3.45,1.2,-.3],robot:[4.4,-1.75,-.35],trackmiau:[4.55,.55,-.4]};
const BUILDERS={dashboards,routes,pricing,etl,robot,forecast,teaching,trackmiau,eusebios,idea};

export function makeLegoStudio(){
 const room=new T.Group();room.name='estudio';const ticks=[];
 // Worktable: oak top at y=0, legs below the frame.
 block(room,11.6,.3,6.6,K.oak,0,-.15,0).name='table-top';block(room,11.7,.06,6.7,'#B7854F',0,-.33,0);
 for(const x of [-5.4,5.4])for(const z of [-2.9,2.9])block(room,.35,3,.35,'#B7854F',x,-1.8,z);
 // Back wall with the brick mosaic and a shelf of parts bins.
 block(room,40,14,.2,K.columbia,0,-1.5,-5.6).receiveShadow=true;block(room,40,.2,24,'#E9DCC8',0,-3.3,4).receiveShadow=true;
 const wall=sub(room,-1.9,1.7,-5.45);mosaic(wall);
 const shelf=sub(room,4.6,1.7,-5.3),sk=kit(shelf);block(shelf,2.4,.08,.5,K.oak,0,0,0);
 [K.cherry,K.yellow,K.blue,K.green].forEach((c,i)=>{block(shelf,.5,.32,.42,c,-.84+i*.56,.2,0);sk.brick(2,1,3,c,-.84+i*.56,.36,0)});sk.finish();
 const builds={};
 for(const key of LEGO_KEYS){const [x,z,ry]=LAYOUT[key],g=sub(room,x,0,z,ry);g.name='lego-'+key;g.userData.legoKey=key;BUILDERS[key](g,ticks);builds[key]=g}
 const me=sub(room,0,0,-3.55);me.name='lego-sandra';me.userData.legoKey='sandra';sandra(me,ticks);me.scale.setScalar(1.45);me.position.y=.15;
 // Puyol keeps Sandra company, sitting on a pouf at her side.
 const pouf=mesh(room,roundGeo,K.cherry,2.25,-.45,-3.9);pouf.scale.set(1.1,.5,1.1);
 const dog=createPoodle3D();dog.position.set(2.25,-.2,-3.85);dog.rotation.y=-.25;dog.scale.setScalar(1.25);room.add(dog);
 room.updateMatrixWorld(true);
 const box=new T.Box3();for(const key of LEGO_KEYS){const g=builds[key];box.setFromObject(g);const c=box.getCenter(new T.Vector3());g.userData.anchor=[+c.x.toFixed(2),+(box.max.y+.22).toFixed(2),+c.z.toFixed(2)]}
 // Hover lift and the gentle life of each build.
 let hover=null;const lift=Object.fromEntries(LEGO_KEYS.map(k=>[k,0]));
 room.userData.setHover=key=>{hover=key&&builds[key]?key:null};
 room.userData.legoTick=(t,dt)=>{for(const f of ticks)f(t);for(const key of LEGO_KEYS){const goal=key===hover?.2:0;lift[key]+=(goal-lift[key])*Math.min(1,dt*10);builds[key].position.y=lift[key]+(key===hover?Math.sin(t*9)*.025:0)}};
 room.userData.life={time:0,steam:[],record:null,curtains:[],fans:[],dog};
 return room}
