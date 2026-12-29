/* beers: small tabs, details popup, fruit that floats as you scroll, panels that rise like steps */
(()=>{const {$,$$,calm,ph}=L;
$$('[data-tabs]').forEach(t=>{const b=$$('[role=tab]',t),p=$$('[role=tabpanel]',t),go=(i,f)=>{b.forEach((x,j)=>{x.setAttribute('aria-selected',i===j);x.tabIndex=i===j?0:-1});p.forEach((x,j)=>x.classList.toggle('on',i===j));f&&b[i].focus()};
 b.forEach((x,i)=>{x.onclick=()=>go(i);x.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go((i+d+b.length)%b.length,1)}}})});
/* click a beer: the popup opens on the same pack size, and hands it back when it closes */
$$('[data-pop]').forEach(b=>{const k=b.dataset.pop,d=$('#pop-'+k),c=b.closest('.pn'),same=(a,z)=>{const n=$('[data-n][aria-pressed=true]',a);n&&$(`[data-n="${n.dataset.n}"]`,z).click()};
 b.onclick=()=>{same(c,d);d.showModal();d.scrollTop=0;window.lenis&&lenis.stop()};
 d.addEventListener('close',()=>{same(d,c);window.lenis&&lenis.start()});
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-add]'))d.close()},true)}); /* capture: the popup is gone before the cart slides in */
if(calm)return;
const F=$$('.fy').map(e=>({e,s:+e.dataset.s,h:e.parentElement})),P=$$('.pn');let mx=0,my=0,tx=0,ty=0;
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5}},{passive:true});
/* 3D hover: the nearer a piece is, the more it follows the mouse */
P.forEach(p=>{let x=0,y=0,a=0,b=0,on=0;const tick=()=>{x+=(a-x)*.1;y+=(b-y)*.1;p.style.setProperty('--mx',x.toFixed(3));p.style.setProperty('--my',y.toFixed(3));if(on||Math.abs(x)+Math.abs(y)>.004)requestAnimationFrame(tick);else on=0};
 p.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=p.getBoundingClientRect();a=(e.clientX-r.left)/r.width*2-1;b=(e.clientY-r.top)/r.height*2-1;if(!on){on=1;tick()}});p.addEventListener('pointerleave',()=>{a=b=on=0})});
const wrap=$('.pns');
const run=()=>{mx+=(tx-mx)*.07;my+=(ty-my)*.07;const H=innerHeight,t=performance.now()/1000;
 for(const o of F){const r=o.h.getBoundingClientRect();if(r.bottom<-200||r.top>H+200)continue;const d=r.top+r.height/2-H/2,w=o.s*46;
  o.e.style.transform=`translate3d(${(mx*w*2).toFixed(1)}px,${(d*o.s*.5+my*w*2+Math.sin(t*.8+o.s*40)*5).toFixed(1)}px,0) rotate(calc(var(--r) + ${(d*o.s*.12).toFixed(2)}deg))`}
 if(wrap&&!ph()){const q=Math.max(0,Math.min(1,(H-wrap.getBoundingClientRect().top)/(H*.62)));P.forEach((p,i)=>p.style.transform=q<1?`translateY(${(i*74*(1-q)).toFixed(1)}px)`:'')}else P.forEach(p=>p.style.transform='');
 requestAnimationFrame(run)};run();
})();
