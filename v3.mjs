// V3: fotos rehechas, títulos finos, álbumes con ritmo y sin trazos de fondo (se aplica sobre la V2)
import fs from 'fs';
let h=fs.readFileSync('public/index.html','utf8');
const need=(a,b)=>{const n=h.replace(a,b);if(n===h)throw Error('No encontrado: '+a);h=n};
const rutas=()=>{h=h.replace(/img\/(?=foto-|zoom|og-)/g,'foto/').replace(/video\/video-/g,'clip/')};
need('<canvas id="dust" aria-hidden="true"></canvas>','');
need(/,"img\/zoom-[a-z-]+-piel\.jpg\|small\|(?:[^"\\]|\\.)*"/g,'');
need("$('#moodGrid').innerHTML",()=>`$('#homeAlbums .album:nth-child(4) .im').innerHTML='<img src="img/zoom-sombra-dorada-ojos.jpg" alt="Detalle de sombra dorada">';\n$('#moodGrid').innerHTML`);
need('ALBUMS.slice(0,4)','[0,1,2,7].map(i=>ALBUMS[i])');
need('</style>',()=>fs.readFileSync('v3.css','utf8')+'</style>');
rutas();fs.writeFileSync('public/index.html',h);let T=h;
h=fs.readFileSync('public/elegante.html','utf8');rutas();fs.writeFileSync('public/elegante.html',h);T+=h;
for(const f of new Set(T.match(/(?:foto|clip|img)\/[\w-]+\.(?:jpg|png|webp|mp4)/g)))if(!fs.existsSync('public/'+f))throw Error('Falta '+f);
console.log('V3 ok');
