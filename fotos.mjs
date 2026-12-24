// Rehace fotos, acercamientos y videos con el mismo tono de luz y color. No retoca rostros ni maquillaje.
import fs from 'fs';import sharp from 'sharp';import ff from 'ffmpeg-static';import {spawnSync} from 'child_process';
const B=process.env.BASE||'https://claudia-rp-makeup.vercel.app/';
// video: {foto:[cuadro,...]}, ojos/labios: [cuadro, x, y] centro del acercamiento
const M={
 editorial:{f:{'editorial-9':56,'editorial-5':72},o:[48,304,520],l:[72,285,770]},
 evento:{f:{'evento-10':61,'evento-4':17},o:[61,250,497],l:[61,255,655]},
 'glam-glow':{f:{'glam-glow-14':65,'glam-glow-18':9},o:[57,333,485],l:[57,333,665]},
 'glow-natural':{f:{'glow-natural-14':57,'glow-natural-10':17},o:[57,304,497],l:[57,316,695]},
 graduacion:{f:{'graduacion-18':53,'graduacion-antes-despues-31':101},o:[97,300,614],l:[97,333,785]},
 invitada:{f:{'invitada-8':37},o:[37,304,486],l:[37,316,675]},
 'mama-novia':{f:{'mama-novia-7':35},o:[31,287,462],l:[43,287,678]},
 novia:{f:{'novia-6':37,'novia-2':9,'novia-12':61},o:[61,369,515],l:[61,375,695]},
 'piel-madura':{f:{'piel-madura-13':49},o:[49,250,503],l:[49,257,690]},
 'piel-madura-2':{f:{'piel-madura-2-20':57},o:[65,369,527],l:[65,380,770]},
 smokey:{f:{'smokey-10':53,'smokey-6':17},o:[53,357,562],l:[53,357,742]},
 social:{f:{'social-16':77},o:[77,339,573],l:[77,339,735]},
 'social-antes-despues':{f:{'social-antes-despues-21':98},o:[166,420,579],l:[166,425,770]},
 'soft-glam':{f:{'soft-glam-10':73,'soft-glam-22':125},o:[73,421,425],l:[73,425,595]},
 'sombra-dorada':{f:{'sombra-dorada-17':65,'sombra-dorada-10':13},o:[81,295,491],l:[81,298,720]},
 transformacion:{f:{'transformacion-31':139,'transformacion-21':111},o:[139,257,491],l:[139,257,668]},
 'graduacion-antes-despues':{f:{}}};
const AD={antes:[17,{left:68,top:50,width:652,height:978}],despues:[139,{left:12,top:188,width:531,height:796}]};
for(const d of ['public/foto','public/clip','public/video','public/img','w'])fs.mkdirSync(d,{recursive:true});
const get=async f=>{const r=await fetch(B+f);if(!r.ok)throw Error(f+' '+r.status);const b=Buffer.from(await r.arrayBuffer());fs.writeFileSync('public/'+f,b);return b};
const run=a=>{const r=spawnSync(ff,['-y','-v','error',...a]);if(r.status)throw Error(r.stderr.toString().slice(-600))};
// tono a mano donde la pared no sirve de referencia (ladrillo, blusa azul)
const TONO={smokey:[1.02,1,.98],social:[.975,1,1.06],'social-antes-despues':[.975,1,1.06]};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
async function cast(png){ // promedio de los grises (paredes) para quitar el tono amarillo, verde o azul
  const {data,info}=await sharp(png).resize(180).removeAlpha().raw().toBuffer({resolveWithObject:true});let r=0,g=0,b=0,n=0;
  for(let i=0;i<data.length;i+=3){const R=data[i],G=data[i+1],K=data[i+2],mx=Math.max(R,G,K),mn=Math.min(R,G,K);if(mx>70&&mx<235&&(mx-mn)/mx<.2){r+=R;g+=G;b+=K;n++}}
  if(n<data.length/3*.04)return[1,1,1];const m=(r+g+b)/3,k=.6;return[r,g,b].map(v=>clamp(1+(m/v-1)*k,.9,1.12))}
