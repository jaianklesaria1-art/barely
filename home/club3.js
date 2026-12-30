/* club-mix.html: the bottle moves from one [data-b] to the next as the sections scroll by, then lands in the row where you choose */
(()=>{const {$,$$,calm}=L,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>t*t*(3-2*t),mx=$('.mx'),bt=$('.mx-bt'),root=document.body;
root.classList.add(calm?'mx-calm':'mx-on');
/* choose: 6 or 12, tap to swap, slider, price in rolling caps */
const o=$('.mx-o'),S=$$('.mx-s button',o),q=$$('[data-q]',o),r=$('.cx-l input',o),form=$('.cj-f'),D=$$('[data-d]',o);let n=6,B=Array.from({length:12},(_,i)=>i%6<3?'hazy':'juicy'),seen=calm;
const ui=()=>{q.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.q===n));const j=B.slice(0,n).filter(x=>x==='juicy').length,h=n-j;$('.mx-s',o).classList.toggle('tw',n===12);
 S.forEach((s,i)=>{s.dataset.b=i<n?B[i]:'';s.style.setProperty('--i',i);s.setAttribute('aria-label',`Bottle ${i+1}, ${B[i]==='hazy'?'Hazy Wit':'Juicy Lager'}. Swap it`)});r.max=n;r.value=j;
 const t=[h&&h+' Hazy Wit',j&&j+' Juicy Lager'].filter(Boolean).join(', ');$('.mx-x',o).textContent=t;r.setAttribute('aria-valuetext',t);$('.mx-r .sr',o).textContent=Shop.inr(Shop.PRICES[n]);
 const p=String(seen?Shop.PRICES[n]:0).padStart(4,' ');D.forEach((d,i)=>{const v=p[i]===' '?0:+p[i];d.classList.toggle('no',seen&&p[i]===' ');$('i',d).style.setProperty('--v',v);$('svg',d).style.rotate=v*40+'deg'});
 form.plan.value=n===6?'Single':'Double';$('[data-kn]').textContent=n;$('[data-kx]').textContent=t;dispatchEvent(new Event('resize'))};
