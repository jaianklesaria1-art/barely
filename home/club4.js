/* club-q1.html: one bottle from top to bottom. It moves between the [data-b] places, opens into 6 or 12, then the cap pops and the page goes inside it */
(()=>{const {$,$$,calm}=L,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>t*t*(3-2*t),mx=$('.q1'),bt=$('.mx-bt'),bs=$('.q-o'),fan=$('.q-f');
document.body.classList.add(calm?'mx-calm':'mx-on');
const S=$$('button',fan),q=$$('[data-q]',bs),r=$('.cx-l input',bs),form=$('.cj-f');let n=6,B=Array.from({length:12},(_,i)=>i%6<3?'hazy':'juicy');
const ui=()=>{q.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.q===n));const j=B.slice(0,n).filter(x=>x==='juicy').length,h=n-j,sp=innerWidth>760?(n===6?74:112):(n===6?56:66);
 S.forEach((s,i)=>{s.dataset.b=i<n?B[i]:'';s.style.setProperty('--an',(-sp/2+sp*Math.min(i,n-1)/(n-1)).toFixed(2)+'deg');s.setAttribute('aria-label',`Bottle ${i+1}, ${B[i]==='hazy'?'Hazy Wit':'Juicy Lager'}. Swap it`)});r.max=n;r.value=j;
 const t=[h&&h+' Hazy Wit',j&&j+' Juicy Lager'].filter(Boolean).join(', ');$('.mx-x',bs).textContent=t;r.setAttribute('aria-valuetext',t);form.plan.value=n===6?'Single':'Double';$('[data-kn]').textContent=n;$('[data-kx]').textContent=t};
