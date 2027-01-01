(()=>{
const root=document.querySelector('#niveles'), en=document.documentElement.lang.startsWith('en'), t=(es,eng)=>en?eng:es;
const rows=[
[t('Entrada','Entrance'),'d10',t('El recorrido empieza a la altura de la carretera. Desde aquí subes por las escaleras del jardín.','Start at road level and take the garden steps up the hillside.'),[]],
[t('Jardín','Garden'),'camp',t('La Campesina tiene baño privado exterior. Para llegar, cruza la escalera hacia el jardín, sin cambiar de nivel.','La Campesina has a private outdoor bathroom. Cross the stairs towards the garden on this same level.'),[['La Campesina','campesina']]],
[t('Recepción','Reception'),'d06',t('La hamaca de colores marca la llegada a la recepción, junto a los dos estudios.','Look for the colourful hammock at reception, next to the two studios.'),[['Studio 1','studio-1'],['Studio 2','studio-2']]],
[t('Privado','Private'),null,t('Vivienda familiar. Sigue por las escaleras comunes hasta la terraza panorámica.','Private family home. Continue up the shared stairs to the panoramic terrace.'),[]],
[t('Terraza','Terrace'),'a41',t('La terraza panorámica se comparte entre los cinco alojamientos. Aquí puedes trabajar, comer o descansar frente a la bahía.','Guests from all five stays share this terrace. Work, dine or unwind overlooking the bay.'),[[t('Apto 3','Apt 3'),'apartamento-3'],['Studio 3.1','studio-3-1']]],
[t('Kiosco Kogi','Kogi hut'),'b20',t('En la terraza superior, el kiosco de palma está abierto a todos los huéspedes.','On the upper terrace, the palm-thatched hut is open to all guests.'),[[t('Ver kiosco','See the hut'),'#kiosco']]],
[t('Altillo','Loft'),'b16',t('Una escalera de madera lleva al altillo compartido del kiosco Kogi. Entre las vigas se abre la bahía.','Wooden stairs lead to the shared loft of the Kogi hut. Look out between the beams for views of the bay.'),[[t('Ver vistas','Bay views'),'#bahia']]]
];
const level=t('Nivel','Level'),steps=t('pasos','steps'),numbers=[0,53,75,null,120,null,null];
const palm='<g fill="none" stroke="#a6a582" stroke-width="1.5"><path d="M0 0Q6-18 0-38M-23-28Q-16-45 0-38Q13-51 22-33M-21-42Q-9-51 0-38Q17-42 18-22M-11-19Q-12-34 0-38L7-49"/></g>';
let art='<svg aria-hidden="true" viewBox="0 0 340 420" preserveAspectRatio="none" fill="none" stroke="#bcaa8a" stroke-linejoin="round"><defs><pattern id="earth" patternUnits="userSpaceOnUse" width="6" height="6"><path d="M0 6L6 0" stroke="#52432d"/></pattern><radialGradient id="glow"><stop stop-color="#c28240" stop-opacity=".32"/><stop offset="1" stop-color="#c28240" stop-opacity="0"/></radialGradient></defs><circle cx="66" cy="176" r="117" fill="url(#glow)" stroke="none"/><circle cx="66" cy="176" r="22" fill="#dbac6c" stroke="none"/><path d="M0 221L22 212L40 215L71 202L85 204L113 189L140 205M0 222H125M6 227h38m3 0h25m-43 6h29m4 0h11m-60 6h23" stroke="#997c54"/>';
for(let i=0;i<7;i++){
const x=[5,54,103,149,195,241,260][i], y=410-i*60;
art+='<g transform="translate('+x+' '+y+')" data-floor="'+i+'">';
if(i===0)art+='<path fill="url(#earth)" stroke="none" d="M0 0H'+(340-x)+'v60H0Z"/>';
if(i>0&&i<5)art+='<path class="walls" d="M12 0v-51h121V0z"/><path d="M5-52h135v3H5zM23 0v-20h35V0M28-20V0m8 0v-20m8 0V0m8 0v-20M64 0v-49m8 49v-41h21V0m-5-19h2m11-17h23v20h-23zM112-36v20"/>';
if(i===1||i===2)art+='<g transform="translate(-14 0) scale(1.15)">'+palm+'</g>';
if(i===4)art+='<path d="M22-49Q41-7 60-49Q42-19 22-49" fill="#b78150"/>';
if(i===5)art+='<path d="M0 0v-23h94M7-23V0m8-23V0m8-23V0m8-23V0m9-23V0m9-23V0m9-23V0m9-23V0M16 0v-60h73V0M22-52L53 0M28-52L59 0"/>';
if(i===6)art+='<path class="walls" d="M0 0v-14L34-44L68-14V0Z"/><path d="M-12-6L34-48L78-6L34-39Z" fill="#b89960"/><path d="M0-10h68M6-10V0m9-10V0m9-10V0m9-10V0m9-10V0m9-10V0m9-10V0"/>';
if(i<5)art+='<path d="M0 0'+('v-6h'+([4.9,4.9,4.6,4.6,4.6][i])).repeat(10)+'" stroke="#dfbc80" stroke-width="1.8"/>';
art+='<path class="slab" d="M0 0H'+(340-x)+'" stroke-width="2"/></g>';
}
root.innerHTML='<div class="sp-label">'+t('Corte transversal · Taganga','Hillside section · Taganga')+'</div><h2>'+t('Siete niveles.','Seven levels.')+'</h2><p>'+t('Elige un nivel para ver qué encontrarás al subir.','Choose a level to explore the climb.')+'</p><div class="lv-grid"><div class="lv-map">'+art+'</svg><div class="lv-buttons">'+rows.map(([name],i)=>'<button type="button" aria-controls="lv-detail" data-i="'+i+'"><b>0'+i+'</b><span>'+name+'</span></button>').reverse().join('')+'</div></div><div id="lv-detail" aria-live="polite"></div></div><small>'+t('Esquema sin escala. Pasos desde la carretera, no escalones. El Studio 3.1 está a 120 pasos. Para el Apto 3, en el mismo nivel, la cifra es aproximada.','Not to scale. Walking steps from the road, not stair counts. Studio 3.1 is 120 steps away. For Apt 3 on the same level, this is an estimate.')+'</small>';
function choose(i){
root.querySelectorAll('.lv-buttons button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));
root.querySelectorAll('[data-floor]').forEach(g=>g.classList.toggle('lit',+g.dataset.floor===i));
const [name,pic,copy,links]=rows[i];
root.querySelector('#lv-detail').innerHTML='<div class="lv-photo">'+(pic?'<img alt="" src="'+(pic==='camp'?'/LMDA.io/cab/c03.webp':'/LMDA.io/espacios/media/'+pic+'-720.webp')+'">':'<span>◇</span>')+'</div><div class="sp-label">'+level+' 0'+i+(numbers[i]!==null?' · ' +numbers[i]+' '+steps:'')+'</div><h3>'+name+'</h3><p>'+copy+'</p>'+links.map(([label,path])=>'<a class="sp-link" href="'+(path.startsWith('#')?path:(en?'/LMDA.io/en/':'/LMDA.io/')+path+'/')+'">'+label+' ↗</a>').join('');
}
root.querySelectorAll('.lv-buttons button').forEach(b=>b.onclick=()=>choose(+b.dataset.i));choose(4);
})();
(()=>{
 const root=document.querySelector('#niveles'),en=document.documentElement.lang.startsWith('en'),t=(a,b)=>en?b:a;
 const names=[t('Corte transversal','Cross section'),t('Maqueta 3D','3D model'),t('Recorrido POV','POV walk')];
 const btn=(id,label,txt=label)=>'<button type="button" data-act="'+id+'" aria-label="'+label+'" title="'+label+'">'+txt+'</button>';
 root.querySelector('.lv-grid').insertAdjacentHTML('beforebegin',`
 <div class="hill-tabs">${names.map((n,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+n+'</button>').join('')}</div>
 <div class="hill" data-lenis-prevent-touch hidden>
 <div class="hill-modes"><button type="button" data-act="guided" aria-pressed="true">${t('Visita guiada','Guided tour')}</button><button type="button" data-act="free" aria-pressed="false">${t('Caminata libre','Free walk')}</button></div>
 <div class="hill-stage"><div class="hill-bg"></div><canvas tabindex="0" aria-label="${t('Vista 3D. Arrastra para mirar.','3D view. Drag to look around.')}"></canvas>
 <output></output><div aria-hidden="true" class="hill-pad"><i></i></div>
 <div class="hill-tools">${btn('in',t('Acercar','Zoom in'),'+')+btn('out',t('Alejar','Zoom out'),'−')+btn('reset',t('Centrar vista','Reset view'),'↺')}</div></div>
 <div class="hill-bar">${btn('prev',t('Bajar un nivel','Level down'),'↓')+btn('play',t('Iniciar o pausar el recorrido','Play or pause walk'),'▶')+btn('next',t('Subir un nivel','Level up'),'↑')}<input type="range" value="0" min="0" step=".01" aria-label="${t('Posición en el recorrido','Walk position')}"></div>
 <p class="hill-help"></p><p class="hill-note"></p></div>`);
 const tabs=[...root.querySelectorAll('.hill-tabs button')],host=root.querySelector('.hill'),intro=root.querySelector('p'),original=intro.textContent;
 let renderer,pending,mode=0;
 async function show(m){
  mode=m;root.dataset.hill=m;
  root.querySelector('.sp-label').textContent=names[m]+' · Taganga';
  if(m&&root.querySelector('.hill-tabs').getBoundingClientRect().top>140)root.querySelector('.hill-tabs').scrollIntoView({block:'start'});host.hidden=!m;tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===m));
  intro.textContent=[original,t('Gira la maqueta con el dedo o el mouse. Usa + y − para acercarte o alejarte.','Drag to rotate the model. Zoom with + and −.'),t('Arrastra para mirar alrededor. Elige la visita guiada o explora a tu ritmo.','Drag to look around. Take the guided tour or explore at your own pace.')][m];
  if(!m){renderer?.(0);return}
  const note=host.querySelector('.hill-note');
  note.textContent=t('Preparando la vista…','Loading the view…');
  try{
   pending??=import('/LMDA.io/hill.js?v=29').then(mod=>mod.mount(root,en));renderer=await pending;
   if(m!==mode)return;renderer(m);
   note.textContent=t('Recreación aproximada basada en el recorrido por la propiedad.','Approximate reconstruction based on the property walkthrough.')
  }catch(e){console.error(e);show(0);intro.textContent=t('La vista 3D no se pudo cargar. Puedes explorar el corte.','3D could not load. Explore the cross section instead.')}
 }
 tabs.forEach((b,i)=>b.onclick=()=>show(i));
})();
