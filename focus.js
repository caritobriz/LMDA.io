// [centre X, centre Z, camera distance, heading, elevation, target height]
window.focusZones=function({box,view,out,render,choose}){
 const unit=location.pathname.split('/')[2],en=document.documentElement.lang==='en',L=(a,b)=>en?b:a
 const [home,targets,shots]={
 dos:[[1.86,2.95,10.6,.68,.88,.56],[[2.62,1.84,5.2,.92,.99,.6],[.99,4.82,5.2,-.58,1.07,.64],[1,1.85,4.32,-.48,1.16,.58],[2.92,4.93,4.88,.4,1.18,.55]],['descanso.webp','cocina-real.webp','escritorio.webp','bano.webp']],
 tres:[[0,2.8,14,.43,.95,.57],[[2.4,4.1,7.8,-.29,.94,.8],[-1.89,2,6.56,-.73,1.03,.65],[3.13,.88,6.37,2.84,1,.72],[-1.59,4.4,5.89,.28,1.26,.58]],['cama.jpg','cocina.jpg','mesa.jpg','ducha.jpg']],
 mar:[[0,1.89,9.36,.45,.91,.54],[[.9,2.54,5.06,-.36,.86,.58],[-.68,2.5,5.37,-.53,1.04,.7],[1.56,1.02,6.12,2.68,1.18,.65],[-2.21,1.84,6.44,-.59,1.14,.53]],['bed.webp','kitchen.webp','table.webp','bath.webp']],
 cab:[[.19,0,12.86,.54,.94,.44],[[-.52,2.47,8.35,.16,.91,.57],[2.77,2.48,5.7,-.24,1.16,.64],[-2.49,.75,4.37,-1.28,1.08,.64],[1.3,-2.47,6.2,2.49,1.17,.55]],['c05.webp','c11.webp','c29.webp','c73.webp']]
 }[unit]
 const buttons=Array.from(box.querySelectorAll('[data-angle]')),panel=view.parentNode
 const toolbar=document.createElement('div'),photo=document.createElement('button'),img=new Image(),modal=document.createElement('dialog'),big=new Image()
 toolbar.className='zoomBar';photo.className='zonePhoto';modal.className='zoneLight'
 photo.hidden=true;photo.append(img);panel.append(toolbar,photo);document.body.append(modal)
 const button=(p,label,title,fn)=>{let b=document.createElement('button');b.textContent=label;b.title=title;b.setAttribute('aria-label',title);b.onclick=fn;p.append(b);return b}
 modal.append(big);button(modal,'×',L('Cerrar','Close'),()=>modal.close());modal.onclick=()=>modal.close()
 photo.onclick=()=>{big.src=img.src;big.alt=img.alt;modal.showModal()}
 let state=home.slice(),anim,frame,drag
 const draw=()=>{let [x,z,r,a,t,h]=state;render(x-r*Math.cos(t)*Math.sin(a),z-r*Math.cos(t)*Math.cos(a),a,-t,h+r*Math.sin(t))}
 function redraw(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()})}
 function focus(i){
  cancelAnimationFrame(anim)
  const dest=(targets[i]||home).slice(),start=state.slice(),time=performance.now()
  dest[3]=start[3]+Math.atan2(Math.sin(dest[3]-start[3]),Math.cos(dest[3]-start[3]))
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  out.textContent=i<0?L('Arrastra para girar. Elige una zona para acercarte y ver su foto.','Drag to rotate. Select a spot to zoom in and see its photo.'):buttons[i].dataset.note
  photo.hidden=i<0
  if(i>=0){img.src=unit==='mar'&&shots[i]==='bath.webp'?'/LMDA.io/media31/mar-bath-560.webp':'/LMDA.io/'+unit+'/'+shots[i];img.alt=unit==='mar'&&i===2?L('Mesa frente a la bahía','Table facing the bay'):buttons[i].textContent;photo.setAttribute('aria-label',L('Ampliar foto de ','Enlarge photo of ')+img.alt)}
  const snap=matchMedia('(prefers-reduced-motion: reduce)').matches||!window.WebGL2RenderingContext
  function step(now){
   const t=snap?1:Math.min(1,(now-time)/590),k=t*t*(3-2*t)
   state=start.map((n,j)=>n+(dest[j]-n)*k);draw()
   if(t<1)anim=requestAnimationFrame(step)
  }
  anim=requestAnimationFrame(step)
 }
 function zoom(f){cancelAnimationFrame(anim);state[2]=Math.min(home[2]*1.35,Math.max(3.25,state[2]*f));redraw()}
 button(toolbar,'+',L('Acercar','Zoom in'),()=>zoom(.84));button(toolbar,'−',L('Alejar','Zoom out'),()=>zoom(1/.84))
 button(toolbar,'⟲',L('Vista general','Overview'),()=>focus(-1))
 buttons.forEach((b,i)=>b.onclick=()=>focus(i))
 view.onwheel=e=>{if(!e.ctrlKey){e.preventDefault();zoom(Math.exp(Math.max(-.24,Math.min(.24,e.deltaY*.0015))))}}
 view.onpointerdown=e=>{cancelAnimationFrame(anim);drag=[e.clientX,e.clientY,state[3],state[4]];view.setPointerCapture(e.pointerId)}
 view.onpointermove=e=>{if(!drag)return;state[3]=drag[2]+(e.clientX-drag[0])*.009;state[4]=Math.max(.4,Math.min(1.55,drag[3]+(e.clientY-drag[1])*.006));redraw()}
 view.onlostpointercapture=()=>drag=null
 view.onkeydown=e=>{if(e.key==='+'||e.key==='-')zoom(e.key==='+'?.85:1.18);if(e.key==='Home')focus(-1);if(e.key.startsWith('Arrow')){e.preventDefault();cancelAnimationFrame(anim);state[3]+=(e.key==='ArrowRight')*.18-(e.key==='ArrowLeft')*.18;state[4]=Math.max(.4,Math.min(1.55,state[4]+(e.key==='ArrowUp')*.12-(e.key==='ArrowDown')*.12));redraw()}}
 new ResizeObserver(redraw).observe(view)
 const i=[1,2,4,3].indexOf(Number(new URLSearchParams(location.search).get('zone')))
 choose().then(()=>focus(i))
}
