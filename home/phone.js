/* Phone version of home-b: beer tabs, the bottom button that knows your cart, and one-tap colour preview */
(()=>{const {$,$$,calm,ph}=L,row=$('.pns'),cd=$$('.pn',row),tb=$$('.tabs3 button'),ob=$('.obr');
/* tabs follow the swipe, and a tap slides to that beer */
const left=c=>c.offsetLeft-cd[0].offsetLeft;
const mark=()=>{let n=0;cd.forEach((c,i)=>{if(Math.abs(left(c)-row.scrollLeft)<Math.abs(left(cd[n])-row.scrollLeft))n=i});
 if(row.scrollLeft>0&&row.scrollLeft>=row.scrollWidth-row.clientWidth-4)n=cd.length-1;
 tb.forEach((b,i)=>b.setAttribute('aria-pressed',i===n))};
tb.forEach((b,i)=>b.onclick=()=>row.scrollTo({left:left(cd[i]),behavior:calm?'auto':'smooth'}));
row.addEventListener('scroll',()=>requestAnimationFrame(mark),{passive:true});mark();
/* a link like ?b=juicy opens on that beer */
const q0=['hazy','juicy','box'].indexOf(new URLSearchParams(location.search).get('b'));if(cd[q0]&&ph())requestAnimationFrame(()=>row.scrollTo({left:left(cd[q0])}));
/* bottom button */
const ui=()=>{const n=Shop.state.cart.reduce((a,l)=>a+l.pack*l.qty,0);ob.dataset.full=n?1:'';
 ob.innerHTML=n?`<span>View cart, ${n} bottle${n>1?'s':''}</span><b>${Shop.inr(Shop.totals().total)}</b>`:`<span>Order now</span><b>from ${Shop.inr(Shop.PRICES[1])}</b>`};
Shop.on(ui);ui();
ob.addEventListener('click',e=>{if(ob.dataset.full){e.preventDefault();e.stopPropagation();Shop.openCart()}});
const lb=$('.lbl'),fq=$('.fqq'),sh=$('#shop'),dk=$$('.sy'),fb=$$('.fm,.bw'),over=(e,y)=>{const r=e.getBoundingClientRect();return r.top<y&&r.bottom>y};
L.onscroll(()=>{if(!ph())return;const y=innerHeight-40;ob.classList.toggle('show',sh.getBoundingClientRect().bottom<innerHeight*.62&&!fb.some(e=>over(e,y)));ob.classList.toggle('lt',[lb,document.querySelector('.rol')].some(e=>e&&e.getBoundingClientRect().top<y&&e.getBoundingClientRect().bottom>y)||fq.getBoundingClientRect().top<y||dk.some(e=>over(e,y)))});
/* "Shop the brews" in an empty cart stays on this page */
document.addEventListener('click',e=>{const a=e.target.closest('.cart-empty a');if(!a)return;e.preventDefault();
 setTimeout(()=>{const y=$('#shop').getBoundingClientRect().top+scrollY-(ph()?58:66);window.lenis?lenis.scrollTo(y):scrollTo(0,y)},60)});
})();
