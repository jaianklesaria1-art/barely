/* home-new.html: photos pop up inside the About sentence, the beer cards fill like a glass, the big words slide in */
(()=>{const {$$,G,calm}=L;if(!G||calm)return;
$$('.op-m i').forEach((e,i)=>G.from(e,{scale:0,rotation:i?20:-20,ease:'back.out(1.6)',scrollTrigger:{trigger:e,start:'top 88%',end:'top 50%',scrub:true}}));
G.from('.ks h2 .ol',{xPercent:26,ease:'none',scrollTrigger:{trigger:'.ks h2',start:'top bottom',end:'top 25%',scrub:true}});
G.from('.po h2 b',{xPercent:16,ease:'none',scrollTrigger:{trigger:'.po h2',start:'top bottom',end:'top 15%',scrub:true}});
/* fill: --f is the empty part on top, --s shows the words once the beer has reached them */
const pour=(li,trigger,start,end)=>{const g=G.timeline({scrollTrigger:{trigger,start,end,scrub:true}});g.fromTo(li,{'--f':'100%'},{'--f':'0%',duration:1,ease:'power1.inOut'},0).fromTo(li,{'--s':0},{'--s':1,duration:.4,ease:'none'},.5)};
const side=()=>innerWidth>760;
$$('.ks .pn').forEach((e,i)=>side()?pour(e,'.ks .pns',`top ${88-i*8}%`,`top ${46-i*10}%`):pour(e,'.ks .pns','top 88%','top 48%'));
})();
