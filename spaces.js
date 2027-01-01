document.addEventListener('DOMContentLoaded',()=>{
 const motion=!matchMedia('(prefers-reduced-motion:reduce)').matches;
 for(const root of document.querySelectorAll('.sp-unit,.sp-hero')){
  const rail=root.querySelector('.sp-cards'),pics=[...root.querySelectorAll('.sp-scene')];
  let i=0,start;
  const move=dir=>{
   if(rail){
    let x=rail.scrollLeft+dir*(rail.children[1].offsetLeft-rail.children[0].offsetLeft),max=rail.scrollWidth-rail.clientWidth;
    if(dir>0&&rail.scrollLeft>=max-2)x=0;
    if(dir<0&&rail.scrollLeft<=2)x=max;
    rail.scrollTo({left:x,behavior:motion?'smooth':'instant'});return
   }
   i=(i+dir+pics.length)%pics.length;
   pics.forEach((p,k)=>p.setAttribute('aria-hidden',String(k!==i)));
   root.querySelector('.sp-control span').textContent='0'+(i+1)+' / 04'
  };
  root.querySelectorAll('.sp-control button').forEach((b,n)=>b.onclick=()=>move(n?1:-1));
  if(rail)continue;
  root.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
  root.addEventListener('touchend',e=>{
   if(!start)return;
   const t=e.changedTouches[0],x=start.clientX-t.clientX;
   if(Math.abs(x)>Math.max(48,Math.abs(t.clientY-start.clientY)*1.5))move(Math.sign(x));
   start=null
  },{passive:true});
  if(motion&&innerWidth>830&&window.gsap&&window.ScrollTrigger){
   gsap.fromTo(root.querySelector('.sp-scenes'),{scale:1.12,yPercent:-4},{scale:1.16,yPercent:4,ease:'none',scrollTrigger:{trigger:root,start:'top bottom',end:'bottom top',scrub:.55}})
  }
 }
});
