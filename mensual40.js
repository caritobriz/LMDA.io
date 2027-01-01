(()=>{
 const form=document.getElementById('monthly40')
 if(!form)return
 const {arrival,months,home,notes}=form.elements
 const en=document.documentElement.lang==='en'
 const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Bogota'}).format(new Date())
 arrival.min=today()
 const slug=new URLSearchParams(location.search).get('unidad')
 if(slug&&[...home.options].some(o=>o.value===slug))home.value=slug
 form.addEventListener('submit',e=>{
  e.preventDefault();arrival.min=today()
  if(!form.reportValidity())return
  const extra=notes.value.trim(),unit=home.selectedOptions[0].textContent
  const message=en?['Hi, I’m interested in coliving in Taganga.', 'Arrival: '+arrival.value,'Months: '+months.value,'Space: '+unit,extra,'Could you confirm the monthly rate and availability?']:['Hola, me interesa el coliving en Taganga.','Llegada: '+arrival.value,'Meses: '+months.value,'Alojamiento: '+unit,extra,'¿Me confirman la tarifa mensual y la disponibilidad?']
  ;(window.dataLayer=window.dataLayer||[]).push({event:'whatsapp_click',unit:home.value||'coliving',lang:en?'en':'es'})
  window.open('https://wa.me/573212021448?text='+encodeURIComponent(message.filter(Boolean).join('\n')),'_blank','noopener')
 })
 form.hidden=false
})()