q.forEach(b=>b.onclick=()=>{const z=+b.dataset.q;if(z===n)return;if(z===12)for(let i=6;i<12;i++)B[i]=B[i-6];n=z;ui()});
r.oninput=()=>{const h=n-r.value;for(let i=0;i<n;i++)B[i]=i<h?'hazy':'juicy';ui()};
S.forEach((s,i)=>s.onclick=()=>{B[i]=B[i]==='hazy'?'juicy':'hazy';ui()});
$$('[name=plan]',form).forEach(x=>x.addEventListener('change',()=>$(`[data-q="${x.value==='Single'?6:12}"]`,o).click()));
ui();new IntersectionObserver((e,k)=>{if(e[0].isIntersecting){k.disconnect();seen=true;ui()}},{threshold:.35}).observe(o);
/* the ticket tears when you are in */
new MutationObserver(()=>{if($('.cj-i',form).hidden){const k=$('.mx-k');k.classList.add('torn');setTimeout(()=>{const y=k.getBoundingClientRect().top-110;if(y<0)window.lenis?lenis.scrollTo(scrollY+y):scrollBy(0,y)},60)}}).observe($('.cj-i',form),{attributes:true,attributeFilter:['hidden']});
/* words that fly in from the right */
const fly=$('[data-fly]'),ft=fly.textContent;if(!calm){fly.setAttribute('aria-label',ft);fly.innerHTML=ft.split(' ').map(w=>`<span aria-hidden="true">${w}</span>`).join(' ')}
if(calm)return;
const F=$$('span',fly),A=[...$$('.mx-at',mx),S[0]].map(e=>({e,s:e.closest('section'),r:parseFloat(getComputedStyle(e).getPropertyValue('--r'))||0})),cv=$$('canvas',bt),cap=$('.mx-cp',bt),T=[],Y=$$('.mx-y'),C=$$('.mx-cg article'),K=$$('.mx-t li'),pl=$('.mx-p ul'),hp=$('.mx-hp'),hf=$('.mx-hf'),sl=$('.mx-l'),sw=$('.mx-w'),sc=$('.mx-c'),sp=$('.mx-p'),st=$('.mx-t');
const pin=e=>{const b=e.getBoundingClientRect();return cl(-b.top/Math.max(1,b.height-innerHeight))},set=(e,k,v)=>e.style.setProperty(k,v.toFixed(4));
const box=e=>{let w=e.offsetWidth,h=e.offsetHeight,b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2,h]};
const draw=()=>{const H=innerHeight,W=innerWidth;
 set(hp,'--s',cl(scrollY/H));hf.style.opacity=1-cl(scrollY/H*3.2);
 /* words */
 const a=sw.getBoundingClientRect();if(a.top<H&&a.bottom>0){const p=cl((H*.55-a.top)/(a.height-H*.75));F.forEach((e,i)=>{const t=1-cl((p-i/F.length*.72)/.26);e.style.transform=`translate3d(${(t*t*W*1.05).toFixed(1)}px,0,0)`})}
 /* sip, mix, chill */
 const lp=pin(sl),wd=[[-1,.02],[.3,.42],[.64,.76]];Y.forEach((y,i)=>{const [s,d]=wd[i],g=i?ez(cl((lp-s)/(d-s))):1;set(y,'--o',g);const lt=sl.getBoundingClientRect().top,m=i?1-ez(cl((lp-s)/.13)):ez(cl(lt/H));set(y,'--m',m);set(y,'--t',i?cl((lp-d+.02)/.05):1);y.style.pointerEvents=g>.9?'':'none'});
 /* cards */
 const c=sc.getBoundingClientRect();if(c.top<H&&c.bottom>0){const p=cl((H*.3-c.top)/(c.height-H*1.25));C.forEach((e,i)=>set(e,'--k',ez(cl((p-[0,.2,.3,.1,.25,.15][i])/.55))))}
 /* people */
 const e=sp.getBoundingClientRect();if(e.top<H&&e.bottom>0)pl.style.transform=`translate3d(${(-cl((H-e.top)/(H+e.height))*Math.max(0,pl.scrollWidth-W)).toFixed(1)}px,0,0)`;
 /* tickets come in from both sides */
 const t=st.getBoundingClientRect();if(t.top<H&&t.bottom>0)K.forEach((k,i)=>{const wd=W>760,row=wd?Math.floor(i/3):i,z=1-ez(cl((H*(wd?.95:1)-k.offsetTop-k.parentElement.offsetTop-t.top)/(H*.45)));set(k,'--q',z*(wd?[-60,0,60][i%3]||(i%2?40:-40):i%2?70:-70))});
 /* the bottle */
 const L0=A.length-1;let i=0;while(i<L0&&A[i+1].s.getBoundingClientRect().top<=(i+1===L0?90:0))i++;
 const x=A[i],y=A[Math.min(L0,i+1)],nt=y.s.getBoundingClientRect().top,u=i<L0?ez(cl((H-nt)/(H-(i+1===L0?90:0)))):0,p=box(x.e),v=box(y.e),land=i===L0;
 S[0].classList.toggle('wait',!land&&nt<H*3);bt.style.visibility=land||(i===L0-1&&nt>H*1.9)?'hidden':'visible';if(land)return;
 const m=(a,b)=>a+(b-a)*u,big=p[2]>0?p[2]:v[2],turn=Math.sin(Math.PI*u),rt=m(x.r,y.r)+turn*(i%2?-16:16),z=m(big,v[2]);
 bt.style.transform=`translate3d(${m(p[0],v[0]).toFixed(1)}px,${m(p[1],v[1]).toFixed(1)}px,0) rotate(${rt.toFixed(2)}deg) scale(${(z/640).toFixed(4)})`;
 const own=x.s===sw?Math.sin(pin(sw)*Math.PI)*62:0,an=turn*138+own+(x.s===sl?Math.sin(Math.PI*cl((lp-.27)/.18))*142:0);T.forEach(f=>f(Math.min(138,an)));
 /* Juicy takes over at "mix", Hazy comes back when the bottle has turned round */
 cv[1].style.opacity=x.s===sl?cl((lp-.345)/.03)*(1-cl((u-.4)/.15)):0;
 /* the cap pops at "sip" and goes back on after "chill" */
 const pop=x.s===sl?cl((lp-.03)/.16)*(1-cl((u-.15)/.55)):0;bt.classList.toggle('op',pop>.002);if(pop)cap.style.transform=`translate(${(pop*150).toFixed(1)}px,${(-Math.sin(pop*2.5)*150+pop*pop*60).toFixed(1)}px) rotate(${(pop*430).toFixed(0)}deg)`;cap.style.opacity=pop?1-cl((pop-.75)/.25):0};
let k=0;const go=()=>{if(!k)k=requestAnimationFrame(()=>{k=0;draw()})};addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('load',go);draw();
Promise.all([L.turn(cv[0],'hazy'),L.turn(cv[1],'juicy')]).then(f=>{T.push(...f);draw()});
/* the tickets are loose: pick one up with the mouse */
K.forEach(e=>{e.addEventListener('pointerdown',d=>{if(d.pointerType!=='mouse')return;d.preventDefault();e.setPointerCapture(d.pointerId);const x=d.clientX-(e.dx||0),y=d.clientY-(e.dy||0);e.style.zIndex=9;e.onpointermove=m=>{e.dx=m.clientX-x;e.dy=m.clientY-y;e.style.translate=`${e.dx}px ${e.dy}px`};e.onpointerup=e.onpointercancel=()=>{e.onpointermove=null;e.style.zIndex=''}});e.style.cursor='grab'});
})();
