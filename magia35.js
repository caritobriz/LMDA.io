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
export function intent(q){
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
export function parse(q){
 let s=clean(q),room=[/\b(?:e?studio|estudio) 1\b/,/\be?studio 2\b/,/\b(?:apartamento|apto|apartment|apt) 3\b/,/\be?studio 3(?: 1)?\b/,/\bcampesina\b/].findIndex(r=>r.test(s))
 s=s.replace(/\b(?:e?studio|apto|apartamento|apartment|apt) (?:3 1|[123])\b/g,'').split(' ').map(w=>nums.indexOf(w)>0?nums.indexOf(w):eng.indexOf(w)>0?eng.indexOf(w):w).join(' ').trim()
 const parts=[...s.matchAll(/\b(\d{1,2}) (?:adultos?|adults?|ninos?|children|kids?|menores?)\b/g)]
 const n=parts.length?parts.reduce((v,m)=>v+ +m[1],0):Number(s.match(/\b(\d{1,2}) (?:personas?|huespedes?|people|guests?|pax)\b/)?.[1]||s.match(/(?:^|\b(?:somos|we are|para|for|party of|grupo de) )(\d{1,2})(?! (?:dobles|double|noches|nights|camas|beds|semanas|weeks|meses|months|dias|days|mil))\b/)?.[1]||(/\b(pareja|couple)\b/.test(s)?2:0))
 const money=q.toLowerCase().match(/(?:\$|cop\s*)?(\d{2,3})(?:[.,]?000|\s*mil|k\b)/)
 return {room,n,limit:money?+money[1]*1000:0,kitchen:/\b(cocina\w*|kitchen\w*|cook)\b/.test(s)&&!/(sin cocina|no kitchen)/.test(s),sea:/\b(mar|bahia|ocean|sea|bay|vista)\b/.test(s),double:/\b(2 camas|2 beds|2 double|separate beds)/.test(s),s}
}
export function start({units,current,price,en}){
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
 const menu=()=>chips([[t('Ayúdame a elegir','Help me choose'),'choose'],[t('Precios','Rates'),'money'],[t('Ver fechas','Check dates'),'book'],[t('Recorrido 3D','3D tour'),'tour']])
 function wa(){
 const u=units[selected];el('.m35wa').href='https://wa.me/573212021448?text='+encodeURIComponent(t('Hola, vi la web y quisiera consultar sobre ','Hi, I visited your site and would like to ask about ')+(u?.name||'La Magia del Atardecer')+(n?t(' para ',' for ')+n+t(' personas',' guests'):'')+'.')
 }
 function reset(){
 n=0;selected=units.indexOf(current);filters={};input.value='';log.replaceChildren()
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
 const p=parse(q);if(p.n&&q!=='8+')n=p.n;if(q==='8+'){n=0;selected=-1}if(p.room>=0)selected=p.room
 let k=key||intent(q)
 if(!key&&/\b(mascotas?|pets?|dogs?|perros?|cats?|gatos?|parking|parqueadero|piscina|pool)\b/.test(p.s))k='unknown'
 if(!key&&k!=='unknown'&&k!=='cancel'&&/\b(reservar|disponibilidad|available|availability|book)\b/.test(p.s))k='book'
 const u=units[selected]
 const info={
 wifi:t('Wi-Fi compartido de 300 Mbps. Puede haber cortes de luz o internet. Hay mesas en las terrazas y escritorios en varios alojamientos.','Shared 300 Mbps Wi-Fi. Power and internet may drop out. There are terrace tables and desks in several stays.'),
 arrival:selected===0?t('Studio 1 tiene entrada de 3 a 9 p. m. y salida antes de las 11 a. m.','Studio 1 check-in is 3–9 pm. Check out before 11 am.'):selected===1?t('Studio 2 tiene entrada de 2 a 6 p. m. o hasta las 7 con cita previa. Salida antes de las 11 a. m.','Studio 2 check-in is 2–6 pm or until 7 pm by arrangement. Check out before 11 am.'):t('El horario depende del alojamiento. Confirma la hora con el equipo antes de viajar.','Times vary by stay. Check with our team before travelling.'),
 stairs:t('Estamos en una ladera con escaleras entre siete niveles. Si te preocupa el acceso, consulta la ruta con el equipo antes de reservar.','We’re on a hillside with stairs between seven levels. If access is a concern, ask about the route before booking.'),
 rules:t('Solo se admiten huéspedes registrados. No se permiten fiestas. Revisa las reglas de tu alojamiento antes de reservar.','Registered guests only. No parties. Check the rules for your stay before booking.'),
 air:t('Los cinco alojamientos tienen aire acondicionado en horario nocturno. Confirma las horas para tu estancia con el equipo.','All five stays have air conditioning at night. Confirm the hours with our team.'),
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
 if(['where','contact','stairs','wifi','long'].includes(k))link(log,t('Más información','More information')+' →',root+({where:t('contacto/','contact/'),contact:t('contacto/','contact/'),stairs:t('espacios/','spaces/'),wifi:'coliving/',long:t('estadias-largas/','long-stays/')}[k]))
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
