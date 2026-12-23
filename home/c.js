/* Sections 3 to 7 of home-b */
(()=>{const {$,$$,calm,G,ph,cl}=L;
/* 3. words roll past the bottle, which turns */
const rol=$('.rol'),stk=$('.stk'),mvr=$('.mvr'),fdn=$('.fdn'),fcs=$('.fcs'),gal=$('.gal'),ggp=$('.ggp'),grw=$$('.grw');
let spin=0,turns=0;
Promise.all(['hazy'].map(k=>L.turn($(`.l-${k} canvas`),k))).then(d=>{const f=()=>{
 const q=rol.getBoundingClientRect(),W=innerWidth,m=ph(),H=m?stk.offsetHeight:innerHeight,lg=L.lag(); /* phone: the height that does not change when the address bar hides */
 /* while the label section is still pinned, this bottle waits in the middle of the screen, on top of the label's own bottle */
 if(!calm){const v=cl((stk.offsetHeight*.88-q.top-lg)/(H*.06));mvr.classList.toggle('fx',q.top>-H*.3);mvr.style.opacity=v}
 if(q.top>H||q.bottom<0)return;
 const t=L.ez(cl((H*(m?1.04:.98)-fdn.getBoundingClientRect().top-lg)/(H*(m?.8:.6)))),len=$('.lb').offsetHeight;
 const a=calm?0:(1-Math.cos(cl((stk.offsetHeight*.88-q.top-lg)/(H*1.48))*Math.PI*2))/2*(m?80:145)*(1-t);
 /* laptop: the bottle stands up between the photos. Phone: it moves to the top, half of it showing */
 /* s: the gallery is coming up, so the bottle tips over again and rolls along the gap between the photos */
 const gt=gal.getBoundingClientRect().top,s=L.ez(cl((H*.95-gt-lg)/(H*.8))),kr=stk.getBoundingClientRect(),pr=ggp.getBoundingClientRect(),gy=pr.top+pr.height/2-kr.top-kr.height/2,S1=Math.min(H*.7,W*.48)/len,S2=Math.min(W*(m?.72:.48)/len,ggp.offsetHeight*.8/(len*.263)),r=calm?.5:cl((H-gt-lg)/(H*1.05));
 const mix=(u,v,k)=>u+(v-u)*k,a2=a+(calm?0:(1-Math.cos(spin*Math.PI/180))/2*139*t),gx=(calm?0:(.5-r)*W*.25)*s;
 if(m){let X=(W*.94-W/2-len/2)*t,Y=(72+Math.min(W*.32,H*.17)/2-H/2)*t,c0=1,rt=0;const fo=window.FOOD; /* FOOD: the food design can give the bottle its own place, size and direction */
  if(fo){const q=fo.slot.getBoundingClientRect();X=(q.left+q.width/2-W/2)*t;Y=(q.top+q.height/2-kr.top-kr.height/2)*t;c0=mix(1,fo.len/len,t);const k=t*(1-s);if(k>.999)turns=Math.round(fo.rot/360)*360;rt=(fo.rot-turns)*k}
  mvr.style.transform=`translate(${(mix(X,0,s)+gx).toFixed(1)}px,${mix(Y,gy,s).toFixed(1)}px) rotate(${rt.toFixed(2)}deg) scale(${mix(c0,S2,s).toFixed(4)})`}
 else if(s>0)mvr.style.transform=`translate(${gx.toFixed(1)}px,${mix(33,gy,s).toFixed(1)}px) rotate(${(-90-90*s).toFixed(2)}deg) scale(${mix(S1,S2,s).toFixed(4)})`;
 else mvr.style.transform=`translate(0,${(33*t).toFixed(1)}px) rotate(${(-90*t).toFixed(2)}deg) scale(${(1+(Math.min(H*.7,W*.48)/len-1)*t).toFixed(4)})`;
 d[0](a2)};
 L.soft(f);
 if(calm)return;
 /* beside the food and in the gallery the bottle never stands still: it keeps rolling between front and back, and scrolling or swiping rolls it faster */
 let on=false,l=0,x0=fcs.scrollLeft,y0=scrollY;const go=n=>{if(!on)return;if(fdn.getBoundingClientRect().top<innerHeight*.36){spin=(spin+Math.min(50,n-(l||n))*(ph()?.036:.05)+(ph()?Math.min(.9,Math.abs(scrollY-y0)*.02):Math.min(12,Math.abs(scrollY-y0)*.12)))%360;f()}y0=scrollY;l=n;requestAnimationFrame(go)};
 fcs.addEventListener('scroll',()=>{const x=fcs.scrollLeft;spin=(spin+Math.abs(x-x0)*.3)%360;x0=x},{passive:true});
 const io2=new IntersectionObserver(()=>{const w=[fdn,gal].some(q=>{const r=q.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0});if(w!==on){on=w;l=0;if(on)requestAnimationFrame(go)}});io2.observe(fdn);io2.observe(gal)});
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
 $$('[data-m]',bx).forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==='half'?m.hazy===m.juicy:m[b.dataset.m]===n));
 const ok=Shop.canAdd('box',n,undefined,{...m})>0,t=['hazy','juicy'].filter(k=>m[k]).map(k=>m[k]+' '+N[k]).join(' and ');
 const bk=Shop.state.bag,cost=Shop.PRICES[n],pay=bk?cost-Math.round(cost*Shop.BAG/100):cost,sx=$('.pr s',bx);sx.hidden=!bk;sx.textContent=Shop.inr(cost);
 $('.sum',bx).textContent=ok?t+(bk?'. '+Shop.BAG+'% off for your returned bag.':'. Free delivery, only in Pune.'):'We don\u2019t have enough bottles for this mix right now. Try another one.';$('.ab2 b',bx).textContent=Shop.inr(pay);$('.ab2',bx).disabled=!ok};
