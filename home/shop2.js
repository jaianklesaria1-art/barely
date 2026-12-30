/* beers: details popup, fruit that floats as you scroll, panels that rise like steps */
(()=>{const {$,$$,calm,ph}=L;
/* click a beer: the popup opens on the same pack size, and hands it back when it closes */
const same=(a,z)=>{const n=$('[data-n][aria-pressed=true]',a);n&&$(`[data-n="${n.dataset.n}"]`,z).click()},one=u=>u.pathname.replace(/index\.html$/,'');
const open=(k,from)=>{const d=$('#pop-'+k);same(from,d);d.showModal();d.scrollTop=0;window.lenis&&lenis.stop()};
$$('[data-pop]').forEach(b=>{b.onclick=()=>open(b.dataset.pop,b.closest('.pn,.it'))});
$$('.pop').forEach(d=>{const k=d.id.slice(4),bot=$('.k1>.bot',d),h=$$('.k1 h3 span',d);
 d.addEventListener('close',()=>{same(d,$('#'+k));window.lenis&&lenis.start()});
 /* capture: the popup is gone before the cart slides in, or before the page moves to a link on it */
 d.addEventListener('click',e=>{const g=e.target.closest('[data-go]'),a=e.target.closest('a[href]');
  if(g){const o=g.dataset.go;d.close();return open(o,$('#'+o))}
  if(e.target===d||e.target.closest('[data-add]'))return d.close();
  if(a&&!a.target&&one(a)===one(location)&&a.search===location.search){const t=a.hash?$(a.hash):$('#top');if(!t)return;d.close();if(a.getAttribute('href')==='#box')return;e.preventDefault();setTimeout(()=>{const y=t.getBoundingClientRect().top+scrollY-90;window.lenis?lenis.scrollTo(a.hash?y:0):scrollTo(0,a.hash?y:0)},60)}},true);
 if(calm)return;
 const R=$$('.k2-t,.k2-n,.k3-t,.k3-r,.k4 h4,.k4 li,.k5 h4,.k5 li',d);R.forEach(e=>{e.classList.add('rv');if(e.matches('li'))e.style.setProperty('--rd',[...e.parentElement.children].indexOf(e)*.08+'s')});
 const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{root:d,rootMargin:'0px 0px -8% 0px'});R.forEach(e=>io.observe(e));
 /* the words part and the bottle leans as you scroll down */
 d.addEventListener('scroll',()=>{const p=d.scrollTop/d.clientHeight;if(p>1.1)return;bot.style.transform=`translateY(${(p*22).toFixed(2)}%) rotate(${(p*-10).toFixed(2)}deg)`;h[0].style.transform=`translateX(${(-p*18).toFixed(2)}%)`;h[1].style.transform=`translateX(${(p*18).toFixed(2)}%)`},{passive:true})});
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
