// «Mi formación»: the wall of diplomas (with a lightbox), the route, jobs,
// connected skills and projects. Content lives here so the HTML stays short.
(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);

// ---------- titles ----------
// [file, kind, title (last words go in italics after «|»), facts, what it gave me, shape]
const TITLES=[
 ['licenciatura','Licenciatura','Ingeniería Industrial|y de Sistemas',[['Dónde','Universidad Privada Boliviana'],['Estudios','2016 – 2020'],['Grado conferido','10 de junio de 2022 · Cochabamba']],'La base de todo: aprendí a mirar un proceso completo, medirlo y mejorarlo. De ahí viene mi manera de pensar con datos.','wide'],
 ['titulo-profesional','Título Profesional','Ingeniera Industrial|y de Sistemas',[['Otorga','Ministerio de Educación de Bolivia'],['Fecha','10 de noviembre de 2022 · La Paz']],'El título que me habilita para ejercer como ingeniera en todo el país.','tall'],
 ['mba','Maestría','MBA · Administración y|Dirección de Empresas',[['Dónde','Universidad Privada Boliviana'],['Enfoque','Management Analytics'],['Estudios','2022 – 2024'],['Grado conferido','14 de mayo de 2025']],'Unir la estrategia del negocio con la analítica: hablar el idioma de gerencia y el de los datos al mismo tiempo.','wide'],
 ['big-data','Diplomado','Big Data y|Analítica de Datos',[['Dónde','Universidad Privada Boliviana'],['Gestión','2021 · La Paz'],['Carga','200 horas académicas']],'Mi entrada fuerte al mundo de los datos: pipelines, modelos y analítica a gran escala.','wide'],
 ['sistemas-gerencial','Diplomado','Sistemas de|Información Gerencial',[['Dónde','Universidad Privada Boliviana'],['Gestión','2024 · Santa Cruz'],['Carga','200 horas académicas']],'Cómo la información llega a quien decide: sistemas, tableros y gobierno de datos.','wide'],
 ['business-analytics','Diplomado','Business Analytics &|Information Management',[['Dónde','Universidad Privada Boliviana'],['Gestión','2024 · Santa Cruz'],['Carga','200 horas académicas']],'Analítica aplicada al negocio, de la pregunta correcta a la decisión.','wide']
];
const title=(t,em=true)=>{const [a,b]=t.split('|');return em?`${esc(a)} <em>${esc(b)}</em>`:`${a} ${b}`};
const wall=$('fm-wall');
wall.innerHTML=TITLES.map(([f,kind,t,,,shape],i)=>`<button type="button" class="fm-frame ${shape}" data-i="${i}" style="--tilt:${[-2.5,1.8,-1.2,2.4,-1.8,1.4][i]}deg">
 <span class="fm-mat"><img src="art/titulos/${f}-sm.webp" alt="" loading="lazy" decoding="async"></span>
 <span class="fm-plate"><small>${esc(kind)}</small>${esc(title(t,false))}</span></button>`).join('');

const box=$('fm-box'),img=$('fm-box-img');let cur=0;
function openTitle(i){
 cur=(i+TITLES.length)%TITLES.length;const [f,kind,t,facts,text]=TITLES[cur];
 img.src=`art/titulos/${f}.webp`;img.alt=`${kind}: ${title(t,false)}`;
 $('fm-box-tag').textContent=kind;$('fm-box-title').innerHTML=title(t);
 $('fm-box-facts').innerHTML=facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
 $('fm-box-text').textContent=text;$('fm-box-count').textContent=`${cur+1} / ${TITLES.length}`;
 if(!box.open)box.showModal();
}
wall.addEventListener('click',e=>{const b=e.target.closest('.fm-frame');if(b)openTitle(+b.dataset.i)});
box.querySelector('.fm-box-close').addEventListener('click',()=>box.close());
box.querySelector('.fm-box-prev').addEventListener('click',()=>openTitle(cur-1));
box.querySelector('.fm-box-next').addEventListener('click',()=>openTitle(cur+1));
box.addEventListener('click',e=>{if(e.target===box)box.close()});
box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')openTitle(cur+1);if(e.key==='ArrowLeft')openTitle(cur-1)});
box.addEventListener('close',()=>{const b=wall.querySelector(`[data-i="${cur}"]`);b&&b.focus({preventScroll:true})});

