/* How we brew: everything follows the scroll, softened a little */
(()=>{const {$,$$,calm,ph,cl,ez}=L,el=$('.bw');if(!el)return;
const mix=(a,b,t)=>a+(b-a)*t,seg=(p,a,b)=>cl((p-a)/(b-a)),out=x=>1-(1-x)**3;let sd=11;const R=()=>(sd=sd*16807%2147483647)/2147483647;
const b=$('.bw-b'),cap=$('.cap',b),tr=$('.bw-t'),c=$('canvas',el),x=c.getContext('2d'),li=[...tr.children],N=$$('.bw-n span'),nav=$('.bw-n'),h1=$('h2 span',el),h2=$('h2 em',el),box=$('.bw-i');
/* what flies out: most of it sinks, the first nine stay and float on the beer */
const K=['hop','grain','orange','grain','hop','grain','orange','hop','grain',...Array(15).fill('grain'),'hop','hop','peel','peel'],Z={grain:[20,32],hop:[70,104],orange:[84,112],peel:[70,90]},F={grain:'grain.svg',hop:'hop.webp',orange:'orange.webp',peel:'peel.svg'};
const I=K.map((k,i)=>{const e=document.createElement('i'),z=mix(...Z[k],R())*(ph()?.7:1),a=i*2.4+R();e.style.width=z+'px';e.innerHTML=`<img src="brew/m/${F[k]}" alt="">`;box.append(e);return{e,z,fl:i<9,u:(i+.5)/9,x:Math.cos(a)*mix(.2,.5,R()),y:Math.sin(a)*mix(.2,.46,R())-.08,r:mix(-260,260,R()),d:R()*.3}});
const foam=Array.from({length:150},()=>[R(),R()]),bub=Array.from({length:40},()=>[R(),R(),R()]);
const wave=(X,y,t,W,k=0)=>y+Math.sin(X/W*7+t*1.5+k)*8+Math.sin(X/W*15-t*1.1+k)*4;
const beer=(y,t,W,H,s)=>{const q=Math.min(devicePixelRatio||1,1.5),w=Math.round(W*q),h=Math.round(H*q);if(c.width!==w||c.height!==h){c.width=w;c.height=h}x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,H);
 if(s){const g=x.createLinearGradient(s.x-s.w,0,s.x+s.w,0);g.addColorStop(0,'#C98A22');g.addColorStop(.4,'#F0C465');g.addColorStop(1,'#D0932C');x.fillStyle=g;x.beginPath();const k=s.w,d=s.dx;x.moveTo(s.x-k*.8,s.y-k*.5);x.quadraticCurveTo(s.x+d*.9-k*.4,s.y+20,s.x+d-k*.45,s.to);x.lineTo(s.x+d+k*.45,s.to);x.quadraticCurveTo(s.x+d+k*.6,s.y+10,s.x+k*.6,s.y-k*.7);x.fill()}
 if(y>H+30)return;const g=x.createLinearGradient(0,y,0,H);g.addColorStop(0,'#EDBE5B');g.addColorStop(1,'#DD9F35');x.fillStyle=g;x.beginPath();x.moveTo(0,H);for(let X=0;X<=W+20;X+=20)x.lineTo(X,wave(X,y,t,W));x.lineTo(W,H);x.fill();
 x.fillStyle='rgba(255,246,218,.55)';for(const[a,k,r]of bub){const Y=H-((k+t*(.04+r*.06))%1)*(H-y);x.beginPath();x.arc(a*W+Math.sin(t+a*9)*5,Y,1.5+r*3.5,0,7);x.fill()}
 x.fillStyle='#FFF6DC';x.beginPath();x.moveTo(0,wave(0,y,t,W)+14);for(let X=0;X<=W+20;X+=20)x.lineTo(X,wave(X,y,t,W)-5);for(let X=W+20;X>=0;X-=20)x.lineTo(X,wave(X,y,t,W,.5)+14);x.fill();for(const[a,k]of foam){x.beginPath();x.arc(a*W,wave(a*W,y,t,W)+k*11,5+k*10,0,7);x.fill()}};
const draw=(p,t)=>{const W=innerWidth,H=innerHeight,m=ph(),bh=H*(m?.5:.72),bw=bh*397/1500;b.style.setProperty('--bh',bh+'px');
 const tip=ez(seg(p,.03,.11)),gone=ez(seg(p,.19,.26)),back=ez(seg(p,.88,.955)),len=tr.scrollWidth-W,X=len*seg(p,.25,.95);
 let th=mix(0,m?128:118,tip),cx=mix(W/2,W*(m?.4:.36),tip),cy=mix(H*(m?.6:.52),H*(m?.34:.33),tip)-gone*H*1.1;
 const low=H*(m?.84:.83),y=mix(mix(H+50,H*.56,ez(seg(p,.09,.18))),low,ez(seg(p,.185,.26)));
 if(back>0){th=mix(-24,Math.sin(t*1.1)*2,back);cx=mix(W*1.15,W*(m?.5:.34),back);cy=low+bh*(m?-.4:-.42)+Math.sin(t*1.4)*5}
 b.style.zIndex=back>0?2:4;b.style.transform=`translate(${cx-bw/2}px,${cy-bh/2}px) rotate(${th}deg)`;
 const f=out(seg(p,.015,.085)),d=ez(seg(p,.955,.985));cap.style.transform=back>0?`translateY(${-(1-d)*H*.5}px)`:`translate(${f*W*.3}px,${-f*H*.55}px) rotate(${f*300}deg)`;cap.style.opacity=back>0?(d>0?1:0):1-seg(f,.9,1);
 const o=1-ez(seg(p,.17,.24)),mv=m?0:tip*W*.07+gone*W*.4;h1.style.transform=`translateX(${-mv}px)`;h2.style.transform=`translateX(${mv}px)`;h1.style.opacity=h2.style.opacity=o;
 const a=th*Math.PI/180,mx=cx+Math.sin(a)*bh*.485,my=cy-Math.cos(a)*bh*.485,on=tip>.8&&gone<.5&&!back;
 beer(y,t,W,H,on?{x:mx,y:my,w:bw*.2*seg(tip,.8,1)*(1-seg(gone,.2,.5)),dx:bw*.5,to:mix(my,Math.max(my+4,y+14),seg(p,.08,.1))}:null);
 for(const i of I){const q=out(cl((seg(p,.04,.15)-i.d*.4)/.7)),s=ez(seg(p,.13+i.d*.1,.22+i.d*.1));let px=W/2+i.x*W*q,py=H*.45+i.y*H*q,r=i.r*q;
  if(i.fl){const span=W+260,q2=((i.u*span-X*.3)%span+span)%span-130;px=mix(px,q2,s);py=mix(py,wave(q2,y,t,W)-i.z*.12,s);r+=Math.sin(t*1.2+i.u*9)*7-X*.02}else py=mix(py,H*1.25,s);
  i.e.style.transform=`translate(${px-i.z/2}px,${py-i.z/2}px) rotate(${r}deg) scale(${q})`;i.e.style.visibility=q>0&&py<H*1.2?'visible':'hidden'}
 const n=ez(seg(p,.2,.26));tr.style.transform=`translateX(${(1-n)*W-X}px)`;tr.style.visibility=n>0?'visible':'hidden';nav.style.opacity=n*(1-seg(p,.89,.92));
 let k=0;const mid=X+W*(m?.5:.52);li.forEach((l,i)=>{if(l.offsetLeft<=mid)k=i});N.forEach((s,i)=>s.classList.toggle('on',i===k))};
let cur=-1,on=0;const tick=()=>{if(!on)return;const r=el.getBoundingClientRect(),t=cl(-r.top/(r.height-innerHeight));cur=cur<0||calm?t:Math.abs(t-cur)<.00004?t:cur+(t-cur)*.16;draw(cur,calm?0:performance.now()/1000);requestAnimationFrame(tick)};
new IntersectionObserver(([e])=>{const w=on;on=e.isIntersecting;if(on&&!w){cur=-1;tick()}},{rootMargin:'15%'}).observe(el);
const io=new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.pause()));$$('video',el).forEach(v=>io.observe(v));
/* keyboard: the button on the last step sits off screen until you scroll there */
$('.bw-e a').addEventListener('focus',e=>{if(e.target.matches(':focus-visible')){const y=el.offsetTop+el.offsetHeight-innerHeight;window.lenis?lenis.scrollTo(y,{immediate:true}):scrollTo(0,y)}});
})();
