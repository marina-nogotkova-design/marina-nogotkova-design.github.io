(() => {
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const reel=document.querySelector('.marina-concept-reel');
 if(reel){
   const track=reel.querySelector('.reel-track'),cycle=track.firstElementChild;
   let drag=null,skip=false;
   const redraw=()=>{
     const width=cycle.getBoundingClientRect().width;
     if(!width)return;
     const copies=Math.max(2,Math.ceil(reel.clientWidth/width)+1);
     while(track.children.length<copies)track.append(track.children[1].cloneNode(true));
     while(track.children.length>copies)track.lastElementChild.remove();
     track.style.setProperty('--mn-loop',(-100/copies)+'%');
   };
   new ResizeObserver(redraw).observe(reel);
   new ResizeObserver(redraw).observe(cycle);
   redraw();
   reel.addEventListener('dragstart',e=>e.preventDefault());
   reel.addEventListener('pointerdown',e=>{
     skip=false;
     const motion=track.getAnimations()[0];
     if(!motion||e.button!==0||!e.isPrimary||reduce.matches)return;
     drag={x:e.clientX,id:e.pointerId,time:motion.currentTime,anim:motion};
     reel.setPointerCapture(e.pointerId);
   });
   reel.addEventListener('pointermove',e=>{
     if(!drag||drag.id!==e.pointerId)return;
     const offset=e.clientX-drag.x;
     if(!skip&&Math.abs(offset)<6)return;
     skip=true;
     const dur=drag.anim.effect.getTiming().duration;
     drag.anim.currentTime=((drag.time-offset*dur/cycle.getBoundingClientRect().width)%dur+dur)%dur;
   });
   reel.addEventListener('lostpointercapture',()=>{drag=null;});
   reel.addEventListener('click',e=>{if(skip&&e.detail)e.preventDefault();skip=false});
 }
 if(!reduce.matches&&'IntersectionObserver' in window){
   const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{
     if(!entry.isIntersecting)return;
     obs.unobserve(entry.target);
     if(reduce.matches)return;
     [...entry.target.children].forEach((el,i)=>el.animate([{opacity:.65,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:560,delay:i*95,fill:'backwards',easing:'cubic-bezier(.2,.7,.2,1)'}));
   }),{threshold:.04});
   document.querySelectorAll('.marina-concept-media').forEach(el=>obs.observe(el));
 }
})();
