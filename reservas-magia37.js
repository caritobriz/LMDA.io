(()=>{
 const en=document.documentElement.lang==='en',t=(a,b)=>en?b:a;
 const base='https://engine.lobbypms.com/la-magia-del-atardecer';
 const units=[
 ['studio-1',48360,'Studio 1',2,'media31/img-studio-560.webp',t('Cama doble con base circular','Double bed on a round base'),t('Terraza compartida con vista a la bahía','Shared terrace with bay views')],
 ['studio-2',48361,'Studio 2',4,'media31/dos-dormitorio-560.webp',t('Cama doble y colchón en el suelo','Double bed and floor mattress'),t('Vista al jardín y al mar','Garden and sea views')],
 ['apartamento-3',48363,t('Apartamento 3','Apartment 3'),7,'media31/tres-habitacion-560.webp',t('Cama doble, camarote y colchón bajo solicitud','Double bed, bunk bed and extra mattress on request'),t('Hamaca interior y salida a la terraza compartida','Indoor hammock and access to the shared terrace')],
 ['studio-3-1',48365,'Studio 3.1',2,'espacios/studio31.jpg',t('Cama doble','Double bed'),t('Ventanal frente a la bahía','Window overlooking the bay')],
 ['campesina',48362,'Campesina',4,'media31/cab-c03-560.webp',t('Dos camas dobles','Two double beds'),t('Balcón privado y vista parcial al mar','Private balcony and partial sea view')]
 ].map(([slug,id,name,max,img,beds,view])=>({slug,id,name,max,img,beds,view,url:(en?'/LMDA.io/en/':'/LMDA.io/')+slug+'/',book:base+'/room/'+id}));
 const current=units.find(u=>u.slug===document.body.dataset.unit);
 const unit=id=>units.find(u=>u.id===Number(id));
 const key='magia-trip-v1';
 const all=s=>Array.from(document.querySelectorAll(s));
 const el=s=>document.querySelector(s);
 const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Bogota'}).format(new Date());
 const plusDay=d=>new Date(Date.parse(d)+86400000).toISOString().slice(0,10);
 const pretty=d=>new Intl.DateTimeFormat(en?'en-GB':'es-CO',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(d));
 let trip={n:1,a:'',b:''};
 try{
  const v=JSON.parse(sessionStorage.getItem(key));
  if(v&&Number.isInteger(v.n)&&v.n>=1&&v.n<=19){
   trip.n=v.n;trip.id=unit(v.id)?.id||0;
   if(/^\d{4}-\d\d-\d\d$/.test(v.a)&&v.a>=today()&&v.b>v.a&&/^\d{4}-\d\d-\d\d$/.test(v.b)&&isFinite(Date.parse(v.b))&&isFinite(Date.parse(v.a))){trip.a=v.a;trip.b=v.b}
  }
 }catch{}
 const guests=n=>n+' '+(n===1?t('huésped','guest'):t('huéspedes','guests'));
 function price(i,n){
  const money=v=>'COP '+(v*1000).toLocaleString(en?'en-US':'es-CO');
  const from=t('Desde ','From ');
  if(i<2)return from+money(50*n)+t(' para ',' for ')+guests(n)+t(' · COP 50.000 por persona',' · COP 50,000 per person');
  if(i===3)return from+money(n===1?90:150)+t(' para ',' for ')+guests(n);
  if(i===2&&n>3)return t('Consulta el total para ','Check total for ')+guests(n);
  if(i===4&&n===4)return from+money(200)+t(' para 4',' for 4');
  return from+money(150)+t(' para 1–3',' for 1–3')+(i===2&&n>3?t('. Consulta el total para tu grupo.','. Check the total for your party.'):'')
 }
 function chat(u,n,a,b){
  const place=u?.name||'La Magia del Atardecer';
  const dates=a&&b?t(' del '+pretty(a)+' al '+pretty(b),' from '+pretty(a)+' to '+pretty(b)):'';
  return 'https://wa.me/573212021448?text='+encodeURIComponent(t('Hola, ¿hay disponibilidad en '+place+dates+' para '+guests(n)+'? ¿Cuál sería el precio total?','Hello, is '+place+' available'+dates+' for '+guests(n)+'? What would the total be?'))
 }
 const fire=(event,u,n)=>{(window.dataLayer=window.dataLayer||[]).push({event,room_id:u?.id||'',unit:u?.slug||'all',guests:n,lang:en?'en':'es'})};
 const monthlyPage=document.body.dataset.monthly==="true";
 let fallback40=()=>window.location.assign(document.body.dataset.service?'#consulta':(en?"/LMDA.io/en/":"/LMDA.io/")+"coliving/#consulta");
 if(!monthlyPage&&!document.body.dataset.service){
 const options=Array.from({length:19},(_,i)=>'<option value="'+(i+1)+'">'+guests(i+1)+'</option>').join('');
 const modal=document.createElement('dialog');modal.id='trip32';modal.setAttribute('aria-labelledby','trip-title');modal.setAttribute('data-lenis-prevent','');
 modal.innerHTML=`
 <div class="tr-top"><span>La Magia del Atardecer · Taganga</span><button type="button" class="tr-close" aria-label="${t('Cerrar','Close')}">×</button></div>
 <div class="tr-scroll" data-lenis-prevent>
 <h2 id="trip-title"></h2>
 <div class="tr-compare">
 <div class="tr-choice"><label>${t('Tamaño del grupo','Party size')} <select class="tr-guests">${options}</select></label><label><input type="checkbox" class="tr-kitchen"> ${t('Cocina privada','Private kitchen')}</label><output aria-live="polite"></output></div>
 <p class="tr-foot">${t('Tarifas de referencia por noche. Elige fechas y ocupación en LobbyPMS para ver disponibilidad, total y condiciones de pago y cancelación.','Indicative nightly rates. Choose dates and occupancy in LobbyPMS for availability, the total and payment and cancellation terms.')}</p>
 <div class="tr-list">${units.map((u,i)=>`<article>
 <a class="tr-photo" href="${u.url}"><img loading="lazy" src="/LMDA.io/${u.img}" width="112" height="82" alt=""><span>${u.name}<small>${t('Máximo ','Maximum ')}${guests(u.max)}</small><small>${t('Ver ficha','Details')} ↗</small></span></a>
 <div>${u.beds}<small>${u.view}</small></div>
 <div>${i===4?t('Nevera y cafetera, sin cocina','Fridge and coffee maker, no kitchen'):t('Cocina privada','Private kitchen')}<small>${i===4?t('Baño privado exterior, al cruzar las escaleras','Private bathroom outside, across the stairs'):t('Baño privado interior','Private indoor bathroom')}</small></div>
 <div class="tr-cost"></div>
 <div class="tr-actions"><a class="tr-gold" target="_blank" rel="noopener" data-track="booking_click" data-room-id="${u.id}" data-slug="${u.slug}" href="${u.book}" aria-label="${t('Ver disponibilidad de ','Check availability for ')+u.name}">${t('Ver fechas','Check dates')} ↗</a>
 <button class="tr-link" data-inquiry="${u.id}">WhatsApp</button></div></article>`).join('')}</div>
 <p class="tr-foot">${t('Todas las unidades tienen Wi-Fi y aire acondicionado con horario. Hay escaleras entre niveles. Para combinar varias unidades, escríbenos.','All stays have Wi-Fi and air conditioning on a schedule. Stairs connect the levels. Contact us to combine several stays.')}</p>
 <button class="tr-link" data-inquiry="0">${t('Consultar varias unidades por WhatsApp','Ask about multiple stays on WhatsApp')} ↗</button>
 </div>
 <form class="tr-form">
 <p>${t('Consulta el precio total directamente con el equipo de La Magia. Podrás revisar el mensaje antes de enviarlo.','Ask the La Magia team for the full price. You can review your message before sending it.')}</p>
 <label>${t('Alojamiento','Stay')}<select name="room"><option value="0">${t('Cualquier alojamiento o varias unidades','Any stay or multiple units')}</option>${units.map(u=>'<option value="'+u.id+'">'+u.name+' · '+t('máx. ','max ')+u.max+'</option>').join('')}</select></label>
 <div class="tr-pair"><label>${t('Llegada','Check-in')}<input type="date" name="arrival" required></label><label>${t('Salida','Check-out')}<input type="date" name="departure" required></label></div>
 <label>${t('Huéspedes','Guests')}<span class="limit34" aria-live="polite"></span><select name="party">${options}</select></label>
 <output class="tr-summary" aria-live="polite"></output>
 <button type="submit" class="tr-gold">${t('Continuar en WhatsApp','Continue to WhatsApp')} ↗</button>
 <button type="button" class="tr-link tr-back">← ${t('Comparar alojamientos','Compare stays')}</button>
 </form></div>`;
 document.body.append(modal);
 const $=s=>modal.querySelector(s),form=$('form'),{room,arrival,departure,party}=form.elements;
 const picker=$('.tr-guests'),kitchen=$('.tr-kitchen'),rows=Array.from(modal.querySelectorAll('article'));
 const list=$('.tr-compare'),summary=$('.tr-summary'),scroll=$('.tr-scroll');

 function save(){
  try{sessionStorage.setItem(key,JSON.stringify(trip))}catch{}
  all('a[data-track="whatsapp_click"]').forEach(a=>{
   if(document.body.classList.contains("sea"))return;
   if(!a.dataset.basic)a.dataset.basic=a.href;
   const dest=current||unit(trip.id);
   a.href=trip.a&&trip.b&&(!dest||dest.max>=trip.n)?chat(dest,trip.n,trip.a,trip.b):a.dataset.basic
  })
 }
 function refresh(){
  trip.n=+picker.value;save();let count=0;
  rows.forEach((row,i)=>{
   row.hidden=units[i].max<trip.n||(i===4&&kitchen.checked);
   if(!row.hidden)count++;
   row.querySelector('.tr-cost').textContent=price(i,trip.n)
  });
  $('.tr-choice output').textContent=trip.n>7?t('Se necesitan varias unidades. Consulta disponibilidad para tu grupo.','Multiple stays required. Ask about availability for your group.'):count+t(' de 5 por capacidad y filtros',' of 5 match your criteria')
 }
 function show(kind){
  const comparing=kind==='compare';modal.classList.toggle('tr-small',!comparing);
  form.hidden=comparing;list.hidden=!comparing;
  $('#trip-title').textContent=comparing?t('Compara tu estancia.','Compare stays.'):t('Tu consulta por WhatsApp.','Your WhatsApp enquiry.');
  if(!modal.open){modal.showModal();document.documentElement.classList.add('tr-lock')}
  scroll.scrollTop=0;$('.tr-close').focus({preventScroll:true})
 }
 function compare(){
  picker.value=String(trip.n);refresh();show('compare');fire('compare_open',current,trip.n)
 }
 function validate(){
  arrival.min=today();departure.min=arrival.value?plusDay(arrival.value):plusDay(today());
  const u=unit(room.value),n=+party.value;
  const limit=u?.max||19;
  $('.limit34').textContent=(u?u.name:t('Varias unidades','Multiple stays'))+t(' · Máximo ',' · Maximum ')+guests(limit);
  for(const opt of party.options) opt.disabled=+opt.value>limit;
  const bad=u&&n>u.max,dates=arrival.value&&departure.value&&arrival.validity.valid&&departure.validity.valid;
  party.setCustomValidity(bad?t('Elige otro alojamiento o varias unidades.','Choose another stay or multiple units.'):'');
  const nights=dates?(Date.parse(departure.value)-Date.parse(arrival.value))/86400000:0;
  summary.textContent=bad?u.name+t(' admite hasta ',' sleeps up to ')+guests(u.max)+t('. Elige otra opción.','. Choose another option.'):nights?nights+(nights===1?t(' noche',' night'):t(' noches',' nights'))+' · '+guests(n):t('La consulta no confirma la reserva.','An enquiry does not confirm a booking.');
  summary.classList.toggle('tr-error',!!bad);
  if(!bad&&dates){trip={n,id:u?.id||0,a:arrival.value,b:departure.value};save()}else if(!arrival.value||!departure.value){trip.a=trip.b='';save()}
 }
 function inquire(id){
  room.value=String(unit(id)?.max<trip.n?0:id);arrival.value=trip.a;departure.value=trip.b;party.value=String(trip.n);
  validate();show('ask');fire('inquiry_open',unit(id),trip.n)
 }
 picker.onchange=kitchen.onchange=refresh;
 form.oninput=()=>{if(arrival.value&&departure.value<=arrival.value)departure.value='';validate()};
 form.onsubmit=e=>{
  e.preventDefault();validate();if(!form.reportValidity())return;
  const u=unit(room.value);fire('whatsapp_click',u,+party.value);
  window.open(chat(u,+party.value,arrival.value,departure.value),'_blank','noopener')
 };
 $('.tr-back').onclick=()=>{trip.n=+party.value;compare()};
 $('.tr-close').onclick=()=>modal.close();
 modal.onclose=()=>document.documentElement.classList.remove('tr-lock');
 document.addEventListener('click',e=>{
  const action=e.target.closest('[data-compare32],[data-inquiry]');if(!action)return;
  if(action.hasAttribute('data-compare32'))compare();else inquire(+action.dataset.inquiry||(action.closest('.tr-entry')?trip.id||0:0))
 });
 save();
 all('.tr-entry').forEach(b=>b.hidden=false);
 if(location.hash==='#comparar')compare()
 const cards=all('#estancias .room')
 if(cards.length===5){
 const area=document.createElement('div');area.className='search37'
 area.innerHTML='<label>'+t('¿Cuántos viajan?','How many guests?')+' <select>'+options+'</select></label><button type="button" class="btn" data-compare32>'+t('Comparar opciones','Compare stays')+'</button><a href="'+base+'" target="_blank" rel="noopener" data-track="booking_click">'+t('Ver calendario de reservas','Open booking calendar')+' ↗</a><output aria-live="polite"></output>'
 const entry=document.querySelector('#estancias .tr-entry');entry.before(area);entry.querySelector('[data-compare32]').hidden=true
 const people=area.querySelector('select')
 const draw=()=>{
 people.value=String(trip.n)
 const many=trip.n>7
 area.querySelector('button').hidden=many
 let count=0
 cards.forEach((a,i)=>{
 const u=units[i];a.hidden=!many&&trip.n>u.max
 if(!a.hidden)count++
 a.querySelector('strong').textContent=t('Por noche · ','Per night · ')+price(i,many?1:trip.n)
 })
 area.querySelector('output').textContent=many?t('Para este grupo se necesitan varios alojamientos. Consulta la distribución por WhatsApp.','Your party needs multiple stays. Ask us about combinations on WhatsApp.'):count+t(' de 5 por capacidad. Confirma disponibilidad y total en el calendario.',' of 5 fit your group. Confirm availability and totals in the calendar.')
 }
 people.value=String(trip.n);people.onchange=()=>{trip.n=+people.value;trip.id=0;save();draw();fire('guest_filter',null,trip.n)}
 modal.addEventListener('close',draw);draw()
 }

 fallback40=()=>inquire(current?.id||0)
 }
 const float=document.querySelector('.float');
 if(float){
 const launcher=document.createElement('button');launcher.id='ask35';launcher.setAttribute('aria-haspopup','dialog');const chatLabel=t('Pregúntale a Magia','Ask Magia');
 launcher.setAttribute('aria-label',chatLabel);
 launcher.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M21 11.5c0 4.6-4 8.2-9 8.2a10 10 0 0 1-4.1-.9L3 21l1.3-5.2A7.7 7.7 0 0 1 3 11.5C3 6.9 7 3.3 12 3.3s9 3.6 9 8.2Z"/><path stroke-width="2.5" d="M8 11.5h.01m4 0h.01m4 0h.01"/></svg><span>'+chatLabel+'</span>';
 const waLink=float.querySelector('.wa');
 if(waLink){const label=document.createElement('span');label.textContent='WhatsApp';waLink.append(label)}
 float.prepend(launcher);
 function makeChat(){
// Local nearest-neighbour intent classifier. No guest messages leave the browser.
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const examples={
 wifi:'wifi|wi fi|internet speed|conexion internet|teletrabajo|remote work|work remotely|coworking|videollamadas|coliving|velocidad de internet|trabajar desde casa',
 arrival:'check in|check out|hora de llegada|a que hora puedo entrar|hora de salida|late arrival|early arrival|llegar tarde|salir temprano|arrival time|departure time',
 stairs:'escalones|escaleras|stairs|steps|acceso|movilidad reducida|wheelchair|silla de ruedas|ascensor|elevator|maletas',
 rules:'reglas|normas de la casa|house rules|fiestas|visitas|visitantes|parties|visitors|quiet hours|silencio',
 air:'aire acondicionado|air conditioning|ventilador|aircon|horario del aire|ac',
 bath:'baño privado|bathroom|shower|ducha|baño exterior|toilet',
 money:'precios|cuanto cuesta|cuanto vale|tarifas|valor por noche|precio por persona|cuanto cobran|rates|price|how much|nightly cost|budget|presupuesto|barato|cheapest',
 cancel:'cancelar|cancelacion|cancellation policy|refund|devolucion|metodos de pago|payment|deposito|anticipo',
 book:'reservar|hay cupo|disponibilidad|tienen disponible|booking|book now|available|availability|fechas|dates|quiero hacer una reserva',
 tour:'fotos|photos|pictures|tour|virtual|recorrido|3d|360|video|plano',
 contact:'whatsapp|contacto|telefono|contact|phone number|talk to someone|hablar con alguien|recepcion|persona real|human',
 where:'ubicacion|direccion|como llegar|donde estan|directions|address|location|where are you|playa|beach|mapa',
 group:'grupo grande|empresas|equipo de trabajo|business stays|team trip|corporate|whole property|toda la casa',
 long:'mes completo|mensual|estadias largas|long stay|monthly|por un mes|one month|semanas|weeks',
 water:'agua potable|agua del grifo|tap water|drinking water',
 rooms:'recomiendame|cual me recomiendas|alojamientos|que opciones hay|recommend|help me choose|choose a stay|camas|beds|habitaciones|rooms|capacidad|capacity|cuantos caben|how many guests|alojamiento|compare|comparar|couple|pareja'
}
function features(s){
 const a=new Set()
 for(const w of clean(s).split(' ')){
  if(/^(el|la|los|que|hay|de|a|en|con|para|an|is|the|in|do|you|for|and|can|i|me|un|una|tienen)$/.test(w))continue
  a.add(w);const z='^'+w+'$';for(let i=0;i<z.length-2;i++)a.add(z.slice(i,i+3))
 }
 return a
}
const training=Object.entries(examples).flatMap(([k,v])=>v.split('|').map(s=>[k,clean(s),features(s)]))
function intent(q){
 const s=' '+clean(q)+' ',f=features(s);let best=.46,kind=''
 for(const [k,label,g] of training){
  let n=0;for(const token of g)if(f.has(token))n++
  const score=s.includes(' '+label+' ')?1+label.length/100:n/Math.sqrt(g.size*f.size)
  if(score>best){best=score;kind=k}
 }
 return kind
}
const nums='cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve'.split(' ')
const eng='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ')
function parse(q){
 let s=clean(q),room=[/\b(?:e?studio|estudio) 1\b/,/\be?studio 2\b/,/\b(?:apartamento|apto|apartment|apt) 3\b/,/\be?studio 3(?: 1)?\b/,/\bcampesina\b/].findIndex(r=>r.test(s))
 s=s.replace(/\b(?:e?studio|apto|apartamento|apartment|apt) (?:3 1|[123])\b/g,'').split(' ').map(w=>nums.indexOf(w)>0?nums.indexOf(w):eng.indexOf(w)>0?eng.indexOf(w):w).join(' ').trim()
 const parts=[...s.matchAll(/\b(\d{1,2}) (?:adultos?|adults?|ninos?|children|kids?|menores?)\b/g)]
 const n=parts.length?parts.reduce((v,m)=>v+ +m[1],0):Number(s.match(/\b(\d{1,2}) (?:personas?|huespedes?|people|guests?|pax)\b/)?.[1]||s.match(/(?:^|\b(?:somos|we are|para|for|party of|grupo de) )(\d{1,2})(?! (?:dobles|double|noches|nights|camas|beds|semanas|weeks|meses|months|dias|days|mil))\b/)?.[1]||(/\b(pareja|couple)\b/.test(s)?2:0))
 const money=q.toLowerCase().match(/(?:\$|cop\s*)?(\d{2,3})(?:[.,]?000|\s*mil|k\b)/)
 return {room,n,limit:money?+money[1]*1000:0,kitchen:/\b(cocina\w*|kitchen\w*|cook)\b/.test(s)&&!/(sin cocina|no kitchen)/.test(s),sea:/\b(mar|bahia|ocean|sea|bay|vista)\b/.test(s),double:/\b(2 camas|2 beds|2 double|separate beds)/.test(s),s}
}
function start({units,current,price,en}){
 const t=(a,b)=>en?b:a,root=en?'/LMDA.io/en/':'/LMDA.io/',base='https://engine.lobbypms.com/la-magia-del-atardecer'
 const panel=document.createElement('dialog');panel.id='magia35';panel.lang=en?'en':'es';panel.setAttribute('aria-labelledby','m35title');panel.setAttribute('data-lenis-prevent','')
 panel.innerHTML=`<div class="m35head"><img src="/LMDA.io/img/sol.svg" width="40" height="40" alt=""><div><strong id="m35title">Magia</strong><small>${t('Anfitriona virtual','Virtual host')}</small></div><button type="button" class="m35reset">${t('Reiniciar','Reset')}</button><button type="button" class="m35x" aria-label="${t('Cerrar','Close')}">×</button></div><div class="m35log" role="log" aria-live="polite"></div><div class="m35quick"></div><form><input required maxlength="250" autocomplete="off" aria-label="${t('Pregunta para Magia','Ask Magia')}" placeholder="${t('Escribe tu pregunta…','Ask me a question…')}"><button aria-label="${t('Enviar','Send')}">↑</button></form><a class="m35wa" target="_blank" rel="noopener" data-track="whatsapp_click">${t('Hablar con el equipo por WhatsApp','Chat with our team on WhatsApp')} ↗</a>`
 document.body.append(panel)
 const el=s=>panel.querySelector(s),log=el('.m35log'),quick=el('.m35quick'),input=el('input')
 let n,selected,filters
 function add(tag,txt,parent=log,cls=''){const a=document.createElement(tag);a.className=cls;a.textContent=txt;parent.append(a);return a}
 function link(parent,txt,url){const a=add('a',txt,parent);a.href=url;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener';a.dataset.track='booking_click'}else a.onclick=()=>panel.close();return a}
 function say(txt){return add('p',txt)}
 function chips(items){quick.replaceChildren();for(const [label,key] of items){add('button',label,quick).onclick=()=>answer(label,key)}}
 let mode=''
 const serviceNames={biz:t('Empresas','Business stays'),ally:t('Convenios','Partnerships'),event:t('Eventos','Events'),shoot:t('Foto y video','Photo and film')}
 const servicePaths={biz:t('/LMDA.io/empresas/','/LMDA.io/en/business-stays/'),ally:t('/LMDA.io/convenios/','/LMDA.io/en/partnerships/'),event:t('/LMDA.io/eventos/','/LMDA.io/en/events/'),shoot:t('/LMDA.io/fotografia-y-producciones/','/LMDA.io/en/photo-video/')}
 function service(q,key){
  const s=clean(q)
  let next=Object.hasOwn(servicePaths,key)?key:''
  if(!next&&!key){
   if(/\b(fotografia|fotografo|fotografos|locacion|rodaje|produccion|producciones|sesion de fotos|video comercial|photo shoot|photoshoot|photography|filming|film production|shoot|fotografia comercial)\b/.test(s))next='shoot'
   else if(/\b(eventos?|capacitaciones?|capacitacion|talleres?|celebracion|fiesta|cumpleanos|yoga|events?|workshop|party|birthday|venue|meeting|training)\b/.test(s))next='event'
   else if(/\b(convenios?|afiliados|bienestar empresarial|fondo de empleados|cooperativa|partnerships?|employee benefits)\b/.test(s))next='ally'
   else if(/\b(empresas?|corporativo|viaje de trabajo|equipo de trabajo|retiro empresarial|business stays?|corporate|team retreat)\b/.test(s))next='biz'
  }
  if(!next&&(!mode||key==='vacation'||key==='co'||/\b(coliving|co living|mensual|monthly|vacaciones|vacation)\b/.test(s))){mode='';return false}
  mode=next||mode;monthly=false
  const event=mode==='event'||mode==='shoot'
  const text={
   biz:t('Podemos alojar hasta 19 huéspedes entre cinco espacios, según fechas. Algunas camas se comparten. Indica cuántas camas separadas necesita tu equipo.','Five stays accommodate up to 19 guests, subject to dates. Some beds are shared. Tell us how many separate beds you need.'),
   ally:t('Hay convenios para empresas, fondos y familias todo el año. Puede pagar la empresa o cada beneficiario. Las tarifas se negocian según fechas, volumen y disponibilidad.','Year-round agreements for companies, cooperatives and families. The company or individual pays. Rates depend on dates, volume and availability.'),
   event:t('La terraza principal admite hasta 30 personas según montaje. Organizamos encuentros tranquilos y capacitaciones, sin fiestas grandes ni música alta. Mobiliario extra bajo cotización.','The main terrace takes up to 30 people depending on layout. Quiet gatherings and workshops only, no large parties or loud music. Extra furniture on request at a separate cost.'),
   shoot:t('Consulta sesiones de 2, 4 u 8 horas en las terrazas, jardines o miradores. Requieren autorización y contratación aparte del hospedaje. Hay que proteger la privacidad de los huéspedes.','Ask about 2, 4 or 8 hours on the terraces, in the gardens or at the lookouts. Shoots require prior approval and separate hire. Respect guest privacy.')
  }
  if(/factura|invoice|invoicing/.test(s))say(t('La facturación electrónica aún no está habilitada. Consulta tus requisitos antes de contratar.','Electronic invoicing is not currently available. Please check your requirements before booking.'))
  else if(event&&/sillas|mesas|chairs|tables|catering|decoracion/.test(s))say(t('Podemos cotizar mesas y sillas adicionales. Otros servicios dependen de proveedores y se confirman aparte.','We can quote extra tables and chairs. Other services depend on suppliers and separate confirmation.'))
  else if(event&&/capacidad|capacity|personas|people|guests|ruido|noise|fiesta|party/.test(s))say(text.event)
  else say(text[mode])
  link(log,serviceNames[mode]+' →',servicePaths[mode])
  link(log,t('Solicitar cotización','Request a quote')+' →',servicePaths[mode]+'#consulta')
  if(event)link(log,t('Recorrido 3D','3D tour')+' →',root+t('espacios/','spaces/')+'#niveles')
  el('.m35wa').href='https://wa.me/573212021448?text='+encodeURIComponent(t('Hola, quisiera información sobre ','Hi, I would like information about ')+serviceNames[mode]+'.')
  chips([...Object.keys(serviceNames).filter(k=>k!==mode).map(k=>[serviceNames[k],k]),[t('Vacaciones','Vacation'),'vacation'],['Coliving','co']])
  return true
 }
 let monthly=monthlyPage
 const monthMenu=()=>chips([[t('Mensualidad','Monthly rate'),'co'],[t('Qué incluye','What’s included'),'includes'],[t('Condiciones','Terms'),'terms'],[t('Espacios y 3D','Spaces and 3D'),'tours'],[t('Vacaciones','Vacation'),'vacation']])
 function coReply(q,key){
  const s=clean(q)
  const home=root+'coliving/'
  if(key==='vacation'||/\b(vacaciones|vacation|nightly|por noche|per night)\b/.test(s)){
   monthly=false;n=0;filters={};selected=-1
   say(t('Para estancias por noche, consulta las tarifas de vacaciones.','For nightly stays, check vacation rates.'))
   link(log,t('Ver vacaciones','See vacation stays'),root+'#estancias');menu();wa();return
  }
  monthly=true
  const room=parse(q).room
  if(room>=0)selected=room
  const u=units[selected]
  let a
  if(key==='tours'||/\b(3d|tour|recorrido|alojamientos|espacios|spaces|rooms|photos|fotos)\b/.test(s)){
   say(t('Los cinco espacios están disponibles en modalidad mensual, según fechas.','All five spaces offer monthly stays, subject to availability.'))
   for(const v of units)link(log,v.name+' · 3D →',home+v.slug+'/#recorrido')
  }else{
   if(/lavander|ropa personal|laundry/.test(s))a=t('El lavado de ropa personal se solicita con costo adicional.','Personal laundry is available on request for an extra fee.')
   else if(/visita|visit|mascota|perro|gato|pet\b|pets|dog|cat\b/.test(s))a=t('Solicita las visitas con anticipación. Las visitas y las mascotas tienen costo adicional.','Request visits in advance. Visitors and pets both incur extra fees.')
   else if(/wifi|wi fi|internet|respaldo|backup|energia|power/.test(s))a=t('Wifi compartido de 300 Mbps. Puede haber cortes. No hay conexión de respaldo ni planta eléctrica.','Shared 300 Mbps Wi-Fi. Outages can occur. No backup connection or generator.')
   else if(/aire|air conditioning|\bac\b/.test(s))a=t('El aire acondicionado funciona de 6 p. m. a 8 a. m.','Air conditioning runs from 6 pm to 8 am.')
   else if(/agua|water|cafe|coffee/.test(s))a=t('El agua potable está incluida. El agua del grifo no se bebe. No se incluye café.','Drinking water is provided. Tap water is not drinkable. Coffee is not included.')
   else if(key==='terms'||/contrato|deposit|contract|descuento|discount|terms/.test(s))a=t('Mínimo 3 meses, contrato firmado, pago mensual anticipado y depósito de garantía. Consulta posibles descuentos por 6 o 12 meses por WhatsApp.','Minimum 3 months, signed agreement, advance monthly payment and security deposit. Ask on WhatsApp about potential discounts for 6 or 12 months.')
   else if(key==='includes'||/inclu|limpieza|clean|sabana|toalla|linen|towel/.test(s))a=t('Espacio amoblado, servicios, agua potable, wifi y acceso a las áreas sociales. Limpieza con cambio de sábanas y toallas una vez por semana.','Furnished accommodation, utilities, drinking water, Wi-Fi and access to shared spaces. Weekly cleaning includes fresh sheets and towels.')
   else if(/coliving|co living|mes|month|tarifa|precio|cost|rate|valor|cuanto|disponib|availab|reserv|book|price/.test(s)||key==='co')a=t('Coliving desde COP 1.500.000 al mes. Mínimo 3 meses, pago mensual anticipado. Confirma la tarifa de tu espacio y las fechas por WhatsApp.','Coliving from COP 1,500,000 per month. Minimum 3 months, paid monthly in advance. Confirm your rate and dates on WhatsApp.')
   else a=t('Consulta este detalle con el equipo por WhatsApp.','Please check this detail with the team on WhatsApp.')
   say(a);link(log,t('Consultar coliving','Ask about coliving')+' →',home+(u?'?unidad='+u.slug:'')+'#consulta')
  }
  monthMenu();wa()
 }
 const menu=()=>chips([['Coliving','co'],[serviceNames.biz,'biz'],[serviceNames.event,'event'],[t('Ayúdame a elegir','Help me choose'),'choose'],[t('Precios','Rates'),'money'],[t('Ver fechas','Check dates'),'book'],[t('Recorrido 3D','3D tour'),'tour']])
 function wa(){
 if(monthly){el('.m35wa').href='https://wa.me/573212021448?text='+encodeURIComponent(t('Hola, ¿me confirman la disponibilidad y la tarifa mensual del coliving en Taganga?','Hi, could you confirm monthly coliving rates and availability in Taganga?')+' '+(units[selected]?.name||''));return}
 const u=units[selected];el('.m35wa').href='https://wa.me/573212021448?text='+encodeURIComponent(t('Hola, vi la web y quisiera consultar sobre ','Hi, I visited your site and would like to ask about ')+(u?.name||'La Magia del Atardecer')+(n?t(' para ',' for ')+n+t(' personas',' guests'):'')+'.')
 }
 function reset(){
 n=0;selected=units.indexOf(current);filters={};input.value='';log.replaceChildren()
 mode='';if(document.body.dataset.service){service('',document.body.dataset.service);return}
 monthly=monthlyPage;if(monthly){coReply('coliving','co');return}
 say(t('¡Hola! Soy Magia. ','Hi, I’m Magia. ')+(current?t('¿Qué quieres saber de ','What would you like to know about ')+current.name+'?':t('¿Cuántas personas vienen a Taganga? Puedo ayudarte a elegir entre cinco alojamientos.','How many are coming to Taganga? I can help you choose from five stays.')))
 menu();wa()
 }
 function card(i){
 const u=units[i],box=add('div','',log,'m35card'),row=add('div','',box),im=add('img','',row);im.alt='';im.src='/LMDA.io/'+u.img
 const title=add('div','',row);add('strong',u.name,title);add('small',t('Máximo ','Up to ')+u.max+t(' huéspedes',' guests'),title)
 add('p',u.beds+' · '+u.view+'. '+(i===4?t('Baño privado exterior. Nevera y cafetera, sin cocina.','Private external bathroom. Fridge and coffee maker, no kitchen.'):t('Cocina y baño privados.','Private kitchen and bathroom.')),box)
 add('small',t('Por noche · ','Per night · ')+price(i,n||1),box)
 const links=add('div','',box);link(links,t('Fotos','Photos'),u.url+'#ambientes');link(links,'3D',u.url+'#recorrido');link(links,t('Ver fechas','Check dates')+' ↗',u.book)
 }
 function group(){
 say(n>19?t('La capacidad total es de 19 huéspedes. No podemos alojar a todo el grupo.','The property sleeps up to 19. We cannot accommodate the whole group.'):t('El alojamiento más grande admite 7 personas. Entre los cinco hay hasta 19 plazas, según disponibilidad. Consulta una combinación con el equipo.','Our largest stay sleeps 7. All five together sleep up to 19, subject to availability. Ask the team about combining stays.'))
 link(log,t('Ver distribución del grupo','See group options'),root+t('empresas/','business-stays/'))
 }
 function recommend(p,kind){
 if(n>7&&kind!=='choose'){selected=-1;return group()}
 if(p.room>=0)selected=p.room
 if(kind==='choose'){selected=-1;filters={};n=0;say(t('¿Cuántos viajan? También puedes escribir “somos 4 y queremos cocina”.','How many are travelling? You can also type “4 guests with a kitchen”.'));chips([1,2,3,4,5,6,7].map(i=>[String(i),'rooms']).concat([['8+','group']]));return}
 if(p.kitchen||p.sea||p.double||p.limit||p.n&&kind!=='book'&&kind!=='money')selected=p.room
 for(const key of ['kitchen','sea','double','limit'])if(p[key])filters[key]=p[key]
 if(selected>=0&&units[selected].max<n){say(units[selected].name+t(' admite como máximo ',' sleeps up to ')+units[selected].max+t(' personas. Estas opciones tienen más espacio.',' guests. These options have more space.'));selected=-1}
 let ids=selected>=0?[selected]:[0,1,2,3,4].filter(i=>units[i].max>=n&&(!filters.kitchen||i!==4)&&(!filters.sea||[1,3,4].includes(i))&&(!filters.double||[2,4].includes(i)))
 if(filters.limit&&selected<0){
 if(!n){say(t('¿Cuántos viajan? Usaré ese presupuesto en COP por noche para todo el grupo.','How many guests? I’ll use that COP budget per night for the whole party.'));return}
 ids=ids.filter(i=>[50*n,50*n,150,n===1?90:150,n===4?200:150][i]*1000<=filters.limit)
 }
 ids.sort((a,b)=>filters.sea&&a===3?-1:filters.sea&&b===3?1:units[a].max-units[b].max)
 if(!ids.length){say(t('No encuentro una opción que cumpla todo. Reinicia para cambiar los filtros o consulta al equipo.','I can’t match all those requirements. Reset to change filters or ask our team.'));return}
 if(ids.length===1)selected=ids[0]
 say(kind==='book'?t('Elige las fechas en LobbyPMS para ver disponibilidad y total en tiempo real.','Choose dates in LobbyPMS for live availability and totals.'):t('Tarifas orientativas en COP. Confirma el total para tus fechas en «Ver fechas».','Indicative COP rates. Check dates for the final total.'))
 ids.forEach(card)
 if(ids.length>1)chips(ids.map(i=>[units[i].name,'rooms']))
 }
 function answer(q,key){
 q=q.trim();if(!q)return
 input.value='';const last=add('p',q,log,'m35me');menu()
 if(service(q,key)){log.scrollTop=last.offsetTop-log.offsetTop-8;return}
 if(key==='vacation'){coReply(q,key);log.scrollTop=last.offsetTop-log.offsetTop-8;return}
 if(monthly||key==='co'||/\b(coliving|co living|mensual|mensuales|monthly|meses|months)\b/.test(clean(q))){coReply(q,key);log.scrollTop=last.offsetTop-log.offsetTop-8;return}
 const p=parse(q);if(p.n&&q!=='8+')n=p.n;if(q==='8+'){n=0;selected=-1}if(p.room>=0)selected=p.room
 let k=key||intent(q)
 if(!key&&/\b(mascotas?|pets?|dogs?|perros?|cats?|gatos?|parking|parqueadero|piscina|pool)\b/.test(p.s))k='unknown'
 if(!key&&!['unknown','cancel','arrival','air'].includes(k)&&/\b(reservar|disponibilidad|available|availability|book)\b/.test(p.s))k='book'
 const u=units[selected]
 const info={
 wifi:t('Wi-Fi compartido de 300 Mbps. Puede haber cortes de luz o internet. Hay mesas en las terrazas y escritorios en varios alojamientos.','Shared 300 Mbps Wi-Fi. Power and internet may drop out. There are terrace tables and desks in several stays.'),
 arrival:t('Entrada de 2 a 6 p. m. y salida antes de las 11 a. m. Coordina tu llegada con el equipo.','Check in from 2 to 6 pm and check out before 11 am. Arrange your arrival with the team.'),
 stairs:t('Estamos en una ladera con escaleras entre siete niveles. Si te preocupa el acceso, consulta la ruta con el equipo antes de reservar.','We’re on a hillside with stairs between seven levels. If access is a concern, ask about the route before booking.'),
 rules:t('Solo se admiten huéspedes registrados. No se permiten fiestas. Revisa las reglas de tu alojamiento antes de reservar.','Registered guests only. No parties. Check the rules for your stay before booking.'),
 air:t('En los cinco alojamientos, el aire acondicionado funciona de 6 p. m. a 8 a. m.','Air conditioning runs from 6 pm to 8 am in all five stays.'),
 bath:t('Los cinco tienen baño privado. En Campesina está fuera de la habitación, al cruzar el descanso de las escaleras, en el mismo nivel.','All five have private bathrooms. Campesina’s is outside the room, across the stair landing on the same level.'),
 cancel:t('El pago y la cancelación dependen de la tarifa. Revisa las condiciones en LobbyPMS antes de confirmar. Para una reserva existente, contacta al equipo.','Payment and cancellation depend on the rate. Read the terms in LobbyPMS before confirming. For an existing booking, contact our team.'),
 contact:t('Usa el enlace de WhatsApp de abajo para hablar con el equipo. También puedes llamar al +57 321 202 1448.','Use the WhatsApp link below to reach the team or call +57 321 202 1448.'),
 where:t('Estamos en la Calle 2 #18-207, Taganga, Santa Marta, a unos 300 metros del mar. Hay escaleras desde la vía.','Find us at Calle 2 #18-207, Taganga, Santa Marta, about 300 metres from the sea. There are steps from the road.'),
 long:t('Para varias semanas o meses, pide una cotización con fechas y número de huéspedes.','For several weeks or months, request a quote with dates and guest count.'),
 water:t('El agua del grifo no es potable.','Tap water is not safe to drink.')
 }
 if(k==='book'&&n>7)selected=-1
 if(info[k]){
 say(info[k])
 if(['where','contact','stairs','wifi','long'].includes(k))link(log,t('Más información','More information')+' →',root+({where:t('contacto/','contact/'),contact:t('contacto/','contact/'),stairs:t('espacios/','spaces/'),wifi:'coliving/',long:'#weeks43'}[k]))
 else if(u)link(log,u.name+' →',u.url+'#antes')
 }else if(k==='group')group()
 else if(k==='tour'){
 say(t('Elige un recorrido. Las medidas del modelo son aproximadas.','Choose a tour. Model dimensions are approximate.'))
 for(const r of u?[u]:units)link(log,r.name+' →',r.url+'#recorrido')
 link(log,t('Terrazas y jardines','Terraces and gardens')+' →',root+t('espacios/','spaces/'))
 }else if(['rooms','book','money','choose'].includes(k)||(!k&&(p.n||p.kitchen||p.sea||p.double||p.limit||p.room>=0)))recommend(p,k)
 else if(/^(hola|hello|hi|buenas|hey|gracias|thanks)$/.test(p.s))say(t('¿En qué te ayudo? Puedes preguntarme por camas, tarifas o cómo llegar.','How can I help? Ask about beds, prices or directions.'))
 else say(t('No tengo ese dato confirmado. El equipo puede ayudarte por WhatsApp.','I can’t confirm that detail. Our team can help on WhatsApp.'))
 wa();log.scrollTop=last.offsetTop-log.offsetTop-8
 }
 el('form').onsubmit=e=>{e.preventDefault();answer(input.value)}
 el('.m35reset').onclick=reset;el('.m35x').onclick=()=>panel.close()
 panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}}
 reset();return ()=>panel.showModal()
}

return start}
 let openChat;
 launcher.onclick=async()=>{
 launcher.disabled=true;
 try{
 openChat??=makeChat()({units,current,price,en});
 launcher.disabled=false;openChat();fire('magia_open',current,trip.n)
 }catch{launcher.disabled=false;fallback40()}
 };
 }
})();
