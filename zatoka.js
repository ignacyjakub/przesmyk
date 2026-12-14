// Zatoka o zachodzie słońca. Wszystkie kształty i efekty powstają na Canvasie.
const tau=2*Math.PI;
function grad(y,a,b,more){const g=c.createLinearGradient(0,y,0,b);g.addColorStop(0,a);for(let [pos,col] of more)g.addColorStop(pos,col);return g}
function glow(x,y,r,stops){const g=c.createRadialGradient(x,y,0,x,y,r);for(const [a,b] of stops)g.addColorStop(a,b);rect(x-r,y-r,2*r,2*r,g)}
function quad(z,from,to,dy,l,col){
 poly([bok(z,from,dy),bok(z,to,dy),bok(z+l,to,dy),bok(z+l,from,dy)],col)
}
function niebo(){
 const sx=1075-950*slope(s.z),sy=238+10*sin(s.t*.4);
 rect(-180,-200,2280,720,grad(-100,'#251264',410,[[.27,'#843581'],[.59,'#ff616c'],[.79,'#ff9654'],[1,'#ffdf76']]));
 glow(sx,sy,550,[[0,'#fff6b8'],[.35,'#ffd34199'],[.68,'#ff78383c'],[1,'#ff6d0000']]);
 c.save();c.beginPath();c.arc(sx,sy,151,0,TAU);c.clip();
 const disc=grad(sy-151,'#fffde2',sy+150,[[.53,'#ffeda1'],[1,'#ff812e']]);
 rect(sx-155,sy-153,310,168,disc);
 for(let i=0;i<8;i++)rect(sx-155,sy+17+18*i,310,15-i*1.35,disc);
 c.restore();
 const r=los(703);
 for(let i=0;i<60;i++){
  const x=r()*2550-320-slope(s.z)*900+s.t*2,y=r()*230+15,w=r()*180+12;
  poly([[x,y],[x+w,y-2],[x+w*1.6,y-7],[x+w*.48,y-8]],i%2?'#ff8b7770':'#ffb08455')
 }
 for(let layer=0;layer<3;layer++){
  const l=layer+1,offs=slope(s.z)*(1050+layer*220)+s.z*.035*l;
  const col=['#c6657d','#8e447a','#592975'][layer];
  let p=[[-500,403]];
  for(let i=-22;i<111;i++){
   const x=i*27-offs;
   const amp=clamp(abs(x-970)/780,.15,1);
   const v=(75+65*sin(i*.22+l*3)+23*sin(i*.52-l)+13*r())*amp;
   p.push([x,369+layer*13-v*(1.60-layer*.31)])
  }
  p.push([2560,410]);poly(p,col)
 }
 for(let i=-15;i<120;i++){
  const x=i*23-slope(s.z)*1400-s.z*.18,w=10+r()*25;
  const h=14+pow(r(),4)*105+27*sin(i*.33)+50*(sin(i*.18)+.2);
  if(h<9)continue;
  const y=390-h;
  rect(x,y,w,h+6,'#392366');rect(x,y,w*.2,h,'#fa667a');
  if(h>110){rect(x+w*.5,y-37,2,37,'#51276b');rect(x+3,y-9,w*.65,9,'#43206a')}
  for(let j=7;j<h-9;j+=9)if(r()>.65)rect(x+6,y+j,w*.51,2,'#ff9877aa')
 }
 for(let i=0;i<8;i++){
   let x=190+42*i+s.t*38-slope(s.z)*1100,y=120+44*sin(i+1.6)+i*3+12*cos(s.t+i);
   let h=8*sin(s.t*3+.69*i);
   line([[x-12,y-h],[x-4,y-2],[x,y+2],[x+5,y-3],[x+13,y-h]],'#4d2054',2.4)
 }
 rect(-200,391,2320,980,grad(391,'#ed6493',1050,[[.08,'#8e4aaa'],[.32,'#362994'],[.65,'#091445'],[1,'#100d34']]));
 for(let i=0;i<520;i++){
  const q=(r()+s.z*.00098)%1, y=395+q*q*805, x=sx+(r()+r()-1)*(120+q*540),w=3+r()*(45+q*180);
  rect(x-w/2,y,w,.7+q*3.35,r()>.63?'#ffab5d85':'#ff7b7799')
 }
 for(let i=0;i<300;i++){
  const z=(r()*170-s.z%170+170)%170-7;
  const [x,y,k]=proj((r()-.5)*140,z+s.z,.08);
  if(y>1200)continue;
  const w=(r()*5+1)*k;
  if(x+w>0&&x<W)rect(x,y,w,1+.05*k,i%2?'#f997cf66':'#ba8bff55')
 }
}
function palmy(z,side){
 const [x,y,k]=proj(side*(10.7+sin(z*1.4)*1.5),z);
 if(x<-430||x>2350)return;
 const h=(9+cos(z)*2.8)*k,top=y-h,tx=x+side*h*.13;
 for(let j=0;j<7;j++){
   let f=(j+1)/7;
   oval(x+sin(z+j*2+s.t*3)*k*.5,y+f*f*k*3,k*(1-f*.6),.055*k,'#1c144a77')
 }
 c.save();c.translate(x,y);c.scale(side*h,h);c.lineJoin='round';
 poly([[-.046,0],[-.008,-.53],[.126,-1],[.153,-1],[.045,-.53],[.064,0]],'#180e3e');
 line([[.05,0],[.037,-.53],[.142,-.98]],'#fe587f',.009);
 c.translate(.14,-1);c.rotate(.06*sin(s.t+z));
 for(let j=0;j<10;j++){
  const a=j*2.39+z,len=.43+.19*sin(j*6.71+z),dx=cos(a)*len,dy=sin(a)*.32;
  const pt=(t,w=0)=>[dx*t+dy*w,dy*t-.18*sin(PI*t)+.18*t*t+w*abs(dx)];
  const p=[pt(0)];
  for(let l=0;l<=12;l++)p.push(pt(l/12,-.115*sin(PI*l/12)));
  for(let l=12;l>=0;l--)p.push(pt(l/12,.15*sin(PI*l/12)),pt((l-.25)/12,.02));
  poly(p,'#180f42');line([pt(.015),pt(.22,-.11),pt(.44,-.13),pt(.7,-.1)],'#ff7b7f',.007)
 }
 c.restore()
}
function fala(){
 const f=grad(390,'#ac5496',1100,[[.14,'#5d337f'],[.4,'#352867'],[1,'#161943']]);
 // Osiem metrów zapasu za rufą – także podczas przechyłu widok jest wypełniony.
 const z0=Math.floor(s.z/2)*2;
 for(let i=250;i>=-8;i-=2){
  const z=z0+i,a=bok(z,-7),b=bok(z,7),d=bok(z+2,-7),e=bok(z+2,7);
  poly([a,b,e,d],f);line([a,b],'#865b9566',1.8);
  if(z%6===0)line([a,b],'#e585c9aa',max(1,63/(i+12)));
  for(let j=-2;j<=2;j++)line([bok(z,j*2.4),bok(z+2,j*2.4)],'#a271dc8c',max(1,39/(i+12)));
  for(const u of [-1,1]){
    quad(z,6.45*u,7*u,0,2,z%8===0?'#fff5b4':'#ff455c');
    quad(z,6.14*u,6.31*u,.01,2,'#ffffcd');
    const k=proj(0,z)[2];
    poly([bok(z,7*u,0),bok(z,7.17*u,.36),bok(z+2,7.17*u,.36),bok(z+2,7*u,0)],'#210e4c');
    line([bok(z,7.17*u,.36),bok(z+2,7.17*u,.36)],'#ffa149',max(2,k*.075));
    if(z%8===0)quad(z,u*2.35,u*2.46,.01,3.8,'#ffc6d1');
    if(z%12===0){
     const x=7.15*u;
     line([bok(z,x,.15),bok(z,x,1.34)],'#251348',k*.21);
     line([bok(z,x,.7),bok(z,x,1.31)],'#ffec93',k*.108)
    }
  }
  if(z%26===0){palmy(z,-1);palmy(z,1)}
  if(z%174===0){
   const [x,y,k]=proj(0,z);c.save();c.translate(x,y);c.scale(k,k);
   const p=[[-8,0],[-8,-7.5],[-5,-10],[5,-10],[8,-7.5],[8,0]];
   line(p,'#200e3e',1.2);line(p,'#ff6655',.57);line(p,'#ffef9f',.19);
   for(let j=-1;j<2;j++)line([[j*2-1.6,-8.6],[j*2-.9,-9.2],[j*2-.2,-8.6]],'#fbefff',.25);
   c.restore()
  }
 }
}
function bramki(){
 for(const g of s.rings.slice(s.next,s.next+5).reverse()){
   const [x,y,k]=proj(g.x,g.z,1.8),r=1.78*k;
   oval(x,y+1.78*k,1.32*r,.16*r,'#ff894788');
   c.save();c.translate(x,y); c.scale(r,r);
   c.beginPath();c.arc(0,0,1.01,0,TAU);c.fillStyle='#ffae162b';c.fill();
   c.strokeStyle='#ff5a14';c.lineWidth=.25;c.stroke();
   c.lineWidth=.165;c.strokeStyle='#ffb309';c.stroke();c.lineWidth=.064;c.strokeStyle='#fff9bf';c.stroke();
   c.rotate(s.t*1.84+g.id);for(let i=0;i<6;i++){
      c.rotate(PI/3);c.beginPath();c.arc(0,0,1.17,0,.54);c.strokeStyle='#ffec84';c.lineWidth=.04;c.stroke();
      poly([[0,-1.34],[-.08,-1.22],[.08,-1.22]],'#fffcbd');
   }
   c.restore()
 }
}
function slizg(){
 const [x,y,k]=proj(s.x,s.z,1.18+.055*cos(10*s.t));
 const roll=-s.v*.018+slope(s.z)*.22;
 oval(x,833,181,31,'#130d39a1');oval(x,836,129,16,'#ffb67670');
 const navy='#150e35',dark='#451442',blue='#6ac6f7',frost='#e7ffff',hot='#ff3821',pink='#b72159';
 c.save();c.translate(x,y);c.rotate(roll);
 const body=(p,a,b=navy,w=3)=>{poly(p,a);if(b){c.beginPath();path(p);c.closePath();c.strokeStyle=b;c.lineWidth=w;c.stroke()}};
 c.lineJoin='round';
 for(const side of [-1,1]){
  c.save();c.scale(side,1);
  // Szerokie strugi, trójkątne panele i podwójne dysze.
  const length=150+35*sin(71*s.t)+260*s.boost;
  const fire=grad(85,'#fff6a1',length+90,[[.13,'#6dfeff'],[.46,'#1390f1b3'],[1,'#306aff00']]);
  poly([[62,81],[128,81],[148+s.v*.9*side,length+95],[91+s.v*.9*side,length*.92]],fire);
  body([[33,-17],[101,-8],[219,70],[210,88],[58,61]],pink);
  body([[82,11],[161,9],[211,48],[218,69],[124,45]],'#f33d44');
  body([[68,-16],[138,4],[218,66],[132,42],[60,13]],frost);
  body([[121,0],[149,11],[200,50],[151,31]],hot,null);
  body([[146,25],[160,-64],[175,-73],[192,54]],hot);
  body([[157,-39],[175,-73],[166,29],[149,17]],'#fffbe9');
  body([[174,-73],[191,55],[174,39]],pink);
  line([[175,-67],[190,48]],'#ffba5c',3);
  body([[30,-20],[79,-55],[115,-37],[131,58],[112,88],[64,91],[38,54]],'#cd2259');
  body([[34,-21],[79,-55],[113,-37],[121,37],[98,22],[63,25]],hot);
  body([[59,40],[108,27],[127,50],[113,88],[67,90],[52,68]],navy);
  body([[67,48],[106,43],[114,62],[103,78],[71,79],[63,64]],blue);
  body([[71,55],[102,52],[107,64],[98,71],[74,71]],frost,null);
  poly([[80,-45],[94,-38],[102,27],[82,31]],'#fff7cb');
  for(let i=0;i<4;i++)line([[60,i*8-15],[72,i*8-18]],navy,3);
  c.restore();
 }
 body([[0,-100],[48,-35],[72,65],[42,99],[-42,99],[-72,65],[-48,-35]],navy);
 body([[0,-103],[46,-34],[67,43],[40,73],[-40,73],[-67,43],[-46,-34]],hot);
 body([[0,-95],[29,-26],[0,57],[-26,-26]],'#ff8c35',null);
 body([[0,-68],[30,-34],[37,-3],[26,15],[-26,15],[-37,-3],[-30,-34]],'#291537');
 body([[0,-66],[26,-34],[32,-14],[17,-19],[-26,-12],[-19,-37]],'#396ab0',null);
 poly([[0,-65],[23,-35],[-13,-42]],'#ccfeff');
 for(let i=0;i<3;i++)line([[-26-i*5,25+i*11],[26+i*5,25+i*11]],navy,6);
 line([[-30,84],[30,84]],'#ff3c39',9);line([[-30,84],[30,84]],'#ffffab',3);
 for(const side of [-1,1])glow(89*side,62,68,[[0,'#ffffff'],[.28,'#59f7ff99'],[1,'#188aff00']]);
 c.restore()
}
function piana(){
 for(let p of s.fog){
  const [x,y,k]=proj(p.x,p.z,p.h);if(x<-10||x>1930||y<0||y>1100)continue;
  const v=clamp(p.life*4);
  c.globalAlpha=v;
  const a=Math.atan2(y-565,x-945);
  line([[x,y],[x+k*.6*cos(a),y+k*.6*sin(a)]],p.good?'#ffcd31':'#ff3431',k*.08);
  oval(x,y,k*.034,k*.034,'#fffdf3')
 }
 c.globalAlpha=1;
 const r=los(19);
 for(let i=0;i<68;i++){
  const q=(s.z*.035+r())%1,a=TAU*r(),dx=cos(a),dy=sin(a),z=480+q*q*1010;
  let x=960+dx*z,y=630+dy*z*.58;
  line([[x,y],[x+dx*90*q,y+dy*55*q]],'rgba(255,230,202,'+((.1+.41*s.boost)*q)+')',1+q*3)
 }
}
function tablice(){
 const cream='#fff4d2',o='#ffb018',d='#120e38f0',b='#fff';
 c.save();c.translate(92,78);c.transform(1,0,-.2,1,0,0);
 rect(-6,-18,339,79,d);rect(-6,61,239,5,'#ff4e31');
 for(let i=0;i<3;i++)rect(10+i*13,-4,8,50,[o,'#ff6428','#ff2354'][i]);
 txt('PRZESMYK',64,38,47,b,'left','Arial','900');
 txt(manual?'PILOT':'AUTO',0,109,26,cream);txt(' /  ZATOKA',94,109,26,cream);
 c.restore();
 c.save();c.translate(1804,88);c.transform(1,0,-.15,1,0,0);
 rect(-338,-25,355,124,d);rect(-9,-25,26,124,o);
 txt('PUNKTY',-36,7,23,o,'right');
 txt(String(s.score).padStart(6,'0'),-33,79,80,b,'right','Arial','900');
 c.restore();
 c.save();c.translate(95,932);c.transform(1,0,-.18,1,0,0);
 rect(-10,-94,330,148,d);
 txt(''+round(s.velocity*3.6),9,7,103,b,'left','Arial','900');txt('km/h',211,1,30,o);
 for(let j=0;j<20;j++)rect(12+j*14,22,10,14,j<round(s.velocity*.30)?(j<13?'#fff':o):'#806988');
 c.restore();
 const real=s.last? s.t-s.last.t:999;
 if(real<.77){
   c.globalAlpha=clamp((.77-real)/.22);
   c.save();c.translate(960,211-55*real);const a=1+.22*exp(-6*real)*sin(20*real);
   c.scale(a,a);c.transform(1,0,-.14,1,0,0);
   rect(-103,-60,206,74,d);
   txt(s.last.ok?'+'+s.last.val:'PUDŁO',0,0,63,s.last.ok?o:b,'center','Arial','900');c.restore();c.globalAlpha=1
 }
 c.save();c.translate(1808,925);c.transform(1,0,-.15,1,0,0);
 rect(-237,-76,253,123,d);rect(6,-76,10,123,'#ff5732');
 txt('SERIA',-127,6,30,cream,'right');txt('×'+s.series,-11,11,62,o,'right');c.restore()
}
function rysujZatoke(){
 c.save();c.translate(960,520);c.rotate(-.05*sin(s.z*.018)-.002*s.v);c.translate(-960,-520);
 niebo();fala();bramki();slizg();piana();c.restore();tablice()
}
