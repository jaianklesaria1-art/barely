/* Shop page: filters, and the PR box (3, 6 or 12 bottles, any mix of the two beers) */
(()=>{const {$,$$}=L,it=$$('.it'),fb=$$('.st-f button');
const show=(f,go)=>{fb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));let i=0;it.forEach(e=>{const y=f==='all'||e.dataset.k===f;e.hidden=!y;e.classList.remove('pop1');if(y&&go){void e.offsetWidth;e.style.setProperty('--rd',i++*60+'ms');e.classList.add('pop1')}});window.ScrollTrigger&&ScrollTrigger.refresh()};
fb.forEach(b=>b.onclick=()=>show(b.dataset.f,1));
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="#"]');if(a&&$('.it[hidden]')&&a.pathname===location.pathname)show('all')},true);
const r=$('#pr'),s=$('input',r),bx=$('.prx',r),N=['Hazy Wit','Juicy Lager'];let n=6,h=3;
const mix=()=>({hazy:h,juicy:n-h}),ui=()=>{$$('[data-z]',r).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.z===n));s.max=n;s.value=n-h;bx.dataset.c=n/3;
 const t=[h&&h+' '+N[0],n-h&&(n-h)+' '+N[1]].filter(Boolean).join(', ');$('[data-mix]',r).textContent=t;s.setAttribute('aria-valuetext',t);$('[data-price]',r).textContent=Shop.inr(Shop.PRICES[n]);$('[data-add]',r).toggleAttribute('data-out',Shop.canAdd('pr',n,undefined,mix())<1)};
s.oninput=()=>{h=n-s.value;ui()};
r.addEventListener('click',e=>{const z=e.target.closest('[data-z]');if(z){const q=h/n;n=+z.dataset.z;h=Math.round(q*n);ui()}
 if(e.target.closest('[data-turn]'))bx.classList.toggle('on');
 if(e.target.closest('[data-add]')){if(Shop.add('pr',n,1,mix()))Shop.openCart();else Shop.toast('We don\u2019t have enough bottles for this mix right now. Try another one.')}});
Shop.on(ui);ui();
})();
