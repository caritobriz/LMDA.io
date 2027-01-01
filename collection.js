for(const root of document.querySelectorAll('.quotes')){
 const rail=root.querySelector('.rail'),filters=root.querySelectorAll('[data-filter]'),[prev,next]=root.querySelectorAll('.railctrl button'),output=root.querySelector('output');
 const en=document.documentElement.lang.startsWith('en'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let cards=[],step=1,visible=1;
 function update(){
  const first=Math.min(Math.max(0,cards.length-visible),Math.round(rail.scrollLeft/step));
  const end=Math.min(cards.length,first+visible);
  const msg=(visible>1?(first+1)+'–'+end:first+1)+(en?' of ':' de ')+cards.length;
  if(output.textContent!==msg)output.textContent=msg;
  prev.hidden=next.hidden=cards.length<=visible;
 }
 function measure(){
  step=cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:rail.clientWidth;
  step=Math.max(1,step);
  visible=Math.max(1,Math.round((rail.clientWidth+parseFloat(getComputedStyle(rail).gap||0))/step));
  update()
 }
 function choose(source){
  filters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===source));
  cards=Array.from(rail.children).filter(c=>{
   c.hidden=source!=='all'&&c.dataset.source!==source;return !c.hidden
  });
  rail.scrollLeft=0;measure();
  window.ScrollTrigger?.refresh()
 }
 function move(dir){
  const max=rail.scrollWidth-rail.clientWidth;
  let left=rail.scrollLeft+step*dir;
  if(dir>0&&rail.scrollLeft>=max-2)left=0;
  if(dir<0&&rail.scrollLeft<=2)left=max;
  rail.scrollTo({left,behavior:reduced.matches?'instant':'smooth'})
 }
 filters.forEach(b=>b.onclick=()=>choose(b.dataset.filter));
 prev.onclick=()=>move(-1);next.onclick=()=>move(1);
 rail.addEventListener('scroll',update,{passive:true});
 rail.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}};
 choose(filters[0]?.dataset.filter||'all');
 new ResizeObserver(measure).observe(rail)
}
