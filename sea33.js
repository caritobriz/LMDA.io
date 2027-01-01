(()=>{
 const $=s=>document.querySelector(s),head=$('#header'),burger=$('#burger'),lang=$('#lang'),list=$('#language');
 function menu(open){
  head.classList.toggle('menu-open',open);burger.setAttribute('aria-expanded',open);
  $('main').inert=$('footer').inert=open;
 }
 function languages(open){list.hidden=!open;lang.setAttribute('aria-expanded',open)}
 document.addEventListener('click',e=>{
  const toggle=e.target.closest('#burger'),translate=e.target.closest('#lang');
  menu(!!toggle&&!head.classList.contains('menu-open'));
  languages(!!translate&&list.hidden);
  const a=e.target.closest('[data-track]');if(a)track(a.dataset.track)
 });
 function track(event){(window.dataLayer=window.dataLayer||[]).push({event,unit:document.body.dataset.unit,lang:document.documentElement.lang})}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){
  if(!list.hidden)lang.focus();if(head.classList.contains('menu-open'))burger.focus();languages(false);menu(false)
 }});
 const f=$('.sea-form form');if(!f||f.dataset.brief||f.id==='monthly40')return;
 const {arrival,departure,guests,notes}=f.elements;
 const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Bogota'}).format(new Date());
 function range(){
  arrival.min=today();const day=new Date((arrival.value||arrival.min)+'T00:00:00Z');
  day.setUTCDate(day.getUTCDate()+1);departure.min=day.toISOString().slice(0,10)
 }
 range();arrival.oninput=range;f.hidden=false;
 f.onsubmit=e=>{
  e.preventDefault();range();if(!f.reportValidity())return;
  const message=[f.dataset.message,...[arrival,departure,guests,notes].filter(a=>a.value.trim()).map(a=>a.labels[0].textContent+' · '+a.value.trim())].join('\n');
  track('whatsapp_click');window.open('https://wa.me/573212021448?text='+encodeURIComponent(message),'_blank','noopener')
 };
})();
