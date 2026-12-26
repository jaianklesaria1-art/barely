/* Bouncy bottles: they drop in once, hop when the mouse enters the card, and jump when pressed. No turning */
(()=>{const {$$,calm}=L;if(calm)return;
const T=(y,x,s)=>({transform:`translateY(${y}px) scale(${x},${s})`});
const hop=(b,h,delay=0)=>{if(b.hop&&b.hop.playState==='running')return;
 b.hop=b.animate([{...T(0,1,1),offset:0},{...T(0,1.05,.93),offset:.13},{...T(-h,.975,1.035),offset:.34,easing:'cubic-bezier(.5,0,.9,.6)'},{...T(0,1.045,.945),offset:.55},{...T(-h*.36,.99,1.012),offset:.7,easing:'cubic-bezier(.5,0,.9,.6)'},{...T(0,1.018,.98),offset:.83},{...T(-h*.08,1,1),offset:.92},{...T(0,1,1),offset:1}],{duration:900,delay,easing:'cubic-bezier(.2,.7,.4,1)'})};
$$('.cd,.vs').forEach(c=>{const B=$$('.bot,.vb1',c),box=c.classList.contains('vs');
 B.forEach(b=>{b.addEventListener('click',()=>hop(b,innerWidth<761?30:46));if(box)b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hop(b,20)})});
 if(box)return;
 c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')B.forEach((b,i)=>hop(b,24,i*90))});
 new IntersectionObserver((E,o)=>{if(!E.some(e=>e.isIntersecting))return;o.disconnect();const n=$$('.cd').indexOf(c);B.forEach((b,i)=>hop(b,28,(innerWidth<761?150:n*140+150)+i*110))},{threshold:.6}).observe(c)});
})();
