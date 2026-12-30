/* Shop page: filters, the bottles in each picture, and the PR box (3, 6 or 12 bottles, any mix of the two beers) */
(()=>{const {$,$$}=L,it=$$('.it'),fb=$$('.zs-f button');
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
/* as many bottles in the picture as in the pack. Rows from back to front: height and bottom in % of the picture, then the middle of each bottle in % */
const Y={1:[[74,8,[50]]],3:[[65,8,[22,50,78]]],6:[[55,14,[17,43,69]],[59,6,[31,57,83]]],12:[[43,18,[11,32,53,74]],[46,11.5,[18,39,60,81]],[49,5,[25,46,67,88]]]};
$$('.it[data-buy]').forEach(c=>{const w=$('.it-w',c),m=$('.bot',w);let was=0;
 const put=()=>{const b=$('[data-n][aria-pressed=true]',c),n=b?+b.dataset.n:6;if(n===was)return;const first=!was;was=n;w.textContent='';let i=0;
  for(const [h,y,X] of Y[n])for(const x of X){const e=document.createElement('i'),g=m.cloneNode();if(i)g.alt='';e.style.cssText=`height:${h}%;bottom:${y}%;left:${x}%;--d:${first?0:i*22}ms`;e.append(g);w.append(e);i++}
  if(!first&&!L.calm){w.classList.remove('in');void w.offsetWidth;w.classList.add('in')}};
 put();new MutationObserver(put).observe($('.it-n',c),{subtree:true,attributes:true,attributeFilter:['aria-pressed']})});
})();
