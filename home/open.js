/* Gallery: opens from the middle photo to the full wall, then holds for a moment. Plain wall if motion is reduced */
(()=>{const {$,$$,calm,ph}=L,s=$('.ow'),c=$('.ow-c',s),g=$('.ow-g',s);
$$('video',s).forEach(v=>new IntersectionObserver(([e])=>e.isIntersecting&&!calm?v.play().catch(()=>{}):v.pause()).observe(v));
if(calm)return;s.classList.add('on');
const ease=p=>p<.5?2*p*p:1-2*(1-p)*(1-p);
const draw=p=>{const e=1-ease(p),f=ph(),y=(f?37.5:34.5)*e,x=(f?10:34)*e;
 c.style.clipPath=p<1?`inset(${y}% ${x}% round ${24*Math.min(1,e*4)}px)`:'none';g.style.transform=p<1?`scale(${1+.22*e})`:'none'};
const st=ScrollTrigger.create({trigger:s,start:'top 45%',end:()=>'top -'+innerHeight*.72,invalidateOnRefresh:true,onUpdate:t=>draw(t.progress),onRefresh:t=>draw(t.progress)});draw(st.progress);
})();
