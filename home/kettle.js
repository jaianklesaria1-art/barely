/* home-new.html: a green circle grows over the video and becomes About us, the cards fill like a glass, the big word slides in */
(()=>{const {$,$$,G,calm}=L,op=$('.op'),hero=$('.op .hero2'),v=$('video[data-v]',hero);
if(!G||calm)return;op.classList.add('live');
const d=$('.op-d'),cover=()=>{const w=innerWidth/2,h=$('.op-b').offsetHeight,cy=h*.62;return(Math.hypot(w,Math.max(cy,h-cy))+10)/(d.offsetWidth/2)};
/* once the circle covers it, the video rests */
const gone=g=>{hero.style.visibility=g?'hidden':'';if(g)v.pause();else if(!v.dataset.off)v.play().catch(()=>{})};
/* hops, grain and orange ride on the edge of the circle */
const ph3=$$('.op-o i'),at=[-158,-88,-22],ride=()=>{const k=G.getProperty(d,'scaleX'),r=k*d.offsetWidth/2,p=Math.min(1,r/(d.offsetWidth*.9));ph3.forEach((e,i)=>{const t=(at[i]+k*3)*Math.PI/180;G.set(e,{x:Math.cos(t)*r,y:Math.sin(t)*r,xPercent:-50,yPercent:-50,scale:p,rotation:k*9})})};
G.timeline({scrollTrigger:{trigger:op,start:'top top',end:()=>'+='+innerHeight*.9,scrub:true,invalidateOnRefresh:true,onLeave:()=>gone(1),onEnterBack:()=>gone(0)}})
 .fromTo(d,{scale:0},{scale:cover,ease:'power1.inOut',duration:1},0).eventCallback('onUpdate',ride);
/* the About words wait until the circle is behind them */
G.fromTo(['.op-m','.op-s'],{opacity:0},{opacity:1,ease:'none',scrollTrigger:{trigger:op,start:()=>'top+='+innerHeight*.58+' top',end:()=>'top+='+innerHeight*.8+' top',scrub:true,invalidateOnRefresh:true}});
$$('.op-m i').forEach((e,i)=>G.from(e,{scale:0,rotation:i?20:-20,ease:'back.out(1.6)',scrollTrigger:{trigger:e,start:'top 88%',end:'top 50%',scrub:true}}));
G.from('.ks h2 .ol',{xPercent:26,ease:'none',scrollTrigger:{trigger:'.ks h2',start:'top bottom',end:'top 25%',scrub:true}});
G.from('.po h2 b',{xPercent:16,ease:'none',scrollTrigger:{trigger:'.po h2',start:'top bottom',end:'top 15%',scrub:true}});
/* fill: --f is the empty part on top, --s shows the words once the beer has reached them */
const pour=(li,trigger,start,end)=>{const g=G.timeline({scrollTrigger:{trigger,start,end,scrub:true}});g.fromTo(li,{'--f':'100%'},{'--f':'0%',duration:1,ease:'power1.inOut'},0).fromTo(li,{'--s':0},{'--s':1,duration:.4,ease:'none'},.5)};
const side=()=>innerWidth>760;
$$('.ks .pn').forEach((e,i)=>side()?pour(e,'.ks .pns',`top ${88-i*8}%`,`top ${46-i*10}%`):pour(e,'.ks .pns','top 88%','top 48%'));
$$('.po li').forEach((e,i)=>innerWidth>1100?pour(e,'.po ul',`top ${88-i*12}%`,`top ${54-i*12}%`):pour(e,e,'top 92%','top 55%'));
})();
