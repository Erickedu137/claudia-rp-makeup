// Genera public/index.html y public/elegante.html a partir de las versiones base + mejoras V2
import fs from 'fs';
const rd=f=>fs.readFileSync(f,'utf8');
let h=rd('base.html');
const rep=(a,b,all)=>{const ok=a instanceof RegExp?a.test(h):h.includes(a);if(!ok)throw Error('No encontrado: '+String(a).slice(0,90));a instanceof RegExp&&(a.lastIndex=0);h=all?h.replaceAll(a,()=>b):h.replace(a,()=>b)};
const cr=h.match(/<g id="lg-cr">([\s\S]*?)<\/g>/)[1],logo=`<svg class="lgc" viewBox="170 200 450 276" aria-hidden="true">${cr}</svg>`;
rep('&family=Great+Vibes','');rep("--script:'Great Vibes',cursive","--script:var(--didone)");
rep(/<svg width="0" height="0"[\s\S]*?<\/defs><\/svg>/,'');
rep(/<svg class="lg-big"[\s\S]*?<\/svg>/,logo+'<span class="lgn">Claudia RP</span>');
rep(/<svg class="lg-h"[\s\S]*?<\/svg>/,logo);
rep('Claudia Rodriguez Makeup Artist · inicio','Claudia RP Makeup · inicio');
rep(/^const HAND=.*$/m,'');
rep(/function hand\(k[\s\S]*?\nfunction initHand/,'function hand(k){return `<span class="lbl">${k}</span>`}\nfunction initHand');
rep(/<div class="script">[\s\S]*?<\/div>\s*<h2 class="t-sub">Guadalajara<\/h2>/,`<h2 class="t-sub">Claudia RP · Guadalajara</h2>
    <div aria-hidden="true"><span class="t t1"><span>Makeup</span></span><span class="t t2"><span>Artist</span></span></div>
    <p class="ln">Novias, eventos y sesiones de fotos. Llevo el estudio hasta tu casa.</p>
    <div class="bs"><a href="#/contacto" class="btn full" data-pk="">Agenda tu fecha</a><a href="#/trabajos" class="btn">Ver trabajos</a></div>`);
rep(/<div class="sig"[\s\S]*?<\/span><\/div>/,'');
rep(/<button class="send"[\s\S]*?<\/button>/,'<button class="send btn full" type="submit">Enviar por WhatsApp</button>');
rep('<a href="mailto:hola@claudiarpmakeup.com" class="mail u-line">hola@claudiarpmakeup.com</a>','<a href="#" class="mail u-line js-wa" data-msg="Hola Claudia, quiero agendar una cita ✨">33 1599 8862</a>');
rep('<a href="mailto:hola@claudiarpmakeup.com" class="u-line">hola@claudiarpmakeup.com</a>','<a href="#" class="u-line js-wa" data-msg="Hola Claudia, quiero agendar una cita ✨">WhatsApp 33 1599 8862</a>');
rep('<div id="homeAlbums"></div>','<div id="homeAlbums"></div>\n    <div id="v2Home"></div>');
rep('<div class="zz" id="workGrid"></div>','<div class="flt" id="flt" role="group" aria-label="Filtrar trabajos"></div>\n    <div class="zz" id="workGrid"></div>');
// certificaciones: se ocultan solas mientras tengan texto de relleno
rep("$('#certList').innerHTML=CERTIFICACIONES","const CERT_OK=CERTIFICACIONES.filter(c=>!/_\\d/.test(c.titulo));if(!CERT_OK.length)$('#certList').closest('.blk').remove();else $('#certList').innerHTML=CERT_OK");
rep('Mi historia y formación','Mi historia');rep('Quién soy, cómo trabajo, mis certificaciones y por qué','Quién soy, cómo trabajo y por qué');
// líneas CLAU: brillan al entrar y luego bajan para que se lea el título
rep("let lineK=1,lineTimer;","let lineK=1,lineTimer,LD=1;");
rep("lx.lineWidth=1.3*dpr;","LD+=((H.classList.contains('hero-in')?.26:1)-LD)*.03;lx.lineWidth=1.3*dpr;");
rep("${L.alpha})`","${L.alpha*LD})`");
// carga más rápida: los videos se bajan solo cuando se van a ver
rep("playsInline:true,preload:'auto',src","playsInline:true,preload:'none',src");
rep("if(hero.texs.length<2)return;","if(hero.texs.length<2)return;{const pv=hero.texs[hero.b].video;if(pv)pv.preload='auto'}");
rep("Math.max(0,2300-(performance.now()-t0))+500","Math.max(0,1500-(performance.now()-t0))+250");
rep("['#000000','#7a7a7a','#ffffff']","['#b5b5b5','#8d8d8d','#ffffff']");
rep('async function boot(){',rd('v2.js')+'\n/* ---------- arranque ---------- */\nasync function boot(){');
// encabezado blanco sobre el bloque negro de precios
rep("H.classList.toggle('hdr-inv',fr.top<60&&fr.bottom>60&&!horiz);","const pr=$('.pr').getBoundingClientRect();H.classList.toggle('hdr-inv',!horiz&&[fr,pr].some(r=>r.top<40&&r.bottom>40));");
const U='https://claudia-rp-makeup.vercel.app/';
rep('content="img/og-claudia.jpg">',`content="${U}img/og-claudia.jpg">
<meta property="og:type" content="website"><meta property="og:url" content="${U}"><meta property="og:locale" content="es_MX">
<meta property="og:description" content="Maquillaje para novias, eventos y sesiones de fotos en Guadalajara. Servicio a domicilio.">
<meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${U}">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'ProfessionalService',name:'Claudia RP Makeup',description:'Maquillista profesional en Guadalajara: novias, eventos, graduaciones y sesiones de fotos.',url:U,image:U+'img/og-claudia.jpg',telephone:'+523315998862',priceRange:'$850 - $4,300 MXN',areaServed:'Guadalajara y zona metropolitana',address:{'@type':'PostalAddress',addressLocality:'Guadalajara',addressRegion:'Jalisco',addressCountry:'MX'},sameAs:['https://www.instagram.com/claudia_rpmakeup']})}</script>`);
rep('</style>',rd('v2.css')+'</style>');
if(/Great Vibes|js-hand|mailto:/.test(h.replace(/\$\$\('\.js-hand'/,'')))throw Error('Quedó algo por limpiar');
fs.mkdirSync('public',{recursive:true});fs.writeFileSync('public/index.html',h);
h=rd('elegante-base.html');
rep('&family=Great+Vibes','');rep("--script:'Great Vibes',cursive","--script:var(--serif)");
rep(/<a class="cc[^>]*href="mailto:[\s\S]*?<\/a>/,'');
rep('</style>',`.scr{text-transform:uppercase;font-size:clamp(24px,3.4vw,40px);letter-spacing:.04em;margin-top:.1em}.hero .scr{font-size:clamp(30px,7.6vw,62px);margin-top:.08em}
.h-sec .scr[style]{font-size:inherit!important}.about .sig{font-size:clamp(40px,8vw,68px);text-transform:uppercase;line-height:1;margin:22px 0 18px}footer .scr{font-size:22px}
</style>`);
fs.writeFileSync('public/elegante.html',h);console.log('ok');