const fino=(im,s=.9,m=1.3)=>im.sharpen({sigma:s,m1:.35,m2:m});
const out=(im,n)=>im.jpeg({quality:90,chromaSubsampling:'4:4:4',mozjpeg:true}).toFile('public/foto/'+n+'.jpg');
const log=[];
for(const [v,c] of Object.entries(M)){
  await get(`video/video-${v}.mp4`);const src=`public/video/video-${v}.mp4`;
  run(['-ss','1','-i',src,'-frames:v','1','w/c.png']);const [r,g,b]=TONO[v]||await cast('w/c.png');log.push(v+' '+[r,g,b].map(x=>x.toFixed(3)));
  const G=`hqdn3d=1.5:1.5:4:4,vignette=angle=PI/9:mode=backward,colorchannelmixer=rr=${r}:gg=${g}:bb=${b},eq=gamma=1.1:contrast=1.02:saturation=0.97`;
  run(['-i',src,'-vf',G+',unsharp=5:5:0.5:3:3:0,format=yuv420p','-an','-c:v','libx264','-preset','medium','-crf','21','-movflags','+faststart',`public/clip/${v}.mp4`]);
  const need=new Set([1,...Object.values(c.f)]);for(const k of ['o','l'])if(c[k])need.add(c[k][0]);if(v==='transformacion'){need.add(AD.antes[0]);need.add(AD.despues[0])}
  const N=[...need].sort((a,b)=>a-b);
  run(['-i',src,'-vf',G+`,select='${N.map(n=>`eq(n\\,${n-1})`).join('+')}'`,'-vsync','0','w/'+v+'-%d.png']);
  const F=n=>`w/${v}-${N.indexOf(n)+1}.png`;
  await fino(sharp(F(1))).jpeg({quality:86,mozjpeg:true}).toFile(`public/clip/${v}.jpg`);
  for(const [n,k] of Object.entries(c.f))await out(fino(sharp(F(k)).resize(1080,1620,{kernel:'lanczos3'}),1.3,1.6),'foto-'+n);
  for(const [k,nm] of [['o','ojos'],['l','labios']])if(c[k]){const [n,x,y]=c[k];
    const cut=(w,h)=>({left:Math.round(clamp(x-w/2,0,720-w)),top:Math.round(clamp(y-h/2,0,1080-h)),width:w,height:h});
    await out(fino(sharp(F(n)).extract(cut(468,312)).resize(1200,800,{kernel:'lanczos3'}),1.8,2),`zoom-${v}-${nm}`);
    await out(fino(sharp(F(n)).extract(cut(390,390)).resize(960,960,{kernel:'lanczos3'}),1.8,2),`zoomsq-${v}-${nm}`)}
  if(v==='transformacion')for(const [n,[k,x]] of Object.entries(AD))await out(fino(sharp(F(k)).extract(x).resize(1080,1620,{kernel:'lanczos3'}),1.5,1.7),'foto-transformacion-'+n);
}
fs.copyFileSync('public/foto/zoom-graduacion-ojos.jpg','public/foto/zoom-graduacion-antes-despues-ojos.jpg');
for(const f of ['claudia.jpg','favicon.png','apple-touch-icon.png','humo-1.webp','humo-2.webp'])await get('img/'+f);
// imagen para compartir: foto + monograma, sin firma manuscrita
const cr=fs.readFileSync('base.html','utf8').match(/<g id="lg-cr">([\s\S]*?)<\/g>/)[1];
await sharp({create:{width:1200,height:630,channels:3,background:'#000'}}).composite([
 {input:await sharp('public/foto/foto-novia-12.jpg').resize(600,630,{fit:'cover',position:'centre'}).toBuffer(),left:600,top:0},
 {input:Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="630" viewBox="-5 -20 800 840" fill="#fff"><g transform="translate(0 70)">${cr}</g></svg>`),left:0,top:0}]).jpeg({quality:88}).toFile('public/foto/og-claudia.jpg');
fs.writeFileSync('w/log.txt',log.join('\n'));console.log(log.join('\n'));
