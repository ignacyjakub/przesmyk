const rysuj=szkic?rysujSzkic:rysujZatoke;
window.frame22=f=>{ruch(2*f);rysuj()};
window.wynik22=()=>({punkty:s.score,bramki:s.impacts.length,trafione:s.impacts.filter(q=>q.ok).length,szczegoly:s.impacts,bledy:!s.score?['Brak punktów']:[]});
if(!zapis){
 addEventListener('keydown',e=>{if(e.code==='Space'){manual=!manual;point=null}else if(['ArrowRight','ArrowLeft','a','d'].includes(e.key)){keys.add(e.key);manual=true}});
 addEventListener('keyup',e=>keys.delete(e.key));
 function setPoint(e){manual=true;point=clamp((e.clientX-canvas.getBoundingClientRect().x)/canvas.clientWidth*16-8,-6,6)}
 canvas.addEventListener('pointerdown',e=>{setPoint(e);canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(e.buttons)setPoint(e)});
 canvas.addEventListener('pointerup',()=>point=null);
 let then=performance.now(),ts=0;
 function live(t){ts+=min(100,t-then);then=t;while(ts>1000/60){step();ts-=1000/60}rysuj();requestAnimationFrame(live)}
 requestAnimationFrame(live)
}
