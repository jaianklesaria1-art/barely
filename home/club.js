/* Club page: the fridge fills with the bottles you pick, tap a bottle to swap it. The dotted line draws itself */
(()=>{const {$,$$,calm}=L,f=$('.qb-f');if(!f)return;const S=$$('.qb-s',f),q=$$('[data-q]',f),r=$('.qb-m input',f),form=$('.cj-f');
let n=6,B=Array.from({length:12},(_,i)=>i%6<3?'hazy':'juicy'),seen=calm;
const ui=()=>{q.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.q===n));const j=B.slice(0,n).filter(x=>x==='juicy').length,h=n-j;
 S.forEach((s,i)=>{const v=i<n&&seen?B[i]:'';if(s.dataset.b!==v)s.dataset.b=v});r.max=n;r.value=j;
 const t=[h&&h+' Hazy Wit',j&&j+' Juicy Lager'].filter(Boolean).join(', ');$('.qb-x',f).textContent=t;r.setAttribute('aria-valuetext',t);$('.qb-c b',f).textContent=Shop.inr(Shop.PRICES[n]);form.plan.value=n===6?'Single':'Double'};
q.forEach(b=>b.onclick=()=>{const z=+b.dataset.q;if(z===n)return;if(z===12)for(let i=6;i<12;i++)B[i]=B[i-6];n=z;ui()});
/* the slider: Hazy fills up from the left, Juicy takes the rest */
r.oninput=()=>{const h=n-r.value;for(let i=0;i<n;i++)B[i]=i<h?'hazy':'juicy';ui()};
S.forEach((s,i)=>s.addEventListener('click',()=>{if(i<n){B[i]=B[i]==='hazy'?'juicy':'hazy';ui()}}));
$$('[name=plan]',form).forEach(x=>x.addEventListener('change',()=>$(`[data-q="${x.value==='Single'?6:12}"]`,f).click()));
ui();
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();seen=true;ui()}},{threshold:.35}).observe($('.qb-fr',f));
const g=$('.qb-g');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();g.classList.add('in')}},{threshold:.4}).observe(g);
})();
