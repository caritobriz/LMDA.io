(()=>{
// Use the same 3D geometry, with precomputed vertex lighting, when WebGL 2 is unavailable.
async function software(){
 const [model,res]=await Promise.all([decodeModel(),fetch('/LMDA.io/tres/color.bin')]);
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
  let ratio=Math.min(devicePixelRatio*1.55,limit/Math.max(1,view.clientWidth,view.clientHeight));
  let W=Math.max(1,Math.round(view.clientWidth*ratio)),H=Math.max(1,Math.round(view.clientHeight*ratio));
  if(W!==w||H!==h){
   w=view.width=W;h=view.height=H;
   material=new Uint8Array(w*h);
   image=ctx.createImageData(w,h);colors=new Uint32Array(image.data.buffer);depth=new Float32Array(w*h);
  }
  F=h*.5*focal(w/h);colors.fill(0xffeef6f9);depth.fill(0);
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
const view=document.querySelector('#orbit2'),visible=()=>!document.hidden,focal=r=>Math.min(2.65*r,2.54)
async function decodeModel(){
 const res=await fetch('/LMDA.io/tres/mini.bin'),buf=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 return {buf,nv:new DataView(buf).getUint32(0,true)}
}
const box=document.querySelector('#atlas2'),buttons=[...box.querySelectorAll('[data-part]')],out=box.querySelector('output')
let renderer
 focusZones({box,view,out,render:(...args)=>renderer?.(...args),choose:async()=>{
 try{renderer=await software()}catch{view.outerHTML='<img src=/tres/iso.webp alt="3D">'}
 }})
})()
