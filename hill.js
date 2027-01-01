// Shared hillside geometry. Coordinates are illustrative, not a survey.
export function build(lightMap){
 const pos=[],color=[],ix=[],materials=[],{cos:C,sin:S,PI}=Math;
 let fabric=false,seed=8857; const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const white=0xfff5dc,green=0x21554a,teak=0x895331,iron=0x39302a,clay=0xb9482c,gold=0xffbe65;
 const add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,r)=>a.map(x=>x*r),diff=(a,b)=>add(a,mul(b,-1)),cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x],unit=v=>mul(v,1/(Math.hypot(...v)||1));
 function face(a,b,c,d,col,k=1){
  if(d){
   const L=Math.hypot(...diff(b,a)),W=Math.hypot(...diff(d,a)),mid=(p,q)=>mul(add(p,q),.5);
   const step=col===0x524331?4:Math.min(L,W)<.25?2:.68;
   if(L*W>.115&&Math.max(L,W)>step){
    if(L>W){let p=mid(a,b),q=mid(d,c);face(a,p,q,d,col,k);face(p,b,c,q,col,k)}
    else{let p=mid(a,d),q=mid(b,c);face(a,b,q,p,col,k);face(p,q,c,d,col,k)}
    return
   }
  }
  const j=pos.length/3, n=unit(cross(diff(b,a),diff(c,a)));
  const lum=k*(.65+.27*Math.abs(n[1])+.22*Math.max(0,-.6*n[0]+.53*n[1]-.59*n[2]));
  for(const p of d?[a,b,c,d]:[a,b,c]){
   pos.push(...p);
   materials.push(fabric?6:col===white?1:col===clay?2:col===0xe3ceb4?3:col===0x928d85||col===0x776140||col===0x594632?4:col===teak||col===0xb67843||col===0x804422||col===0x75512a||col===0xac6f3b?5:col===0xcb9a5f||col===0xc28e4e?7:((col>>8)&255)>(col>>16)*1.04&&col!==green?8:0);const light=lum*(.96+.051*Math.sin(p[0]*1.8+p[2]*.85))*
    (1-.21*(1-Math.abs(n[1]))*Math.max(0,1-((p[1]+30.02)%3)*1.85))*
    (p[0]>-3.5&&p[2]>4.6&&p[2]<28?1-.11*Math.min(1,Math.max(0,(p[2]+1.3)%6-1.2)):1);
   color.push((col>>16)*light,((col>>8)&255)*light*.976,(col&255)*light*.935);
  }
  ix.push(j,j+1,j+2);if(d)ix.push(j,j+2,j+3)
 }
 function box(x,y,z,w,h,l,col,k=1){
  const a=x-w/2,b=x+w/2,c=y-h/2,d=y+h/2,e=z-l/2,f=z+l/2;
  const A=[a,c,e],B=[b,c,e],D=[a,d,e],E=[b,d,e],F=[a,c,f],G=[b,c,f],H=[a,d,f],I=[b,d,f];
  face(A,D,E,B,col,k);face(B,E,I,G,col,k);face(G,I,H,F,col,k);face(F,H,D,A,col,k);face(D,H,I,E,col,k);face(A,B,G,F,col,k*.72)
 }
 function rod(a,b,r,col,s=6,r2=r){
  const v=unit(diff(b,a)),p=unit(cross(v,Math.abs(v[1])>.93?[1,0,0]:[0,1,0])),q=cross(v,p);
  const ring=i=>add(mul(p,C(i*PI*2/s)),mul(q,S(i*PI*2/s)));
  for(let i=0;i<s;i++){let m=ring(i),n=ring(i+1);
   face(add(a,mul(m,r)),add(a,mul(n,r)),add(b,mul(n,r2)),add(b,mul(m,r2)),col);
   if(r2>.12)face(b,add(b,mul(m,r2)),add(b,mul(n,r2)),null,col)
  }
 }
 function leaves(x,y,z,h,n=14){
  for(let j=0;j<n;j++){
   let a=j*2.4,r=h*(.35+.49*rand()),u=h*(.64+rand()*.56),p=[x,y,z],w=r*.135;
   let m=[x+r*.45*C(a),y+u*.83,z+r*.45*S(a)],b=[x+r*C(a),y+u*(.38+.61*rand()),z+r*S(a)],v=[-S(a)*w,-.07*h,C(a)*w],col=[0x277051,0x699233,0x96ae48,0x437a3c][j%4];
   if(h<1.4||n===18){
    let prev=p,edge=[0,0,0];
    for(let i=1;i<=5;i++){
     let t=i/5,g=1-t,center=add(add(mul(p,g*g),mul(m,2.5*t*g)),mul(b,t*t));
     center=add(center,mul(p,-.5*t*g));
     const rim=mul(v,S(PI*t)*1.34);
     for(let sign of [-1,1]){
      let a=add(prev,mul(edge,sign)),c=add(center,mul(rim,sign));
      if(i===1)face(prev,c,center,null,col,.84);else face(prev,a,c,center,col,.72+.39*t+.07*sign)
     }
     prev=center;edge=rim
    }
    continue
   }
   for(let t of [1,-1]){
    const side=add(m,[v[0]*t,v[1],v[2]*t]);
    face(p,side,m,null,col,.69);face(m,side,b,null,col,1.09);
   }
  }
 }
 function pot(x,y,z,h=1){
  rod([x,y,z],[x,y+.41,z],.17,0xae5837,10,.265);rod([x,y+.38,z],[x,y+.45,z],.28,0xda7941,10);rod([x,y+.45,z],[x,y+.457,z],.245,0x372517,14);
  for(let j=0;j<3;j++)rod([x,y+.28+j*.025,z],[x,y+.291+j*.025,z],.247+.006*j,0xdf925f,16);
  leaves(x,y+.46,z,h)
 }
 function tree(x,y,z,h){
  rod([x,y,z],[x+.21,y+h*.74,z],h*.045,0x74513b,7,h*.026);
  for(let i=0;i<8;i++){
   let a=i*2.4,X=x+h*.29*C(a),Z=z+h*.29*S(a),Y=y+h*(.64+.29*rand());
   rod([x+.14,y+h*.47,z],[X,Y,Z],.079,0x845432,5,.031);
   for(let j=0;j<6;j++){
    const cx=X+rand()-.5,cy=Y+rand()*.48,cz=Z+rand()-.5;
    for(let k=0;k<13;k++){
     let a=k*2.4+j,u=C(a),v=S(a),r=h*(.062+.12*rand()),dy=h*(.15*rand()-.058);
     let root=[cx,cy,cz],tip=[cx+r*u,cy+dy,cz+r*v],ridge=[cx+.53*r*u,cy+.61*dy+.08,cz+.53*r*v];
     for(let q of [-1,1]){
      let edge=add(ridge,[-r*.32*v*q,-.08,r*.32*u*q]);
      face(root,add(mul(root,.32),mul(edge,.68)),edge,ridge,[0x34592a,0x588331,0x8eaa38][k%3],.91);
      face(ridge,edge,add(mul(tip,.4),mul(edge,.6)),tip,[0x48782f,0x71a039,0x9db445][k%3])
     }
    }
   }
  }
 }
 function hammock(x,y,z,len,colors){
  function point(i,j){const t=i/44,u=(j-20)/20,m=S(PI*t);return [x+t*len,y+1.91-m*(1.46-.32*u*u+.022*S(j*1.91+2*t)+.017*C(j*.83)),z+u*.61*m**.62]}
  fabric=true;
  for(let i=3;i<41;i++)for(let j=0;j<40;j++)face(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),colors[Math.floor(j/4)%colors.length],j%4===0?.85:1);
  fabric=false;
  for(let j of [0,40])for(let i=3;i<41;i++){
   let a=point(i,j),b=point(i+1,j),m=add(mul(add(a,b),.5),[0,-.054,0]);
   rod(a,b,.012,0xe8bc6c,4);rod(a,m,.005,colors[1],3);rod(m,b,.005,colors[1],3)
  }
  for(let i of [0,44]){
   let a=point(i,20),b=point(i?43:1,20);
   rod(a,b,.034,0x70412e,8);
   for(let j=0;j<=40;j+=2)rod(b,point(i?41:3,j),.006,colors[j%colors.length],4)
  }
 }
 function dining(x,y,z){

  for(let a of [-1,1])for(let b of [-1,1])box(x+a*.92,y+.38,z+b*.31,.07,.76,.07,iron);
  for(let i=0;i<6;i++)box(x,y+.79,z-.41+i*.164,2.21,.078,.155,teak,1+.1*rand());
  for(let a of [-1,1])for(let b of [-1,1]){
   let X=x+a*.6,Z=z+b*.81;
   for(let p of [-1,1])for(let q of [-1,1])box(X+p*.206,y+.22,Z+q*.19,.036,.44,.036,iron);
   box(X,y+.45,Z,.51,.07,.5,0xc99561);
   for(let j=-3;j<=3;j++)box(X+j*.068,y+.72,Z+b*.23,.052,.53,.04,teak);
   box(X,y+.99,Z+b*.23,.54,.05,.05,iron)
  }
  rod([x,y+.83,z],[x,y+1,z],.1,0xf8cb7e,8,.13);leaves(x,y+1,z,.28)
 }
 function palm(x,y,z){
  rod([x,y,z],[x,y+.51,z],.24,0x613a24,14,.32);
  for(let i=0;i<11;i++){
   let a=i*2.4,u=C(a),v=S(a),h=1.95+.59*rand(),r=.54+.87*rand();
   const tip=t=>[x+u*r*t*t,y+.47+h*t-.91*t**4,z+v*r*t*t];
   for(let j=0;j<9;j++){
    let t=j/9,b=tip(t),e=tip(t+1/9);
    rod(b,e,.016,0x7a932e,3);
    if(j<3)continue;
    for(let q of [-1,1])for(let k=0;k<3;k++){
     const f=t+k/27,P=tip(f),m=q*.32*S(f*PI),col=[0x315c25,0x618535,0x7a9a3b][k];
     face(P,tip(f+.032),add(P,[.18*u-m*v,-Math.abs(m)*.84,.18*v+m*u]),null,col)
    }
   }
  }
 }
 function vine(x,y,z){
  for(let i=0;i<22;i++){
   let t=i*.07,a=t*19,p=[x+.09*S(a),y-t,z+.08*C(a)],u=.16*S(a),v=.16*C(a);
   rod(p,[x+.09*S(a+1.33),y-t-.07,z+.08*C(a+1.33)],.008,green,3);
   for(let q of [-1,1])face(p,add(p,[u*.62+v*q*.46,-.03,v*.62-u*q*.46]),add(p,[u,-.15,v]),add(p,[u*.61,-.067,v*.61]),i%3?0x46732e:0x95a936)
  }
 }
 function cafe(x,y,z,col){
  rod([x,y,z],[x,y+.73,z],.05,iron);rod([x,y,z],[x,y+.06,z],.32,iron,16,.16);
  rod([x,y+.72,z],[x,y+.77,z],.52,col===white?teak:col,32);
  rod([x,y+.765,z],[x,y+.78,z],.516,col===white?teak:col,40,.504);
  rod([x,y+.78,z],[x,y+.88,z],.085,0xc5794a,12,.113);leaves(x,y+.88,z,.22);
  for(let a of [-1,1])rod([x,y+.68,z],[x+.39*a,y+.72,z],.021,iron,6);
  for(let q of [-1,1]){
   let X=x+.76*q;
   for(let s of [-1,1]){
    rod([X-q*.17,y+.43,z+s*.2],[X-q*.16,y+.65,z+s*.2],.021,col,6);
    rod([X-q*.16,y+.65,z+s*.2],[X+q*.18,y+.66,z+s*.2],.024,col,6)
   }
   for(let p of [-1,1])for(let b of [-1,1])rod([X+.23*p,y,z+.21*b],[X+.17*p,y+.44,z+.15*b],.027,col,5);
   rod([X,y+.411,z],[X,y+.45,z],.265,col,14);
   const back=(a,h)=>[X+q*(.26+h*.064)*C(a),y+.44+h,z+.26*S(a)];
   for(let j=-6;j<=6;j++){
    let a=j*.2;rod(back(a,0),back(a,.42),.018,col,4);
    if(j<6)rod(back(a,.42),back(a+.2,.42),.03,col,5)
   }
  }
 }
 // The open side faces the bay. The private floor has no interior.
 for(let i=0;i<=5;i++){
  const y=3*i,z=6*i,stone=i>=4;
  box(.4,(y-1.5)/2-.15,z+1.68,12.2,y+1.5,6,0x524331);
  box(.4,y-.13,z+1.68,12.5,.25,6,i<4?0xaaa294:white);
  if(i===5){
   const grid=Array.from({length:27},(_,a)=>Array.from({length:10},(_,b)=>[-5.81+a*.47+.155*rand(),y+.006,z-1.34+b*.52+.13*rand()]));
   for(let a=0;a<26;a++)for(let b=0;b<9;b++){
    const p=grid[a][b],q=grid[a+1][b],r=grid[a+1][b+1],t=grid[a][b+1],m=mul(add(add(p,q),add(r,t)),.25);
    let c=0x928d85,k=.64+.39*rand(),points=[];
    for(let [u,v] of [[p,q],[q,r],[r,t],[t,p]])for(let f of [.9,.12])points.push(add(mul(m,.05),mul(add(mul(u,f),mul(v,1-f)),.95)));
    points.reverse();for(let j=0;j<8;j++)face(m,points[j],points[(j+1)%8],null,c,k)
   }
  }else if(!stone){
   for(let a=0;a<20;a++)for(let b=0;b<6;b++){
    const X=-5.49+a*.61,Z=z-1.02+b*.61;
    face([X-.273,y,Z-.273],[X-.273,y,Z+.273],[X+.273,y,Z+.273],[X+.273,y,Z-.273],clay,.76+.25*rand())
   }
  }else for(let a=0;a<15;a++)for(let b=0;b<5;b++)box(-5.37+a*.81,y-.006,z-.9+b*.81,.8,.02,.8,0xe3ceb4,.84+.17*rand());
  if(i>0){
   const rail=i>=5?teak:green;
   if(i<5)for(let j=0;j<=34;j++){
    let X=-3.64+j*.29;
    rod([X,y+.17,z-1.22],[X,y+.41,z-1.22],.086,white,6,.048);
    rod([X,y+.41,z-1.22],[X,y+.78,z-1.22],.048,white,6,.08)
   }
   for(let j=0;j<=34;j++)box(-3.64+j*.29,y+.46,z-1.22,.072,.92,.072,i<5?white:teak);
   box(1.29,y+.94,z-1.22,10.05,.093,.107,rail);
   for(let j=0;j<13;j++)box(6.31,y+.45,z-1.22+j*.4,.07,.9,.07,white);
   box(6.31,y+.93,z+1.18,.1,.09,4.94,rail)
  }
  if(i>0&&i<5){
   let wood=i===1;
   box(1.44,y+1.38,z+3.33,9.95,2.76,3.15,wood?0x985637:white);
   box(1.4,y+2.81,z+1.83,10.3,.16,6.02,white);
   if(wood)for(let a=0;a<82;a++)box(-3.42+a*.12,y+1.38,z+1.739,.105,2.75,.04,teak,.8+rand()*.5);
   for(let X of [-3.43,1.35,6.22]){
    box(X,y+1.39,z-.95,.205,2.78,.205,white);
    box(X,y+.095,z-.95,.28,.19,.28,clay);
    rod([X,y+2.45,z-.83],[X,y+2.6,z-.83],.087,gold)
   }
   for(let X of [-2.65,2.21]){
    box(X,y+1.09,z+1.666,1.08,2.18,.145,wood?teak:green);
    for(let j=-3;j<=3;j++)box(X+j*.13,y+1.06,z+1.58,.115,1.93,.04,wood?0xc58952:0x326656);
    rod([X+.38,y+1,z+1.575],[X+.38,y+1,z+1.49],.05,gold);
    box(X+2.25,y+1.48,z+1.68,2.22,1.36,.19,green);box(X+2.25,y+1.48,z+1.566,2.08,1.21,.05,0x446563);
    for(let a=0;a<6;a++)for(let s of [-1,1])rod([X+1.22+a*.34,y+1.48+s*.59,z+1.52],[X+1.56+a*.34,y+1.48-s*.59,z+1.52],.014,iron,4);
    pot(X+.87,y,z+1.17,.86)
   }
   if(i===2){
    box(1.35,y+.19,z-.95,1.02,.38,.61,white);
    box(-.27,y+.56,z+1.27,1.94,.44,.68,0xfffffa);
    for(let a of [-1,1])for(let b of [-1,1])box(-.27+.82*a,y+.18,z+1.27+.26*b,.066,.36,.066,teak);
    rod([-.27,y+.79,z+1.27],[-.27,y+.93,z+1.27],.086,0x328788,14,.115);
    vine(1.18,y+2.65,z-.74);vine(-3.21,y+2.55,z-.84);
    for(let X of [-.4,4.46])box(X,y+.79,z+1.49,2.32,.08,.27,green)
   }
   if(i===4){
    box(6.21,y+.64,z+.23,.21,1.28,3.12,white);
    box(4.1,y+.32,z-1.19,4.3,.64,.16,white);
    palm(1.78,y,z-.43);palm(5.76,y,z+1.04);
    for(let j=0;j<46;j++)box(-3.48+j*.214,y+2.69,z+.24,.067,.09,3.12,white);
    for(let k of [-.48,.82]){
     const bulb=j=>[-3.4+j*.48,y+2.59-.19*Math.abs(S(j*PI/10)),z+k];
     for(let j=0;j<20;j++){
      let p=bulb(j);rod(p,bulb(j+1),.009,iron,3);
      rod(p,add(p,[0,-.055,0]),.023,iron,5);rod(add(p,[0,-.055,0]),add(p,[0,-.132,0]),.038,0xffebad,7,.05)
     }
    }
   }
   if(i===2||i===4){
    hammock(-3.41,y,z-.72,4.73,i===2?[0xff5521,0xf99324,0xd83818,0x345387,0xfbb630]:[0x00866a,0x1b5238,0x93b343,0x147c72]);
    if(i===4)cafe(4.07,y,z+.23,white);else dining(4.23,y,z+.1);
    for(let X of [-2.9,.53,5.75]){
     rod([X,y+2.72,z+.86],[X,y+2.2,z+.86],.012,iron);rod([X,y+2.11,z+.86],[X,y+2.32,z+.86],.12,teak,8,.19);
     for(let k=0;k<5;k++)leaves(X+.08*S(k),y+2.23-k*.12,z+.73,.26)
    }
   }
  }
  if(i<5){
   for(let j=0;j<17;j++){
    const X=-3.23+j*.57;
    if(!i||X>1.52)leaves(X,y+.01,z+4.24,.75+rand()*.87,9)
   }
   for(let j=0;j<5;j++){
    let X=-3.6+j*2.39;
    if(i===0)box(X,y+1.36,z+4.57,2.36,2.7,.16,0xb79161,.85+rand()*.15)
   }
  }
  if(i===0||i===1){
   tree(-6.23,y,z+.52,4.4);tree(i?7.35:5.46,i?y-2.68:y,z+.6,i?6.3:4.2);
   if(!i){tree(-2.23,y,z+2.2,4.1);tree(.8,y,z+2,4);for(let j=0;j<8;j++)leaves(-2+j,y,z+.56,1.45)}
  }
  if(i===5){
   cafe(-.58,y,z+.94,iron);palm(2.15,y,z+.51);
   hammock(-3.49,y,z-.78,4.56,[0x9e1827,0xd94c36,0x174e35,0x6dae22,0xf7ae1a]);
   for(let j=0;j<10;j++)box(-1.22,17.74,29.23+j*.77,4.9,.21,.13,teak);
   for(let X of [-3.5,1.09])for(let q of [-1,1])rod([X,17.04,32.16],[X,17.79,32.16+q*.86],.076,teak,6)
  }
  for(let X of [-3.01,1.66,5.72])if(i!==4||X<0)pot(X,y,z-.78,1.16);
  for(let j=0;j<16;j++){
   const X=j%2?-6.13:6.76,Z=z+j*.35;
   leaves(X,y-.25,Z,1.18+rand()*.91);
   if(i<5)box(X,y-.73,Z,.88,1.15,.51,0x674f31)
  }
  if(i===0){
   for(let X of [-5.62,-3.67])for(let j=0;j<6;j++)box(X,.56+j*.5,1.41+j*.57,.21,1.15+j,.59,white);
   tree(-6.4,0,2.94,6);tree(-2.3,0,3.73,5.4)
  }
  if(i<5){
   for(let j=0;j<6;j++){
    const X=-6.4-.42*rand(),Z=z+j+.42,Y=y+j*.5-1;
    box(X,Y-1.45,Z,1.52,2.94,1.05,0x49512e);
    leaves(X,Y,Z,1.95,18);leaves(X-.63,Y-.48,Z,1.77,18)
   }
   if(i>0)tree(-6.82,y-.84,z+3.65,4.4)
  }
  // Continuous stair spine on the garden side
  for(let j=0;j<18;j++){
   const Z=z+1.27+j*.19,H=y+(j+1)/6;
   box(-4.65,H-.115,Z,1.93,.224,.195,i===5?teak:0xb9b2a6);
   if(i<5)box(-4.65,(H+y)/2-.14,Z,1.8,H-y,.19,0xb19569);
   box(-4.65,H,Z,1.88,.026,.18,i===5?0xac6f3b:clay);
   if(i<5)for(let k=-2;k<=2;k++)box(-4.65+k*.36,H-.078,Z-.099,.322,.125,.012,clay,.88+.1*rand());
   if(j%3===0)for(let X of [-5.57,-3.73])box(X,H+.41,Z,.064,.84,.07,i===5?teak:white)
  }
  for(let X of [-5.57,-3.73])rod([X,y+.92,z+1.15],[X,y+3.92,z+4.68],.053,i===5?teak:green);
 }
 // Planted side slopes screen the stepped foundations
 for(const side of [-1,1]){
  let prev;
  for(let j=0;j<=68;j++){
   const z=j*.53-1.23,y=Math.min(14.4,(z-3)*.495)-.26;
   let row=[[.4+side*6.04,y,z],[.4+side*(6.9+rand()),y-.72-rand(),z],[.4+side*(7.8+rand()),y*.48-1.2,z],[.4+side*(8+rand()),-1.67,z]];
   if(prev)for(let k=0;k<3;k++){
    let tone=[0x48562c,0x776140,0x594632][k];
    face(prev[k],prev[k+1],row[k],null,tone,.78+rand()*.44);
    face(row[k],prev[k+1],row[k+1],null,tone,.78+rand()*.44)
   }
   if(j%2===0)leaves(...row[1],1.26+rand(),10);
   if(j%4===0&&j>12){
    for(let v=0;v<3;v++)leaves(row[2][0]+side*.16,row[2][1]-v*.68,z+v*.21,1.68-v*.22,8)
   }
   if(j%3===0&&j>14)leaves(...row[2],1.38+rand(),12);
   prev=row
  }
 }
 // Open-sided palm pavilion with a timber loft
 for(let X of [-3.5,1.09])for(let Z of [29.12,32.16,36.42])rod([X,15,Z],[X,19.38,Z],.113,teak,9);
 for(let j=0;j<43;j++)box(-1.2,17.92,29.12+j*.174,4.87,.15,.17,0xb67843,.84+rand()*.29);
 box(-4.63,17.9,35.75,2.16,.19,2.21,teak);
 for(let j=0;j<=22;j++)rod([-3.5+j*.208,18,29.1],[-3.5+j*.208,18.92,29.1],.035,teak);
 box(-1.2,18.94,29.1,4.8,.097,.1,teak);
 for(let s of [-1,1]){
  const end=s<0?34.04:37;
  face([-1.2,21.64,28.6],[-1.2+s*2.91,18.78,28.6],[-1.2+s*2.91,18.78,end],[-1.2,21.64,end],0x804422);
  for(let j=0;j<27;j++){
   let t=.11*j;rod([-1.2+s*t,21.55-.98*t,28.64],[-1.2+s*t,21.55-.98*t,end],.026,0x75512a,4)
  }
  for(let j=0;j<580;j++){
   let z=28.61+j*.01435;if(z>end)break;let x=-1.2+s*(2.77+.21*rand()),y=18.94+.12*rand();
   face([x,y,z],[x,y,z+.043],[x+s*.12,y-.23-.55*rand(),z+.085*rand()],null,0xcb9a5f,.53+.69*rand())
  }
  for(let j=0;j<145;j++){
   let z=28.6+j*.058;if(z>end)break;let x=-1.2+s*(2.85+.18*rand()),y=18.75+.25*rand();
   face([-1.2,21.74,z],[x,y,z],[x,y-.06,z+.067],[-1.2,21.74,z+.067],0xc28e4e,.6+rand()*.6);
   rod([x,y,z],[x+.04*s,y-.13-rand()*.24,z],.026,0xb1824d,3)
  }
  for(let j=0;29+j<end;j++)rod([-1.2,21.58,29+j],[-1.2+s*2.61,19,29+j],.086,teak)
 }
 for(let j=0;j<310;j++){
  let x=-4.09+5.78*j/310,y=21.7-Math.abs(x+1.2)*.988;
  face([x,y,28.59],[x+.041,y,28.64],[x+.06,y-.17-rand()*.33,28.55],null,0xcb9a5f,.65+.47*rand())
 }
 for(let z of [29.14,32.16,33.86]){
  for(let d of [-1,1])rod([-1.2,21.33,z],[-1.2+d*2.35,19.08,z],.069,teak,9)
 }
 box(-1.2,21.63,32.8,.19,.21,8.56,teak);
 for(let j=0;j<7;j++)box(-1.16,18.015,32.6+j*.17,2.21,.028,.167,[0x2e645f,0xe3be7c,0xa04124][j%3]);
 if(lightMap?.length===pos.length/3*2){
  for(let i=0,j=0;i<color.length;i+=3,j+=2){
   const a=Math.sqrt(lightMap[j]/255),s=lightMap[j+1]/255;
   color[i]*=.62+.51*a+.22*s;color[i+1]*=.655+.48*a+.14*s;color[i+2]*=.74+.41*a+.05*s
  }
 }
 return {materials:new Uint8Array(materials),pos:new Float32Array(pos),color:new Uint8ClampedArray(color),ix:new Uint32Array(ix)}
}
// Sample small material swatches from the property's existing gallery.
async function surfaceAtlas(){
 const data=new Uint8Array(256*128*4).fill(128);
 const refs={d06:[[1,3,142,31,86],[2,126,211,15,8]],a41:[[3,191,142,43,33]],b20:[[4,202,181,16,17],[5,191,30,48,11],[7,106,5,30,49],[8,107,199,41,29]]};
 await Promise.all(Object.entries(refs).map(async([key,parts])=>{
  try{
   const img=new Image();img.src='/LMDA.io/espacios/media/'+key+'-720.webp';await img.decode();
   const c=document.createElement('canvas');c.width=c.height=64;
   const ctx=c.getContext('2d',{willReadFrequently:true});
   for(const [id,x,y,w,h] of parts){
    const sx=img.width/320,sy=img.height/(key==='a41'?180:240);
    ctx.drawImage(img,x*sx,y*sy,w*sx,h*sy,0,0,64,64);
    const pixels=ctx.getImageData(0,0,64,64).data;
    const levels=new Float32Array(4096);let avg=0,variance=0;
    for(let i=0;i<4096;i++){
     const k=i*4,v=levels[i]=.3*pixels[k]+.59*pixels[k+1]+.11*pixels[k+2];
     avg+=v/4096;variance+=v*v/4096
    }
    const scale=22/Math.sqrt(Math.max(9,variance-avg*avg));
    for(let i=0;i<4096;i++){
     const dest=((id-1)%4*64+i%64+256*(Math.floor((id-1)/4)*64+(i>>6)))*4;
     data[dest]=Math.max(32,Math.min(224,128+(levels[i]-avg)*scale))
    }
   }
  }catch{}
 }));
 return data
}
function renderEngine(view,{pos,color,ix,materials},atlas){
 const gl=view.getContext('webgl2',{alpha:true,antialias:true});
 if(gl){
  const program=gl.createProgram();
  function shader(type,body){
   const sh=gl.createShader(type);gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+body);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(program,sh)
  }
  shader(gl.VERTEX_SHADER,`layout(location=0)in vec3 vertex;layout(location=1)in vec3 rgb;
   layout(location=2)in float surface;flat out float mat;uniform vec3 eye;uniform vec4 a;uniform vec2 lens;out vec3 base,world;
   void main(){vec3 p=vertex-eye;float f=dot(p.xz,a.xy),z=f*a.z+p.y*a.w;
    gl_Position=vec4(lens*vec2(dot(p.xz,vec2(a.y,-a.x)),p.y*a.z-f*a.w),z*1.001-.09,z);
    mat=surface;base=rgb;world=vertex;}`);
  shader(gl.FRAGMENT_SHADER,`in vec3 world,base;flat in float mat;uniform sampler2D atlas;uniform vec3 eye;out vec4 frag;
   float noise(vec2 uv){vec3 p=fract(uv.xyx*vec3(.173,.168,.142));p+=dot(p,p.yzx+15.1);return fract((p.x+p.y)*p.z);}
   void main(){
    vec3 n=abs(normalize(cross(dFdx(world),dFdy(world))));
    vec2 uv=n.y>.7?world.xz:n.x>.7?world.zy:world.xy;
    float grain=noise(floor(uv*340.))-.5;
    float ao=smoothstep(.0,.41,mod(world.y+.015,3.));
    float shade=mix(.76,1.,max(ao,n.y));
    if(n.y>.8 && world.x>-3.5 && world.y<14.)shade*=1.-.18*smoothstep(.2,1.6,mod(world.z+1.4,6.)-1.4);
    vec3 c=base*shade+grain*.035;
    float closeUp=1.-smoothstep(.002,.02,fwidth(uv.x)+fwidth(uv.y));
    float ripple=sin(uv.y*9.+sin(uv.x*4.))+sin(uv.x*13.+uv.y*4.);
    if(base.r>base.b*1.55&&base.g<.62)c*=1.+closeUp*(.041*sin(172.*uv.x+3.*ripple)+.037*grain);
    else c*=1.+closeUp*(.017*ripple+.038*grain);
    vec2 rate=mat==5.?vec2(1.1,4.2):mat==7.?vec2(2.8,.88):vec2(mat==2.?2.5:1.35);
    vec2 coords=abs(fract(uv*rate*.5+.009*ripple)*2.-1.);
    vec2 cell=vec2(mod(mat-1.,4.),floor((mat-1.)*.25));
    float detail=texture(atlas,(cell*64.+coords*61.+1.5)/vec2(256.,128.)).r-.502;
    float fade=1.-smoothstep(3.,15.,distance(eye,world));
    if(mat>0.&&mat!=6.)c*=1.+detail*fade*(mat==1.?.39:mat==2.?.53:.92);
    if(mat==6.)c*=.96+closeUp*.077*(sin(uv.x*565.)+sin(uv.y*490.));
    if(mat==8.)c+=vec3(.023,.047,.003)*max(0.,n.y);
    if(n.y>.88&&abs(world.y-3.*round(world.y/3.))<.03){
     vec2 p=vec2(world.x,mod(world.z+1.4,6.)-1.4);
     float contact=min(length(p-vec2(1.35,-.95)),length(p-vec2(-3.43,-.95)));
     float dark=.31*exp(-contact*3.);
     if(abs(world.y-12.)<.1)dark+=.32*exp(-1.85*length((p-vec2(4.07,.23))*vec2(.65,1.)))+.28*exp(-2.5*length(p-vec2(1.78,-.43)));
     if(abs(world.y-15.)<.1)dark+=.42*exp(-1.85*length((p-vec2(-.58,.94))*vec2(.65,1.)));
     if(abs(world.y-6.)<.1)dark+=.22*exp(-length(p-vec2(4.23,.1)));
     c*=1.-dark;
    }
    frag=vec4(c,1.);}`);
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('link');
  gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
  for(let i=0;i<2;i++){
   gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,i?new Uint8Array(color.buffer):pos,gl.STATIC_DRAW);
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,i?gl.UNSIGNED_BYTE:gl.FLOAT,!!i,0,0)
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,materials,gl.STATIC_DRAW);
  gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,1,gl.UNSIGNED_BYTE,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,128,0,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
  gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
  const at=k=>gl.getUniformLocation(program,k),eye=at('eye'),a=at('a'),lens=at('lens');
  return (x,z,yaw,pitch,y,focal,moving)=>{
   const r=Math.min(devicePixelRatio,(moving?1060:1650)/Math.max(view.clientWidth,view.clientHeight)),w=Math.round(view.clientWidth*r),h=Math.round(view.clientHeight*r);
   if(view.width!==w||view.height!==h){view.width=w;view.height=h;gl.viewport(0,0,w,h)}
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform3f(eye,x,y,z);gl.uniform4f(a,Math.sin(yaw),Math.cos(yaw),Math.cos(pitch),Math.sin(pitch));gl.uniform2f(lens,focal*h/w,focal);
   gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_INT,0)
  }
 }
 // Reuse the apartment software rasterizer for browsers without WebGL.
 const ctx=view.getContext('2d'),nv=pos.length/3;
 const make=()=>new Float32Array(nv+4),px=make(),py=make(),pz=make(),u=make(),v=make(),d=make(),X=make(),Y=make(),Z=make(),red=make(),green=make(),blue=make(),mask=new Uint8Array(nv);