const upd=()=>{draw();ui()};
bx.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.z){const r=m.hazy/n;n=+d.z;m.hazy=Math.round(r*n);m.juicy=n-m.hazy;was=[];upd()}
 else if(d.d){const o=d.b==='hazy'?'juicy':'hazy';m[d.b]=Math.max(0,Math.min(n,m[d.b]+ +d.d));m[o]=n-m[d.b];upd()}
 else if(d.m){m.hazy=d.m==='half'?n/2:d.m==='hazy'?n:0;m.juicy=n-m.hazy;upd()}
 else if(b.matches('.ab2')){if(Shop.add('box',n,1,{...m}))Shop.openCart();else Shop.toast('That\u2019s all we have of this mix right now.')}});
Shop.on(ui);upd();window.boxSize=z=>{n=z;m={hazy:z/2,juicy:z/2};was=[];upd()};
/* the two bottles rise once, when the comparison comes into view */
const vs=$('.vs');if(!calm){vs.classList.add('pre');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){vs.classList.remove('pre');o.disconnect()}},{threshold:.35}).observe(vs)}
/* gallery photos drift all the time, in opposite directions, and only while they are on screen */
let gx0=0,gl=0,gon=false,gw=[];
const gm=()=>gw=grw.map(g=>(g.scrollWidth+(parseFloat(getComputedStyle(g).columnGap)||0))/2);
const gp=()=>grw.forEach((g,i)=>{const x=(gx0*(i?.8:1))%gw[i];g.style.transform=`translate3d(${(i?x-gw[i]:-x).toFixed(2)}px,0,0)`});
const gt0=n=>{if(!gon||calm)return;gx0+=Math.min(50,n-(gl||n))*(ph()?.038:.055);gl=n;gp();requestAnimationFrame(gt0)};
const gs=()=>{gl=0;requestAnimationFrame(gt0)};
new ResizeObserver(()=>{gm();gp()}).observe(grw[0]);gm();gp();
new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v)$$('img',gal).forEach(i=>i.loading='eager');if(v!==gon){gon=v;if(v)gs()}},{rootMargin:'200px'}).observe(gal);
/* the phone order bar steps aside where the section has its own button */
const ob=$('.obr'),vis=new Set,io=new IntersectionObserver(e=>{e.forEach(x=>x.isIntersecting?vis.add(x.target):vis.delete(x.target));ob.classList.toggle('hid',vis.size>0)},{rootMargin:'-35% 0px -20%'});
$$('#box').forEach(x=>io.observe(x));
/* 7. bag return: same switch as in the cart */
const bg=$('.ab4'),bu=()=>{bg.textContent=Shop.state.bag?'Done, discount is on':'I have one to return';bg.setAttribute('aria-pressed',!!Shop.state.bag)};bg.onclick=()=>{Shop.state.bag=!Shop.state.bag;Shop.save()};Shop.on(bu);bu();
})();
