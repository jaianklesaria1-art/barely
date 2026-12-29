/* Menu bar: floating copy after the hero (home), phone menu, and a button that leans to the mouse */
(()=>{const nx=document.querySelector('.kx'),dl=document.querySelector('.kw-m');if(!nx)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,hero=(document.querySelector('[data-hero]')||document.querySelector('.hero2'));let all=[nx];
if(hero&&!nx.matches('.kx-p')){const f=nx.cloneNode(true);f.removeAttribute('id');f.classList.add('kx-f');f.inert=true;document.body.append(f);all.push(f);
 new IntersectionObserver(([e])=>{f.classList.toggle('on',!e.isIntersecting);f.inert=e.isIntersecting},{rootMargin:'-110px 0px 0px'}).observe(hero)}
document.addEventListener('click',e=>{if(e.target.closest('.kx-m')){dl.showModal();window.lenis&&lenis.stop()}else if(e.target.closest('.kw-x,.kw-m a')){window.lenis&&lenis.start();dl.close()}},true); /* capture: scrolling must be back on before the link is followed */
dl.addEventListener('close',()=>window.lenis&&lenis.start());matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches&&dl.open)dl.close()});
if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches)all.forEach(n=>{const b=n.querySelector('.kx-b'),s=(x,y)=>{b.style.setProperty('--mx',x+'px');b.style.setProperty('--my',y+'px')};
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();s(((e.clientX-r.left-r.width/2)*.18).toFixed(1),((e.clientY-r.top-r.height/2)*.25).toFixed(1))});b.addEventListener('pointerleave',()=>s(0,0))});
})();
