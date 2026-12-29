/* Shared by like-1..4.html: smooth scroll, the turning bottle, pack buttons, menus. Cart itself is js/shop.js */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,G=window.gsap,ph=()=>innerWidth<=760;
if(G)G.registerPlugin(ScrollTrigger);
if(!calm&&window.Lenis&&G){const l=window.lenis=new Lenis({lerp:.12});l.on('scroll',ScrollTrigger.update);G.ticker.add(t=>l.raf(t*1000));G.ticker.lagSmoothing(0)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=a.getAttribute('href').length>1&&$(a.getAttribute('href'));if(!t)return;e.preventDefault();document.body.classList.remove('mo');$$('[data-menu]').forEach(b=>b.setAttribute('aria-expanded','false'));
  const off=-(+document.body.dataset.top||0);window.lenis?lenis.scrollTo(t,{offset:off}):scrollTo({top:t.getBoundingClientRect().top+scrollY+off})});
$$('[data-menu]').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',document.body.classList.toggle('mo')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('mo'))$('[data-menu]').click()});

/* turning bottle: the bottle picture stays still and a full wrap-round label is drawn on it, bent like the real one */
const B={hazy:{w:658,h:2040,L:2,R:652,t:1098,a:96,lab:700},juicy:{w:550,h:1810,L:6,R:538,t:892,a:40,lab:660}},Q=.5;
const load=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=s});
$$('canvas.turn').forEach(async c=>{const n=c.dataset.b,b=B[n];c.width=b.w*Q;c.height=b.h*Q;let a=0,ready;c.turn=v=>{a=v;ready&&draw()};
  const [im,wr]=await Promise.all([load(`img/full-${n}.webp`),load(`like/img/wrap-${n}.webp`)]),x=c.getContext('2d'),w=b.R-b.L,cx=(b.L+b.R)/2,W=wr.width;
  const g=x.createLinearGradient(b.L*Q,0,b.R*Q,0);for(let i=0;i<=20;i++){const u=i/10-1;let s=.62+.4*Math.pow(Math.max(0,1-((u+.28)/1.12)**2),.55);s*=1-.3*Math.max(0,(Math.abs(u)-.88)/.12);g.addColorStop(i/20,`rgba(20,12,0,${Math.max(0,1-s).toFixed(3)})`)}
  const draw=()=>{x.clearRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);const T=((a/360*W)%W+W)%W;
    x.save();x.beginPath();const P=[],N=26;for(let i=0;i<=N;i++){const u=i/N*2-1,k=Math.sqrt(1-u*u);P.push([(cx+u*w/2)*Q,(b.t-b.a*k)*Q,(b.t+b.lab-b.a*.35*k)*Q])}
    P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));P.reverse().forEach(p=>x.lineTo(p[0],p[2]));x.clip();
    for(let d=Math.floor(b.L*Q);d<b.R*Q+1;d++){const u=Math.max(-1,Math.min(1,((d+.5)/Q-cx)/(w/2))),k=Math.sqrt(1-u*u),s=((Math.asin(u*.985)/(Math.PI/2)*.25*W+W/2+T)%W+W)%W,y0=(b.t-b.a*k)*Q,y1=(b.t+b.lab-b.a*.35*k)*Q;x.drawImage(wr,Math.min(W-2,s),0,2,wr.height,d,y0,1.6,y1-y0)}
    x.fillStyle=g;x.fillRect(0,0,c.width,c.height);x.restore()};
  ready=1;draw();
  if(c.dataset.spin&&!calm){let on=0;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(c);let l=0;const f=t=>{if(on&&t-l>32){a+=(t-(l||t))/1000*+c.dataset.spin;draw();l=t}else if(!on)l=t;requestAnimationFrame(f)};requestAnimationFrame(f)}});

/* any block with data-buy="hazy|juicy|variety|box": pack buttons, price and add to cart */
$$('[data-buy]').forEach(r=>{const id=r.dataset.buy;let n=+(r.dataset.n||6);const mix=()=>id==='box'?{hazy:n/2,juicy:n/2}:undefined;
  const ui=()=>{$$('[data-n]',r).forEach(b=>{if(b!==r)b.setAttribute('aria-pressed',+b.dataset.n===n)});$$('[data-price]',r).forEach(p=>p.textContent=Shop.inr(Shop.PRICES[n]));$$('[data-per]',r).forEach(p=>p.textContent=Shop.inr(Shop.PRICES[n]/n));const no=Shop.canAdd(id,n,undefined,mix())<1;$$('[data-add]',r).forEach(b=>b.toggleAttribute('data-out',no))};
  r.addEventListener('click',e=>{const p=e.target.closest('button[data-n]');if(p){n=+p.dataset.n;ui()}if(e.target.closest('[data-add]')){if(Shop.add(id,n,1,mix()))Shop.openCart();else Shop.toast('That’s all we have of this one right now.')}});Shop.on(ui);ui()});

/* stop / start for moving strips */
$$('[data-stop]').forEach(b=>b.onclick=()=>{const p=$(b.dataset.stop).classList.toggle('still');b.setAttribute('aria-label',p?'Play':'Pause');b.dataset.p=p?1:''});
const v=$('video[data-v]');if(v){const m=matchMedia('(max-width:700px)').matches;new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){if(!v.src){v.src=m?'video/hero-phone.mp4':'video/hero.mp4'}if(!calm&&!v.dataset.off)v.play().catch(()=>{})}else v.pause()},{rootMargin:'200px'}).observe(v);
  const b=$('[data-vp]');b&&(b.onclick=()=>{const p=v.paused;v.dataset.off=p?'':1;p?v.play():v.pause();b.setAttribute('aria-label',p?'Pause video':'Play video');b.dataset.p=p?'':1})}
window.L={$,$$,calm,G,ph};
})();
