// Przesmyk. Współrzędne w metrach, czas w krokach 1/60 s.
const param=new URLSearchParams(location.search), szkic=param.get('v')==='v1';
const zapis=param.has('zapis'), canvas=document.querySelector('canvas'), c=canvas.getContext('2d',{alpha:false});
const W=canvas.width,H=canvas.height, {PI,sin,cos,pow,sqrt,min,max,abs,round,exp}=Math, TAU=2*PI;
const clamp=(v,l=0,h=1)=>max(l,min(h,v)),mix=(a,b,t)=>a+(b-a)*t;
function los(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function path(p){c.beginPath();c.moveTo(...p[0]);for(let k=1;k<p.length;k++)c.lineTo(...p[k])}
function poly(p,col){path(p);c.closePath();c.fillStyle=col;c.fill()}
function line(p,col,width=1){path(p);c.lineWidth=width;c.strokeStyle=col;c.stroke()}
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function oval(x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=col;c.fill()}
function txt(str,x,y,size,color='#fff',align='left',font='Arial',style='bold'){
 c.fillStyle=color;c.textAlign=align;c.font=style+' '+size+'px '+font;c.fillText(str,x,y)
}
let s,manual=false,keys=new Set(),point=null;
function reset(){
 const rand=los(2203);
 const rings=Array.from({length:80},(_,i)=>({id:i,z:34+i*52,x:([0,1,-1,0,1,1,-1,0,1,-1,0,0,-1,1,0,-1,1,0,-1,0][i%20])*4.65}));
 s={tick:0,t:0,z:0,x:0,v:0,velocity:47,score:0,series:0,boost:0,hit:0,impacts:[],fog:[],next:0,rand,rings,last:null};
}
function pas(z){return 12*sin(z*.014-.8)+5*sin(z*.024+.4)+5*sin(z*.008+1)}
function slope(z){return .168*cos(z*.014-.8)+.12*cos(z*.024+.4)+.04*cos(z*.008+1)}
function proj(x,z,h=0){
 const d=z-s.z, k=1010/(d+12),cam=pas(s.z)+s.x*.68;
 return [960+k*(x+pas(z)-cam-d*slope(s.z)*.82),392+k*(5.2-h),k]
}
function bok(z,x,h=0){return proj(x,z,h).slice(0,2)}
function burst(m,good){
 for(let j=0;j<(good?70:38);j++){
  const a=s.rand()*TAU,r=5+16*s.rand();
  s.fog.push({x:m.x+cos(a)*1.75,h:1.55+sin(a)*1.55,z:m.z,vx:cos(a)*r,vy:sin(a)*r*.83+4,vz:17+42*s.rand(),life:.35+s.rand()*.55,good})
 }
}
function step(){
 if(s.next>=s.rings.length)reset();
 const target=s.rings[s.next],dt=1/60;
 let wish=target.x;
 if(manual) wish=point??((keys.has('ArrowRight')||keys.has('d')?1:0)-(keys.has('ArrowLeft')||keys.has('a')?1:0))*5.65;
 const a=clamp((wish-s.x)*65-s.v*13.4,-71,71);
 s.v+=a*dt;s.x=clamp(s.x+s.v*dt,-6.5,6.5);
 s.velocity+=(49+6*sin(1.7*s.t)+s.boost*15-s.velocity)*dt*3;
 s.z+=dt*s.velocity;s.boost*=.963;s.hit*=.91;
 if(s.z>=target.z){
   const dx=abs(s.x-target.x),ok=dx<1.78;
   s.series=ok?s.series+1:0;s.hit=ok?0:1;s.boost=ok?1:0;
   const val=ok?100+25*min(8,s.series-1):0;s.score+=val;
   s.last={ok,t:s.t,val};s.impacts.push({nr:target.id+1,t:+s.t.toFixed(3),odchylenie:+dx.toFixed(3),ok});
   burst(target,ok);s.next++;
 }
 s.fog=s.fog.filter(p=>{
  p.x+=dt*p.vx;p.h+=dt*p.vy;p.z+=dt*p.vz;p.vy-=dt*22;p.life-=dt;
  return p.life>0&&p.z-s.z>-10&&p.h>-.3
 });
 s.t=++s.tick/60
}
function ruch(tick){if(tick<s.tick)reset();while(s.tick<tick)step()}
reset()
