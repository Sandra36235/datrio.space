// Pure numbers behind the coffee corner: the Road Coffee stats and the brew recipes.
const PLAZA={lat:-17.3936,lon:-66.1570}; // Plaza 14 de Septiembre, the centre of Cochabamba
const km=(a,b)=>{const R=6371,r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lon-a.lon)*r;return 2*R*Math.asin(Math.sqrt(Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2))};
const street=s=>s.replace(/^(Calle|Avenida|Plaza|Parque)\s+/,'').replace(/\s+(Sud|Norte|Este|Oeste)$/,'').replace(/^(General|Libertador)\s+/,'').trim();
const top=m=>[...m].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0];
const tally=list=>{const m=new Map();for(const k of list)if(k)m.set(k,(m.get(k)||0)+1);return m};
export function coffeeStats(cafes){
 const brands=tally(cafes.map(c=>c.brand)),streets=tally(cafes.map(c=>c.s&&street(c.s)));
 const [cn,cc]=top(brands),[sn,sc]=top(streets);
 const cocha=cafes.filter(c=>!c.city||c.city==='Cochabamba'); // distances and zones are measured from Cochabamba's plaza
 const far=cocha.map(c=>({n:c.n,km:km(PLAZA,c)})).sort((a,b)=>b.km-a.km)[0];
 const zones=tally(cocha.map(c=>km(PLAZA,c)<1.2?'Centro':c.lat>-17.385?'Norte':'Sur'));
 return {pins:cafes.length,places:brands.size,topChain:{name:cn,count:cc},topStreet:{name:sn,count:sc},
  farthest:{n:far.n,km:+far.km.toFixed(1)},streets:[...streets].sort((a,b)=>b[1]-a[1]).slice(0,5),zones:[...zones].sort((a,b)=>b[1]-a[1])};
}
// One cup of each, scaled by cups. Grams of coffee (or matcha), grams of water, water temperature.
export const METHODS={
 v60:{name:'V60',coffee:15,water:250,temp:93,grind:'media-fina, como sal de mesa',steps:[['Bloom',30,'Vierte el doble del café en agua y deja que respire.'],['Primer vertido',45,'En espiral, desde el centro, hasta la mitad del agua.'],['Segundo vertido',45,'Completa el agua sin tocar las paredes.'],['Drenado',60,'Espera a que baje todo. Gira el filtro si queda desparejo.']]},
 aeropress:{name:'AeroPress',coffee:15,water:220,temp:85,grind:'fina',steps:[['Invertida',10,'Arma la AeroPress al revés y pon el café.'],['Agua',20,'Vierte toda el agua y revuelve tres veces.'],['Infusión',90,'Tapa con el filtro y espera.'],['Presión',30,'Da la vuelta sobre la taza y presiona despacio, sin forzar.']]},
 matcha:{name:'Matcha',coffee:2,water:70,temp:80,grind:'tamizado, sin grumos',steps:[['Tamizar',15,'Pasa el matcha por un colador fino al chawan.'],['Agua',10,'Agrega el agua a 80 °C, nunca hirviendo.'],['Batir',20,'Chasen en zigzag (W), rápido, desde la muñeca.'],['Espuma',10,'Levanta el chasen despacio desde el centro.']]}
};
export function recipe(method,cups=1){const m=METHODS[method];return {coffee:m.coffee*cups,water:m.water*cups,temp:m.temp}}
