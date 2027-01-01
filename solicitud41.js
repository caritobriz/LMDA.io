(()=>{
 const form=document.querySelector('form[data-brief]')
 if(!form)return
 const {arrival,departure,kind,beds,count}=form.elements
 const en=document.documentElement.lang==='en'
 function validate(){
  if(arrival)arrival.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Bogota'}).format(new Date())
  if(departure){
   const date=new Date((arrival.value||arrival.min)+'T00:00:00Z')
   date.setUTCDate(date.getUTCDate()+1)
   departure.min=date.toISOString().slice(0,10)
  }
  if(beds)beds.max=count.value||19
 }
 const choose=i=>{if(kind.options[i])kind.selectedIndex=i}
 document.querySelectorAll('.offers41 a[href="#consulta"]').forEach((a,i)=>a.addEventListener('click',()=>choose(i)))
 if(document.body.dataset.service==='event'){document.querySelectorAll('.offers41 a[href="#consulta"]').forEach((a,i)=>a.addEventListener('click',()=>{form.elements.namedItem('length').selectedIndex=[1,2,0][i]}))}
 if(document.body.dataset.service==='shoot'){
  document.querySelectorAll('.offers41 a').forEach((a,i)=>a.addEventListener('click',()=>{
   form.elements.namedItem('length').selectedIndex=[0,2,3][i];choose(i)
  }))
 }
 form.addEventListener('input',validate)
 form.addEventListener('submit',e=>{
  e.preventDefault();validate()
  if(!form.reportValidity())return
  const lines=[form.dataset.brief]
  for(const control of form.querySelectorAll('input,select')){
   const v=control.value.trim()
   if(v)lines.push(control.closest('label').querySelector('span').textContent+' · '+v)
  }
  ;(window.dataLayer=window.dataLayer||[]).push({event:'whatsapp_click',unit:document.body.dataset.unit,lang:en?'en':'es'})
  window.open('https://wa.me/573212021448?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener')
 })
 validate();form.hidden=false
})()
