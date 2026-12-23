/* Beer pickers and small helpers shared by pop-1..10 */
(()=>{const {$,$$,calm,G,ph}=L;
$$('[data-pick]').forEach(r=>{const it=$$('[data-k]',r),N=3;let i=+(r.dataset.i||0);const ui=()=>{r.dataset.i=i;it.forEach(e=>{const d=((+e.dataset.k-i)%N+N)%N;e.classList.toggle('on',d===0);e.classList.toggle('nx',d===1);e.classList.toggle('pv',d===2);if(e.hasAttribute('data-pan'))e.inert=d!==0});$$('[data-to]',r).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.to===i))};
 r.addEventListener('click',e=>{const a=e.target.closest('[data-go],[data-to]');if(!a||!r.contains(a))return;i=a.dataset.go?(i+ +a.dataset.go+N)%N:+a.dataset.to;ui()});
 let x=null,y=0;r.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});r.addEventListener('touchend',e=>{if(x===null)return;const d=e.changedTouches[0].clientX-x,v=e.changedTouches[0].clientY-y;x=null;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(v)*1.4){i=(i+(d<0?1:-1)+N)%N;ui()}},{passive:true});ui()});
const o=$('.obr'),s=$('#shop');if(o&&s)new IntersectionObserver(e=>o.classList.toggle('off',e[0].isIntersecting),{rootMargin:'-80px'}).observe(s);
$$('form[data-news]').forEach(f=>f.onsubmit=e=>{e.preventDefault();Shop.toast(/.+@.+\..+/.test($('input',f).value)?'Thanks. This is a preview, so nothing was sent.':'Please enter your email address.')});
/* progress of a section through the screen: f(0..1) */
L.prog=(el,f)=>{el=typeof el==='string'?$(el):el;const g=()=>{const r=el.getBoundingClientRect(),t=r.height-innerHeight;f(Math.max(0,Math.min(1,-r.top/(t||1))),r)};addEventListener('scroll',g,{passive:true});addEventListener('resize',g);g()};
L.scrub=(t,v,trg,s='top bottom',e='bottom top')=>{if(G&&!calm)G.fromTo(t,v[0],{...v[1],ease:'none',scrollTrigger:{trigger:trg||t,start:s,end:e,scrub:.5}})};
})();
