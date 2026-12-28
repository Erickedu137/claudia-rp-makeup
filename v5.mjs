// V5: letras propias (sin Google Fonts), visor de fotos en los álbumes, "Agendar fecha" desde cada álbum,
// encabezado legible en celular, robots y sitemap (se aplica sobre la V4)
import fs from 'fs';
let h=fs.readFileSync('public/index.html','utf8');
const need=(a,b)=>{const n=h.replace(a,b);if(n===h)throw Error('No encontrado: '+String(a).slice(0,90));h=n};

// 1) letras servidas desde la propia página: carga más rápida y sin depender de otro servidor
const FT=[['@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-standard-normal.woff2','bodoni.woff2'],
 ['@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-standard-italic.woff2','bodoni-italic.woff2'],
 ['@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2','archivo-black.woff2'],
 ['@fontsource/montserrat/files/montserrat-latin-400-normal.woff2','montserrat-400.woff2'],
 ['@fontsource/montserrat/files/montserrat-latin-700-normal.woff2','montserrat-700.woff2']];
fs.mkdirSync('public/fonts',{recursive:true});
for(const [s,d] of FT)fs.copyFileSync('node_modules/'+s,'public/fonts/'+d);
const UR='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-0301,U+0303-0304,U+0308,U+0323,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const ff=(fam,file,w,st='normal')=>`@font-face{font-family:'${fam}';src:url(fonts/${file}) format('woff2');font-weight:${w};font-style:${st};font-display:swap;unicode-range:${UR}}`;
need(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>\s*<link href="https:\/\/fonts\.googleapis\.com[^>]*>/,
`<link rel="preload" href="fonts/bodoni.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/archivo-black.woff2" as="font" type="font/woff2" crossorigin>
<style>${ff('Bodoni Moda','bodoni.woff2','400 900')}${ff('Bodoni Moda','bodoni-italic.woff2','400 900','italic')}${ff('Archivo Black','archivo-black.woff2',400)}${ff('Montserrat','montserrat-400.woff2',400)}${ff('Montserrat','montserrat-700.woff2',700)}</style>`);

// 2) "Agendar fecha" al final de cada álbum, con el paquete ya elegido según el tipo de look
need('<h3 class="t-sub">Reserva este look</h3><h4><a href="#" class="js-wa u-line"',
 '<h3 class="t-sub">Reserva este look</h3><h4><a href="#/contacto" class="u-line" data-pk="${PKCAT[a.cat]||\'social\'}">Agendar fecha</a> · <a href="#" class="js-wa u-line"');
need("bindWA($('#albumBox'));bindBA($('#albumBox'));","bindWA($('#albumBox'));bindBA($('#albumBox'));bindPk($('#albumBox'));");

// 2b) sin botón de cambiar a color: la página queda siempre en blanco y negro
need(/<script>try\{if\(localStorage\.getItem\("crp-pal"\)[^<]*<\/script>/,'<script>try{localStorage.removeItem("crp-pal")}catch(e){}</script>');
need(/<button class="pal-t" id="palT"[\s\S]*?<\/button>/,'');

// 3) visor de fotos + encabezado legible
need('async function boot(){',()=>fs.readFileSync('v5.js','utf8')+'\n/* ---------- arranque ---------- */\nasync function boot(){');
need('</style>\n</head>',()=>fs.readFileSync('v5.css','utf8')+'</style>\n</head>');

fs.writeFileSync('public/index.html',h);
for(const f of new Set(h.match(/(?:foto|clip|img|fonts)\/[\w-]+\.(?:jpg|png|webp|mp4|woff2)/g)))if(!fs.existsSync('public/'+f))throw Error('Falta '+f);
if(/fonts\.g(oogleapis|static)/.test(h))throw Error('Quedó Google Fonts');

// 4) buscadores: la página principal sí, la versión /elegante no
const U='https://claudia-rp-makeup.vercel.app/';
fs.writeFileSync('public/robots.txt',`User-agent: *\nAllow: /\nDisallow: /elegante\n\nSitemap: ${U}sitemap.xml\n`);
fs.writeFileSync('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${U}</loc><changefreq>monthly</changefreq><priority>1.0</priority></url></urlset>\n`);
let e=fs.readFileSync('public/elegante.html','utf8');
if(!e.includes('noindex'))e=e.replace('<head>','<head>\n<meta name="robots" content="noindex">');
fs.writeFileSync('public/elegante.html',e);
console.log('V5 ok');
