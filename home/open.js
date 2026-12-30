/* Gallery: opens from the middle photo to the full wall, then holds for a moment. Plain wall if motion is reduced */
(()=>{const {$,$$,calm,ph}=L,s=$('.ow'),c=$('.ow-c',s),g=$('.ow-g',s);
$$('video',s).forEach(v=>new IntersectionObserver(([e])=>e.isIntersecting&&!calm?v.play().catch(()=>{}):v.pause()).observe(v));
/* over a photo the mouse becomes an Instagram button that follows it */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){const w=$('.ow-s',s),b=$('.ow-i',s);let x=0,y=0,tx=0,ty=0,id=0,on=0;const put=()=>b.style.translate=`${x.toFixed(1)}px ${y.toFixed(1)}px`,run=()=>{x+=(tx-x)*.28;y+=(ty-y)*.28;put();id=Math.abs(tx-x)+Math.abs(ty-y)>.3?requestAnimationFrame(run):0};
 w.addEventListener('pointermove',e=>{const r=w.getBoundingClientRect(),h=!!e.target.closest('figure a');tx=e.clientX-r.left;ty=e.clientY-r.top;if(!on||calm){x=tx;y=ty;put()}else if(!id)id=requestAnimationFrame(run);if(h!==!!on){on=h;s.classList.toggle('ig',h)}});
 const off=()=>{on=0;s.classList.remove('ig')};w.addEventListener('pointerleave',off);/* scrolling can move the photo away from a still mouse */addEventListener('scroll',()=>{if(on&&!g.matches(':hover'))off()},{passive:true})}
if(calm)return;s.classList.add('on');
const ease=p=>p<.5?2*p*p:1-2*(1-p)*(1-p);
const draw=p=>{const e=1-ease(p),f=ph(),y=(f?37.5:34.5)*e,x=(f?10:34)*e;
 c.style.clipPath=p<1?`inset(${y}% ${x}% round ${24*Math.min(1,e*4)}px)`:'none';g.style.transform=p<1?`scale(${1+.22*e})`:'none'};
const st=ScrollTrigger.create({trigger:s,start:'top 45%',end:()=>'top -'+innerHeight*.72,invalidateOnRefresh:true,onUpdate:t=>draw(t.progress),onRefresh:t=>draw(t.progress)});draw(st.progress);
})();
