(()=>{
'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const {photos,figures,lang,unitName='Studio 1',tour}=JSON.parse($('#assets').textContent);
const en=lang==='en', L=(es,uk)=>en?uk:es;
const cabin=tour==='/LMDA.io/cab/',mar=tour==='/LMDA.io/mar/',third=cabin||mar||tour==='/LMDA.io/tres/',second=third||tour==='/LMDA.io/dos/';
const home=!!$('.opening'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const gs=window.gsap,ST=window.ScrollTrigger;
if(gs&&ST)gs.registerPlugin(ST);
const animate=!!(!reduced&&gs&&ST);
const smooth=animate&&window.Lenis?new Lenis({lerp:.115,smoothWheel:true,allowNestedScroll:true,prevent:el=>el.tagName==='DIALOG'}):null;
if(smooth){
 smooth.on('scroll',ST.update);gs.ticker.add(t=>smooth.raf(t*1000));gs.ticker.lagSmoothing(0);
}
const go=(v,force=false)=>{
 const top=typeof v==='number'?v:scrollY+v.getBoundingClientRect().top;
 if(smooth)smooth.scrollTo(top,{duration:force?.5:1.12,force:true});
 else window.scrollTo({top,behavior:reduced?'instant':'smooth'})
};
const track=(event,params={})=>{(window.dataLayer=window.dataLayer||[]).push({event,unit:document.body.dataset.unit,room_id:document.body.dataset.room,lang,...params})};
document.addEventListener('click',e=>{let a=e.target.closest('[data-track]');if(a)track(a.dataset.track,{unit:a.dataset.slug||document.body.dataset.unit,room_id:a.dataset.roomId||document.body.dataset.room,location:a.closest('#trip32')?'compare':a.closest('header')?'header':a.closest('footer')?'footer':'explorer'})});
const head=$('#header'),langMenu=$('#language'),burger=$('#burger');
let anchor=-1,deckPin,heroPin,active=0;
function navUpdate(){
 const hero=home?$('.opening').getBoundingClientRect():null;
 head.classList.toggle('light',!home||hero.bottom<innerHeight-8||head.classList.contains('menu-open'));
 if(home){
  const sec=$('#ubicacion').getBoundingClientRect().top<innerHeight*.45?3:$('#estancias').getBoundingClientRect().top<innerHeight*.45?2:-1;
  if(anchor!==sec){anchor=sec;$$('nav a[data-section]').forEach(a=>{if(+a.dataset.section===sec)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
 }
}
function langOpen(show){langMenu.hidden=!show;$('#lang').setAttribute('aria-expanded',String(show))}
function menu(show){document.querySelector('main').inert=show;document.querySelector('footer').inert=show;if(show)smooth?.stop();else if(head.classList.contains('menu-open'))smooth?.start();head.classList.toggle('menu-open',show);burger.setAttribute('aria-expanded',String(show));navUpdate()}
burger.onclick=()=>{menu(!head.classList.contains('menu-open'));langOpen(false)};
$('#lang').onclick=()=>{langOpen(langMenu.hidden);menu(false)};
document.addEventListener('click',e=>{
 if(!e.target.closest('.langs'))langOpen(false);
 if(!e.target.closest('#burger')&&head.classList.contains('menu-open'))menu(false)
});
let oldW=innerWidth;addEventListener('resize',()=>{if(oldW!==innerWidth){menu(false);langOpen(false);oldW=innerWidth}});
addEventListener('scroll',navUpdate,{passive:true});navUpdate();
for(const a of $$('a[href]')){
 const u=new URL(a.href,location.href);
 if(u.origin!==location.origin||u.pathname!==location.pathname)continue;
 if(u.hash||a.classList.contains('brand'))a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return;
  const el=$(u.hash||'#inicio');if(!el)return;
  e.preventDefault();menu(false);if(u.hash==='#main')el.focus({preventScroll:true});if(!window.offlineVisit)history.replaceState(null,'',u.hash||u.pathname);
  if(u.hash==='#inicio'||!u.hash)go(0);
  else go(Math.max(0,el.getBoundingClientRect().top+scrollY-72));
 });
}
function hero(){
 const scenes=$$('.scene'),verses=$$('.verse');
 let ix=-1;const step=gs?gs.utils.wrap(0,3):i=>(i+3)%3;
 function mark(i){if(i===ix)return;ix=i;verses.forEach((el,k)=>el.setAttribute('aria-hidden',String(k!==i)));$('.scenenum').textContent='0'+(i+1);$('.track b').style.width=(100*(i+1)/3)+'%';$('#captionScene').textContent=photos[[10,11,12][i]][1]}
 mark(0);
 if(animate){
  const tl=gs.timeline({defaults:{ease:'none'}});
  const mobile=()=>matchMedia('(max-width:740px)').matches;
  tl.to('.scene0 img',{scale:()=>mobile()?1.48:1.82,transformOrigin:'35% 33%',duration:1.45},0)
    .to('.scene0',{xPercent:()=>mobile()?0:-9,duration:1.45},0)
    .fromTo('.scene1',{opacity:0},{opacity:1,duration:.55},.81)
    .fromTo('.scene1 img',{scale:1.03},{scale:1.31,transformOrigin:'19% 52%',duration:1.67},.81)
    .fromTo('.scene2',{opacity:0},{opacity:1,duration:.64},1.89)
    .fromTo('.scene2 img',{scale:1.025},{scale:1.14,transformOrigin:'42% 77%',duration:1.11},1.89);
  for(let i=0;i<3;i++){
    if(i)tl.fromTo(verses[i],{y:20,autoAlpha:0},{y:0,autoAlpha:1,duration:.28,ease:'power1.out'},i+.01);
    if(i<2)tl.to(verses[i],{y:-23,autoAlpha:0,duration:.34},i+.66)
  }
  heroPin=ST.create({trigger:'.opening',id:'atardecer',pin:'.travel',start:'top top',end:()=>'+='+Math.round(innerHeight*(mobile()?1.48:2.1)),animation:tl,scrub:.31,anticipatePin:1,invalidateOnRefresh:true,onUpdate:s=>mark(Math.min(2,Math.floor(s.progress*3)))});
  gs.from('.headline>*',{opacity:0,y:17,duration:.72,ease:'power3.out',stagger:.07,clearProps:'opacity,transform'});
 }
 function select(i){
  i=step(i);
  if(heroPin)go(heroPin.start+(heroPin.end-heroPin.start)*[0,.505,.965][i],true);
  else{scenes.forEach((s,j)=>{s.style.opacity=i===j?'1':'0';verses[j].style.opacity=i===j?'1':'0'});mark(i)}
 }
 $('#sceneNext').onclick=()=>select(ix+1);$('#scenePrev').onclick=()=>select(ix-1);
 let touch;
 $('.travel').addEventListener('touchstart',e=>touch=e.touches[0],{passive:true});
 $('.travel').addEventListener('touchend',e=>{
  if(!touch||e.touches.length)return;const t=e.changedTouches[0],dx=touch.clientX-t.clientX;
  if(Math.abs(dx)>62&&Math.abs(dx)>2*Math.abs(touch.clientY-t.clientY))select(ix+Math.sign(dx));
  touch=null;
 },{passive:true})
}
let ztop=1;
function selectTab(i){
 if(i===active)return;
 const out=$$('.detailshot')[active],next=$$('.detailshot')[i];
 active=i;$$('.item button').forEach((b,k)=>{b.setAttribute('aria-expanded',String(i===k));$('#info'+k).hidden=i!==k});
 $$('.detailshot').forEach((a,j)=>{a.inert=i!==j;a.classList.toggle('current',i===j)});
 if(animate){
  out.style.clipPath='none';next.style.zIndex=++ztop;
  gs.killTweensOf([out,next]);
  gs.fromTo(next,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:.78,ease:'power3.inOut'});
 }else{$$('.detailshot').forEach((a,j)=>a.style.clipPath=i===j?'none':'inset(0 100% 0 0)')}
}
function details(){
 $$('.item button').forEach((b,i)=>b.onclick=()=>{
  if(deckPin){
   const y=deckPin.start+(deckPin.end-deckPin.start)*(i+.5)/4;
   if(smooth)smooth.scrollTo(y,{immediate:true,force:true});else window.scrollTo(0,y);
   ST.update();selectTab(i);return
  }

  else selectTab(i)
 });
 if(!animate)return;
 const mm=gs.matchMedia();
 mm.add('(min-width: 921px) and (min-height: 655px)',()=>{
  if(!$('.item')||$('.details').offsetHeight>innerHeight+6)return;
  deckPin=ST.create({trigger:'.features',pin:'.details',start:'top top',end:()=>'+='+innerHeight*1.52,anticipatePin:1,onUpdate:s=>selectTab(Math.min(3,Math.floor(s.progress*4)))});
  return()=>{deckPin=null}
 });
 gs.fromTo('.vista img',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.vista',start:'top bottom',end:'bottom top',scrub:true}});
 for(const selector of ['.deck','.modelPic']){
  gs.fromTo(selector,{clipPath:'inset(0% 0% 18% 0% round 4px)'},{clipPath:'inset(0% 0% 0% 0% round 4px)',ease:'power2.out',duration:1.25,scrollTrigger:{trigger:selector,start:'top 93%',once:true}})
 }
}
if(home)hero();if($(".features"))details();
if(animate){
 for(const el of $$('main h2,.photos h1')){
  gs.from(el,{opacity:.08,y:27,duration:1.08,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true},clearProps:'opacity,transform'});
 }
 if($('.allphotos'))gs.from('.allphotos .shot',{y:28,opacity:0,duration:.65,stagger:.045,clearProps:'opacity,transform'});
}
if(window.React&&window.ReactDOM&&window.FadeContent&&animate){
 const H=React.createElement,root=$('#closing');
 const content=root.innerHTML;
 const dom=ReactDOM.createRoot(root);
 dom.render(H(FadeContent,{duration:1.18,threshold:.15,effect:'fade',blur:5},H('div',{dangerouslySetInnerHTML:{__html:content}})));
}
function refresh(){if(animate)ST.refresh();if(smooth)smooth.resize();navUpdate()}
$$('details').forEach(d=>d.addEventListener('toggle',refresh));
addEventListener('load',()=>{
 refresh();
 if(['#estudio','#recorrido','#ubicacion','#estancias','#resenas'].includes(location.hash)&&$(location.hash)){
  const target=scrollY+$(location.hash).getBoundingClientRect().top-72;
  if(smooth)smooth.scrollTo(target,{immediate:true});else window.scrollTo(0,target);
 }
});
document.fonts?.ready.then(refresh);
const dialog=$('#viewer'),box=$('#lightbox'),frame=$('#frame'),tabs=$('#switch');
let openedFrom=null;
function show(d){
 if(d.open)return;
 openedFrom=document.activeElement;menu(false);langOpen(false);
 smooth?.stop();document.body.classList.add('modal');d.showModal();
 if(!reduced)d.animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
}
for(const d of [dialog,box]){
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('close',()=>{
  if(d===dialog){frame.replaceChildren();track('tour_close')}
  else $('#largephoto').removeAttribute('src');
  document.body.classList.remove('modal');smooth?.start();openedFrom?.focus({preventScroll:true})
 })
}
let lastZone=0;
function compareViews(){
 const points=L(['General','Cama','Cocina','Escritorio','Baño'],['Overview','Bed','Kitchen','Desk','Bathroom']);
 if(cabin)points[2]=L('Balcón','Balcony');if(mar)points[3]=L('Mesa','Table');if(third)points.push(cabin?L('Jardín','Garden'):mar?L('Ventanal','Bay view'):L('Terraza','Terrace'));const shots=['studio','paso','meson','work','ducha'];
 const cmp=document.createElement('div');
 cmp.className='comparison';
 cmp.innerHTML='<div class="split"><figure><img><figcaption>'+L('Foto real','Photograph')+'</figcaption></figure><figure><img><figcaption>'+L('Modelo 3D','3D model')+'</figcaption></figure></div><div class="points"></div><p>'+L('Las medidas y el punto de vista del modelo son aproximados.','Model dimensions and viewpoints are approximate.')+'</p>';
 const bar=cmp.querySelector('.points'),[photo,render]=cmp.querySelectorAll('img');
 function change(n){
  lastZone=second?[0,1,2,4,3,5][n]:n;
  photo.alt=points[n]+' · '+L('foto real','photograph');render.alt=points[n]+' · 3D';
  photo.src=second?photos[(cabin?[4,0,5,6,7,17]:[0,4,5,6,7,3])[n]][0]:'/LMDA.io/img/'+shots[n]+'.webp';render.src=mar&&n===3?'/LMDA.io/mar/table3d.webp':second?tour+'f'+[0,1,2,4,3,5][n]+'.webp':'/LMDA.io/img/vista-'+n+'.webp';
  Array.from(bar.children).forEach((bt,i)=>bt.setAttribute('aria-pressed',String(n===i)));
  $('#vlabel').textContent=unitName+' · '+points[n];
  if(!reduced)cmp.querySelector('.split').animate([{opacity:.5},{opacity:1}],{duration:340})
 }
 points.forEach((name,n)=>{let bt=document.createElement('button');bt.textContent=name;bt.onclick=()=>change(n);bar.append(bt)});
 frame.append(cmp);change(second?[0,1,2,4,3,5][lastZone]:lastZone);
}
const real2=cabin?[0,4,12,6,13,5,14,17,7,11,15,18,2,16]:mar?[0,4,1,5,13,6,7,11,3,12,14,2]:third?[0,4,15,1,13,6,5,16,7,14,11,3,12,2]:[0,4,5,6,7,1,11,2,3]
function mediaPanel(){
 const stage=document.createElement('div');stage.className='insideMedia'
 stage.innerHTML='<img><video playsinline muted controls preload="none" src="'+tour+'visita.mp4"  hidden></video><div><button>←</button><span></span><button>→</button><button>Video 3D</button></div>'
 const [prev,next,toggle]=stage.querySelectorAll('button'),img=stage.querySelector('img'),video=stage.querySelector('video'),caption=stage.querySelector('span')
 let i=0
 function change(offset){
  i=(i+offset+real2.length)%real2.length
  video.pause();video.hidden=true;img.hidden=false;if(modelButton)modelButton.textContent="Video 3D"
  ;[img.src,img.alt]=photos[real2[i]];caption.textContent=(i+1)+' / '+real2.length;toggle.textContent=third?cabin?L('Fotos en video','Photo reel'):L('Video real','Real video'):'Video 3D'
 }
 prev.onclick=()=>change(-1);next.onclick=()=>change(1);
 const modelButton=third?document.createElement('button'):null
 if(third){modelButton.textContent='Video 3D';toggle.after(modelButton)}
 function watch(model){
  const url=tour+(model&&third?'recorrido.mp4':'visita.mp4')
  if(img.hidden&&video.getAttribute('src')===url)return change(0)
  video.pause();video.src=url;img.hidden=true;video.hidden=false;caption.textContent=''
  toggle.textContent=third&&model?cabin?L('Fotos en video','Photo reel'):L('Video real','Real video'):L('Fotos','Photos')
  if(modelButton)modelButton.textContent=model?L('Fotos','Photos'):'Video 3D'
  video.play().catch(()=>{})
 }
 toggle.onclick=()=>watch(!third)
 if(modelButton)modelButton.onclick=()=>watch(true)
 change(0);frame.append(stage)
}
window.addEventListener('message',e=>{if(second&&e.source===frame.querySelector('iframe')?.contentWindow&&e.origin===location.origin){
 if(e.data==='close2')dialog.close()
 if(e.data==='walk'||e.data==='pano')showView(e.data)
}})
function showView(id){
 const last=frame.querySelector('iframe')?.contentDocument;
 if(!dialog.open)lastZone=['cocina','prueba'].includes(new URLSearchParams(location.search).get('visita'))?2:(id==='compare'||new URLSearchParams(location.search).get('visita')==='cama')?1:0;
 if(last){
  const nodes=[...last.querySelectorAll(last.querySelector('#dest')?'#dest button':'footer button, #zones button')];
  const ix=nodes.findIndex(b=>b.getAttribute('aria-pressed')==='true');
  if(ix>=0&&ix<(third?6:5))lastZone=ix;
  if(last.querySelector('#orbit2')){
   const selected=[...last.querySelectorAll('[data-angle]')].findIndex(b=>b.getAttribute('aria-pressed')==='true');
   lastZone=[1,2,4,3][selected]??0;
  }
 }
 const [type,src,label]=figures.find(t=>t[0]===id);show(dialog);
 frame.replaceChildren();frame.className='';
 $('#vlabel').textContent=unitName+' · '+label;
 [...tabs.children].forEach(b=>b.setAttribute('aria-pressed',String(id===b.dataset.show)));
 if(second&&type==='photos')mediaPanel();else if(type==='compare')compareViews();else if(['walk','pano','model','photos'].includes(type)){
  let el=document.createElement('iframe');
  el.title=label;frame.className='loading';el.allow='fullscreen';el.allowFullscreen=true;
  if(second)el.src=(type==='model'?tour+'model-'+lang+'.html':type==='walk'&&window.DecompressionStream?tour+'walk.html':tour)+'?lang='+lang+'&zone='+lastZone;
  else el.src=(type==='photos'?'/LMDA.io/tour/real.html':type==='pano'||(type==='walk'&&!window.DecompressionStream)?'/LMDA.io/tour/pano.html':type==='walk'?'/LMDA.io/tour/':'/LMDA.io/tour/maqueta.html')+'?lang='+lang+'&zone='+lastZone+(type==='walk'&&new URLSearchParams(location.search).get('visita')==='prueba'?'&comprobar=1':'');
  el.onload=()=>{
   frame.classList.remove('loading');
   try{el.contentWindow.addEventListener('keydown',e=>{if(e.code==='Escape'&&!el.contentDocument.pointerLockElement&&el.contentDocument.querySelector('#help:not([hidden]),#cinema:not([hidden])')===null)dialog.close()},true);
    if(type==='walk'||type==='photos'||type==='pano')el.contentWindow.focus();
    if(type==='walk'&&!second)$('#vlabel').textContent=el.contentDocument.querySelector('#cube')?unitName+' · 360°':unitName+L(' · Modelo aproximado',' · Approximate model')}catch{}
  };
  frame.append(el)
 }else{
  const el=new Image();el.src=src.startsWith('/')||src.startsWith('https://')?src:'/LMDA.io/img/'+src;el.alt=label;el.tabIndex=0;el.title=L('Ampliar o reducir','Zoom in or out');el.onclick=()=>frame.classList.toggle('zoom');el.onkeydown=e=>{if(e.code==='Enter')el.click()};frame.append(el);
 }
 tabs.querySelector('[aria-pressed=true]')?.scrollIntoView({inline:'nearest',block:'nearest'});track('explore_view',{view_type:id})
}
if(figures.length)figures.splice(1,0,['pano','vista-0.webp','360°']);
for(const [id,src,label] of figures){
 const b=document.createElement('button');b.dataset.show=id;b.textContent=label;b.onclick=()=>showView(id);tabs.append(b);
}
$$('[data-view]').forEach(b=>b.onclick=()=>showView(b.dataset.view));
if(second&&location.hash==='#visita2')showView('walk');if(second&&location.hash==='#atlas2')showView('model');
const vista=figures.length?new URLSearchParams(location.search).get('visita'):null;
if(vista==='360')showView('pano');else if(vista==='prueba'||vista==='cocina')showView('walk');else if(vista==='cama')showView('walk');else if(vista==='comparar')showView('compare');else if(vista==='pov'||vista==='real')showView(vista==='real'?'photos':'walk');
let filter=0,visible=photos.map((p,i)=>i),current=0;
$$('.filters button').forEach((b,i)=>b.onclick=()=>{
 filter=i;
 $$('.filters button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
 visible=[];$$('.allphotos .shot').forEach((shot,k)=>{
  shot.hidden=!!filter&&Number(shot.dataset.group)!==filter;if(!shot.hidden)visible.push(k)
 });refresh();
});
function selectPhoto(id){
 const k=visible.indexOf(id);current=id;const photo=$('#largephoto');
 photo.src=photos[id][0];photo.alt=photos[id][1];$('#caption').textContent=photos[id][1];
 if(!reduced)photo.animate([{opacity:.55},{opacity:1}],{duration:280});
 const strip=$('#filmstrip');
 [...strip.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)));
 const b=strip.children[k];strip.scrollLeft=b.offsetLeft-strip.offsetLeft-strip.clientWidth/2+b.clientWidth/2
}
function photobox(id){
 if(second){
  const real=real2;
  visible=real.includes(id)?real:[8,9,10]
 }
 show(box);const strip=$('#filmstrip');strip.replaceChildren();
 for(const idx of visible){const b=document.createElement('button'),img=new Image();img.loading='lazy';img.src=photos[idx][0];img.alt=photos[idx][1];b.append(img);b.onclick=()=>selectPhoto(idx);strip.append(b)}
 selectPhoto(id);track('photo_gallery')
}
$$('[data-shot]').forEach(b=>b.onclick=()=>photobox(Number(b.dataset.shot)));
const move=n=>selectPhoto(visible[(visible.indexOf(current)+n+visible.length)%visible.length]);
$('#next').onclick=()=>move(1);$('#prev').onclick=()=>move(-1);
let touch;
$('.large').addEventListener('touchstart',e=>{touch=e.touches[0].clientX},{passive:true});
$('.large').addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-touch;if(e.touches.length===0&&Math.abs(dx)>55)move(dx<0?1:-1)},{passive:true});
addEventListener('keydown',e=>{
 if(box.open&&['ArrowRight','ArrowLeft'].includes(e.key))move(e.key==='ArrowRight'?1:-1);
 if(e.key==='Escape'){if(head.classList.contains('menu-open'))burger.focus();if(!langMenu.hidden)$('#lang').focus();menu(false);langOpen(false)}
});
addEventListener('pageshow',()=>{if(smooth&&!dialog.open&&!box.open)smooth.start()});
})();