// ---------- route ----------
const ROUTE=[
 ['2015','learn','Bachiller en Humanidades','U.E. Nuestra Señora de Urcupiña'],
 ['2016','learn','Empiezo Ingeniería Industrial y de Sistemas','UPB · hasta 2020'],
 ['2021','work','Primer gran salto: Bata Group','Business Analyst, BI y Pricing'],
 ['2021','learn','Diplomado en Big Data y Analítica de Datos','UPB · La Paz'],
 ['2022','learn','Licenciada y con Título Profesional','Junio y noviembre de 2022'],
 ['2022','learn','Empiezo el MBA','Management Analytics · UPB'],
 ['2024','teach','Docente de Data Science e IA','UPB y Bolsa Boliviana de Valores'],
 ['2024','work','Business Intelligence Leader','Sanat Pharma'],
 ['2024','learn','Dos diplomados más','Sistemas de Información Gerencial y Business Analytics'],
 ['2025','learn','Magíster: MBA titulada','Mayo de 2025'],
 ['Hoy','now','Datrio','Mi universo para compartir lo que aprendo']
];
$('fm-route').innerHTML=ROUTE.map(([y,k,h,p])=>`<li class="${k}"><span class="fm-year">${esc(y)}</span><span class="fm-dot" aria-hidden="true"></span><b>${esc(h)}</b><small>${esc(p)}</small></li>`).join('');

// ---------- jobs ----------
const JOBS=[
 {id:'sanat',when:'Feb 2024 – hoy',where:'Sanat Pharma',role:'Business Intelligence|Leader',stat:'+17%',statLabel:'ventas vs. año anterior',
  lead:'Creé y lidero la unidad de BI: de las fuentes de datos a las decisiones comerciales.',
  bullets:['Diseñé la arquitectura de BI de punta a punta, con ETLs en SQL, ODBC, APIs y n8n.','Tableros en Power BI con DAX, modelo estrella y seguridad por filas (RLS) para Supply Chain, Pricing, Promociones, Finanzas y Ventas.','Inteligencia comercial: rutas inteligentes, scoring y segmentación de clientes.','Forecasting de ventas para planificar la demanda.','Capacito a equipos de todas las regiones y acompaño la adopción de Microsoft e IA.'],
  skills:['Power BI','DAX','SQL','ETLs','ODBC','APIs','n8n','Modelado de datos','Forecasting','Pricing','Customer Analytics','Commercial Analytics','KPIs','CRM','Liderazgo','Transformación Digital','Agentes y automatización con IA','Integración de sistemas','Roadmaps']},
 {id:'bata',when:'Mar 2021 – Feb 2024',where:'Bata Group',role:'Business Analyst ·|BI · Pricing',stat:'+11%',statLabel:'ventas 2023 vs. 2022',
  lead:'Dueña del ecosistema de BI de Bolivia, alineado con el BI global de la marca.',
  bullets:['Trabajé con Deloitte en la implementación de BI y definí los KPIs corporativos.','Estrategia de precios y promociones con análisis de elasticidad y estacionalidad.','Tableros multicanal: Retail, B2B, Ecommerce, Franquicias y Exportaciones.','Automatizaciones con Apps Script, VBA y APIs.','Modelo predictivo de reposición de inventario.'],
  skills:['Power BI','DAX','Power Query','M','Power Pivot','Pricing','KPIs','Forecasting','Análisis predictivo','Commercial Analytics','Apps Script','APIs','Modelado de datos','Gestión de proyectos','Integración de sistemas','Transformación Digital']},
 {id:'upb',when:'Ene 2024 – hoy',where:'UPB · Bolsa Boliviana de Valores',role:'Docente universitaria|Data Science e IA',stat:'4★',statLabel:'QS Stars de la UPB',
  lead:'Enseño en pregrado y posgrado (diplomados y MBA) lo que uso cada día en el trabajo.',
  bullets:['Introducción a la Ciencia de Datos I y II.','Big Data y Analítica Empresarial.','Business Intelligence y Visualización de Datos.','Integración y Gestión de Bases de Datos.','Excel Empresarial.'],
  skills:['Python','ML','Análisis predictivo','Power BI','Power Pivot','SQL','Modelado de datos','Tableau','Prompt Engineering','Claude / ChatGPT','Liderazgo']}
];
$('fm-jobs').innerHTML=JOBS.map((j,i)=>`<article class="fm-job" data-skills="${esc(j.skills.join('|'))}">
 <span class="fm-stat" style="--tilt:${[-6,5,-4][i]}deg"><b>${esc(j.stat)}</b>${esc(j.statLabel)}</span>
 <span class="tag">${esc(j.when)}</span><p class="fm-where">${esc(j.where)}</p>
 <h3>${title(j.role)}</h3><p>${esc(j.lead)}</p>
 <details><summary>Qué hice ahí</summary><ul>${j.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul></details></article>`).join('');

