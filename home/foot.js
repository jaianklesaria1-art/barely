/* Footer: the loose pieces drop in the first time you see them, roll away from the mouse and settle back */
(()=>{const {$$,calm}=L;if(calm)return;
$$('.ft').forEach(f=>{const box=f.querySelector('.ft-x'),P=[...f.querySelectorAll('.ft-i')].map((e,i)=>({e,x:0,y:-520-i*70,vx:0,vy:0,r:(i%2?1:-1)*140}));let on=0,seen=0,mx=-1e4,my=-1e4;
 const put=p=>p.e.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) rotate(${p.r.toFixed(1)}deg)`;
 P.forEach(p=>{p.e.style.opacity=0});
 const home=()=>{const b=box.getBoundingClientRect();P.forEach(p=>{p.cx=p.e.offsetLeft+p.e.offsetWidth/2;p.cy=p.e.offsetTop+p.e.offsetHeight/2;p.R=Math.min(130,(p.e.offsetWidth+Math.min(p.e.offsetHeight,p.e.offsetWidth*1.6))/4+46)});return b};
 const tick=()=>{let mv=0;const b=box.getBoundingClientRect(),X=mx-b.left,Y=my-b.top;
  for(const p of P){const dx=p.cx+p.x-X,dy=p.cy+p.y-Y,d=Math.hypot(dx,dy)||1;if(d<p.R){const k=(p.R-d)/p.R*5;p.vx+=dx/d*k;p.vy+=dy/d*k*.7}
   p.vx=(p.vx-p.x*.012)*.93;p.vy=(p.vy-p.y*.016)*.9;p.x+=p.vx;p.y+=p.vy;p.r+=p.vx*.9-p.r*.02;put(p);mv+=Math.abs(p.vx)+Math.abs(p.vy)+Math.abs(p.r)*.02}
  if(mv>.12)requestAnimationFrame(tick);else on=0};
 const go=()=>{if(seen&&!on){on=1;requestAnimationFrame(tick)}};
 new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();seen=1;home();P.forEach(p=>p.e.style.opacity=1);go()},{threshold:.15}).observe(box);
 f.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX;my=e.clientY;go()});f.addEventListener('pointerleave',()=>{mx=my=-1e4});addEventListener('resize',()=>seen&&home())});
})();
