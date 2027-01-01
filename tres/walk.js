// Use the same 3D geometry, with precomputed vertex lighting, when WebGL 2 is unavailable.
async function software(){
 const [model,res]=await Promise.all([decodeModel(),fetch('luz.bin')]);
 if(!res.ok)throw Error('light map');
 const {nv,buf}=model,ctx=view.getContext('2d',{alpha:false});
 const rgb=new Uint8Array(await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 if(rgb.length!==nv*3)throw Error('lighting');
 const gpu=window.surface?.(view,model,rgb,focal,view.id==='orbit2');if(gpu)return gpu
 const p=new Int16Array(buf,8,8*nv),ix=new Uint32Array(buf,8+16*nv);
 const make=()=>new Float32Array(nv+4),px=make(),py=make(),pz=make(),u=make(),v=make(),d=make(),X=make(),Y=make(),Z=make(),red=make(),green=make(),blue=make(),mask=new Uint8Array(nv);
 for(let i=0;i<nv;i++){
  px[i]=p[i*8]*.0002;py[i]=p[i*8+1]*.0002;pz[i]=p[i*8+2]*.0002;
  red[i]=rgb[i*3];green[i]=rgb[i*3+1];blue[i]=rgb[i*3+2];
 }
 let w=0,h=0,depth,image,colors,F,timeout;
 const types=new Uint8Array(buf,8,16*nv);let material,settled;
 const near=.022;
 function tri(i,j,k){
  const kind=types[(i<nv?i:j<nv?j:k)*16+9]||0;
  const a=u[i],b=v[i],c=u[j],e=v[j],f=u[k],g=v[k];
  const l=Math.max(0,Math.ceil(Math.min(a,c,f)-.5)),r=Math.min(w-1,Math.floor(Math.max(a,c,f)-.5));
  if(l>r)return;
  const top=Math.max(0,Math.ceil(Math.min(b,e,g)-.5)),bot=Math.min(h-1,Math.floor(Math.max(b,e,g)-.5));
  if(top>bot)return;
  const ex=c-a,ey=e-b,fx=f-a,fy=g-b,area=ex*fy-ey*fx;
  if(Math.abs(area)<1e-6)return;
  const bx=fy/area,by=-fx/area,cx=-ey/area,cy=ex/area;
  const z0=d[i],z1=d[j]-z0,z2=d[k]-z0;
  const r0=red[i],r1=red[j]-r0,r2=red[k]-r0,g0=green[i],g1=green[j]-g0,g2=green[k]-g0,b0=blue[i],b1=blue[j]-b0,b2=blue[k]-b0;
  let bY=bx*(l+.5-a)+by*(top+.5-b),cY=cx*(l+.5-a)+cy*(top+.5-b);
  const narrow=(r-l)*(bot-top)>320;
  const rx=ex/ey,tx=fx/fy,zx=(f-c)/(g-e);
  const y1=Math.min(b,e),y2=Math.max(b,e),y3=Math.min(b,g),y4=Math.max(b,g),y5=Math.min(e,g),y6=Math.max(e,g);
  for(let y=top;y<=bot;y++,bY+=by,cY+=cy){
   let x0=l,x1=r;
   if(narrow){
    const Y=y+.5;
    let left=w,right=-1;
    if(Y>=y1&&Y<=y2&&ey!==0)left=right=a+(Y-b)*rx;
    if(Y>=y3&&Y<=y4&&fy!==0){let t=a+(Y-b)*tx;left=Math.min(left,t);right=Math.max(right,t)}
    if(Y>=y5&&Y<=y6&&g!==e){let t=c+(Y-e)*zx;left=Math.min(left,t);right=Math.max(right,t)}
    x0=Math.max(l,Math.floor(left-1));x1=Math.min(r,Math.ceil(right+1));
   }
   let s=bY+(x0-l)*bx,t=cY+(x0-l)*cx,p=y*w+x0;
   for(let x=x0;x<=x1;x++,s+=bx,t+=cx,p++){
    if(s<-.000001||t<-.000001||s+t>1.000001)continue;
    const z=z0+s*z1+t*z2;if(z<=depth[p])continue;
    depth[p]=z;
    if(settled)material[p]=kind;
    colors[p]=0xff000000|((r0+s*r1+t*r2+.5)|0)|((g0+s*g1+t*g2+.5)<<8)|((b0+s*b1+t*b2+.5)<<16);
   }
  }
 }
 const quad=new Int32Array(4);
 function clip(i,j,k){
  let n=0,next=nv,a=k;
  for(let q=0;q<3;q++){
   let b=q===0?i:q===1?j:k;
   if((Z[a]<near)!==(Z[b]<near)){
    const m=next++,t=(near-Z[a])/(Z[b]-Z[a]);
    d[m]=1/near;
    u[m]=w*.5+F*(X[a]+(X[b]-X[a])*t)/near;v[m]=h*.5-F*(Y[a]+(Y[b]-Y[a])*t)/near;
    red[m]=red[a]+(red[b]-red[a])*t;green[m]=green[a]+(green[b]-green[a])*t;blue[m]=blue[a]+(blue[b]-blue[a])*t;
    quad[n++]=m;
   }
   if(Z[b]>=near)quad[n++]=b;
   a=b;
  }
  if(n>=3)tri(quad[0],quad[1],quad[2]);
  if(n===4)tri(quad[0],quad[2],quad[3]);
 }
 function paint(x,z,yaw,pitch,eye,limit){
  settled=limit>1000;
  let ratio=Math.min(devicePixelRatio*1.55,limit/Math.max(1,innerWidth,innerHeight));
  let W=Math.max(1,Math.round(innerWidth*ratio)),H=Math.max(1,Math.round(innerHeight*ratio));
  if(W!==w||H!==h){
   w=view.width=W;h=view.height=H;
   material=new Uint8Array(w*h);
   image=ctx.createImageData(w,h);colors=new Uint32Array(image.data.buffer);depth=new Float32Array(w*h);
  }
  F=h*.5*focal(w/h);colors.fill(0xffe4f7fd);depth.fill(0);
  const c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),fr=w*.5/F,ft=h*.5/F;
  for(let i=0;i<nv;i++){
   let dx=px[i]-x,dy=py[i]-eye,dz=pz[i]-z;
   const f=dx*s+dz*c,xx=X[i]=dx*c-dz*s,yy=Y[i]=dy*cp-f*sp,zz=Z[i]=dy*sp+f*cp;
   mask[i]=(xx<-fr*zz?1:0)|(xx>fr*zz?2:0)|(yy<-ft*zz?4:0)|(yy>ft*zz?8:0)|(zz<near?16:0);
   if(zz>=near){
    let iz=d[i]=1/zz;u[i]=w*.5+F*xx*iz;v[i]=h*.5-F*yy*iz;
   }
  }
  for(let t=0;t<ix.length;t+=3){
   const i=ix[t],j=ix[t+1],k=ix[t+2];
   if(mask[i]&mask[j]&mask[k])continue;
   if((mask[i]|mask[j]|mask[k])&16)clip(i,j,k);else tri(i,j,k);
  }
  if(settled)finishSurface(image.data,depth,material,w,h,F,x,z,eye,s,c,sp,cp);
  ctx.putImageData(image,0,0);
 }
 return function softwareFrame(x,z,a,b,lift){
  clearTimeout(timeout);paint(x,z,a,b,lift,760);
  timeout=setTimeout(()=>{if(visible())paint(x,z,a,b,lift,1920)},180);
 };
}
const view=document.querySelector('canvas'),visible=()=>!document.hidden,focal=r=>Math.min(1.45,Math.max(1.03,1.9/r))
async function decodeModel(){
 const res=await fetch('geometry.bin'),buf=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 return {buf,nv:new DataView(buf).getUint32(0,true)}
}
const keys=new Set(),en=location.search.includes('lang=en'),L=(s,t)=>en?t:s
document.documentElement.lang=en?'en':'es'
let x=.82,z=1.32,a=.49,b=-.24,drag,paint,last=0,frame=0
const stops=[[.82,1.32,.49,-.24],[2.36,1.98,-.37,-.31],[-1.48,1.75,-.85,-.47],[-.95,4.22,-.175,-.58],[1.65,2.39,2.39,-.35],[.82,-1.46,2.9,-.22]];
const zone=Number(new URLSearchParams(location.search).get("zone"));
if(stops[zone])[x,z,a,b]=stops[zone];
const walls=[[0,-.16,5.14,.16],[5.9,-.16,9.6,.16],[5.89,0,6.28,1.26],[1.42,1.27,1.78,5.6],[1.46,3.78,5.09,4.17],[4.06,1.28,5.09,4.17],[4.74,4.82,5.1,5.6],[1.6,1.32,2.52,4],[1.59,1.20,2.96,1.95],[2.5,3.07,4.3,4],[3.3,2.28,4.2,3.4],[5.26,2.86,7.1,5.4],[7.47,2.85,9.16,5.38],[6.32,.0,9.6,1.38],[8.81,.7,9.6,3.4],[1.79,-2.72,4.54,-.29],[7.1,-2.72,8.68,-.3],[6.12,-2.94,6.99,-2.05],[0,4.28,1,5.6],[1.6,4.04,3.04,5.21],[3,4.65,3.8,5.6],[3.78,4.81,4.9,5.6]]
const ok=(u,z)=>{const x=u+4.8;return x>.22&&x<9.37&&z>-2.84&&z<5.38&&!walls.some(([l,t,r,d])=>x>l&&x<r&&z>t&&z<d)}
function tick(t){
 frame=0
 const dt=Math.min(.06,(t-last)/1000);last=t
 const k=v=>+keys.has(v)
 a+=(k('arrowright')-k('arrowleft'))*dt*1.58
 const f=k('w')+k('arrowup')-k('s')-k('arrowdown'),r=k('d')-k('a')
 const X=x+(f*Math.sin(a)+r*Math.cos(a))*dt,Z=z+(f*Math.cos(a)-r*Math.sin(a))*dt
 if(ok(X,z))x=X;if(ok(x,Z))z=Z
 let closest=0,best=Infinity;
 for(let i=0;i<stops.length;i++){
  const dist=(stops[i][0]-x)**2+(stops[i][1]-z)**2;
  if(dist<best){closest=i;best=dist}
 }
 if(closest!==activeStop){activeStop=closest;destinations.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===closest)))}
 if(paint)paint(x,z,a,b,1.48)
 if(keys.size)draw()
}
function draw(){if(!frame)frame=requestAnimationFrame(tick)}
function clear(){keys.clear();drag=null}
onblur=clear;onresize=draw
onkeydown=e=>{let k=e.key.toLowerCase();if(k==='escape')closeTour();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();keys.add(k);draw()}}
onkeyup=e=>keys.delete(e.key.toLowerCase())
view.onpointerdown=e=>{drag=[e.clientX,e.clientY,a,b];view.setPointerCapture(e.pointerId)}
view.onpointermove=e=>{if(drag){a=drag[2]+(drag[0]-e.clientX)*.005;b=Math.max(-1.3,Math.min(1.3,drag[3]+(e.clientY-drag[1])*.005));draw()}}
view.onlostpointercapture=()=>drag=null
for(const btn of document.querySelectorAll('[data-k]')){
 btn.onpointerdown=e=>{btn.setPointerCapture(e.pointerId);keys.add(btn.dataset.k);draw()}
 btn.onlostpointercapture=()=>keys.delete(btn.dataset.k)
}
function closeTour(){parent.postMessage('close2',location.origin)}
document.querySelector('#mode').onclick=closeTour

