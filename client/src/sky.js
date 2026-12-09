/* Scroll-driven space scene: stars, planets, the logo moon and the landing horizon.
   Draws on a fixed canvas and reports {alt, stage} to React when they change. */
export function startSky(cv,onState){
const cx=cv.getContext('2d');let raf=0,stopped=false;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const lerp=(a,b,t)=>a+(b-a)*t;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let W=0,H=0,DPR=1,maxS=1,stars=[],craters=[];
const moon=new Image();let moonOK=false;moon.onload=()=>{moonOK=true};moon.src='/moon.webp';
const LAY=[{n:.5,s:.55,sp:.10,a:.65},{n:.32,s:.95,sp:.26,a:.85},{n:.18,s:1.5,sp:.55,a:1}];
const COL=['#ffffff','#cfe0ff','#9ec5ff','#ffe7a1','#ffffff'];
function build(){
  const R=rng(7),n=Math.max(140,Math.min(460,Math.round(W*H/6200)));
  stars=[];
  LAY.forEach((L,i)=>{for(let k=0;k<Math.round(n*L.n);k++)stars.push({x:R()*W,y:R()*H,l:i,ph:R()*6.28,tw:.6+R()*1.6,c:COL[Math.floor(R()*COL.length)]})});
  const C=rng(21);craters=[];
  for(let k=0;k<34;k++)craters.push({fx:C()*1.2-.1,fy:C()*1.15,fr:.012+C()*C()*.075});
}
function size(){
  DPR=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
  cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);
  maxS=Math.max(1,document.documentElement.scrollHeight-H);build();measure();
}
let secs=[],links=[],railA=[];
function measure(){
  maxS=Math.max(1,document.documentElement.scrollHeight-H);
  secs=['home','pillars','services','why','contact'].map(id=>document.getElementById(id).getBoundingClientRect().top+scrollY);
  PL.forEach(p=>{if(p.a){const e=document.querySelector(p.a);if(e)p.ys0=e.getBoundingClientRect().top+scrollY-p.y0*H}});
}
/* planets drift at half the page speed. Each is anchored to a heading (a) so it sits in empty space beside it; y0 is its screen height when that heading is at 30% of the viewport. */
const PL=[
 {k:'giant',a:null,y0:.93,x:.86,r:.105,tilt:-.38,fade:[.07,.17]},
 {k:'rust',a:'#services h2',y0:.3,x:.88,r:.05},
 {k:'ice',a:'#why h2',y0:.3,x:.89,r:.065}
];
function ringArc(R,a0,a1){
  [[1.38,1.52,'rgba(255,231,161,.6)'],[1.58,1.66,'rgba(255,231,161,.3)'],[1.72,1.98,'rgba(205,175,112,.34)']].forEach(b=>{
    const m=(b[0]+b[1])/2*R;cx.beginPath();cx.ellipse(0,0,m,m*.27,0,a0,a1);cx.lineWidth=R*(b[1]-b[0]);cx.strokeStyle=b[2];cx.stroke();
  });
}
function body(R,stops,lx,ly){
  cx.save();cx.beginPath();cx.arc(0,0,R,0,6.2832);cx.clip();
  const g=cx.createLinearGradient(0,-R,0,R);stops.forEach(s=>g.addColorStop(s[0],s[1]));
  cx.fillStyle=g;cx.fillRect(-R,-R,2*R,2*R);
  const sh=cx.createRadialGradient(lx*R,ly*R,R*.08,0,0,R*1.18);
  sh.addColorStop(0,'rgba(255,255,255,.2)');sh.addColorStop(.5,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(2,6,20,.88)');
  cx.fillStyle=sh;cx.fillRect(-R,-R,2*R,2*R);cx.restore();
}
function planet(p,t){
  const base=Math.min(W,H*1.3)*(W<760?1.7:1),R=p.r*base;
  const y=p.y0*H+((p.ys0||0)-ys)*.5,x=p.x*W;
  if(y<-R*3||y>H+R*3)return;
  let al=W<760?.55:1;if(p.fade)al*=1-ss(p.fade[0],p.fade[1],ys/maxS);
  if(al<.01)return;
  cx.save();cx.globalAlpha=al;cx.translate(x,y);
  const halo=cx.createRadialGradient(0,0,R*.9,0,0,R*1.7);halo.addColorStop(0,'rgba(120,170,255,.18)');halo.addColorStop(1,'rgba(120,170,255,0)');
  cx.fillStyle=halo;cx.beginPath();cx.arc(0,0,R*1.7,0,6.2832);cx.fill();
  if(p.k==='giant'){
    cx.save();cx.rotate(p.tilt);ringArc(R,Math.PI,Math.PI*2);cx.restore();
    body(R,[[0,'#17356f'],[.16,'#2f66b0'],[.28,'#86b8ee'],[.4,'#2a5aa0'],[.54,'#a3cbf3'],[.68,'#3b76c0'],[.84,'#1f4a8c'],[1,'#12296a']],-.5,-.45);
    cx.save();cx.rotate(p.tilt);ringArc(R,0,Math.PI);cx.restore();
  }else if(p.k==='rust'){
    body(R,[[0,'#e08a58'],[.3,'#b9532d'],[.55,'#d4713f'],[.8,'#8a3b22'],[1,'#5a2314']],-.5,-.5);
  }else{
    body(R,[[0,'#a9eef0'],[.3,'#5fc6d3'],[.6,'#2f93ae'],[1,'#1c5a82']],-.5,-.5);
    const a=t*.5+1,mx=Math.cos(a)*R*2.1,my=Math.sin(a)*R*.55;
    cx.beginPath();cx.arc(mx,my,Math.max(2.5,R*.12),0,6.2832);cx.fillStyle='#ffe7a1';cx.fill();
  }
  cx.restore();
}
const KD=()=>[{p:0,x:.71*W,y:.52*H,w:Math.min(.5*W,1.15*H),a:1,r:0},{p:.12,x:.9*W,y:.14*H,w:.1*W,a:.8,r:.6},{p:.25,x:.97*W,y:.04*H,w:.05*W,a:0,r:1}];
const KM=()=>[{p:0,x:.5*W,y:64+.38*W,w:.86*W,a:1,r:0},{p:.12,x:.84*W,y:.1*H,w:.16*W,a:.8,r:.6},{p:.25,x:.92*W,y:.05*H,w:.08*W,a:0,r:1}];
function moonAt(p){
  const K=W>=860?KD():KM(),n=K.length;
  if(p>=K[n-1].p)return K[n-1];
  for(let i=0;i<n-1;i++)if(p<K[i+1].p){const t=ss(K[i].p,K[i+1].p,p),a=K[i],b=K[i+1];return{x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),w:lerp(a.w,b.w,t),a:lerp(a.a,b.a,t),r:lerp(a.r,b.r,t)}}
  return K[n-1];
}
function drawMoon(sp,t){
  const m=moonAt(sp);if(m.a<.01)return;
  const bob=RM?0:Math.sin(t*.8)*6,h=m.w*.715;
  cx.save();cx.translate(m.x,m.y+bob);
  cx.globalCompositeOperation='lighter';
  const g=cx.createRadialGradient(0,0,0,0,0,m.w*.78);g.addColorStop(0,'rgba(244,184,29,'+(.26*m.a)+')');g.addColorStop(.5,'rgba(244,184,29,'+(.07*m.a)+')');g.addColorStop(1,'rgba(244,184,29,0)');
  cx.fillStyle=g;cx.fillRect(-m.w,-m.w,2*m.w,2*m.w);
  cx.globalCompositeOperation='source-over';
  if(moonOK){cx.globalAlpha=m.a;cx.rotate(m.r*.35);cx.drawImage(moon,-m.w/2,-h/2,m.w,h)}
  cx.restore();
}
function drawHorizon(a,sp){
  const R=Math.max(W*1.3,780),top=H-a*H*.37,mx=W*.5-(sp-.7)*W*.08,my=top+R;
  cx.save();cx.globalAlpha=Math.min(1,a*1.4);
  const gl=cx.createRadialGradient(mx,my,R-4,mx,my,R+130);
  gl.addColorStop(0,'rgba(255,214,110,.42)');gl.addColorStop(.35,'rgba(244,184,29,.12)');gl.addColorStop(1,'rgba(244,184,29,0)');
  cx.fillStyle=gl;cx.fillRect(0,top-150,W,H-top+150);
  cx.beginPath();cx.arc(mx,my,R,0,6.2832);cx.save();cx.clip();
  const g=cx.createLinearGradient(0,top,0,top+H*.55);
  g.addColorStop(0,'#fff0c0');g.addColorStop(.03,'#e6b43a');g.addColorStop(.22,'#7d5f1d');g.addColorStop(.6,'#2b2109');g.addColorStop(1,'#0c0a0e');
  cx.fillStyle=g;cx.fillRect(0,top-2,W,H);
  craters.forEach(c=>{
    const k=1+c.fy*.9,r=c.fr*W*k,x=c.fx*W+(sp-.85)*W*.05,y=top+14+c.fy*H*.34;
    cx.save();cx.translate(x,y);cx.scale(1,.36);
    const d=cx.createRadialGradient(r*.1,r*.1,r*.1,0,0,r);d.addColorStop(0,'rgba(8,6,4,.42)');d.addColorStop(.8,'rgba(8,6,4,.16)');d.addColorStop(1,'rgba(8,6,4,0)');
    cx.fillStyle=d;cx.beginPath();cx.arc(0,0,r,0,6.2832);cx.fill();
    cx.beginPath();cx.arc(0,0,r*.92,Math.PI*1.05,Math.PI*1.95);cx.strokeStyle='rgba(255,226,150,.22)';cx.lineWidth=Math.max(1,r*.07);cx.stroke();
    cx.restore();
  });
  cx.restore();
  const half=Math.asin(Math.min(1,W*.62/R));
  cx.beginPath();cx.arc(mx,my,R,-Math.PI/2-half,-Math.PI/2+half);
  cx.strokeStyle='rgba(255,240,190,.9)';cx.lineWidth=1.6;cx.shadowColor='rgba(244,184,29,.9)';cx.shadowBlur=26;cx.stroke();
  cx.restore();
}
function earth(a){
  const R=Math.min(W,H*1.3)*(W<760?.1:.055),x=W*(W<760?.8:.9),y=H*(W<760?.2:.15);
  cx.save();cx.globalAlpha=a;cx.translate(x,y);
  const halo=cx.createRadialGradient(0,0,R*.9,0,0,R*1.8);halo.addColorStop(0,'rgba(110,170,255,.35)');halo.addColorStop(1,'rgba(110,170,255,0)');
  cx.fillStyle=halo;cx.beginPath();cx.arc(0,0,R*1.8,0,6.2832);cx.fill();
  cx.save();cx.beginPath();cx.arc(0,0,R,0,6.2832);cx.clip();
  const g=cx.createLinearGradient(-R,-R,R,R);g.addColorStop(0,'#4d9be8');g.addColorStop(.6,'#1d5fb4');g.addColorStop(1,'#0e3573');
  cx.fillStyle=g;cx.fillRect(-R,-R,2*R,2*R);
  cx.fillStyle='rgba(84,160,92,.9)';
  [[-.35,-.25,.42,.26,.5],[.3,.15,.34,.3,-.4],[-.1,.5,.3,.14,.2]].forEach(l=>{cx.beginPath();cx.ellipse(l[0]*R,l[1]*R,l[2]*R,l[3]*R,l[4],0,6.2832);cx.fill()});
  cx.strokeStyle='rgba(255,255,255,.55)';cx.lineCap='round';cx.lineWidth=R*.09;
  [[-.5,.05,.55,.2],[.1,-.5,.5,.15],[-.2,.62,.4,.1]].forEach(l=>{cx.beginPath();cx.ellipse(l[0]*R,l[1]*R,l[2]*R,l[3]*R,0,Math.PI*1.1,Math.PI*1.9);cx.stroke()});
  const sh=cx.createRadialGradient(-.5*R,-.5*R,R*.1,0,0,R*1.2);sh.addColorStop(0,'rgba(255,255,255,.18)');sh.addColorStop(.5,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(2,6,20,.85)');
  cx.fillStyle=sh;cx.fillRect(-R,-R,2*R,2*R);
  cx.restore();cx.restore();
}
function glow(x,y,r,rgb,a){const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');cx.fillStyle=g;cx.fillRect(x-r,y-r,2*r,2*r)}
let ys=scrollY,vs=0,fc=0,t0=performance.now(),lastAlt='',lastStage=-1;
function frame(now){
  const t=(now-t0)/1000;
  if(fc++%30===0)measure();
  const target=window.scrollY||window.pageYOffset||0,prev=ys;
  ys=RM?target:ys+(target-ys)*.16;if(Math.abs(target-ys)<.1)ys=target;
  vs=RM?0:vs+((ys-prev)-vs)*.25;
  const sp=Math.min(1,Math.max(0,ys/maxS));
  cx.setTransform(DPR,0,0,DPR,0,0);
  const bg=cx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#040a1e');bg.addColorStop(1,lerpC(sp));
  cx.fillStyle=bg;cx.fillRect(0,0,W,H);
  glow(W*.2,H*(.75-.5*sp),W*.7,'40,90,190',.12);
  glow(W*.88,H*(.25+.2*sp),W*.55,'80,60,170',.09);
  const streak=Math.min(46,Math.abs(vs)*1.5),dir=vs>=0?1:-1;
  for(const s of stars){
    const L=LAY[s.l],y=(((s.y-ys*L.sp)%H)+H)%H;
    cx.globalAlpha=L.a*(RM?.85:.55+.45*Math.sin(t*s.tw+s.ph));
    cx.fillStyle=s.c;
    if(streak>1.5){cx.strokeStyle=s.c;cx.lineWidth=L.s;cx.lineCap='round';cx.beginPath();cx.moveTo(s.x,y);cx.lineTo(s.x,y+dir*streak*L.sp*1.9);cx.stroke()}
    else{cx.beginPath();cx.arc(s.x,y,L.s,0,6.2832);cx.fill()}
  }
  cx.globalAlpha=1;
  PL.forEach(p=>planet(p,t));
  drawMoon(sp,t);
  const hz=ss(.7,.96,sp);if(hz>.01){earth(hz);drawHorizon(hz,sp)}
  const alt=Math.round(384400*Math.sin(Math.PI*sp)).toLocaleString('en-US')+' km';
  let si=0;for(let i=0;i<secs.length;i++)if(secs[i]<=ys+H*.4)si=i;
  if(maxS-ys<60)si=4;
  if(alt!==lastAlt||si!==lastStage){lastAlt=alt;lastStage=si;if(onState)onState({alt,stage:si})}
  if(!stopped)raf=requestAnimationFrame(frame);
}
function lerpC(p){const a=[4,10,30],b=[12,30,76],t=ss(.6,1,p);return'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],t))).join(',')+')'}
size();addEventListener('resize',size);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
raf=requestAnimationFrame(frame);
return()=>{stopped=true;cancelAnimationFrame(raf);removeEventListener('resize',size)};
}
