(()=>{
const dlg=document.querySelector('#trip2'),f=dlg.querySelector('iframe'),btn=document.querySelector('#go2')
let origin=btn
for(const trigger of [btn,...document.querySelectorAll("[data-enter2]")])trigger.onclick=()=>{origin=trigger;f.src='/LMDA.io/dos/?lang='+document.documentElement.lang;dlg.showModal();f.focus()}
window.addEventListener('message',e=>{if(e.source===f.contentWindow&&e.data==='close2')dlg.close()})
dlg.onclose=()=>{f.removeAttribute('src');origin.focus({preventScroll:true})}
})()
;(()=>{
const frame=document.querySelector('#duo2'),pics=frame.querySelectorAll('img'),slider=frame.querySelector('input'),buttons=document.querySelectorAll('[data-pair]')
buttons.forEach((btn,i)=>btn.onclick=()=>{
 pics[0].src=i?'/LMDA.io/dos/f2.webp':'/LMDA.io/dos/f0.webp'
 pics[1].src=i?'/LMDA.io/dos/cocina-real.webp':'/LMDA.io/dos/dormitorio.webp'
 pics[1].alt=btn.textContent
 frame.toggleAttribute('data-kitchen',!!i)
 buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn))
 slider.value=50;frame.style.setProperty('--cut','50%')
})
})()
