/* shared helpers. Each page calls B.run(section, p => ...) with p from 0 to 1, smoothed */
(()=>{const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(p,a,b)=>cl((p-a)/(b-a)),ez=x=>x*x*(3-2*x),out=x=>1-(1-x)**3,mix=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
if(!calm&&window.Lenis){const l=window.lenis=new Lenis({lerp:.12});const f=t=>{l.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}
const STEPS=[
 {t:'Crush the grain',d:'Malted barley from Weyermann in Germany, crushed here at our brewery.',v:'4541',i:'4550',k:'grain',s:'Grain'},
 {t:'Mash it',d:'Hot water pulls the sweetness out of the grain.',v:'4604',i:'4052',k:'grain',s:'Mash'},
 {t:'Add the hops',d:'European hops, weighed out for every batch.',i:'4274',j:'4281',k:'hop',s:'Hops'},
 {t:'Peel the oranges',d:'Hazy Wit gets real orange peel, done by hand at our table in Mundhwa.',i:'4023',j:'4023',k:'orange',s:'Orange'},
 {t:'Let it ferment',d:'Yeast does the slow part. We check on it under the microscope.',i:'4386',j:'4253',k:'peel',s:'Ferment'},
 {t:'Bottle, cap, chill',d:'Real beer, under 0.5% alcohol. Ready for tonight.',i:'3243',v2:'2993',k:'hop',s:'Bottle'}];
const PIC={grain:'brew/m/grain.svg',hop:'brew/m/hop.webp',orange:'brew/m/orange.webp',peel:'brew/m/peel.svg'};
const med=(s,alt=1)=>s.v&&alt?`<video src="mix/clips/${s.v}.mp4" poster="mix/clips/${s.v}.jpg" muted loop playsinline preload="metadata"></video>`:`<img src="brew/m/${s.i}.webp" alt="${s.t}">`;
const run=(el,f)=>{let c=-1,on=0;const tick=()=>{if(!on)return;const r=el.getBoundingClientRect(),t=cl(-r.top/(r.height-innerHeight));if(c<0||calm)c=t;else c+=(t-c)*.16;if(Math.abs(t-c)<.00005)c=t;f(c,performance.now()/1000);requestAnimationFrame(tick)};
 new IntersectionObserver(([e])=>{const w=on;on=e.isIntersecting;if(on&&!w){c=-1;tick()}},{rootMargin:'20%'}).observe(el);
 const io=new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.pause()));$$('video').forEach(v=>io.observe(v))};
let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
const n=document.body.dataset.n;document.body.insertAdjacentHTML('beforeend',`<section class="end"><h2>That was D${n}</h2><p>Tap another one below to see it. <a href="references/bottle-brew/index.html">Back to the references</a></p></section><nav class="sw" aria-label="Versions">${[1,2,3,4].map(i=>`<a href="brew-d${i}.html"${i==n?' aria-current="page"':''}>D${i}</a>`).join('')}</nav>`);
/* beer: level is the height of the surface in px, foam on top, bubbles inside */
const beer=(c,o={})=>{const x=c.getContext('2d'),F=Array.from({length:150},()=>[rnd(),rnd()]),U=Array.from({length:46},()=>[rnd(),rnd(),rnd()]);
 return(y,t,W,H,st)=>{const q=Math.min(devicePixelRatio||1,1.5);if(c.width!==Math.round(W*q)||c.height!==Math.round(H*q)){c.width=Math.round(W*q);c.height=Math.round(H*q)}x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,H);if(y>=H+40&&!st)return;
  const w=(X,k=0)=>y+Math.sin(X/W*7+t*1.7+k)*9+Math.sin(X/W*15-t*1.2+k)*5;
  if(st){const g=x.createLinearGradient(st.x-st.w,0,st.x+st.w,0);g.addColorStop(0,'#C98A22');g.addColorStop(.4,'#F0C465');g.addColorStop(1,'#D0932C');x.fillStyle=g;x.beginPath();const e=st.to,k=st.w,d=st.dx;x.moveTo(st.x-k*.8,st.y-k*.5);x.quadraticCurveTo(st.x+d*.9-k*.4,st.y+20,st.x+d-k*.45,e);x.lineTo(st.x+d+k*.45,e);x.quadraticCurveTo(st.x+d+k*.6,st.y+10,st.x+k*.6,st.y-k*.7);x.fill()}
  if(y<H+40){const g=x.createLinearGradient(0,y,0,Math.max(y+1,H));g.addColorStop(0,'#EDBE5B');g.addColorStop(1,'#DD9F35');x.fillStyle=g;x.beginPath();x.moveTo(0,H);for(let X=0;X<=W+20;X+=20)x.lineTo(X,w(X));x.lineTo(W,H);x.fill();
   x.fillStyle='rgba(255,246,218,.5)';U.forEach(([a,b,r])=>{const h=H-y,Y=H-((b+t*(.03+r*.05))%1)*h;x.beginPath();x.arc(a*W+Math.sin(t+a*9)*6,Y,1.5+r*4,0,7);x.fill()});
   x.fillStyle='#FFF6DC';x.beginPath();x.moveTo(0,w(0)+16);for(let X=0;X<=W+20;X+=20)x.lineTo(X,w(X)-6);for(let X=W+20;X>=0;X-=20)x.lineTo(X,w(X,.5)+20);x.fill();
   F.forEach(([a,b])=>{x.beginPath();x.arc(a*W,w(a*W)-2+b*16,7+b*15,0,7);x.fill()})}}};
window.B={cl,seg,ez,out,mix,calm,$,$$,STEPS,PIC,med,run,rnd,beer,ph:()=>innerWidth<=760}})();
