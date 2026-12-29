(()=>{const {$,calm,G,ph,cl,ez}=L,nv=$('#nv'),ly=$('.ly'),slot=$('[data-slot=hazy]'),im=$('.bot',slot),h1=$('.hero2 h1'),g1=$('.g1');
const from=()=>$('[data-from]').textContent=Shop.inr(Shop.PRICES[1]);Shop.on(from);from();
L.onscroll(()=>{nv.classList.toggle('on',scrollY>16);nv.classList.toggle('mv',scrollY>24)});
/* the bottle lies under the headline, turns on its way down, and lands in its own place in the shop */
if(ly)L.turn($('canvas',ly),'hazy').then(turn=>{const f=()=>{const W=innerWidth,H=innerHeight,m=ph(),len=ly.offsetHeight,r=im.getBoundingClientRect(),y=scrollY,cy=r.top+r.height/2;
 const a=H*.04,b=cy+y-H*(m?.62:.6),t=calm?(y>H*.4?1:0):cl((y-a)/Math.max(1,b-a)),e=ez(t),x0=W/2,y0=(h1.offsetTop+h1.offsetHeight+g1.offsetTop)/2,A0=m?66:90;
 const X=x0+(r.left+r.width/2-x0)*e,Y=y0+(cy-y0)*e,S=1+(r.height/len-1)*e;
 ly.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) rotate(${(A0*(1-e)-(calm?0:6*Math.sin(e*Math.PI))).toFixed(2)}deg) scale(${S.toFixed(4)})`;turn(calm?0:Math.sin(e*Math.PI)*120);
 ly.classList.toggle('off',t>=1);slot.classList.toggle('wait',t<1)};L.onscroll(f);document.fonts&&document.fonts.ready.then(f)});
if(G&&!calm&&scrollY<50){G.from(h1,{y:30,opacity:0,duration:.7,ease:'expo.out'});if(ly)G.from('.ly canvas',{y:'-90vw',rotation:-25,duration:1,ease:'back.out(1.1)',clearProps:'all'})}
})();
