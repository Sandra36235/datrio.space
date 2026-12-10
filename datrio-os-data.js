// Datrio OS: what lives in each folder of Sandra's computer.
// Item kinds: link (opens a page), story (opens a little note in the window), photo (opens the viewer).
export const FOLDERS=[
 {name:'Tableros',color:'#C8D9EC',hint:'Dashboards y diseño de reportes',items:[
  {name:'Estudio Power BI',kind:'link',href:'estudio-powerbi.html',note:'Fondos, layouts y estilo para tus reportes'},
  {name:'Guía DAX',kind:'link',href:'guia-dax.html',note:'Las fórmulas que más uso, explicadas'},
  {name:'Paletas',kind:'link',href:'paletas.html',note:'Colores listos para tus tableros'},
  {name:'Guía de visualizaciones',kind:'link',href:'Guia_Visualizaciones_PowerBI_SandraAbasto.html',note:'Qué gráfico usar y cuándo'},
  {name:'Tableros Sanat',kind:'story',title:'Sanat Pharma: *inteligencia comercial*',text:'Desde 2024 lidero BI en Sanat: tableros de ventas, rutas y scoring de clientes que el equipo comercial usa cada día. Ese trabajo acompañó un crecimiento de +17 %.'},
  {name:'Tableros Bata',kind:'story',title:'Bata: *precio y promociones*',text:'Entre 2021 y 2024 armé en Bata los tableros de pricing, promociones e inventario. Medir bien cada promoción ayudó a crecer +11 %.'}]},
 {name:'Proyectos',color:'#FFEDAD',hint:'Cosas que construí',items:[
  {name:'Retail Andino',kind:'link',ico:'pbi',href:'https://app.powerbi.com/view?r=eyJrIjoiYmNlNGQ0NTUtNDQ3Ni00YmYzLWEwZjctYjIxMmJkNDk2ZjIxIiwidCI6IjAyNmIyMTM0LWFkYzQtNDdjYi1iMDJiLTUyYjJjZjcyMDlmNyIsImMiOjR9',ext:true,note:'Power BI: una cadena de supermercados en Bolivia, de las ventas al pronóstico'},
  {name:'TrackMiau',kind:'story',title:'TrackMiau: *importaciones en orden*',text:'Un sistema para seguir importaciones de punta a punta: pedidos, estados, fechas y costos en un solo lugar, sin hojas sueltas.'},
  {name:'EusebiOS',kind:'story',title:'EusebiOS: *tickets con SLA*',text:'Una mesa de ayuda propia: cada ticket con su responsable, su prioridad y su reloj de SLA, para que nada se quede olvidado.'},
  {name:'Kurtos',kind:'link',href:'https://github.com/Sandra36235/kurtosapp',ext:true,note:'Aplicación de ventas con un personalizador 3D paso a paso'},
  {name:'El árbol',kind:'story',title:'El árbol: *ideas que crecen*',text:'Un proyecto para ordenar ideas como ramas: de una pregunta grande salen preguntas pequeñas, y de ahí, datos y respuestas.'},
  {name:'Yape Business Case',kind:'link',href:'yape.html',note:'Un caso de negocio sobre Yape Bolivia'},
  {name:'Proyectos con estudiantes',kind:'link',href:'archivo-proyectos.html',note:'Lo que construimos en clase'}]},
 {name:'Ideas ML',color:'#e8b9b5',hint:'Modelos y experimentos',items:[
  {name:'Predicciones Mundial 2026',kind:'link',href:'mundial.html',note:'Un modelo para jugar a predecir el Mundial'},
  {name:'Café de Puyol (churn)',kind:'link',href:'guia-negocios.html#laboratorio',note:'¿Qué clientes se van? Un laboratorio para probarlo'},
  {name:'Forecasting comercial',kind:'story',title:'Forecasting: *anticipar la demanda*',text:'Pronósticos de ventas y reposición para saber qué pedir y cuándo, antes de que falte o sobre.'},
  {name:'Rutas y scoring',kind:'story',title:'Rutas y scoring: *visitar mejor*',text:'Ordenar a los clientes por potencial y armar rutas que aprovechen cada visita del equipo comercial.'}]},
 {name:'Fotos',color:'#C8D9EC',hint:'Puyol y mis cosas',items:[
  ...[1,2,3,4,5,6,7].map(i=>({name:'Puyol '+i,kind:'photo',src:'art/puyol/puyol-'+i+'.webp',caption:'Puyol'})),
  {name:'Entre páginas',kind:'photo',src:'art/leyendo.png',caption:'Entre páginas'},
  {name:'En movimiento',kind:'photo',src:'art/crossfit.png',caption:'En movimiento'},
  {name:'Los vínculos',kind:'photo',src:'art/abrazo.png',caption:'Los vínculos'}]},
 {name:'Cursos',color:'#FFEDAD',hint:'Lo que enseño',items:[
  {name:'Docencia UPB',kind:'story',title:'Docente en la *UPB*',text:'Desde 2024 enseño Ciencia de Datos e IA: Introducción a la Ciencia de Datos I y II, Big Data y Analítica Empresarial, BI, Integración y Gestión de Bases de Datos, Visualización y Excel Empresarial.'},
  {name:'Datrio Academy',kind:'link',href:'biblioteca.html#contact-title',note:'Clases y talleres para equipos'},
  {name:'De datos a decisiones',kind:'link',href:'guia-negocios.html',note:'La guía para pensar con datos'},
  {name:'Caja de herramientas',kind:'link',href:'herramientas.html',note:'Las herramientas que uso y enseño'},
  {name:'Recorrido docente',kind:'link',href:'biblioteca.html',note:'Mi biblioteca universitaria'}]},
 {name:'Libros',color:'#e8b9b5',hint:'Mi repisa',items:[
  {name:'Ciencia de datos',kind:'shelf',shelf:'Ciencia de datos'},
  {name:'Estoicismo',kind:'shelf',shelf:'Estoicismo'},
  {name:'El universo',kind:'shelf',shelf:'El universo'}]}];

