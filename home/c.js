/* Sections 3 to 7 of home-b */
(()=>{const {$,$$,calm,G,ph,cl}=L;
/* 3. words roll past the bottle, which turns */
const rol=$('.rol'),stk=$('.stk'),mvr=$('.mvr');
L.turn($('.l-hazy canvas'),'hazy').then(d=>{const f=()=>{
 const q=rol.getBoundingClientRect(),m=ph(),H=m?stk.offsetHeight:innerHeight,lg=L.lag(); /* phone: the height that does not change when the address bar hides */
 /* while the label section is still pinned, this bottle waits in the middle of the screen, on top of the label's own bottle */
 if(!calm){const v=cl((stk.offsetHeight*.88-q.top-lg)/(H*.06));mvr.classList.toggle('fx',q.top>-H*.3);mvr.style.opacity=v}
 if(q.top>H||q.bottom<0)return;
 d(calm?0:(1-Math.cos(cl((stk.offsetHeight*.88-q.top-lg)/(H*1.48))*Math.PI*2))/2*(m?80:145))};
 L.soft(f)});
if(G&&!calm)$$('.r1 p').forEach(p=>{if(p.matches('.so'))G.fromTo(p,{x:(p.closest('.rv')?-1:1)*(ph()?14:90)},{x:0,ease:'none',scrollTrigger:{trigger:p,start:'top bottom',end:'center center',scrub:.5}})});
/* 4. build your box: it is always full, so there is never an error to fix. One more of one beer is one less of the other */
const bx=$('#box'),cr=$('.cr',bx),N={hazy:'Hazy Wit',juicy:'Juicy Lager'};let n=6,m={hazy:3,juicy:3},was=[];
const draw=()=>{const a=[...Array(m.hazy).fill('hazy'),...Array(m.juicy).fill('juicy')],back=n>6?6:n===6?3:0,o=[];
 /* deal the beers out so both show in each row */
 const mixd=[];let h=m.hazy,j=m.juicy;while(h||j){if(h*n>=(m.hazy||1)*(h+j)&&h||!j){mixd.push('hazy');h--}else{mixd.push('juicy');j--}}
 mixd.forEach((k,i)=>{const b=i<back,c=b?back:n-back,x=b?i:i-back;o.push({k,l:c===1?50:(b?20:16)+x*((b?60:68)/(c-1)),b:b?46:36,z:b?1:2})});
 cr.innerHTML=o.map((q,i)=>`<img src="img/bottle-${q.k}.webp" alt="" class="${was[i]===q.k?'':'nw'}" style="left:${q.l}%;bottom:${q.b}cqw;z-index:${q.z}">`).join('');was=o.map(q=>q.k)};
const ui=()=>{$$('[data-z]',bx).forEach(b=>{const z=+b.dataset.z;b.innerHTML=`<span>${z} bottles</span><span>${Shop.inr(Shop.PRICES[z])}</span>`;b.setAttribute('aria-pressed',z===n)});
 $$('[data-q]',bx).forEach(q=>q.textContent=m[q.dataset.q]);$$('[data-d]',bx).forEach(b=>b.disabled=+b.dataset.d>0?m[b.dataset.b]>=n:m[b.dataset.b]<=0);
 $$('[data-m]',bx).forEach(b=>{b.setAttribute('aria-pressed',b.dataset.m==='half'?m.hazy===m.juicy:m[b.dataset.m]===n);if(b.dataset.m==='half')b.hidden=n%2>0});
 const ok=Shop.canAdd('box',n,undefined,{...m})>0,t=['hazy','juicy'].filter(k=>m[k]).map(k=>m[k]+' '+N[k]).join(' and ');
 const bk=Shop.BAG_ON&&Shop.state.bag,cost=Shop.PRICES[n],pay=bk?cost-Math.round(cost*Shop.BAG/100):cost,sx=$('.pr s',bx);sx.hidden=!bk;sx.textContent=Shop.inr(cost);
 $('.sum',bx).textContent=ok?t+(bk?'. '+Shop.BAG+'% off for your returned bag.':'. Free delivery, only in Pune.'):'We don\u2019t have enough bottles for this mix right now. Try another one.';$('.ab2 b',bx).textContent=Shop.inr(pay);$('.ab2',bx).disabled=!ok};
const upd=()=>{draw();ui()};
bx.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.z){const r=m.hazy/n;n=+d.z;m.hazy=Math.round(r*n);m.juicy=n-m.hazy;was=[];upd()}
 else if(d.d){const o=d.b==='hazy'?'juicy':'hazy';m[d.b]=Math.max(0,Math.min(n,m[d.b]+ +d.d));m[o]=n-m[d.b];upd()}
 else if(d.m){m.hazy=d.m==='half'?Math.ceil(n/2):d.m==='hazy'?n:0;m.juicy=n-m.hazy;upd()}
 else if(b.matches('.ab2')){if(Shop.add('box',n,1,{...m}))Shop.openCart();else Shop.toast('That\u2019s all we have of this mix right now.')}});
Shop.on(ui);upd();window.boxSize=z=>{n=z;m={hazy:Math.ceil(z/2),juicy:Math.floor(z/2)};was=[];upd()};
/* the phone order bar steps aside where the section has its own button */
const ob=$('.obr'),vis=new Set,io=new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting?vis.add(x.target):vis.delete(x.target));ob.classList.toggle('hid',vis.size>0)},{rootMargin:'-35% 0px -20%'});
$$('#box').forEach(x=>io.observe(x));
})();