// ---------- projects ----------
const PROJECTS=[
 ['Unidad de BI|en Sanat','Sanat Pharma','Armé la unidad desde cero: arquitectura, APIs, CRM, ETLs, tableros y automatizaciones.',['SQL','ETLs','APIs','CRM','Power BI','n8n','Modelado de datos','Integración de sistemas','Roadmaps']],
 ['Forecasting|comercial','Sanat Pharma','Pronóstico de ventas para anticipar la demanda y planificar mejor.',['Forecasting','Análisis predictivo','Python','Power BI']],
 ['Pricing y|Promociones','Bata Group · Project Owner','Estrategia de precios y promociones guiada por elasticidad y estacionalidad.',['Pricing','KPIs','Commercial Analytics','Gestión de proyectos','Customer Analytics']],
 ['Tableros|multicanal','Bata Group','Tableros corporativos alineados con el BI global: Retail, B2B, Ecommerce, Franquicias y Exportaciones.',['Power BI','DAX','Power Query','KPIs','Commercial Analytics']],
 ['Automatizaciones|con IA','Sanat y Bata','Flujos que ahorran horas: Apps Script, VBA, APIs, n8n e IA.',['Apps Script','APIs','n8n','Flujos con IA','Agentes y automatización con IA','Integración de sistemas']],
 ['EusebiOS ·|Tickets con SLA','Desarrollo propio','Un sistema de tickets que mide tiempos de respuesta (SLA).',['JS / HTML / CSS','Git','GitHub','Full-stack','Supabase']],
 ['TrackMiau ·|Importaciones','Desarrollo propio','Un sistema para seguir las importaciones de principio a fin.',['JS / HTML / CSS','Git','GitHub','Full-stack','APIs']],
 ['Datrio ·|este universo','Desarrollo propio','Mi portafolio en 3D, construido con código e IA.',['JS / HTML / CSS','Git','GitHub','Prompt Engineering','Claude / ChatGPT']]
];
$('fm-projects').innerHTML=PROJECTS.map(([t,who,p,sk])=>`<article class="fm-proj" data-skills="${esc(sk.join('|'))}"><span class="fm-who">${esc(who)}</span><h3>${title(t)}</h3><p>${esc(p)}</p><ul class="fm-mini">${sk.slice(0,4).map(s=>`<li>${esc(s)}</li>`).join('')}</ul></article>`).join('');

// ---------- skills ----------
const SKILLS=[
 ['Business Intelligence',['Power BI','DAX','M','Power Query','Power Pivot','Tableau']],
 ['Data Engineering',['SQL','Snowflake','Microsoft Fabric','ETLs','Modelado de datos','ODBC','Supabase','Python']],
 ['Inteligencia Artificial',['Prompt Engineering','Claude / ChatGPT','Agentes y automatización con IA','ML','Análisis predictivo']],
 ['Desarrollo',['Git','GitHub','JS / HTML / CSS','Apps Script','APIs','Full-stack']],
 ['Automatización',['n8n','Flujos con IA','Integración de sistemas']],
 ['Data Strategy',['KPIs','OKRs','Pricing','Forecasting','Customer Analytics','Commercial Analytics']],
 ['Liderazgo tech',['Roadmaps','Transformación Digital','CRM','Liderazgo','Gestión de proyectos']]
];
const targets=[...document.querySelectorAll('.fm-job,.fm-proj')];
const uses=s=>targets.filter(t=>t.dataset.skills.split('|').includes(s));
$('fm-skills').innerHTML=SKILLS.map(([g,list])=>`<div class="fm-group"><b>${esc(g)}</b><div>${list.map(s=>`<button type="button" aria-pressed="false" data-s="${esc(s)}"${uses(s).length?'':' class="quiet"'}>${esc(s)}</button>`).join('')}</div></div>`).join('');
const status=$('fm-skill-status');
$('fm-skills').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const on=b.getAttribute('aria-pressed')!=='true';
 document.querySelectorAll('#fm-skills button').forEach(x=>x.setAttribute('aria-pressed','false'));
 targets.forEach(t=>t.classList.remove('lit','dim'));document.body.classList.toggle('fm-picking',on);
 if(!on){status.textContent='Elige una skill para ver dónde la usé.';return}
 b.setAttribute('aria-pressed','true');const hit=uses(b.dataset.s);
 targets.forEach(t=>t.classList.add(hit.includes(t)?'lit':'dim'));
 const jobs=hit.filter(t=>t.matches('.fm-job')).length,proj=hit.length-jobs;
 status.innerHTML=hit.length?`<b>${esc(b.dataset.s)}</b>: ${jobs?`${jobs} ${jobs>1?'trabajos':'trabajo'}`:''}${jobs&&proj?' y ':''}${proj?`${proj} ${proj>1?'proyectos':'proyecto'}`:''}. Mira lo que se iluminó abajo y arriba.`:`<b>${esc(b.dataset.s)}</b>: la uso en mi día a día, aunque no tenga un proyecto destacado aquí.`;
});

// ---------- soft skills ribbon ----------
const SOFT=['Liderazgo de equipos y transformación digital','Comunicación ejecutiva y storytelling con datos','Pensamiento analítico y estratégico','Docencia y aprendizaje continuo','Creatividad'];
const row=SOFT.map(s=>`<span>${esc(s)}</span><i aria-hidden="true">✦</i>`).join('');
$('fm-soft').innerHTML=row+`<span class="fm-dup" aria-hidden="true">${row}</span>`;
})();
