(()=>{
const en=document.documentElement.lang==='en',t=(a,b)=>en?b:a,$=s=>document.querySelector(s)
const bar=$('.float'),actions=$('#header .actions'),book=actions?.querySelector('.book')
if(bar&&book){
 const dock=document.createElement('div');dock.className='dock37';document.body.append(dock)
 const size=matchMedia('(max-width:740px)')
 const ask=bar.querySelector('#ask35')
 const align=()=>{
  if(size.matches){if(ask)bar.prepend(ask);dock.append(bar,book)}
  else{document.body.append(bar);if(ask)actions.append(ask);actions.append(book)}
 }
 align();size.addEventListener('change',align)
}
const end=$('#closing')
if(end&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!navigator.connection?.saveData&&document.querySelector('script[src*="app.js"]')){
 const obs=new IntersectionObserver(async entries=>{
  if(!entries.some(e=>e.isIntersecting))return
  obs.disconnect()
  try{
   for(const path of ['react.production.min','react-dom.production.min','fade'])await new Promise((resolve,reject)=>{let a=document.createElement('script');a.src='/LMDA.io/lib/'+path+'.js';a.onload=resolve;a.onerror=reject;document.head.append(a)})
   if(end.getBoundingClientRect().top>innerHeight&&window.FadeContent)ReactDOM.createRoot(end).render(React.createElement(FadeContent,{duration:1.18,threshold:.15,effect:'fade',blur:5},React.createElement('div',{dangerouslySetInnerHTML:{__html:end.innerHTML}})))
  }catch{}
 },{rootMargin:'1200px'});obs.observe(end)
}
const id=document.querySelector('meta[name="ga4-measurement"]')?.content||''
const pref=$('.pref37'),key='magia-analytics-v1',data=window.dataLayer=window.dataLayer||[]
const active=!['localhost','127.0.0.1'].includes(location.hostname)&&/^G-[A-Z0-9]{6,}$/.test(id)
let consent=''
try{consent=localStorage.getItem(key)||''}catch{}
function enable(){
 if(!active||$('#ga37'))return
 const script=document.createElement('script');script.id='ga37';script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+id+'&l=magiaMetrics'
 const queue=window.magiaMetrics=[]
 function ga(){queue.push(arguments)}
 ga('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
 ga('js',new Date());ga('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname})
 const push=data.push.bind(data)
 data.push=function(...args){
 const len=push(...args)
 for(const e of args)if(e&&['booking_click','whatsapp_click','explore_view','magia_open','compare_open','inquiry_open','tour_close','guest_filter'].includes(e.event)){
 const fields={};for(const k of ['lang','unit','room_id','guests','view_type'])if(e[k]!=null)fields[k]=e[k]
 ga('event',e.event,{...fields,send_to:id})
 }
 return len}
 document.head.append(script)
}
function choose(){
 if($('#analytics37'))return
 const box=document.createElement('aside');box.id='analytics37';box.setAttribute('aria-label',t('Privacidad','Privacy'))
 box.innerHTML='<span>'+t('¿Permites medir visitas y clics con Google Analytics? ','Allow Google Analytics to measure visits and clicks? ')+'<a href="'+t('/LMDA.io/privacidad/','/LMDA.io/en/privacy/')+'">'+t('Privacidad','Privacy')+'</a></span>'
 for(const choice of ['no','yes']){
 const b=document.createElement('button');b.textContent=choice==='yes'?t('Aceptar','Accept'):t('Rechazar','Decline')
 b.onclick=()=>{consent=choice;try{localStorage.setItem(key,choice)}catch{}box.remove()
 if(choice==='yes')enable()
 else if($('#ga37')){window['ga-disable-'+id]=true;for(const item of document.cookie.split(';')){const name=item.trim().split('=')[0];if(/^_ga($|_)/.test(name))for(const domain of ['', '; domain='+location.hostname,'; domain='+location.hostname.split('.').slice(1).join('.')])document.cookie=name+'=; Max-Age=0; path=/'+domain}location.reload()}}
 box.append(b)
 }
 document.body.append(box)
}
window.addEventListener('storage',e=>{if(e.key===key&&active&&e.newValue!==consent)location.reload()})
if(active){if(consent==='yes')enable();else if(!consent)choose();if(pref){pref.hidden=false;pref.onclick=choose}}
if(!window.document.querySelector('script[src*="app.js"],script[src*="sea33.js"]'))document.addEventListener('click',e=>{let a=e.target.closest('[data-track]');if(a)data.push({event:a.dataset.track,unit:document.body.dataset.unit,lang:document.documentElement.lang})})
})()
