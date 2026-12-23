/* Shared by mix-1..3: the real bottle, turned by redrawing its own printed label (unwrapped from the front and back photos) */
(()=>{const {$$,calm}=L,H=1500,load=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=s});
L.turn=async(c,k)=>{const b=TURN[k],Q=b.home?1:.7,x=c.getContext('2d');c.width=b.w*Q;c.height=H*Q;
 const [im,st]=await Promise.all([load(`mix/img/front-${b.im||k}.webp`),load(`mix/img/${b.st||'strip-'+k}.webp`)]);
 const cx=b.w/2,e=(p,u)=>p[0]+p[1]*(1-Math.sqrt(1-u*u))+p[2]*u,g=x.createLinearGradient((cx-b.T)*Q,0,(cx+b.T)*Q,0),n=b.sh.length-1;
 b.sh.forEach((v,i)=>g.addColorStop(i/n,`rgba(8,10,4,${Math.min(.92,1-v).toFixed(3)})`));
 let last=null;
 const draw=a=>{a=Math.max(-6,Math.min(b.off+4,a));if(last!==null&&Math.abs(a-last)<.15)return;last=a;
  x.globalAlpha=1;x.clearRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
  const f=Math.min(1,Math.abs(a-(b.home||0))/5);if(!f)return;
  x.save();x.globalAlpha=f;x.beginPath();const N=24,T=b.T-1;
  for(let i=0;i<=N;i++){const u=i/N*2-1;x[i?'lineTo':'moveTo']((cx+u*T)*Q,e(b.t,u*.995)*Q)}
  for(let i=N;i>=0;i--){const u=i/N*2-1;x.lineTo((cx+u*T)*Q,e(b.b,u*.995)*Q)}
  x.clip();
  for(let d=Math.floor((cx-T)*Q);d<(cx+T)*Q;d++){const u=Math.max(-.995,Math.min(.995,((d+.5)/Q-cx)/T)),s=(82+a+Math.asin(u)*180/Math.PI)*b.P;
   x.drawImage(st,Math.max(0,Math.min(b.N-2,s)),0,1.5,b.H,d,e(b.t,u)*Q,1.5,(e(b.b,u)-e(b.t,u))*Q)}
  x.fillStyle=g;x.fillRect(0,0,c.width,c.height);x.restore()};
 draw(b.home||0);return draw};
/* clips only play while you can see them */
const io=new IntersectionObserver(E=>E.forEach(e=>{const v=e.target;if(e.isIntersecting&&!calm)v.play().catch(()=>{});else v.pause()}),{rootMargin:'120px'});
$$('video[data-c]').forEach(v=>io.observe(v));
/* pages 1 and 2 already have a button on the first screen */
const o=document.querySelector('.obr'),f=document.querySelector('.sw,.hr2');if(o&&f){let a=1,b=0;const sh=document.querySelector('#shop'),u=()=>o.classList.toggle('off',!!(a||b));new IntersectionObserver(e=>{a=e[0].isIntersecting;setTimeout(u)}).observe(f);new IntersectionObserver(e=>{b=e[0].isIntersecting;setTimeout(u)}).observe(sh)}
L.cl=x=>Math.max(0,Math.min(1,x));L.ez=x=>x*x*(3-2*x);
L.onscroll=f=>{let t=0;const g=()=>{if(!t)t=requestAnimationFrame(()=>{t=0;f()})};addEventListener('scroll',g,{passive:true});addEventListener('resize',g);addEventListener('load',g);f()};
})();
