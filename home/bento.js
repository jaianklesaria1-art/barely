/* Build your bag (bento): always full, so one more of one beer is one less of the other */
(()=>{const {$,$$}=L,bx=$('#box'),cr=$('.bgc',bx),N={hazy:'Hazy Wit',juicy:'Juicy Lager'},R=['mix','hazy','juicy'];let n=6,m={hazy:3,juicy:3},was=[];
const mix=k=>k==='mix'?{hazy:Math.ceil(n/2),juicy:Math.floor(n/2)}:{hazy:k==='hazy'?n:0,juicy:k==='juicy'?n:0};
const draw=()=>{const back=n>6?6:n===6?3:0,o=[];let h=m.hazy,j=m.juicy; /* deal the beers out so both show in each row */
 while(h||j){if(h&&h*n>=m.hazy*(h+j)||!j){o.push('hazy');h--}else{o.push('juicy');j--}}
 cr.innerHTML=o.map((k,i)=>{const b=i<back,c=b?back:n-back,x=b?i:i-back;return`<img src="img/bottle-${k}.webp" alt="" class="${was[i]===k?'':'nw'}" style="left:${(b?20:17)+x*((b?60:66)/(c-1))}%;bottom:${b?42:33}cqw;z-index:${b?1:2}">`}).join('');was=o};
const ui=()=>{$$('[data-z]',bx).forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.z===n);$('b',b).textContent=Shop.inr(Shop.PRICES[b.dataset.z])});
 $$('[data-q]',bx).forEach(q=>q.textContent=m[q.dataset.q]);$$('[data-d]',bx).forEach(b=>b.disabled=+b.dataset.d>0?m[b.dataset.b]>=n:m[b.dataset.b]<=0);
 $$('[data-m]',bx).forEach(b=>b.setAttribute('aria-pressed',mix(b.dataset.m).hazy===m.hazy));
 const ok=Shop.canAdd('box',n,undefined,{...m})>0,a=$('.bnt-add',bx);a.disabled=!ok;
 const bk=!!Shop.state.bag,cost=Shop.PRICES[n],s=$('s',a),r=$('[data-ret]',bx);s.hidden=!bk;s.textContent=Shop.inr(cost);$('b',a).textContent=Shop.inr(bk?cost-Math.round(cost*Shop.BAG/100):cost);r.setAttribute('aria-pressed',bk);r.textContent=bk?'Done, '+Shop.BAG+'% off is on':'I have a bag to return';
 $('.bnt-a p',bx).textContent=ok?['hazy','juicy'].filter(k=>m[k]).map(k=>m[k]+' '+N[k]).join(' and ')+(bk?'. '+Shop.BAG+'% off for your returned bag.':'. Free delivery, only in Pune.'):'We don\u2019t have enough bottles for this mix right now. Try another one.'};
const upd=()=>{draw();ui()};
bx.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.z){const same=R.find(k=>mix(k).hazy===m.hazy),r=m.hazy/n;n=+d.z;m=same?mix(same):{hazy:Math.round(r*n)};m.juicy=n-m.hazy;was=[];upd()}
 else if(d.d){const o=d.b==='hazy'?'juicy':'hazy';m[d.b]=Math.max(0,Math.min(n,m[d.b]+ +d.d));m[o]=n-m[d.b];upd()}
 else if('ret'in d){Shop.state.bag=!Shop.state.bag;Shop.save()}
 else if(d.m){m=mix(d.m);upd()}
 else if(b.matches('.bnt-add')){if(Shop.add('box',n,1,{...m}))Shop.openCart();else Shop.toast('That\u2019s all we have of this mix right now.')}});
Shop.on(ui);upd();
const go=now=>{const y=bx.getBoundingClientRect().top+scrollY-(L.ph()?58:60);window.lenis?lenis.scrollTo(y,{immediate:now}):scrollTo(0,y)};
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#box"]');if(!a)return;e.preventDefault();e.stopPropagation();const d=a.closest('dialog');if(d&&d.open)d.close();setTimeout(go,60)},true);
if(location.hash==='#box'||new URLSearchParams(location.search).get('b')==='box')addEventListener('load',()=>setTimeout(()=>go(true),120));
/* the phone order bar steps aside here: this section has its own button */
const ob=$('.obr');if(ob)new IntersectionObserver(([e])=>ob.classList.toggle('hid',e.isIntersecting),{rootMargin:'-35% 0px -20%'}).observe(bx);
})();
