/* ---------- V5: visor de fotos, agendar desde el álbum y encabezado legible ---------- */
const PKCAT={Novias:'novia',Editorial:'fotos','Sesión de fotos':'fotos',Eventos:'evento',Noche:'evento','Graduación':'evento'};
function bindPk(r){$$('[data-pk]',r).forEach(a=>a.addEventListener('click',()=>{goPk(a.dataset.pk);$('#agendaBtn').dispatchEvent(new Event('click'))}))}
const LB=document.createElement('div');LB.className='lbx';LB.hidden=true;LB.tabIndex=-1;
LB.setAttribute('role','dialog');LB.setAttribute('aria-modal','true');LB.setAttribute('aria-label','Foto ampliada');
LB.innerHTML=`<div class="lbx-st"></div><div class="lbx-cap"><p class="t-sub"></p><p class="dtx"></p></div><span class="lbx-n t-sub"></span>
<button type="button" class="lbx-x t-sub">Cerrar</button><button type="button" class="lbx-a lbx-p" aria-label="Foto anterior">←</button><button type="button" class="lbx-a lbx-q" aria-label="Foto siguiente">→</button>`;
document.body.appendChild(LB);
let lbList=[],lbI=0,lbFrom=null,lbX=null;
const lbOn=()=>!LB.hidden;
function lbShow(i){
  lbI=(i+lbList.length)%lbList.length;const p=lbList[lbI],m=p.querySelector('.gli img,.gli video'),src=m.getAttribute('src'),alt=m.getAttribute('alt')||m.getAttribute('aria-label')||'';
  $('.lbx-st',LB).innerHTML=/\.mp4$/i.test(src)?`<video src="${src}" muted loop playsinline autoplay aria-label="${alt}"></video>`:`<img src="${src}" alt="${alt}">`;
  const c=p.querySelector('.dcap'),al=ALBUMS.find(a=>a.slug===route.slug);
  $('.lbx-cap .t-sub',LB).textContent=c?c.querySelector('.t-sub').textContent:(al?al.cat:'');
  $('.lbx-cap .dtx',LB).textContent=c?c.querySelector('.dtx').textContent:(al?al.title:'');
  $('.lbx-n',LB).textContent=String(lbI+1).padStart(2,'0')+' / '+String(lbList.length).padStart(2,'0');
  LB.classList.toggle('one',lbList.length<2);
}
function lbOpen(p){
  lbList=$$('#albumBox .ph').filter(x=>!x.classList.contains('next-img')&&!x.querySelector('.cmp')&&x.querySelector('.gli img,.gli video'));
  if(!lbList.includes(p))return;lbFrom=document.activeElement;lbShow(lbList.indexOf(p));
  LB.hidden=false;H.classList.add('lbx-on');requestAnimationFrame(()=>requestAnimationFrame(()=>LB.classList.add('in')));LB.focus({preventScroll:true});
}
function lbClose(){
  LB.classList.remove('in');H.classList.remove('lbx-on');
  setTimeout(()=>{if(!LB.classList.contains('in')){LB.hidden=true;$('.lbx-st',LB).innerHTML=''}},400);
  if(lbFrom&&lbFrom.focus)lbFrom.focus({preventScroll:true});
}
$('#albumBox').addEventListener('click',e=>{const p=e.target.closest('.ph');if(p&&!e.target.closest('a,button,.cmp'))lbOpen(p)});
$('.lbx-x',LB).onclick=lbClose;$('.lbx-p',LB).onclick=()=>lbShow(lbI-1);$('.lbx-q',LB).onclick=()=>lbShow(lbI+1);
LB.addEventListener('click',e=>{if(e.target===LB||e.target.classList.contains('lbx-st'))lbClose()});
// mientras el visor está abierto, la página de atrás no se mueve
addEventListener('keydown',e=>{if(!lbOn())return;e.stopImmediatePropagation();
  if(e.key==='Escape')lbClose();else if(e.key==='ArrowRight')lbShow(lbI+1);else if(e.key==='ArrowLeft')lbShow(lbI-1);
  else if(e.key==='Tab'){const f=$$('button',LB).filter(b=>b.offsetParent),k=f.indexOf(document.activeElement);e.preventDefault();f[(k+(e.shiftKey?-1:1)+f.length)%f.length].focus()}},true);
addEventListener('wheel',e=>{if(lbOn())e.stopImmediatePropagation()},{capture:true,passive:true});
addEventListener('touchstart',e=>{if(!lbOn())return;e.stopImmediatePropagation();lbX=e.touches[0].clientX},{capture:true,passive:true});
addEventListener('touchmove',e=>{if(!lbOn())return;e.stopImmediatePropagation();e.preventDefault()},{capture:true,passive:false});
addEventListener('touchend',e=>{if(!lbOn()||lbX==null)return;const dx=e.changedTouches[0].clientX-lbX;lbX=null;if(Math.abs(dx)>50&&lbList.length>1)lbShow(lbI+(dx<0?1:-1))},{capture:true,passive:true});
addEventListener('hashchange',()=>{if(lbOn())lbClose()});
// encabezado: un velo suave detrás del menú cuando el contenido pasa por debajo (celular)
{let sv=null;(function hs(){const s=!landingOn&&cur>30;if(s!==sv){sv=s;H.classList.toggle('scd',s)}requestAnimationFrame(hs)})()}
