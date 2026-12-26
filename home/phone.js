/* Phone version of home-b: beer tabs, the bottom button that knows your cart, and one-tap colour preview */
(()=>{const {$,$$,calm,ph}=L,row=$('.row'),cd=$$('.cd',row),tb=$$('.tabs3 button'),ob=$('.obr');
/* tabs follow the swipe, and a tap slides to that beer */
const left=c=>c.offsetLeft-cd[0].offsetLeft;
const mark=()=>{let n=0;cd.forEach((c,i)=>{if(Math.abs(left(c)-row.scrollLeft)<Math.abs(left(cd[n])-row.scrollLeft))n=i});
 if(row.scrollLeft>0&&row.scrollLeft>=row.scrollWidth-row.clientWidth-4)n=cd.length-1;
 tb.forEach((b,i)=>b.setAttribute('aria-pressed',i===n))};
tb.forEach((b,i)=>b.onclick=()=>row.scrollTo({left:left(cd[i]),behavior:calm?'auto':'smooth'}));
row.addEventListener('scroll',()=>requestAnimationFrame(mark),{passive:true});mark();
/* a link like ?b=juicy opens on that beer */
const q0=['hazy','juicy','variety'].indexOf(new URLSearchParams(location.search).get('b'));if(q0>-1&&ph())requestAnimationFrame(()=>row.scrollTo({left:left(cd[q0])}));
/* bottom button */
const ui=()=>{const n=Shop.state.cart.reduce((a,l)=>a+l.pack*l.qty,0);ob.dataset.full=n?1:'';
 ob.innerHTML=n?`<span>View cart, ${n} bottles</span><b>${Shop.inr(Shop.totals().total)}</b>`:`<span>Order now</span><b>from ${Shop.inr(Shop.PRICES[4])}</b>`};
Shop.on(ui);ui();
ob.addEventListener('click',e=>{if(ob.dataset.full){e.preventDefault();e.stopPropagation();Shop.openCart()}});
const lb=$('.lbl'),fq=$('.fqq'),fn=$('.fnd'),sh=$('#shop');
L.onscroll(()=>{if(!ph())return;const y=innerHeight-40;ob.classList.toggle('show',sh.getBoundingClientRect().bottom<innerHeight*.62);ob.classList.toggle('lt',lb.classList.contains('dim')&&lb.getBoundingClientRect().top<y&&lb.getBoundingClientRect().bottom>y||fn&&fn.getBoundingClientRect().top<y&&fn.getBoundingClientRect().bottom>y||fq.getBoundingClientRect().top<y)});
/* "Shop the brews" in an empty cart stays on this page */
document.addEventListener('click',e=>{const a=e.target.closest('.cart-empty a');if(!a)return;e.preventDefault();
 setTimeout(()=>{const y=$('#shop').getBoundingClientRect().top+scrollY-(ph()?58:66);window.lenis?lenis.scrollTo(y):scrollTo(0,y)},60)});
/* preview dot */
const ps=$('.pals');if(ps)ps.addEventListener('click',e=>{if(!ph())return;const b=[...ps.children],i=b.indexOf(e.target.closest('button'));if(i>-1){e.stopPropagation();b[(i+1)%b.length].onclick()}},true);
})();
