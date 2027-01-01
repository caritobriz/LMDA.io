// Interior material renderer. Keep the CPU path for devices without WebGL2.
function surface(view,model,rgb,focal,orbit){
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{alpha:false,antialias:true});
 if(!gl)return null;
 try{
 const program=gl.createProgram();
 function add(kind,src){
  const sh=gl.createShader(kind);gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
  gl.attachShader(program,sh)
 }
 add(gl.VERTEX_SHADER,`
 layout(location=0)in vec3 coord;layout(location=1)in vec4 norm;layout(location=2)in vec3 light;
 uniform float secondPass;const vec4 plane=vec4(-1.,0.,0.,1.5524);uniform vec3 eye;uniform vec4 angle;uniform vec2 lens;
 out vec3 pos,N,base;flat out int mat;
 void main(){
 pos=coord*.0002;N=norm.xyz/126.;mat=int(norm.w);base=light;
 vec3 v=pos-eye;
 if(secondPass>0.)v-=2.*plane.xyz*dot(plane,vec4(pos,1.));
 float z=dot(v.xz,angle.yx),x=dot(v.xz,vec2(angle.x,-angle.y));
 float d=z*angle.z+v.y*angle.w;
 gl_Position=vec4(vec2(x,v.y*angle.z-z*angle.w)*lens,d*1.0015-.044,d);
 }`);
 add(gl.FRAGMENT_SHADER,`
 in vec3 pos,N,base;flat in int mat;uniform float secondPass;const vec4 plane=vec4(-1.,0.,0.,1.5524);uniform vec3 eye;uniform sampler2D reflection;uniform vec2 viewport;out vec4 result;
 float hash(vec2 v){vec3 t=fract(v.xyx*vec3(.1031,.103,.0973));t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}
 float noise(vec2 v){vec2 p=floor(v),t=fract(v);t=t*t*(3.-2.*t);
 return mix(mix(hash(p),hash(p+vec2(1,0)),t.x),mix(hash(p+vec2(0,1)),hash(p+1.),t.x),t.y);}
 void main(){
 if(secondPass>0.&&(mat==8||dot(plane,vec4(pos,1.))<.004))discard;
 vec3 n=normalize(N),a=abs(n),c=base;
 vec2 uv=a.y>.65?pos.xz:a.x>.6?pos.zy:pos.xy;
 float fine=hash(floor(uv*550.))-.5;
 float spec=.014;
 float pixelWidth=max(length(dFdx(uv)),length(dFdy(uv)));
 fine*=1.-smoothstep(.004,.018,pixelWidth);
 if(mat==1){
 float ring=uv.x*53.+noise(uv*vec2(5.,1.8))*2.8+sin(uv.y*9.+3.*uv.x)*.36;
 float fibre=noise(vec2(ring*4.,uv.y*5.));
 float pores=smoothstep(.77,.95,noise(vec2(ring*9.,uv.y*22.)));
 c*=.84+.19*noise(vec2(ring,uv.y*1.4))+.107*fibre+.043*fine-.114*pores;
 c+=vec3(.023,.011,.004)*sin(6.28*ring);spec=.082;
 }else if(mat==2){
 c*=.91+.115*noise(uv*9.)+.068*noise(uv*57.)+.04*fine;

 spec=.095;
 }else if(mat==3||mat==9){
 float weave=sin(uv.x*1040.)*sin(uv.y*1130.)*(1.-smoothstep(.001,.005,length(fwidth(uv))));
 float ripple=sin(uv.x*41.+noise(uv*8.)*2.+uv.y*6.)*.021;
 c*=.946+.065*noise(uv*vec2(54.,14.))+.045*fine+.035*weave+ripple;
 if(pos.z>3.04&&pos.z<4.79&&pos.x>.60&&pos.x<2.18&&pos.y<.7){
   vec2 d=abs(vec2(abs(pos.x-1.38)-.47,pos.z-3.46));
   vec2 dist=max(d-vec2(.14,.095),0.);
   c*=1.-.245*exp(-dot(dist,dist)*344.);
 }
 if(mat==9){
   float thread=noise(uv*vec2(92.,65.))-.5;
   c*=.97+.12*thread+.04*sin(uv.x*240.)*sin(uv.y*247.);
 }else if(abs(n.y)>.63){
   c*=.98+.026*sin(31.*uv.x+2.*noise(uv*4.)+21.*uv.y);
 }
 spec=.009;
 }else if(mat==4){
 float chips=noise(uv*171.);
 c*=.77+.20*noise(uv*43.)+.24*chips+.15*fine;
 c+=.142*smoothstep(.79,.97,chips);spec=.14;
 }else if(mat==6&&pos.z>-6.){
 c*=.91+.11*noise(uv*vec2(4.,260.));spec=.34;
 }else if(mat==7){
 c*=.965+.025*noise(uv*18.)+.009*fine;
 if(pos.x<.2&&pos.y>1.26)c*=.96+.036*noise(uv*5.);
 float glaze=noise(uv*17.)-.5;
 c+=vec3(.027,.03,.035)*glaze;
 c*=1.-.043*noise(uv*3.5);
 spec=.11;
 }else if(mat==8){
 vec3 refl=reflect(normalize(pos-eye),n);
 c=mix(vec3(.48,.57,.56),vec3(.86,.87,.81),smoothstep(-.6,.7,refl.y));
 c+=.055*exp(-pow(abs(refl.x+.19)*4.,2.));
 spec=.22;
 }
 else if(mat==10){float vein=abs(noise(uv*4.+.32*noise(uv*13.))-.52);c+=.014*fine+.07*(1.-smoothstep(.0,.019,vein))+.018*noise(uv*22.);spec=.29;}
 else if(mat==5){c=vec3(1.,.91,.66);}
 else{c*=.98+.04*noise(uv*18.)+.026*fine;}
 vec3 v=normalize(eye-pos);
 // Broad folds and thread highlights, filtered at distance.
 if(mat==9||mat==3){
  float phase=uv.x*34.+uv.y*12.+3.5*noise(uv*5.);
  float cord=sin(phase+.8*sin(phase*1.7));
  c*=1.+.038*cord+.024*sin(phase*3.)*(1.-smoothstep(.003,.024,pixelWidth));
  c+=vec3(.047,.042,.036)*pow(1.-clamp(abs(dot(n,v)),0.,1.),4.);
 }
 if(mat==13){
  vec2 stoneUV=uv*vec2(7.,13.);
  float strata=noise(stoneUV+noise(stoneUV*.4)*2.);
  float grit=noise(uv*114.);
  c*=.77+.26*strata+.17*grit+.06*fine;
  c+=vec3(.095,.084,.065)*smoothstep(.69,.87,strata);
  spec=.075;
 }
 if(mat==1){
  float band=noise(vec2(uv.x*21.,uv.y*1.8)+noise(uv*3.));
  c*=.9+.19*band;
  c+=vec3(.034,.017,.005)*smoothstep(.56,.85,band);
 }
 if(mat==12){
  float rib=sin(uv.x*115.+uv.y*56.+noise(uv*6.)*3.);
  c*=.89+.11*abs(rib)+.12*noise(uv*32.);
  c+=vec3(.073,.092,.016)*max(0.,dot(n,normalize(vec3(.61,.75,-.22))));
 }

 if(pos.y<.012&&pos.y>-.009&&a.y>.82){
  float earth=noise(pos.xz*11.);
  float dust=noise(pos.xz*75.);
  c*=.88+.19*earth+.073*dust+.07*fine;
  if(c.r>1.38*c.g)c=mix(c,vec3(.56,.284,.175),.15*earth);
 }
 if(pos.z>3.12&&abs(pos.x-.73)<1.2){
  float radiance=exp(-5.*abs(pos.z-3.68)-4.3*abs(pos.y-.92)-1.5*pow(abs(pos.x-.73),4.));
  c+=vec3(-.054,.19,.155)*radiance;
 }

 if(mat==8&&viewport.x>0.){c=mix(texture(reflection,gl_FragCoord.xy/viewport).rgb,vec3(.74,.83,.81),.095);spec=.045;}
 if(mat==3||mat==9){
   float w=sin(uv.x*37.+uv.y*12.+noise(uv*6.)*5.);
   float fold=sin(uv.x*81.-uv.y*29.+3.*w);
   c*=1.+(.038*w+.018*fold)*smoothstep(.18,.8,noise(uv*4.));
   c+=vec3(.044,.037,.028)*pow(1.-min(1.,abs(dot(n,v))),3.);
 }
 if(mat==1){
   float annual=noise(uv*vec2(19.,2.));
   c*=.93+.135*annual; c+=vec3(.024,.012,.002)*annual;
 }
 if(mat==12){
   float vein=pow(abs(sin((uv.y+uv.x*.63)*178.)),8.);
   c*=.91+.23*noise(uv*15.)+.07*vein;
   c+=vec3(.07,.09,.012)*pow(abs(dot(v,n)),6.);
 }
 if(mat==6){spec=.54;c*=.86+.21*smoothstep(-.5,.7,reflect(-v,n).y);}
 if(mat==2||mat==10||mat==4){
   float cloud=noise(uv*3.1+noise(uv*12.));
   c*=.925+.14*cloud;
   if(mat==10)c+=vec3(.069,.06,.044)*pow(1.-abs(sin(uv.x*7.+uv.y*5.+cloud*5.)),9.);
 }

 vec3 sky=vec3(3.,1.76,clamp(pos.z,.25,3.62));
 vec3 lamp=pos.z<0.?vec3(2.5,2.37,-1.86):pos.x<-.9?vec3(-1.8,2.16,1.21):vec3(.76,2.16,1.31);

 vec3 h=normalize(normalize(lamp-pos)+v),hs=normalize(normalize(sky-pos)+v);
 float highlight=pow(max(0.,dot(n,h)),mat==7?64.:29.);
 float day=pow(max(0.,dot(n,hs)),17.)*smoothstep(-.55,1.,pos.x);
 c+=spec*(vec3(1.,.948,.88)*highlight+vec3(.79,.91,1.)*day);
 if(mat==6&&pos.z>-6.||mat==7||mat==2||mat==4){
 vec3 r=reflect(-v,n);
 float glint=smoothstep(.82,.98,dot(r,normalize(vec3(.33,.32,-1.))));
 float falloff=pow(max(0.,1.-abs(dot(v,n))),3.);
 c+=vec3(.76,.89,1.)*(.32*glint+.116*falloff)*spec;
 }
 if(pos.z>-6.){
 float floorBounce=exp(-max(pos.y,0.)*3.)*(1.-abs(n.y));
 c*=vec3(1.,.97,.94)+vec3(.03,-.03,-.058)*floorBounce;
 c=(c-.41)*1.065+.41;
 c=min(c,.84)+.16*(1.-exp(-max(c-.84,0.)/.16));
 }
 if(mat==11)c=base;
 if(mat!=11&&mat!=8){
 if(pos.y<.12&&(pos.x>2.22||pos.z<0.)){
 float dap=noise(pos.xz*3.5+.35*noise(pos.xz*9.));
 c*=.86+.26*smoothstep(.32,.68,dap);
 }
 if(pos.y<.06)c*=.94+.115*hash(floor(pos.xz*3.6));
 float edge=1.-min(1.,abs(dot(n,v)));
 c+=vec3(.022,.018,.013)*edge*edge;
 c*=.965+.06*smoothstep(.05,1.5,pos.y);
 }
 if(mat!=11&&mat!=8){
  vec3 warm=vec3(1.022,1.003,.986);
  c*=mix(vec3(.99,1.,1.019),warm,smoothstep(.14,.84,dot(c,vec3(.23,.65,.12))));
  c=min(c,.88)+.12*(1.-exp(-max(c-.88,0.)/.12));
 }
 result=vec4(c,1.);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 function buffer(target,data){gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,data,gl.STATIC_DRAW)}
 const {nv,buf}=model;
 buffer(gl.ARRAY_BUFFER,new Uint8Array(buf,8,16*nv));
 gl.vertexAttribPointer(0,3,gl.SHORT,false,16,0);gl.vertexAttribPointer(1,4,gl.BYTE,false,16,6);
 buffer(gl.ARRAY_BUFFER,rgb);gl.vertexAttribPointer(2,3,gl.UNSIGNED_BYTE,true,3,0);
 for(let n=0;n<3;n++)gl.enableVertexAttribArray(n);
 const idx=new Uint32Array(buf,8+16*nv);buffer(gl.ELEMENT_ARRAY_BUFFER,idx);
 gl.enable(gl.DEPTH_TEST);gl.clearColor(.977,.964,.934,1);
 const [eye,angle,lens]=['eye','angle','lens'].map(n=>gl.getUniformLocation(program,n));
 // Use the original element for input and presentation.
 const pass=gl.getUniformLocation(program,'secondPass'),viewport=gl.getUniformLocation(program,'viewport');
 const tex=gl.createTexture(),fb=gl.createFramebuffer(),depth=gl.createRenderbuffer();
 let mw=0,mh=0;
 gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 for(const dir of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,dir,gl.CLAMP_TO_EDGE);
 const ctx=view.getContext('2d',{alpha:false});
 return (x,z,yaw,pitch,h)=>{
 const W=view.clientWidth,H=view.clientHeight;if(!W||!H)return;
 const k=Math.min(devicePixelRatio*1.4,2160/Math.max(W,H));
 const w=Math.round(W*k),t=Math.round(H*k);
 if(w!==canvas.width||t!==canvas.height){view.width=canvas.width=w;view.height=canvas.height=t;gl.viewport(0,0,w,t)}
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniform3f(eye,x,h,z);gl.uniform4f(angle,Math.cos(yaw),Math.sin(yaw),Math.cos(pitch),Math.sin(pitch));
 gl.uniform2f(lens,focal(w/t)*t/w,focal(w/t));
 const [mx,my,mz,radius]=[1.55,1.63,-2.92,.72];
 const forward=(mx-x)*Math.sin(yaw)+(mz-z)*Math.cos(yaw);
 const side=(mx-x)*Math.cos(yaw)-(mz-z)*Math.sin(yaw);
 const ahead=forward*Math.cos(pitch)+(my-h)*Math.sin(pitch);
 const lensX=focal(w/t)*t/w;
 if(!orbit&&ahead>-radius&&Math.abs(side)*lensX<ahead+radius*Math.hypot(1,lensX)){
 const scale=Math.min(.68,960/Math.max(w,t)),rw=Math.max(1,Math.round(w*scale)),rh=Math.max(1,Math.round(t*scale));
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 if(rw!==mw||rh!==mh){
 mw=rw;mh=rh;gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,rw,rh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
 gl.bindRenderbuffer(gl.RENDERBUFFER,depth);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,rw,rh);
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
 }
 gl.bindTexture(gl.TEXTURE_2D,null);gl.viewport(0,0,rw,rh);gl.uniform1f(pass,1);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_INT,0);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,tex);gl.viewport(0,0,w,t);
 gl.uniform1f(pass,0);gl.uniform2f(viewport,w,t)
 }
 gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_INT,0);ctx.drawImage(canvas,0,0)
 }
 }catch(e){console.warn(e);return null}
}
// World-space fibres and grain on the settled CPU frame.
function finishSurface(pixels,depth,material,w,h,F,x,z,y,sa,ca,sp,cp){
 const hash=(x,y)=>{let n=Math.imul(Math.floor(x),374761393)+Math.imul(Math.floor(y),668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))&1023)/1024-.5}
 for(let j=0,p=0;j<h;j++){
  const r=(h*.5-j-.5)/F,fy=cp*r+sp,fz=cp-sp*r;
  for(let i=0;i<w;i++,p++){
   if(!depth[p])continue;
   const k=material[p],t=1/depth[p],fx=(i+.5-w*.5)/F;
   const X=x+(ca*fx+sa*fz)*t,Z=z+(ca*fz-sa*fx)*t,Y=y+fy*t;
   const u=X+Z,v=Y+.21*Z,grain=hash(u*490,v*490);
   let d=grain*5; if(k===13)d=grain*19+hash(u*9,v*16)*27;if(k===12)d=grain*9+hash(X*32,Y*33)*14;
   if(k===10)d=grain*8+16*Math.pow(Math.cos(7*u+6*v+Math.sin(16*v)),64);else if(k===11)d=0;else if(k===1){
    const a=u*168+Math.sin(v*12+u*17)*.7;
    d+=hash(a,v*6)*16+hash(a*2.2,v*28)*8+5*Math.sin(a*1.6)+3*Math.cos(41*u+Math.sin(4*v));
   }else if(k===2)d+=hash(X*146,Z*146)*8+hash(X*23,Z*23)*3;
   else if(k===3||k===9){
    d+=grain*6+3*Math.cos(v*980)+4*Math.sin(u*33+2*Math.sin(8*v))-3;
    if(Z>3.04&&Z<4.79&&X>.60&&X<2.18&&Y<.7){
     const dx=Math.max(0,Math.abs(Math.abs(X-1.38)-.47)-.14),dz=Math.max(0,Math.abs(Z-3.46)-.095);
     d-=34/(1+420*(dx*dx+dz*dz));
    }
   }
   else if(k===4)d+=hash(u*196,v*196)*31+hash(u*51,v*51)*9;
   else if(k===8)d=17*Math.sin(Y*3.8+1.5)+18/(1+18*(u-5)**2);
   else if(k===5)d+=25;
   else if(k===6&&Z>-6)d=grain*7+26/(1+8*(X+1.6)**2+17*(Y-1.12)**2);
   else if(k===7)d=.3*d-7+13/(1+28*(X+.8)*(X+.8)+16*(Y-1.35)*(Y-1.35));
   if(k===2&&Y<.08&&X>.8&&Z>0)d+=10/(1+3*(Z-.65)*(Z-.65));
   const off=p*4;
   pixels[off]+=d;pixels[off+1]+=d;pixels[off+2]+=d
  }
 }
}