for(let i=0;i<nv;i++){px[i]=pos[i*3];py[i]=pos[i*3+1];pz[i]=pos[i*3+2];red[i]=color[i*3];green[i]=color[i*3+1];blue[i]=color[i*3+2]}
// Reject entire groups of nearby faces before projecting on lower-end devices.
 const groups=[];
 for(let start=0;start<ix.length;){
  let end=Math.min(ix.length,start+768);
  if(end<ix.length&&ix[end]<=ix[end-1])end+=3;
  const first=ix[start],last=ix[end-1]+1;
  let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
  for(let j=first;j<last;j++){
   x0=Math.min(px[j],x0);x1=Math.max(px[j],x1);
   y0=Math.min(py[j],y0);y1=Math.max(py[j],y1);
   z0=Math.min(pz[j],z0);z1=Math.max(pz[j],z1)
  }
  groups.push({start,end,first,last,x:(x0+x1)/2,y:(y0+y1)/2,z:(z0+z1)/2,r:.501*Math.hypot(x1-x0,y1-y0,z1-z0)});
  start=end
 }
 let w=0,h=0,depth,image,colors,F,ids;
 const near=.022;
 function tri(i,j,k){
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
    depth[p]=z;ids[p]=materials[i]||0;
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
 function paint(x,z,yaw,pitch,eye,focal,limit){
  let ratio=Math.min(devicePixelRatio*1.55,limit/Math.max(1,view.clientWidth,view.clientHeight));
  let W=Math.max(1,Math.round(view.clientWidth*ratio)),H=Math.max(1,Math.round(view.clientHeight*ratio));
  if(W!==w||H!==h){
   w=view.width=W;h=view.height=H;
   image=ctx.createImageData(w,h);colors=new Uint32Array(image.data.buffer);depth=new Float32Array(w*h);ids=new Uint8Array(w*h);
  }
  F=h*.5*focal;colors.fill(0);depth.fill(0);
  const c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),fr=w*.5/F,ft=h*.5/F;
  const rx=Math.hypot(fr,1),ry=Math.hypot(ft,1);
  for(const group of groups){
   const dx=group.x-x,dy=group.y-eye,dz=group.z-z,f=dx*s+dz*c,distance=f*cp+dy*sp;
   if(distance+group.r<near||Math.abs(dx*c-dz*s)>fr*distance+rx*group.r||Math.abs(dy*cp-f*sp)>ft*distance+ry*group.r)continue;
  for(let i=group.first;i<group.last;i++){
   let dx=px[i]-x,dy=py[i]-eye,dz=pz[i]-z;
   const f=dx*s+dz*c,xx=X[i]=dx*c-dz*s,yy=Y[i]=dy*cp-f*sp,zz=Z[i]=dy*sp+f*cp;
   mask[i]=(xx<-fr*zz?1:0)|(xx>fr*zz?2:0)|(yy<-ft*zz?4:0)|(yy>ft*zz?8:0)|(zz<near?16:0);
   if(zz>=near){
    let iz=d[i]=1/zz;u[i]=w*.5+F*xx*iz;v[i]=h*.5-F*yy*iz;
   }
  }
  for(let t=group.start;t<group.end;t+=3){
   const i=ix[t],j=ix[t+1],k=ix[t+2];
   if(mask[i]&mask[j]&mask[k])continue;
   if((mask[i]|mask[j]|mask[k])&16)clip(i,j,k);else tri(i,j,k);
  }
  }
  if(limit>1000){
   let r=31233;
   for(let p=0;p<depth.length;p++)if(depth[p]){
    r=Math.imul(r,1664525)+1013904223|0;
    let k=(r>>28)*.69;
    const id=ids[p];
    if(id&&atlas&&depth[p]>.085){
     const t=1/depth[p],v=(h*.5-(p/w|0))/F*t,l=(p%w-w*.5)/F*t,b=t*cp-v*sp;
     const X=x+c*l+s*b,Z=z+c*b-s*l,Y=eye+t*sp+v*cp;
     const floor=id===2||id===3||id===4||Math.abs(Y/3-Math.round(Y/3))<.008;
     const u=(X+(floor?0:Z))*(id===2?2.5:1.35),a=(floor?Z:Y)*(id===5?4.2:1.35);
     const U=Math.abs((u-2*Math.floor(u*.5))-1)*63|0,V=Math.abs((a-2*Math.floor(a*.5))-1)*63|0;
     const off=(U+64*((id-1)%4)+256*(V+(id>4?64:0)))*4;
     k+=(atlas[off]-128)*(id===1?.26:id===6?0:.45)*(1-t/12);
     if(floor&&Y>5){
      let X0=Y>14?-.58:4.1,Z0=Y>14?30.94:Y>10?24.23:12.1;
      k-=38*Math.max(0,1-(X-X0)**2*.51-(Z-Z0)**2)
     }
    }
    for(let j=4*p;j<4*p+3;j++)image.data[j]=Math.max(0,Math.min(255,image.data[j]+k))
   }
  }
  ctx.putImageData(image,0,0);
 }return (x,z,a,b,y,f,moving)=>paint(x,z,a,b,y,f,moving?550:1370)
}
// Public paths, including the landing leading back over the kiosk.
export function walkable(x,z,h){
 if(x>=-5.29&&x<=-4.01&&z>=-1.08&&z<=36.38)return true;
 if(z>=35.06&&z<=36.10&&x>=-5.26&&x<=.27)return true;
 if(h>17.8&&z>=29.48&&z<=36.24&&x>=-2.66&&x<=.27)return true;
 if(h>17.8)return false;
 const i=Math.round(z/6),d=z-6*i;
 if(i<1||i>5||i===3||d<-.88||d>1.26||x< -5.28||x>5.91)return false;
 if(x< -3.85)return true;
 if(d<-.33&&[-3.32,1.56,5.86].some(v=>Math.abs(v-x)<.55))return false;
 if(i!==1&&d<.19&&x<1.66)return false;
 if(i<5&&d>.64&&[-1.78,3.08].some(v=>Math.abs(v-x)<.43))return false;
 if(i===2&&((x>2.78&&x<5.62)||(d>.66&&x>-1.48&&x<.94)))return false;
 if(i===4&&((x>2.83&&x<5.33&&d>-.52)||(x>5.24&&d>.49)||(x>1.22&&x<2.23&&d<.31)))return false;
 if(i===5&&((x>-1.88&&x<.72&&d>.34)||(x>1.68&&x<2.65&&d<1.13)))return false;
 return true
}
export function floorHeight(x,z,h){
 if(h>17.8&&z>=29.48&&x>=-2.66&&x<=.27)return 18;
 const i=Math.max(0,Math.min(6,Math.floor((z+1.4)/6)));
 return 3*i+Math.max(0,Math.min(3,(z-i*6-1.16)*3/3.44))
}
export async function mount(root,en){
 const T=(s,e)=>en?e:s,buttons=[...root.querySelectorAll('.lv-buttons button')],host=root.querySelector('.hill'),canvas=host.querySelector('canvas'),bg=host.querySelector('.hill-bg'),get=id=>host.querySelector('[data-act="'+id+'"]'),status=host.querySelector('output');
 const textures=surfaceAtlas();let lighting;
 try{
  const r=await fetch('/LMDA.io/ladera29.bin',{signal:AbortSignal.timeout(4000)});
  if(r.ok)lighting=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
 }catch{}
 const draw=renderEngine(canvas,build(lighting),await textures);
 const {PI,sin,cos}=Math,clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 // Guided route runs up the shared stairs, turns into the social spaces, then returns to the next flight.
 const route=[],stops=[];
 function add(x,y,z,yaw,pitch,duration,level){
  let last=route.at(-1);if(last)yaw=last.yaw+Math.atan2(sin(yaw-last.yaw),cos(yaw-last.yaw));
  route.push({x,y:y+1.57,z,yaw,pitch,time:(last?.time||0)+duration,level})
 }
 for(let i=0;i<7;i++){
  let y=i*3,z=i*6;
  if(i){
   add(-4.65,y,z-1.35,0,.19,3.3,i);
   add(-4.65,y,z,1.45,-.06,1.65,i);
  }else add(-4.65,0,-1.06,.39,.18,0,0);
  if([1,2,4,5].includes(i))add(-2.74,y,z+.79,i===5?2.18:1.98,-.22,2.15,i);
  if(i===6){add(-2,y,z-.38,2.2,-.21,2,i);add(-1.2,y,z-4.82,PI,-.11,4.4,i)}
  stops.push(route.at(-1).time);
  if(i<6){
   if([1,2,4,5].includes(i))add(-4.65,y,z,1.18,0,2.05,i);
   add(-4.65,y,z+1.17,0,.35,1.65,i)
  }
 }
 const end=stops[6],range=host.querySelector('input');range.max=end;
 let mode=0,level=0,angle=.99,tilt=-.32,zoom=1,pan=0,up=0,time=0,last=0,frame=0,playing=false,hold=0,timer;
 let free=false,walker,run=0,prev=0,hx=0,hz=0;
 const keys=new Set(),pad=host.querySelector('.hill-pad'),hint=host.querySelector('.hill-help');
 function stopWalk(){keys.clear();hx=hz=0;pad.firstChild.style.transform='';cancelAnimationFrame(run);prev=run=0}
 function stand(i){
  const p=route.find(p=>p.time===stops[i]);
  walker={...p,yaw:i===0?0:i===5?2.42:p.yaw,x:i===5?-2.46:p.x,z:i===5?30.61:p.z}
 }
 function selectWalk(on){
  stopWalk();hold=0;playing=false;free=on;pan=up=0;
  host.classList.toggle('walking',on);
  get('free').setAttribute('aria-pressed',on);get('guided').setAttribute('aria-pressed',!on);
  if(on)stand(level);else time=stops[level];
  hint.textContent=on?T('Muévete con el círculo o con W A S D. Arrastra para mirar. Usa ↑ y ↓ para cambiar de nivel.','Use the joystick or W A S D to move. Drag to look. Use the ↑ and ↓ buttons to change levels.'):'';
  play(false);if(on)canvas.focus({preventScroll:true})
 }
 get('free').onclick=()=>selectWalk(true);get('guided').onclick=()=>selectWalk(false);
 function step(t){
  run=0;if(!free||mode!==2)return;
  const dt=Math.min(.06,(t-(prev||t))/1000);prev=t;
  const key=k=>+keys.has(k),dx=hx+key('d')-key('a'),dz=hz+key('w')-key('s')+key('arrowup')-key('arrowdown');
  const speed=dt*1.85/Math.max(1,Math.hypot(dx,dz));
  pan+=dt*1.72*(key('arrowright')-key('arrowleft'));
  const p=walker,a=p.yaw+pan;
  const X=p.x+speed*(dx*cos(a)+dz*sin(a)),Z=p.z+speed*(dz*cos(a)-dx*sin(a));
  let h=p.y-1.57;
  if(walkable(X,p.z,h)&&Math.abs(floorHeight(X,p.z,h)-h)<.18)p.x=X;
  if(walkable(p.x,Z,h)&&Math.abs(floorHeight(p.x,Z,h)-h)<.18)p.z=Z;
  p.y=floorHeight(p.x,p.z,h)+1.57;
  render(true);if(keys.size||hx||hz)run=requestAnimationFrame(step);else prev=0
 }
 function wake(){if(!run)run=requestAnimationFrame(step)}
 pad.onpointerdown=e=>{e.preventDefault();pad.setPointerCapture(e.pointerId);pad.onpointermove(e)};
 pad.onpointermove=e=>{
  if(!pad.hasPointerCapture(e.pointerId))return;
  const b=pad.getBoundingClientRect(),u=e.clientX-b.left-b.width/2,v=e.clientY-b.top-b.height/2,r=Math.max(32,Math.hypot(u,v));
  hx=u/r;hz=-v/r;pad.firstChild.style.transform='translate('+hx*28+'px,'+(-hz*28)+'px)';wake()
 };
 pad.onlostpointercapture=()=>{hx=hz=0;pad.firstChild.style.transform=''};
 window.addEventListener('blur',stopWalk);
 function current(i){
  if(level!==i){level=i;buttons[6-i].click()}
  if(status.dataset.i===String(i))return;status.dataset.i=String(i);
  status.textContent=buttons[6-i].innerText.replace(/\s+/,' · ')
 }
 function render(moving=false){
  if(!mode||!canvas.clientWidth)return;
  const aspect=canvas.clientWidth/canvas.clientHeight;
  if(mode===1){
   const D=54/zoom,dy=8.9;
   draw(-sin(angle)*cos(tilt)*D,18-cos(angle)*cos(tilt)*D,angle,tilt,dy-sin(tilt)*D,Math.min(2.6*aspect,2.7),moving);
   bg.style.opacity=0;
  }else{
   const j=Math.max(1,route.findIndex(r=>r.time>=time)),a=route[j-1],b=route[j],k=clamp((time-a.time)/(b.time-a.time),0,1),smooth=k*k*(3-2*k);
   const mix=(key,t=k)=>a[key]+(b[key]-a[key])*t;
   const yaw=(free?walker.yaw:mix('yaw',smooth))+pan,pitch=clamp((free?walker.pitch:mix('pitch',smooth))+up,-1.32,1.25);
   current(free?Math.round((walker.y-1.57)/3):k<.57?a.level:b.level);
   bg.style.opacity=clamp((-cos(yaw)+.46)*1.42,0,1);
   bg.style.backgroundPosition=(50+sin(yaw)*45)+'% '+(50-pitch*40)+'%';
   draw(free?walker.x:mix('x'),free?walker.z:mix('z'),yaw,pitch,free?walker.y:mix('y'),clamp(1.32*aspect,1.02,1.67),moving);range.value=time
  }
  clearTimeout(timer);if(moving&&!playing&&!hold)timer=setTimeout(()=>render(),160)
 }
 function play(on){
  playing=on;get('play').textContent=on?T('Ⅱ Pausar','Ⅱ Pause'):T('▶ Recorrer','▶ Walk');
  if(on){if(time>=end)time=pan=up=0;last=performance.now();loop()}else if(!hold)render()
 }
 function loop(){if(!frame)frame=requestAnimationFrame(tick)}
 function tick(t){
  frame=0;if(!mode||free||(!playing&&!hold))return;
  let dt=clamp((t-last)/1000,0,.2);last=t;
  time=clamp(time+dt*(hold||1),0,end);
  if(time>=end||(!time&&hold<0)){hold=0;play(false);return}
  render(true);loop()
 }
 const jump=i=>{if(free){stopWalk();stand(i);canvas.focus({preventScroll:true})}hold=0;time=stops[i];pan=up=0;play(false)};
 buttons.forEach(b=>b.addEventListener('click',()=>{let i=+b.dataset.i;if(mode===2&&i!==level){level=i;jump(i)}else if(mode!==2)level=i}));
 get('play').onclick=()=>play(!playing);
 get('prev').onclick=()=>jump(Math.max(0,level-1));get('next').onclick=()=>jump(Math.min(6,level+1));
 range.oninput=()=>{const val=+range.value;play(false);time=val;pan=up=0;render(true)};
 get('reset').onclick=()=>{angle=.99;tilt=-.32;zoom=1;pan=up=0;if(free)stand(level);render()};
 function magnify(m){zoom=clamp(zoom*m,.65,2.5);render(true)}
 get('in').onclick=()=>magnify(1.19);get('out').onclick=()=>magnify(.84);
 const fingers=new Map();
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e);canvas.focus({preventScroll:true})};
 canvas.onlostpointercapture=e=>{fingers.delete(e.pointerId);render()};
 const dist=()=>{let [a,b]=fingers.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
 function turn(dx,dy){if(mode===1){angle+=dx;tilt=clamp(tilt+dy,-1.23,-.05)}else{pan-=dx;up=clamp(up+dy,-1.35,1.35)}render(true)}
 canvas.onpointermove=e=>{
  const p=fingers.get(e.pointerId);if(!p)return;
  const d=fingers.size===2?dist():0;fingers.set(e.pointerId,e);
  if(d&&mode===1)magnify(dist()/d);else turn((e.clientX-p.clientX)*.007,(e.clientY-p.clientY)*.005)
 };
 canvas.onkeydown=e=>{
  const k=e.key.toLowerCase();if(!['arrowup','arrowdown','arrowleft','arrowright','a','d','w','s',' '].includes(k))return;
  e.preventDefault();e.stopPropagation();
  if(free&&mode===2){if(k!==' '){keys.add(k);wake()}return}
  if(mode===2&&['arrowup','arrowdown','w','s'].includes(k)){
   if(!e.repeat){play(false);hold=['w','arrowup'].includes(k)?1.65:-1.65;last=performance.now();loop()}
  }else if(k===' '&&mode===2&&!e.repeat)play(!playing);
  else turn(['a','arrowleft'].includes(k)?.09:['d','arrowright'].includes(k)?-.09:0,k==='arrowdown'?-.06:k==='arrowup'?.06:0)
 };
 canvas.onkeyup=e=>{if(free)keys.delete(e.key.toLowerCase());else canvas.onblur()};
 canvas.onblur=()=>{stopWalk();if(hold){hold=0;render()}};

 new ResizeObserver(()=>render()).observe(canvas);
 new IntersectionObserver(([e])=>{if(!e.isIntersecting){stopWalk();if(playing)play(false)}}).observe(host);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){hold=0;stopWalk();play(false)}});
 return m=>{mode=m;hold=0;stopWalk();if(free)selectWalk(false);if(m===2){time=stops[level];pan=up=0;buttons[6-level].click()}play(false)}
}
