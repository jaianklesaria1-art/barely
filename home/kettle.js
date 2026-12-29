/* home-new.html: the circle grows over the first screen, the cards fill like a glass, the big word slides in */
(()=>{const {$,$$,G,calm,ph}=L,op=$('.op'),nv=$('#nv');
L.onscroll(()=>{nv.classList.toggle('on',scrollY>16);nv.classList.toggle('mv',scrollY>24)});
new IntersectionObserver(([e])=>op.classList.toggle('off',!e.isIntersecting)).observe($('.op-1'));
if(!G||calm)return;op.classList.add('live');
const d=$('.op-d'),cover=()=>{const w=innerWidth/2,h=$('.op-b').offsetHeight,cy=d.offsetTop+d.offsetHeight/2;return(Math.hypot(w,Math.max(cy,h-cy))+10)/(d.offsetWidth/2)};
const T=(end,o={})=>({trigger:op,start:'top top',end,scrub:true,invalidateOnRefresh:true,...o}),vh=n=>()=>'+='+innerHeight*n;
G.to(d,{scale:cover,ease:'power1.out',scrollTrigger:T(vh(.9))});
G.to('.op-o',{scale:1.7,rotation:-30,ease:'power1.in',scrollTrigger:T(vh(.9))});
G.to('.op-g',{y:()=>-$('.op-g').offsetHeight*(ph()?.7:.88),rotation:-12,scale:.82,ease:'power1.in',scrollTrigger:T(vh(1))});
G.to('.op-1',{color:'#204B2E','--o':'#204B2E',ease:'none',scrollTrigger:T(vh(.3))});
$$('.op-m i').forEach((e,i)=>G.from(e,{scale:0,rotation:i?20:-20,ease:'back.out(1.6)',scrollTrigger:{trigger:e,start:'top 88%',end:'top 50%',scrub:true}}));
G.from('.ks h2 .ol',{xPercent:26,ease:'none',scrollTrigger:{trigger:'.ks h2',start:'top bottom',end:'top 25%',scrub:true}});
G.from('.po h2 b',{xPercent:16,ease:'none',scrollTrigger:{trigger:'.po h2',start:'top bottom',end:'top 15%',scrub:true}});
/* fill: --f is the empty part on top, --s shows the words once the beer has reached them */
const pour=(li,trigger,start,end)=>{const g=G.timeline({scrollTrigger:{trigger,start,end,scrub:true}});g.fromTo(li,{'--f':'100%'},{'--f':'0%',duration:1,ease:'power1.inOut'},0).fromTo(li,{'--s':0},{'--s':1,duration:.4,ease:'none'},.5)};
const side=()=>innerWidth>760;
$$('.ks .pn').forEach((e,i)=>side()?pour(e,'.ks .pns',`top ${88-i*9}%`,`top ${46-i*13}%`):pour(e,'.ks .pns','top 88%','top 48%'));
$$('.po li').forEach((e,i)=>innerWidth>1100?pour(e,'.po ul',`top ${88-i*12}%`,`top ${54-i*12}%`):pour(e,e,'top 92%','top 55%'));
})();
