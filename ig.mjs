// Fotos fijas en alta calidad: reemplazan a las capturas de video. Recortes en px sobre 1096x1096.
import fs from 'fs';import sharp from 'sharp';
// retrato: x inicial (ancho 730). ojos/labios: [x, y, ancho] en proporción 3:2. cuad: [nombre, x, y, lado]
const F={
 novia:{n:'novia-12',r:270,o:[340,240,630],l:[380,480,560],c:['novia-ojos',390,190,520]},
 'piel-madura':{n:'piel-madura-13',r:270,o:[440,270,560],l:[490,595,560],c:['piel-madura-ojos',480,220,480]},
 invitada:{n:'invitada-8',r:200,o:[380,180,560],l:[400,385,560]},
 'soft-glam':{n:'soft-glam-10',r:250,o:[300,185,600],l:[325,435,560],c:['soft-glam-labios',365,380,480]},
 'glam-malva':{n:'glam-malva',r:230,o:[300,130,640],l:[340,445,560]},
 'labios-vino':{n:'labios-vino',r:230,o:[330,225,600],l:[385,470,560]}};
fs.mkdirSync('public/foto',{recursive:true});
const save=(im,n)=>im.sharpen({sigma:.7,m1:.2,m2:.8}).jpeg({quality:90,chromaSubsampling:'4:4:4',mozjpeg:true}).toFile(`public/foto/${n}.jpg`);
const cut=(k,left,top,width,height)=>sharp(`fotos-instagram/${k}.jpg`).extract({left,top,width,height});
for(const [k,f] of Object.entries(F)){
  await save(cut(k,f.r,0,730,1095).resize(1080,1620,{kernel:'lanczos3'}),'foto-'+f.n);
  for(const [t,nm] of [['o','ojos'],['l','labios']]){const [x,y,w]=f[t];await save(cut(k,x,y,w,Math.round(w/1.5)).resize(1050,700,{kernel:'lanczos3'}),`zoom-${k}-${nm}`)}
  if(f.c){const [n,x,y,s]=f.c;await save(cut(k,x,y,s,s).resize(900,900,{kernel:'lanczos3'}),'zoomsq-'+n)}
}
const cr=fs.readFileSync('base.html','utf8').match(/<g id="lg-cr">([\s\S]*?)<\/g>/)[1];
await sharp({create:{width:1200,height:630,channels:3,background:'#000'}}).composite([
 {input:await cut('novia',240,60,800,840).resize(600,630).toBuffer(),left:600,top:0},
 {input:Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="630" viewBox="-5 -20 800 840" fill="#fff"><g transform="translate(0 70)">${cr}</g></svg>`),left:0,top:0}]).jpeg({quality:90}).toFile('public/foto/og-claudia.jpg');
console.log('fotos fijas ok');
