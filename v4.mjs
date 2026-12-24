// V4: álbumes nuevos y orden de fotos (se aplica sobre la V3)
import fs from 'fs';
let h=fs.readFileSync('public/index.html','utf8');
const need=(a,b)=>{const n=h.replace(a,b);if(n===h)throw Error('No encontrado: '+a);h=n};
const NUEVOS=`,
  {slug:"glam-malva", cat:"Social", year:"2026", title:"Glam malva",
   desc:\`Sombra malva, delineado definido y rubor <span class="hl">cálido</span> con labios de brillo <i class="hw">satinado</i>.\`,
   cover:"foto/foto-glam-malva.jpg",
   fotos:["foto/foto-glam-malva.jpg|full","foto/zoom-glam-malva-ojos.jpg|small|Ojos: malva difuminado con línea ciruela abajo y pestañas separadas.","foto/zoom-glam-malva-labios.jpg|small|Labios: terracota satinado con perfilado que da volumen."],
   creditos:[["Maquillaje","Claudia R Partida"]]},
  {slug:"labios-vino", cat:"Eventos", year:"2026", title:"Labios vino",
   desc:\`Piel <i class="hw">luminosa</i>, mirada suave y un vino <span class="hl">mate</span> que se lleva la atención.\`,
   cover:"foto/foto-labios-vino.jpg",
   fotos:["foto/foto-labios-vino.jpg|full","foto/zoom-labios-vino-ojos.jpg|small|Ojos: tonos neutros con pestañas que abren la mirada.","foto/zoom-labios-vino-labios.jpg|small|Labios: vino mate de contorno limpio."],
   creditos:[["Maquillaje","Claudia R Partida"]]}
];

/* SERVICIOS:`;
need(/\n\];\s*\/\* SERVICIOS:/,()=>NUEVOS);
need(',"foto/foto-soft-glam-22.jpg|full"','');
need('"foto/foto-soft-glam-10.jpg|small"','"foto/foto-soft-glam-10.jpg|full"');
need(/"foto\/foto-novia-2\.jpg\|full","foto\/foto-novia-12\.jpg\|small"/,'"foto/foto-novia-12.jpg|full"');
// entrada del logo: se dibuja solo, y ya no espera a que carguen todas las portadas
need(/(<div class="lg"><svg class="lgc"[\s\S]*?<\/svg>)/,m=>m.replaceAll('<path ','<path pathLength="1" '));
need("const all=Object.values(G.cache);let n=0;","if(hero.texs[0].video)hero.texs[0].video.preload='auto';const all=hero.texs.slice(0,1);let n=0;");
need("await Promise.race([Promise.all(all.map(t=>t.p)),sleep(8000)]);","await Promise.race([Promise.all([...all.map(t=>t.p),document.fonts.ready]),sleep(3000)]);");
need("Math.max(0,1500-(performance.now()-t0))+250","Math.max(0,1900-(performance.now()-t0))+150");
need(/pl\.style\.setProperty\('--p'/g,"pl.style.setProperty('--lp'"); // --p es de la barra antes/después
need('</style>',()=>fs.readFileSync('v4.css','utf8')+'</style>');
// caras de frente y nítidas: los acercamientos describen la foto nueva
fs.writeFileSync('public/index.html',h);
for(const f of new Set(h.match(/(?:foto|clip|img)\/[\w-]+\.(?:jpg|png|webp|mp4)/g)))if(!fs.existsSync('public/'+f))throw Error('Falta '+f);
console.log('V4 ok');