document.querySelector('#reset').textContent=L('Entrada','Entrance')
document.querySelector('footer div').textContent=L('Arrastra para mirar · Mantén las flechas o usa WASD','Drag to look · Hold arrows or use WASD')
document.querySelector('#lab').textContent=L('Apartamento 3 · Recreación 3D','Apartamento 3 · 3D illustration')
document.querySelector('#pano').onclick=()=>parent.postMessage('pano',location.origin)
software().then(fn=>{paint=fn;document.querySelector('#pending').hidden=true;draw()}).catch(()=>parent.postMessage('pano',location.origin))
const guide=document.querySelector('#guide')
let journey=0
const route=[[0,.82,1.32,.49,-.24],[3,.8,2,.7,-.21],[5,2.36,1.98,-.37,-.31],[8,1.65,2.39,-2.45,-.35],[10,.76,.84,-1.4,-.2],[13,-1.8,.85,-.3,-.21],[15,-1.48,1.75,-.85,-.47],[18,-1.8,.86,1.53,-.21],[21,.76,.86,3.1,-.21],[24,.82,-1.46,2.9,-.22]]
function stopGuide(){cancelAnimationFrame(journey);journey=0;guide.textContent=L('▷ Visita','▷ Tour')}
function animate(t){
 const q=(t-startTime)/1000
 let j=route.findIndex(p=>p[0]>q)
 if(j<1){stopGuide();return}
 const p=route[j-1],v=route[j],k=(q-p[0])/(v[0]-p[0]),f=k*k*(3-2*k)
 ;[,x,z,a,b]=p.map((m,i)=>m+(v[i]-m)*f)
 draw();journey=requestAnimationFrame(animate)
}
let startTime
guide.onclick=()=>{if(journey){stopGuide();return}startTime=performance.now();journey=requestAnimationFrame(animate);guide.textContent=L('Detener','Stop')}
addEventListener('pointerdown',e=>{if(e.target!==guide)stopGuide()})
addEventListener('keydown',stopGuide)
stopGuide()

let activeStop=-1
const dest=document.querySelector('#dest')
dest.setAttribute('aria-label',L('Ir a una zona','Go to a zone'))
const destinations=stops.map((pos,i)=>{
 const btn=i?document.createElement('button'):document.querySelector('#reset')
 btn.textContent=L(['Entrada','Cama','Cocina','Baño','Escritorio','Terraza'],['Entry','Bed','Kitchen','Bath','Desk','Terrace'])[i]
 btn.onclick=()=>{stopGuide();clear();[x,z,a,b]=pos;draw()}
 if(i)dest.append(btn)
 return btn
})