export const SHELVES=['Ciencia de datos','Estoicismo','El universo'];
export const BOOKS=[
 {shelf:'Ciencia de datos',title:'Python for Data Analysis',author:'Wes McKinney',color:'#8E1825',why:'Lo escribió el creador de pandas: es la base para limpiar y transformar datos en Python.'},
 {shelf:'Ciencia de datos',title:'An Introduction to Statistical Learning',author:'James, Witten, Hastie y Tibshirani',color:'#3D2722',why:'Explica los modelos de machine learning con claridad y sin perder el rigor. Gratis y clásico.'},
 {shelf:'Ciencia de datos',title:'Hands-On Machine Learning',author:'Aurélien Géron',color:'#8fa4d6',why:'De la teoría al código: scikit-learn, redes neuronales y proyectos de punta a punta.'},
 {shelf:'Ciencia de datos',title:'Storytelling with Data',author:'Cole Nussbaumer Knaflic',color:'#efd88e',why:'Cómo contar algo con un gráfico: quitar ruido y guiar la mirada hacia la decisión.'},
 {shelf:'Ciencia de datos',title:'The Definitive Guide to DAX',author:'Marco Russo y Alberto Ferrari',color:'#7a1f36',why:'La referencia para entender DAX de verdad en Power BI: contexto, filtros y medidas.'},
 {shelf:'Estoicismo',title:'Meditaciones',author:'Marco Aurelio',color:'#C8D9EC',why:'Notas de un emperador para sí mismo: calma, deber y enfocarse en lo que sí depende de ti.'},
 {shelf:'Estoicismo',title:'Cartas a Lucilio',author:'Séneca',color:'#8E1825',why:'Cartas cortas sobre el tiempo, la amistad y vivir bien. Se leen como consejos de un amigo.'},
 {shelf:'Estoicismo',title:'Enquiridión',author:'Epicteto',color:'#3D2722',why:'Un manual breve: separar lo que controlas de lo que no. Cabe en un bolsillo.'},
 {shelf:'El universo',title:'Cosmos',author:'Carl Sagan',color:'#2f2a33',why:'Un viaje por el universo y por la historia de la ciencia, contado con asombro.'},
 {shelf:'El universo',title:'Breve historia del tiempo',author:'Stephen Hawking',color:'#8fa4d6',why:'El Big Bang, los agujeros negros y el tiempo, explicados para cualquier curioso.'},
 {shelf:'El universo',title:'Astrofísica para gente con prisa',author:'Neil deGrasse Tyson',color:'#efd88e',why:'Capítulos cortos para entender el cosmos entre café y café.'}];

