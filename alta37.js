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
   for(const path of ['react.production.min','react-dom.production.min','fade'])await new Promise((resolve,reject)=>{let a=document.createElement('script');a.src='/lib/'+path+'.js';a.onload=resolve;a.onerror=reject;document.head.append(a)})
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
const adsKey='magia-meta-v1',pixel='4132297357065487'
let ads='',installed=false
try{ads=localStorage.getItem(adsKey)||''}catch{}
const production=['lamagiadelatardecer.com','www.lamagiadelatardecer.com'].includes(location.hostname)
function enableMeta(){
 if(!production||ads!=='yes'||installed||window.fbq)return
 installed=true
 const fb=window.fbq=window._fbq=function(){fb.callMethod?fb.callMethod.apply(fb,arguments):fb.queue.push(arguments)}
 fb.push=fb;fb.loaded=true;fb.version='2.0';fb.queue=[]
 fb('set','autoConfig',false,pixel)
 fb('init',pixel)
 fb('track','PageView')
 const unit=/^\/(?:en\/)?(?:coliving\/)?(studio-1|studio-2|studio-3-1|apartamento-3|campesina)\/?$/.exec(location.pathname)?.[1]
 if(unit)fb('track','ViewContent',{content_name:unit})
 const push=data.push.bind(data)
 data.push=function(...args){
  const count=push(...args)
  if(ads==='yes')for(const e of args){
   if(e?.event==='booking_click')fb('trackCustom','BookingClick')
   if(e?.event==='whatsapp_click')fb('trackCustom','WhatsAppClick')
  }
  return count
 }
 const script=document.createElement('script')
 script.async=true;script.src='https://connect.facebook.net/en_US/fbevents.js'
 document.head.append(script)
}
function clearCookies(pattern){
 for(const item of document.cookie.split(';')){
  const name=item.trim().split('=')[0]
  if(pattern.test(name))for(const domain of ['','; domain='+location.hostname,'; domain=lamagiadelatardecer.com'])
   document.cookie=name+'=; Max-Age=0; path=/'+domain
 }
}
function choose(){
 if($('#analytics37'))return
 const box=document.createElement('aside');box.id='analytics37';box.setAttribute('aria-label',t('Privacidad','Privacy'))
 box.style.cssText='flex-wrap:wrap;max-height:65dvh;overflow:auto;z-index:1001;justify-content:center'
 box.innerHTML='<div style="width:100%">'+t('Cookies opcionales. Puedes reservar sin aceptarlas. ','Optional cookies. You can book without accepting them. ')+'<a href="'+t('/privacidad/','/en/privacy/')+'">'+t('Privacidad','Privacy')+'</a></div>'
 function option(label,checked){
  const row=document.createElement('label'),input=document.createElement('input')
  input.type='checkbox';input.checked=checked
  input.style.cssText='appearance:auto;display:inline-block;width:17px;height:17px;flex:none;margin:0 8px 0 0;accent-color:#c2a064'
  row.style.cssText='display:flex;align-items:center;width:100%;cursor:pointer;min-height:32px'
  row.append(input,label);box.append(row);return input
 }
 const analytics=option(t('Google Analytics · medir visitas y clics','Google Analytics · measure visits and clicks'),consent==='yes')
 const meta=option(t('Meta · compartir visitas y clics para medir y personalizar anuncios','Meta · share visits and clicks to measure and personalise ads'),ads==='yes')
 function save(a,m){
  consent=a?'yes':'no';ads=m?'yes':'no'
  try{localStorage.setItem(key,consent);localStorage.setItem(adsKey,ads)}catch{}
  box.remove()
  if(!m){
   if(installed)window.fbq('consent','revoke')
   clearCookies(/^_fb[pc]$/)
  }
  if(!a){window['ga-disable-'+id]=true;clearCookies(/^_ga($|_)/)}
  if((!a&&$('#ga37'))||(!m&&installed)){location.reload();return}
  if(a){window['ga-disable-'+id]=false;enable()}
  if(m)enableMeta()
 }
 for(const [label,act] of [[t('Rechazar todo','Reject all'),()=>save(false,false)],[t('Guardar selección','Save selection'),()=>save(analytics.checked,meta.checked)],[t('Aceptar todo','Accept all'),()=>save(true,true)]]){
  const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=act;box.append(b)
 }
 document.body.append(box)
}
window.addEventListener('storage',e=>{if(active&&[key,adsKey,null].includes(e.key))location.reload()})
if(active){
 if(consent==='yes')enable()
 if(ads==='yes')enableMeta()
 if(!consent||!ads)choose()
 if(pref){pref.hidden=false;pref.onclick=choose}
}
if(!window.document.querySelector('script[src*="app.js"],script[src*="sea33.js"]'))document.addEventListener('click',e=>{let a=e.target.closest('[data-track]');if(a)data.push({event:a.dataset.track,unit:document.body.dataset.unit,lang:document.documentElement.lang})})
})()
