/* Animated club pages (club-p3.html, club-p1.html). Everything here follows the scroll; only the bottle ring turns by itself, and it stops while you point at it */
(()=>{const {$,$$,calm}=L,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>t<.5?2*t*t:1-2*(1-t)*(1-t),wide=()=>innerWidth>760;
document.body.classList.add('cx-on');if(calm)document.body.classList.add('cx-calm');
/* words that light up one by one */
$$('[data-w]').forEach(h=>{const t=h.textContent;h.setAttribute('aria-label',t);h.innerHTML=t.split(' ').map(w=>`<span aria-hidden="true">${w}</span>`).join(' ')});
const Y=$$('[data-y]').map(e=>[e,e.closest('section'),+e.dataset.y]),X=$$('[data-x]').map(e=>[e,e.firstElementChild,+e.dataset.x]),W=$$('[data-w]').map(e=>[e,$$('span',e),e.closest('.sp-s')]),
 P=$$('.sp-s,.da-c,.sp-m'),C=$$('.sp-g [data-c]').map(e=>[e.firstElementChild,+e.dataset.c]),mi=$$('.sp-mi img'),ml=$$('.sp-mt li'),da=$$('.da-c li');let mj=-1;
const pin=e=>{const r=e.getBoundingClientRect(),d=r.height-innerHeight;return d>40?cl(-r.top/d):cl((innerHeight*.8-r.top)/(innerHeight*.6))};
const draw=()=>{const h=innerHeight;
 for(const [e,s,v] of Y){const r=s.getBoundingClientRect();if(r.bottom<-200||r.top>h+200)continue;e.style.transform=`translate3d(0,${(((r.top+r.height/2-h/2)/(h+r.height))*v*(wide()?1:.4)).toFixed(1)}px,0)`}
 for(const [e,t,d] of X){const r=e.getBoundingClientRect();if(r.bottom<-100||r.top>h+100)continue;const p=cl((h-r.top)/(h+r.height)),m=t.scrollWidth-innerWidth;t.style.transform=`translate3d(${(-(d>0?p:1-p)*m*.8-m*.1).toFixed(1)}px,0,0)`}
 for(const [e,s,b] of W){const r=e.getBoundingClientRect(),p=b&&wide()?cl((pin(b)-.3)/.45):cl((h*.88-r.top)/(h*.5));s.forEach((x,i)=>x.style.opacity=cl(p*s.length*1.15-i,.16,1))}
 for(const e of P)e.style.setProperty('--p',pin(e).toFixed(4));
 $$('.sp-s').forEach(e=>{const p=pin(e);e.style.setProperty('--a',ez(cl(p/.34)).toFixed(4));e.style.setProperty('--b',cl((p-.5)/.2).toFixed(3))});
 da.forEach((e,i)=>e.style.setProperty('--c',cl((pin(e.closest('.da-c'))-.08-i*.24)/.24).toFixed(3)));
 for(const [e,d] of C)e.style.transform=`translate3d(0,${d>0?-scrollY*.38-40:scrollY*.38-e.scrollHeight/2+40}px,0)`;
 if(ml.length){const j=wide()?Math.min(ml.length-1,Math.floor(pin($('.sp-m'))*ml.length)):-2;if(j!==mj){mj=j;ml.forEach((e,i)=>e.classList.toggle('on',j<0||i===j));mi.forEach((e,i)=>e.classList.toggle('on',i===Math.max(0,j)))}}};
if(calm){W.forEach(w=>w[1].forEach(x=>x.style.opacity=1));ml.forEach(e=>e.classList.add('on'));mi[0]?.classList.add('on')}
else{let k=0;const q=()=>{if(!k)k=requestAnimationFrame(()=>{k=0;draw()})};addEventListener('scroll',q,{passive:true});addEventListener('resize',q);addEventListener('load',q);draw()}

/* the bottle ring */
if(!$('.cx-o'))return;
const o=$('.cx-o'),R=$('.cx-r',o),S=$$('button',R),q=$$('[data-q]',o),r=$('.cx-l input',o),form=$('.cj-f');let n=6,B=Array.from({length:12},(_,i)=>i%6<3?'hazy':'juicy'),a=0,sp=1,tg=1,vis=0,was=0;const A=S.map(()=>0);
const place=()=>{const w=R.clientWidth,h=R.clientHeight,bh=S[0].offsetHeight,rx=Math.min(w/2-bh*.3,620),ry=h/2-bh/2-6;S.forEach((s,i)=>{const t=(i<n?i:n-1)/n*Math.PI*2-Math.PI/2+a;s.style.transform=`translate(-50%,-50%) translate(${(Math.cos(t)*rx).toFixed(1)}px,${(Math.sin(t)*ry).toFixed(1)}px) rotate(${(Math.cos(t)*9).toFixed(1)}deg)`})};
const ui=()=>{q.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.q===n));const j=B.slice(0,n).filter(x=>x==='juicy').length,h=n-j;S.forEach((s,i)=>s.dataset.b=i<n?B[i]:'');r.max=n;r.value=j;
 const t=[h&&h+' Hazy Wit',j&&j+' Juicy Lager'].filter(Boolean).join(', ');$('.cx-x',o).textContent=t;r.setAttribute('aria-valuetext',t);$('.cx-c b',o).textContent=Shop.inr(Shop.PRICES[n]);form.plan.value=n===6?'Single':'Double';place()};
q.forEach(b=>b.onclick=()=>{const z=+b.dataset.q;if(z===n)return;if(z===12)for(let i=6;i<12;i++)B[i]=B[i-6];n=z;ui()});
r.oninput=()=>{const h=n-r.value;for(let i=0;i<n;i++)B[i]=i<h?'hazy':'juicy';ui()};
S.forEach((s,i)=>s.onclick=()=>{B[i]=B[i]==='hazy'?'juicy':'hazy';ui()});
$$('[name=plan]',form).forEach(x=>x.addEventListener('change',()=>$(`[data-q="${x.value==='Single'?6:12}"]`,o).click()));
o.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&(tg=0));o.addEventListener('pointerleave',()=>tg=1);o.addEventListener('focusin',()=>tg=0);o.addEventListener('focusout',()=>tg=1);
const spin=t=>{if(!vis)return;const d=Math.min(50,t-was||16);was=t;sp+=(tg-sp)*.06;a+=d*.00016*sp;place();requestAnimationFrame(spin)};
new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v)o.classList.add('in');if(v&&!vis&&!calm){vis=1;was=0;requestAnimationFrame(spin)}else if(!v)vis=0},{threshold:.15}).observe(o);
addEventListener('resize',place);ui();
})();