export const DESKTOP_EXTRAS=[{name:'Mi CV.pdf',href:'docs/CV-Sandra-Abasto.pdf',download:true}];
export const DOCK=[{name:'Formación',href:'formacion.html'},{name:'Escríbeme',href:'mailto:sandra36235@gmail.com?subject=Hola%20Sandra'}];

// Personality: the wallpaper, the start menu, sticky notes and a very honest trash bin.
export const WALLPAPER='art/os-pradera.svg';
export const START_MENU=[
 {name:'Mi universo',href:'index.html#salon',note:'Volver al salón'},
 {name:'Mi formación',href:'formacion.html',note:'Títulos, experiencia y CV'},
 {name:'La biblioteca',href:'biblioteca.html',note:'Donde vive la docencia'},
 {name:'Caja de herramientas',href:'herramientas.html',note:'Lo que uso todos los días'},
 {name:'Escríbeme',href:'mailto:sandra36235@gmail.com?subject=Hola%20Sandra',note:'Respondo, lo prometo'},
 {name:'Apagar',action:'shutdown',note:'(mentira, no se puede)'}];
export const NOTES=[
 {kind:'quotes',color:'#FFEDAD',rot:-3,label:'Frase del día',quotes:[
  {text:'Lo que se interpone en el camino se convierte en el camino.',author:'Marco Aurelio'},
  {text:'Sufrimos más en la imaginación que en la realidad.',author:'Séneca'},
  {text:'No son las cosas las que nos perturban, sino lo que pensamos de ellas.',author:'Epicteto'},
  {text:'No es que tengamos poco tiempo, es que perdemos mucho.',author:'Séneca'},
  {text:'La felicidad de tu vida depende de la calidad de tus pensamientos.',author:'Marco Aurelio'},
  {text:'Mientras aplazamos, la vida pasa.',author:'Séneca'},
  {text:'Primero dite qué quieres ser; luego haz lo que tengas que hacer.',author:'Epicteto'}]},
 {kind:'text',color:'#C8D9EC',rot:2,text:'Y la articulación más pequeña de mi mano avergüenza a las máquinas.',author:'Walt Whitman, Canto a mí mismo'},
 {kind:'coffee',color:'#e8b9b5',rot:-1.5,text:'¿Vamos por un café?',sub:'Yo invito el matcha. Tú pones la pregunta.',href:'rincon.html?zona=coffee&desde=estudio',cta:'¡Vamos!'},
 {kind:'text',color:'#FFF8EE',rot:3,text:'Si un tablero necesita manual, no es un buen tablero.'}];
export const TRASH=[
 {name:'grafico_de_torta_3D_final_FINAL.xlsx',why:'Diecisiete porciones y ninguna se entendía.'},
 {name:'reporte_con_47_colores.pbix',why:'Ahora uso paletas. De nada.'},
 {name:'excel_con_celdas_combinadas.xlsx',why:'Las celdas combinadas son el enemigo.'},
 {name:'eje_que_no_empieza_en_cero.png',why:'Exageraba un 2 % como si fuera un 200 %.'}];
// The song playing on the desktop (Sandra's pick). We don't stream audio: the button opens Spotify.
export const NOW_PLAYING={title:'Kilómetros',artist:'Los Caligaris',href:'https://open.spotify.com/search/Kil%C3%B3metros%20Los%20Caligaris',len:'3:52'};
