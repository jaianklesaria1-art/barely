/* comparison, gallery and reviews on the home page */
(()=>{const {$,$$,calm}=L;
const cx=$('.cx-t');if(cx&&!calm){cx.classList.add('pre');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){cx.classList.remove('pre');o.disconnect()}},{rootMargin:'0px 0px -25%'}).observe(cx)}
$$('.gx figure').forEach(f=>{const v=+f.dataset.v;L.scrub(f,[{y:v},{y:-v}],'.gx')});
/* reviews: the row moves by itself, and stops when you point at it, touch it or press pause */
const s=$('.sy-l');if(s){const O=[...s.children];
 O.forEach(li=>{const c=li.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(a=>a.tabIndex=-1);s.append(c)});
 const W=()=>s.children[O.length].offsetLeft-O[0].offsetLeft,x=$('.sy-x');let off=calm,over=0,hold=0,see=0,at=0,l=0;
 const io=new IntersectionObserver(e=>e.forEach(({target:v,isIntersecting:i})=>i&&!off?v.play().catch(()=>{}):v.pause()),{rootMargin:'0px 100px'});
 const V=[...s.querySelectorAll('video')],watch=()=>V.forEach(v=>{io.unobserve(v);io.observe(v)});watch();
 const show=()=>{x.classList.toggle('off',off);x.setAttribute('aria-label',off?'Play':'Pause')};show();x.onclick=()=>{off=!off;show();watch()};
 const wait=ms=>hold=Math.max(hold,performance.now()+ms);
 s.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')over=1});s.addEventListener('pointerleave',()=>over=0);
 s.addEventListener('focusin',()=>{if(s.matches(':focus-visible')||s.querySelector(':focus-visible'))over=1});s.addEventListener('focusout',()=>over=0);
 for(const n of['touchstart','touchmove','touchend','wheel'])s.addEventListener(n,e=>{if(n!=='wheel'||Math.abs(e.deltaX)>Math.abs(e.deltaY))wait(2500)},{passive:true});
 const f=t=>{if(!see)return;const d=Math.min(t-l,50);l=t;if(!off&&!over&&t>hold){if(Math.abs(at-s.scrollLeft)>2)at=s.scrollLeft;at+=d*.045;const w=W();if(at>=w)at-=w;s.scrollLeft=at}requestAnimationFrame(f)};
 new IntersectionObserver(([e])=>{const was=see;see=e.isIntersecting;if(see&&!was){l=performance.now();requestAnimationFrame(f)}}).observe(s);
 const go=d=>{wait(1600);const w=W();if(d<0&&s.scrollLeft<s.clientWidth)s.scrollLeft+=w;else if(d>0&&s.scrollLeft>=w)s.scrollLeft-=w;s.scrollBy({left:d*(O[0].offsetWidth+14),behavior:calm?'auto':'smooth'})};
 $$('.sy-b button:not(.sy-x)').forEach((b,i)=>b.onclick=()=>go(i?1:-1))}
/* tall videos: tap one to play it, the others stop */
const vb=$$('.vy button');vb.forEach(b=>{const v=b.querySelector('video'),n=b.getAttribute('aria-label').replace('Play: ','');
 v.onplay=()=>{vb.forEach(o=>o!==b&&o.querySelector('video').pause());b.classList.add('on');b.setAttribute('aria-label','Pause: '+n)};v.onpause=()=>{b.classList.remove('on');b.setAttribute('aria-label','Play: '+n)};
 b.onclick=()=>v.paused?v.play().catch(()=>{}):v.pause();new IntersectionObserver(([e])=>{if(!e.isIntersecting)v.pause()}).observe(b)});
})();
