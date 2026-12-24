/* ---------- V2: secciones nuevas del inicio, filtros y accesos directos a paquetes ---------- */
$('#v2Home').innerHTML=`
<section class="sec ad"><div data-rv><h2 class="h2x"><b>Antes y</b><span>después</span></h2>
<p>Desliza la barra y mira el cambio: piel pareja, ojos definidos y labios nude. Sigue siendo ella, con todo a su favor.</p>
<a href="#/album/transformacion" class="btn">Ver la transformación</a></div>
<div class="box">${baHTML('img/foto-transformacion-antes.jpg','img/foto-transformacion-despues.jpg','full')}</div></section>
<section class="sec pr"><div class="top"><h2 class="h2x"><b>Paquetes</b><span>y precios</span></h2><p>Toca el tuyo para agendar. A domicilio en Guadalajara y zona metropolitana, con traslado desde $${DOMICILIO}.</p></div>
<div>${PAQUETES.map(k=>`<a class="row" href="#/contacto" data-pk="${k.id}"><span class="n">${k.nombre}</span><span class="i">${k.incluye}</span><span class="p">${k.desde?'desde ':''}$${k.precio.toLocaleString('es-MX')}<small>${k.por==='persona'?'por persona':'paquete completo'}</small></span></a>`).join('')}</div></section>
<section class="sec st"><h2 class="h2x"><b>Así</b><span>agendas</span></h2><ol>
<li><i>1</i><h3>Elige paquete y fecha</h3><p>Llenas el formulario, ves tu total estimado y me llega por WhatsApp.</p></li>
<li><i>2</i><h3>Aparta con el 50%</h3><p>Confirmo disponibilidad y apartas por transferencia. El resto se liquida el día del servicio.</p></li>
<li><i>3</i><h3>Tú solo disfruta</h3><p>Llego a tu casa, salón o lugar del evento. Si eres novia, antes hacemos tu prueba.</p></li></ol></section>`;
bindBA($('#v2Home'));
const goPk=id=>{const r=id&&$(`#pkGrid input[value="${id}"]`);if(r){r.checked=true;r.dispatchEvent(new Event('change'))}};
$$('[data-pk]').forEach(a=>a.addEventListener('click',()=>{goPk(a.dataset.pk);$('#agendaBtn').dispatchEvent(new Event('click'))}));
{const n=new Date();$('#d').min=new Date(n-n.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
const FL={'Todos':null,'Novias e invitadas':['Novias','Invitadas'],'Social':['Social'],'Noche y eventos':['Noche','Eventos','Graduación'],'Natural':['Glam natural'],'Piel madura':['Piel madura']};
$('#flt').innerHTML=Object.keys(FL).map((k,i)=>`<button type="button" aria-pressed="${!i}">${k}</button>`).join('');
$$('#flt button').forEach(b=>b.addEventListener('click',()=>{$$('#flt button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const g=FL[b.textContent];let n=0;[...$('#workGrid').children].forEach((t,i)=>{t.hidden=!!g&&!g.includes(ALBUMS[i].cat);if(!t.hidden){const [c,r]=place(n++);t.style.gridColumn=c;t.style.gridRow=r}})}));
$$('.wk-tabs button').forEach(b=>b.addEventListener('click',()=>{$('#flt').hidden=b.dataset.tab!=='workGrid'}));
