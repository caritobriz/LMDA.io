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
  if(i<2)return from+money(50)+t(' por persona',' per person');
  if(i===3)return from+money(n===1?90:150)+t(' para ',' for ')+guests(n);
  if(i===4&&n===4)return from+money(200)+t(' para 4',' for 4');
  return from+money(150)+t(' para 1–3',' for 1–3')+(i===2&&n>3?t('. Consulta el total para tu grupo.','. Check the total for your party.'):'')
 }
 function chat(u,n,a,b){
  const place=u?.name||'La Magia del Atardecer';
  const dates=a&&b?t(' del '+pretty(a)+' al '+pretty(b),' from '+pretty(a)+' to '+pretty(b)):'';
  return 'https://wa.me/573212021448?text='+encodeURIComponent(t('Hola, ¿hay disponibilidad en '+place+dates+' para '+guests(n)+'? ¿Cuál sería el precio total?','Hello, is '+place+' available'+dates+' for '+guests(n)+'? What would the total be?'))
 }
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
 const fire=(event,u,n)=>{(window.dataLayer=window.dataLayer||[]).push({event,room_id:u?.id||'',unit:u?.slug||'all',guests:n,lang:en?'en':'es'})};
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
  room.value=String(id);arrival.value=trip.a;departure.value=trip.b;party.value=String(trip.n);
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
 const float=document.querySelector('.float');
 if(float){
 const launcher=document.createElement('button');launcher.id='ask35';launcher.setAttribute('aria-haspopup','dialog');launcher.setAttribute('aria-label',t('Chatea con Magia','Chat with Magia'));launcher.innerHTML='<img src="/LMDA.io/img/sol.svg" alt="" width="24" height="24">Magia';float.prepend(launcher);
 let openChat;
 launcher.onclick=async()=>{
 launcher.disabled=true;
 try{
 openChat??=(await import('/LMDA.io/magia35.js')).start({units,current,price,en});
 launcher.disabled=false;openChat();fire('magia_open',current,trip.n)
 }catch{launcher.disabled=false;inquire(current?.id||0)}
 };
 }
})();
