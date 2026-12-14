// Zachowana pierwsza wizualizacja. Tę samą fizykę i trasę wykorzystuje wersja finalna.
function rysujSzkic(){
 rect(0,0,W,H,'#dae9fa');rect(0,392,W,H-392,'#378aaf');
 for(let i=190;i>=0;i-=2){
  const z=Math.floor(s.z/2)*2+i;
  const a=bok(z,-7),b=bok(z,7),d=bok(z+2,-7),e=bok(z+2,7);
  poly([a,b,e,d],z%4?'#225c80':'#266589');
  line([a,d],'#fff',3);line([b,e],'#fff',3);
  if(z%6===0)line([a,b],'#ffffff50',2)
 }
 for(const r of s.rings.slice(s.next,s.next+5).reverse()){
  const [x,y,k]=proj(r.x,r.z,1.8);
  c.beginPath();c.arc(x,y,1.78*k,0,TAU);c.lineWidth=k*.24;c.strokeStyle='#ffcb06';c.stroke()
 }
 const [x,y,k]=proj(s.x,s.z,1.35);
 poly([[x,y-45],[x+120,y+75],[x,y+48],[x-120,y+75]],'#ee5536');
 for(const p of s.fog){const [x,y,k]=proj(p.x,p.z,p.h);rect(x,y,k*.09,k*.09,p.good?'#ffee66':'#ff8686')}
 txt('PKT  '+s.score,95,115,58,'#12324c');txt('SERIA  '+s.series,1815,115,58,'#12324c','right');
 txt(Math.round(s.velocity*3.6)+' km/h',95,984,54,'#ffffff')
}
