(()=>{
const el=document.querySelector('.layout2'),c=el.querySelector('canvas'),g=c.getContext('2d'),[plan,iso]=el.querySelectorAll('button');
let a=0,flat=true,start;
function render(){
 const cos=Math.cos(a),sin=Math.sin(a),s=flat?2.06:1.54,t=flat?1:.68;
 function xy(x,y,z=0){x-=140;y-=220;return [450+s*(cos*x-sin*y),500+s*((sin*x+cos*y)*t-(flat?0:.73*z))]}
 g.clearRect(0,0,900,1000);
 function poly(points,col){g.beginPath();points.forEach(p=>g.lineTo(...p));g.closePath();g.fillStyle=col;g.fill();g.lineWidth=1.6;g.strokeStyle='#685d4a';g.stroke()}
 const blocks=[];
 function box(x,y,w,h,z,color,b=0){blocks.push([x,y,w,h,z,color,b])}
 function draw([x,y,w,h,z,col,b]){
 let p=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],top=p.map(v=>xy(...v,z)),bt=p.map(v=>xy(...v,b));
 if(!flat)for(let i=0;i<4;i++){let j=(i+1)%4;if((top[i][1]+top[j][1])>(top[(i+2)%4][1]+top[(i+3)%4][1]))poly([bt[i],bt[j],top[j],top[i]],i%2?'#9e8262':'#bfa789')}
 poly(top,col)}
 draw([0,0,280,440,0,'#fffaf0',0]);
 const wall='#38342d',wood='#cda775';
 for(let r of [[0,0,280,5],[275,5,5,435],[0,5,5,110],[0,151,5,245],[46,435,229,5],[111,5,5,38],[111,79,164,5]])box(...r,42,wall);
 box(5,5,105,34,63,wood);box(5,39,34,71,63,wood);box(9,47,25,52,64,'#c8d6d3',63);box(54,10,45,24,64,wall,63);
 box(119,8,32,21,58,'#fefefe');box(174,9,25,46,29,'#fefefe');box(219,6,55,72,2,'#bad0ce');
 box(146,85,128,31,89,wood);
 box(69,164,205,213,21,'#956a45');box(73,168,196,205,30,'#fffef9',21);box(73,168,140,205,33,'#ded4be',30);for(let y of [179,275])box(229,y,31,85,37,'#fff',30);
 if(!flat)blocks.sort((u,v)=>{let d=r=>(r[0]+r[2]/2)*sin+(r[1]+r[3]/2)*cos;return d(u)-d(v)});
 blocks.forEach(draw);
 if(flat){
 g.strokeStyle='#534634';g.lineWidth=3;
 for(let [x,y,r] of [[2,437,41],[114,81,36]]){g.beginPath();g.moveTo(...xy(x,y));g.arc(...xy(x,y),r*s,-Math.PI/2,0);g.stroke()}
 g.fillStyle='#392f21';g.font='26px Georgia';g.textAlign='center';
 [[58,134,'Cocina','Kitchen'],[186,71,'Baño','Bath'],[210,106,'Armario','Closet'],[140,268,'Cama · 1,40 m','Bed · 1.40 m'],[86,424,'Entrada','Entrance']].forEach(([x,y,es,en])=>g.fillText(document.documentElement.lang.startsWith('en')?en:es,...xy(x,y)));
 }
 plan.setAttribute('aria-pressed',flat);iso.setAttribute('aria-pressed',!flat)
}
plan.onclick=()=>{flat=true;a=0;render()};iso.onclick=()=>{flat=false;a=-.57;render()};
c.onpointerdown=e=>{if(!flat){start=[e.clientX,a];c.setPointerCapture(e.pointerId)}};c.onpointermove=e=>{if(start){a=start[1]+(e.clientX-start[0])*.012;render()}};c.onlostpointercapture=()=>start=null;c.onkeydown=e=>{if(!flat&&['ArrowLeft','ArrowRight'].includes(e.key)){a+=e.key==='ArrowLeft'?-.25:.25;render()}};render()
})();