$$('[data-q] span',bs).forEach((e,i)=>e.textContent=Shop.inr(Shop.PRICES[[6,12][i]]));
q.forEach(b=>b.onclick=()=>{const z=+b.dataset.q;if(z===n)return;if(z===12)B=Array.from({length:12},(_,i)=>B[i>>1]);else B=B.filter((_,i)=>!(i%2)).concat(B.slice(6));n=z;ui()});
r.oninput=()=>{const h=n-r.value;for(let i=0;i<n;i++)B[i]=i<h?'hazy':'juicy';ui()};
S.forEach((s,i)=>s.onclick=()=>{B[i]=B[i]==='hazy'?'juicy':'hazy';ui()});
$$('[name=plan]',form).forEach(x=>x.addEventListener('change',()=>$(`[data-q="${x.value==='Single'?6:12}"]`,bs).click()));
addEventListener('resize',ui);ui();
new MutationObserver(()=>{if($('.cj-i',form).hidden){const k=$('.mx-k');k.classList.add('torn');setTimeout(()=>{const y=k.getBoundingClientRect().top-110;if(y<0)window.lenis?lenis.scrollTo(scrollY+y):scrollBy(0,y)},60)}}).observe($('.cj-i',form),{attributes:true,attributeFilter:['hidden']});
if(calm)return;
/* links to a pinned part should land where it is already open */
document.addEventListener('click',e=>{if(e.target.closest('a[href="#choose"]')){e.preventDefault();e.stopPropagation();const y=bs.getBoundingClientRect().top+scrollY+(bs.offsetHeight-innerHeight)*.5;window.lenis?lenis.scrollTo(y,{duration:1.6}):scrollTo(0,y)}},true);
const A=$$('.mx-at',mx).map(e=>({e,s:e.closest('section')})),cv=$$('canvas',bt),cap=$('.mx-cp',bt),T=[],C=$$('.mx-cg article'),sh=$('.q-h'),sc=$('.mx-c'),sb=$('.q-b'),st=$$('.q-s'),card=$('.q-k'),am=$('.q-a'),ph=$$('.q-p img'),qt=$('.q-t'),qe=$('.q-e'),gl=$('.q-bg b');
const pin=e=>{const b=e.getBoundingClientRect();return cl(-b.top/Math.max(1,b.height-innerHeight))},set=(e,k,v)=>e.style.setProperty(k,v.toFixed(4)),box=e=>{const b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2,e.offsetHeight]};
const draw=()=>{const H=innerHeight,W=innerWidth,hp=pin(sh),op=pin(bs),bp=pin(sb);
 /* lines on both sides of the bottle */
 [[-1,-.9,.18,.27],[.3,.4,.55,.64],[.67,.77,2,3]].forEach(([a,b,c,d],i)=>{const x=ez(cl((hp-a)/(b-a))),y=ez(cl((hp-c)/(d-c)));set(st[i],'--o',x*(1-y));set(st[i],'--v',1-x-y);st[i].style.visibility=x*(1-y)<.01?'hidden':''});
 /* the fan: opens, waits, closes */
 const f=ez(cl(op/.32))*(1-ez(cl((op-.8)/.2)));set(fan,'--f',f);set(card,'--c',ez(cl((op-.01)/.24)));S.forEach(s=>s.style.visibility=f>.004?'visible':'hidden');
 /* cards */
 const c=sc.getBoundingClientRect();if(c.top<H&&c.bottom>0){const p=cl((H*.3-c.top)/(c.height-H*1.25));C.forEach((e,i)=>set(e,'--k',ez(cl((p-[0,.2,.3,.1,.25,.15][i])/.55))))}
 /* the bottle */
 let i=0;while(i<A.length-1&&A[i+1].s.getBoundingClientRect().top<=0)i++;const x=A[i],y=A[Math.min(A.length-1,i+1)],nt=y.s.getBoundingClientRect().top,u=y===x?0:ez(cl((H-nt)/H)),p=box(x.e),v=box(y.e),m=(a,b)=>a+(b-a)*u,tn=Math.sin(Math.PI*u),last=x.s===sb;
 let X=m(p[0],v[0]),Y=m(p[1],v[1]),Z=m(p[2],v[2]);const ro=tn*(i%2?-15:15);
 /* inside: cap off, zoom to the mouth of the bottle, amber fills the screen, photos come out */
 const pop=last?ez(cl((bp-.1)/.16)):0,z=last?Math.pow(cl((bp-.26)/.24),2):0,go=last?cl((bp-.36)/.2):0,out=last?cl((bp-.46)/.4):0;
 if(z){const k=1+z*9;Z*=k;Y=(Y-p[2]/2)*(1-cl(z*3))+H/2*cl(z*3)+Z/2+go*go*H*.8}bt.style.opacity=1-cl((go-.55)/.4);
 set(am,'--r',ez(go));set(am,'--o',1-ez(cl((bp-.62)/.2)));am.style.visibility=go?'visible':'hidden';
 set(qt,'--o',cl((H*.25-sb.getBoundingClientRect().top)/(H*.25))*(1-cl((bp-.2)/.1)));
 ph.forEach((e,j)=>{const w=W>760,an=(j/ph.length)*Math.PI*2+.4,o=ez(cl((out-j%4*.05)/.8)),R=o*1;e.style.opacity=cl(out*5-j%4*.25);const px=w?Math.cos(an)*.4:(j%3-1)*.33,py=w?Math.sin(an)*.36:(j<3?-1:1)*(j%3===1?.35:.3);if(!w&&j>5)e.style.opacity=0;e.style.transform=`translate(${(px*R*W).toFixed(1)}px,${(py*R*H).toFixed(1)}px) rotate(${((j%2?9:-8)*R+(1-R)*50).toFixed(1)}deg) scale(${(.08+R*.92).toFixed(3)})`});
 const eo=last?ez(cl((bp-.7)/.16)):0;set(qe,'--o',eo);qe.style.visibility=eo>.02?'visible':'hidden';
 const hide=(x.s===bs&&u<.004&&f>.004)||(last&&(go>=1||sb.getBoundingClientRect().bottom<H*.5));bt.style.visibility=hide?'hidden':'visible';
 bt.style.transform=`translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0) rotate(${ro.toFixed(2)}deg) scale(${(Z/640).toFixed(4)})`;
 gl.style.transform=`translate(${(last&&eo?0:X-W/2).toFixed(0)}px,${(cl(Y/H)*H-H/2).toFixed(0)}px) scale(${(.75+Math.min(1,Z/H)*.45).toFixed(3)})`;
 const own=x.s===sh?(1-Math.cos(hp*Math.PI*4))/2*138:0;T.forEach(g=>g(Math.min(138,tn*138+own*(1-u))));
 cv[1].style.opacity=0;bt.classList.toggle('op',pop>.002);if(pop)cap.style.transform=`translate(${(pop*170).toFixed(1)}px,${(-Math.sin(pop*2.5)*170+pop*pop*50).toFixed(1)}px) rotate(${(pop*430).toFixed(0)}deg)`;cap.style.opacity=pop?1-cl((pop-.8)/.2):0};
let k=0;const go=()=>{if(!k)k=requestAnimationFrame(()=>{k=0;draw()})};addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('load',go);draw();
L.turn(cv[0],'hazy').then(f=>{T.push(f);draw()});
})();
