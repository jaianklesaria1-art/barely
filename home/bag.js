/* Build your bag: always full, so there is never an error to fix. One more of one beer is one less of the other */
(()=>{const {$,$$,calm,ph}=L,bx=$('#box'),cr=$('.bgc',bx),N={hazy:'Hazy Wit',juicy:'Juicy Lager'};let n=6,m={hazy:3,juicy:3},was=[];
const draw=()=>{const back=n>6?6:n===6?3:0,mixd=[],o=[];let h=m.hazy,j=m.juicy; /* deal the beers out so both show in each row */
 while(h||j){if(h&&h*n>=m.hazy*(h+j)||!j){mixd.push('hazy');h--}else{mixd.push('juicy');j--}}
 mixd.forEach((k,i)=>{const b=i<back,c=b?back:n-back,x=b?i:i-back;o.push({k,l:(b?20:17)+x*((b?60:66)/(c-1)),b:b?42:33,z:b?1:2})});
 cr.innerHTML=o.map((q,i)=>`<img src="img/bottle-${q.k}.webp" alt="" class="${was[i]===q.k?'':'nw'}" style="left:${q.l}%;bottom:${q.b}cqw;z-index:${q.z}">`).join('');was=mixd};
const ui=()=>{$$('[data-z]',bx).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.z===n));
 $$('[data-q]',bx).forEach(q=>q.textContent=m[q.dataset.q]);
 $$('[data-d]',bx).forEach(b=>b.disabled=+b.dataset.d>0?m[b.dataset.b]>=n:m[b.dataset.b]<=0);
 $('[data-price]',bx).textContent=Shop.inr(Shop.PRICES[n]);$('[data-per]',bx).textContent=Shop.inr(Shop.PRICES[n]/n);
 const ok=Shop.canAdd('box',n,undefined,{...m})>0,s=$('.bg-m',bx);s.classList.toggle('no',!ok);
 s.textContent=ok?['hazy','juicy'].filter(k=>m[k]).map(k=>m[k]+' '+N[k]).join(' and '):'We don\u2019t have enough bottles for this mix right now. Try another one.';$('.ab2',bx).disabled=!ok};
const upd=()=>{draw();ui()};
bx.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.z){const r=m.hazy/n;n=+d.z;m.hazy=Math.round(r*n);m.juicy=n-m.hazy;was=[];upd()}
 else if(d.d){const o=d.b==='hazy'?'juicy':'hazy';m[d.b]=Math.max(0,Math.min(n,m[d.b]+ +d.d));m[o]=n-m[d.b];upd()}
 else if(b.matches('.ab2')){if(Shop.add('box',n,1,{...m}))Shop.openCart();else Shop.toast('That\u2019s all we have of this mix right now.')}});
Shop.on(ui);upd();
/* on the home page the bag is the last panel: go to the beers, and on phones slide to it */
const row=$('.pns');if(!row)return;
const go=now=>{const y=$(ph()?'#shop':'.pns').getBoundingClientRect().top+scrollY-(ph()?58:84);window.lenis?lenis.scrollTo(y,{immediate:now}):scrollTo(0,y);if(ph())row.scrollTo({left:row.scrollWidth,behavior:now||calm?'auto':'smooth'})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#box"]');if(!a)return;e.preventDefault();e.stopPropagation();const d=a.closest('dialog');if(d&&d.open)d.close();setTimeout(go,60)},true);
if(location.hash==='#box')addEventListener('load',()=>setTimeout(()=>go(true),120));
})();
