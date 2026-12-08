// Hand-drawn Datrio OS icons: chocolate outlines, brand colours, a little attitude.
const C={cherry:'#8E1825',butter:'#FFEDAD',columbia:'#C8D9EC',rose:'#e8b9b5',paper:'#FFF8EE',choc:'#3D2722',grass:'#6dbb45'};
const svg=body=>`<svg viewBox="0 0 80 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="none" stroke="${C.choc}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
const star=(x,y,r,f=C.butter)=>`<path d="M${x} ${y-r} L${x+r*.3} ${y-r*.3} L${x+r} ${y} L${x+r*.3} ${y+r*.3} L${x} ${y+r} L${x-r*.3} ${y+r*.3} L${x-r} ${y} L${x-r*.3} ${y-r*.3} Z" fill="${f}" stroke-width="2"/>`;

export const ICONS={
 // A little dashboard: bars that grow and a trend line that goes up.
 Tableros:svg(`<rect x="7" y="9" width="62" height="50" rx="9" fill="${C.paper}"/>
  <path d="M7 21 V18 a9 9 0 0 1 9 -9 h44 a9 9 0 0 1 9 9 v3 Z" fill="${C.cherry}"/>
  <circle cx="16" cy="15" r="2" fill="${C.butter}" stroke="none"/><circle cx="23" cy="15" r="2" fill="${C.butter}" stroke="none"/>
  <rect x="15" y="40" width="9" height="13" rx="2" fill="${C.columbia}"/><rect x="28" y="33" width="9" height="20" rx="2" fill="${C.butter}"/><rect x="41" y="27" width="9" height="26" rx="2" fill="${C.cherry}"/>
  <path d="M54 46 L59 38 L63 41 L67 30" stroke-width="2.5"/>${star(66,10,7)}`),
 // A paper rocket taking off: projects that launch.
 Proyectos:svg(`<g transform="rotate(35 40 36)">
  <path d="M33 60 Q40 72 47 60 Z" fill="${C.butter}"/>
  <path d="M40 4 C52 14 54 34 48 58 H32 C26 34 28 14 40 4 Z" fill="${C.paper}"/>
  <path d="M40 4 C47 10 50 16 51 22 H29 C30 16 33 10 40 4 Z" fill="${C.cherry}"/>
  <circle cx="40" cy="34" r="6" fill="${C.columbia}"/>
  <path d="M31 46 L22 58 L32 56 Z M49 46 L58 58 L48 56 Z" fill="${C.cherry}"/></g>
  ${star(12,14,5)}${star(68,58,4,C.columbia)}`),
 // A crystal ball: predictions, with sparkles inside.
 'Ideas ML':svg(`<circle cx="40" cy="30" r="22" fill="${C.columbia}"/>
  <path d="M27 20 Q31 13 39 12" stroke="${C.paper}" stroke-width="4"/>
  ${star(46,32,7)}${star(34,38,4,C.paper)}
  <path d="M24 52 H56 L60 64 H20 Z" fill="${C.cherry}"/><path d="M27 52 Q40 58 53 52" stroke-width="2.5"/>
  ${star(68,12,5,C.rose)}`),
 // Two polaroids: one with the meadow, one with a heart sticker.
 Fotos:svg(`<g transform="rotate(-10 30 38)"><rect x="10" y="12" width="38" height="44" rx="3" fill="${C.rose}"/></g>
  <g transform="rotate(8 46 38)"><rect x="26" y="10" width="42" height="50" rx="3" fill="${C.paper}"/>
  <rect x="31" y="15" width="32" height="28" fill="${C.columbia}" stroke-width="2"/>
  <path d="M31 36 Q41 28 51 34 T63 32 V43 H31 Z" fill="${C.grass}" stroke-width="2"/>
  <circle cx="56" cy="22" r="4" fill="${C.butter}" stroke-width="2"/></g>
  <path d="M60 58 C54 52 56 46 61 49 C66 46 68 52 60 58 Z" fill="${C.cherry}" stroke-width="2.5"/>`),
 // A graduation cap with a butter tassel.
 Cursos:svg(`<path d="M22 36 V50 Q40 60 58 50 V36" fill="#6e1020"/>
  <path d="M40 12 L74 27 L40 42 L6 27 Z" fill="${C.cherry}"/>
  <path d="M40 27 L62 33 V50" stroke="${C.butter}" stroke-width="3"/>
  <path d="M58 50 h8 l-2 12 h-4 Z" fill="${C.butter}"/><circle cx="40" cy="27" r="3" fill="${C.butter}"/>`),
 // A stack of books with a heart bookmark.
 Libros:svg(`<rect x="10" y="46" width="58" height="13" rx="3" fill="${C.cherry}"/><path d="M62 49 V56" stroke="${C.paper}" stroke-width="2"/>
  <rect x="15" y="33" width="52" height="13" rx="3" fill="${C.columbia}"/><path d="M20 36 V43" stroke="${C.paper}" stroke-width="2"/>
  <g transform="rotate(-6 42 26)"><rect x="13" y="20" width="54" height="13" rx="3" fill="${C.butter}"/><path d="M60 23 V30" stroke="${C.choc}" stroke-width="2"/></g>
  <path d="M30 20 V8 L35 12 L40 8 V20" fill="${C.cherry}" stroke-width="2.5"/>`),
 // A CV with a gold star sticker.
 cv:svg(`<path d="M18 6 H50 L62 18 V66 H18 Z" fill="${C.paper}"/><path d="M50 6 V18 H62" fill="${C.columbia}"/>
  <text x="25" y="32" font-family="Segoe UI,Arial" font-weight="800" font-size="15" fill="${C.cherry}" stroke="none">CV</text>
  <path d="M25 40 H54 M25 47 H50 M25 54 H44" stroke-width="2.5"/>
  <g transform="rotate(15 60 56)">${star(60,56,10)}</g>`),
 // A trash bin with a 3D pie chart thrown in. Never again.
 trash:svg(`<path d="M18 30 H62 L57 68 H23 Z" fill="${C.columbia}"/><path d="M30 36 L32 62 M40 36 V62 M50 36 L48 62" stroke-width="2.5"/>
  <g transform="rotate(16 50 24)"><rect x="18" y="22" width="52" height="8" rx="3" fill="${C.paper}"/><path d="M38 22 V18 H50 V22" fill="${C.paper}"/></g>
  <g transform="rotate(-20 26 16)"><circle cx="26" cy="16" r="14" fill="${C.butter}"/><path d="M26 16 L26.0 2.0 A14 14 0 0 1 36.7 25.0 Z" fill="${C.cherry}" stroke-width="2.5"/><path d="M26 16 L36.7 25.0 A14 14 0 0 1 17.0 26.7 Z" fill="${C.columbia}" stroke-width="2.5"/></g>`)
};
