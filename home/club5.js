/* club-join.html: one number, one tick, done. Saved through /api/club with the exact words people said yes to */
(()=>{const F=[...document.querySelectorAll('.wa-f')],bar=document.querySelector('.wj-b');if(!F.length)return;
const done=()=>F.forEach(f=>{const g=f.dataset.group,d=f.querySelector('.wa-d'),a=d.querySelector('a');f.querySelector('.wa-i').hidden=f.querySelector('.wa-c').hidden=true;f.querySelector('.wa-e').textContent='';d.hidden=false;mc.classList.add('in');
 d.querySelector('p').textContent=g?'One last tap and you’re in the group.':'We’ll send your group invite on WhatsApp.';if(/^https:\/\/chat\.whatsapp\.com\//.test(g)){a.href=g;a.hidden=false}});
/* the member card shows the number as you type, and leans towards the mouse */
const mc=document.querySelector('.mc'),no=mc.querySelector('[data-mc] b'),face=()=>{const d=F[0].phone.value.replace(/\D/g,'').replace(/^(0|91)(?=\d{10}$)/,'').slice(0,10).padEnd(10,'•');no.textContent=d.slice(0,5)+' '+d.slice(5)};
if(!L.calm&&matchMedia('(hover:hover)').matches){const z=mc.closest('section');z.addEventListener('pointermove',v=>{const b=mc.getBoundingClientRect();mc.style.setProperty('--rx',Math.max(-14,Math.min(14,(b.top+b.height/2-v.clientY)/26))+'deg');mc.style.setProperty('--ry',Math.max(-18,Math.min(18,(v.clientX-b.left-b.width/2)/30))+'deg');mc.style.setProperty('--sx',(v.clientX-b.left)/b.width*100+'%')});z.addEventListener('pointerleave',()=>{for(const k of['--rx','--ry','--sx'])mc.style.removeProperty(k)})}
/* events: one is open, the others are slim. Hover on a laptop, tap on a phone */
;
F.forEach(f=>{const e=f.querySelector('.wa-e'),b=f.querySelector('button'),bad=(m,x)=>{e.textContent=m;x&&x.focus()};
 f.phone.addEventListener('input',()=>{F.forEach(o=>{if(o!==f)o.phone.value=f.phone.value});face()});
 f.addEventListener('submit',async v=>{v.preventDefault();const p=f.phone.value.replace(/\D/g,'').replace(/^(0|91)(?=\d{10}$)/,'');
  if(!/^[6-9]\d{9}$/.test(p))return bad('Please check the number. It should have 10 digits.',f.phone);if(!f.ok.checked)return bad('Please tick the box so we can message you.',f.ok);
  bad('');b.disabled=true;try{await Shop.api('/api/club',{phone:p,agree:true,said:f.querySelector('.wa-c span').textContent.trim()});done();bar.remove();f.querySelector('.wa-d').focus({preventScroll:true})}catch(x){bad('That didn’t go through. Please try again, or message us on Instagram.')}b.disabled=false})});
/* the small button hides while a form is on the screen */
const on=new Set;new IntersectionObserver(E=>{E.forEach(x=>on[x.isIntersecting?'add':'delete'](x.target));bar.classList.toggle('off',on.size>0)},{threshold:.2}).observe(F[0]);const io=new IntersectionObserver(E=>{E.forEach(x=>on[x.isIntersecting?'add':'delete'](x.target));bar.classList.toggle('off',on.size>0)});F.slice(1).forEach(f=>io.observe(f));{const t=document.querySelector('.tkts');if(t)io.observe(t)}io.observe(document.querySelector('.sf'));const wz=document.querySelector('.wz');if(!L.calm)new IntersectionObserver(E=>{on[E[0].isIntersecting?'add':'delete'](wz);bar.classList.toggle('off',on.size>0)},{rootMargin:'-50% 0px -50% 0px'}).observe(wz);bar.classList.add('off');
bar.addEventListener('click',()=>setTimeout(()=>F[1].phone.focus({preventScroll:true}),1300));
})();
/* the cap pops, the page zooms into the bottle, and the photos and events come out of it. Follows the scroll both ways */
(()=>{const z=document.querySelector('.wz'),ab=document.querySelector('.ab');if(L.calm){ab.prepend(document.querySelector('.wz-h'));return}
ab.classList.add('wait');new IntersectionObserver((E,o)=>E.forEach(x=>{if(x.isIntersecting){ab.classList.remove('wait');o.disconnect()}}),{threshold:.35}).observe(ab.querySelector('.ab-q'));
ab.querySelectorAll('figure').forEach(f=>{f.classList.add('wait');new IntersectionObserver((E,o)=>{if(E.some(x=>x.isIntersecting)){f.classList.remove('wait');o.disconnect()}},{threshold:.2}).observe(f)});
const $=s=>z.querySelector(s),cl=v=>Math.min(1,Math.max(0,v)),ez=t=>t*t*(3-2*t),b=$('.wz-b'),c=$('.wz-c'),a=$('.wz-a'),G=[...z.querySelectorAll('.wz-g img')];
const draw=()=>{const r=z.getBoundingClientRect(),H=innerHeight,W=innerWidth;if(r.top>H||r.bottom<-50)return;const p=cl(-r.top/(r.height-H)),pop=ez(cl((p-.12)/.18)),q=Math.pow(cl((p-.27)/.25),2),go=cl((p-.38)/.18),out=cl((p-.47)/.4),bh=b.offsetHeight,y0=H*(b.offsetTop/H),k=1+q*9;
 const aw=cl((p-.015)/.12);z.style.setProperty('--s',(aw*aw).toFixed(4));z.style.setProperty('--t',1-aw);z.classList.toggle('off',aw>=1);z.style.setProperty('--h',ez(cl((p-.7)/.15)));z.classList.toggle('lit',go>=1);
 /* keep the mouth of the bottle in the middle of the screen while it grows */
 const m=cl(q*3),top=(y0-bh/2)*(1-m)+H/2*m,cy=top+bh*k/2+go*go*H*.8;b.style.transform=`translateY(${(cy-y0).toFixed(1)}px) scale(${k.toFixed(4)})`;b.style.opacity=1-cl((go-.55)/.4);b.style.visibility=go>=1?'hidden':'';
 b.classList.toggle('op',pop>.002);c.style.opacity=pop?1-cl((pop-.8)/.2):0;c.style.transform=`translate(${(pop*innerWidth*.2).toFixed(1)}px,${(-Math.sin(pop*3)*80+pop*pop*150).toFixed(1)}px) rotate(${(pop*430).toFixed(0)}deg)`;
 a.style.visibility=go?'visible':'hidden';a.style.setProperty('--r',ez(go));a.style.setProperty('--o',1-ez(cl((p-.62)/.18)));
 G.forEach((e,j)=>{const w=W>760,an=j/G.length*Math.PI*2+.4,R=ez(cl((out-j%4*.05)/.8)),x=w?Math.cos(an)*.4:(j%3-1)*.33,y=w?Math.sin(an)*.36:(j<3?-1:1)*(j%3===1?.35:.3);e.style.opacity=!w&&j>5?0:cl(out*5-j%4*.25);e.style.transform=`translate(${(x*R*W).toFixed(1)}px,${(y*R*H).toFixed(1)}px) rotate(${((j%2?9:-8)*R+(1-R)*50).toFixed(1)}deg) scale(${(.08+R*.92).toFixed(3)})`})};
let t=0;const g=()=>{if(!t)t=requestAnimationFrame(()=>{t=0;draw()})};addEventListener('scroll',g,{passive:true});addEventListener('resize',g);addEventListener('load',g);draw()})();
/* the rest of the page moves with the scroll: event panels fan in and open one by one, words fill in, photos drift, beers rise */
(()=>{if(L.calm)return;const cl=v=>Math.min(1,Math.max(0,v)),ez=t=>1-Math.pow(1-t,3),$$=s=>[...document.querySelectorAll(s)],F=$$('.ab figure'),B=$$('.wb'),T=$$('.ab-q,.ab-t h3,.ab-t p');
T.forEach(t=>{[...t.childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();n.data.split(/([ \n]+)/).forEach(w=>{if(!w.trim()||w==='\u00a0'){f.append(w);return}const s=document.createElement('span');s.className='fw';s.textContent=w;f.append(s)});n.replaceWith(f)})});const W=T.map(t=>[t,[...t.querySelectorAll('.fw')]]);
const draw=()=>{const H=innerHeight,ph=innerWidth<=760;
 F.forEach((f,j)=>{const q=f.getBoundingClientRect();if(q.top>H*1.2||q.bottom<-200)return;const m=Math.max(-1,Math.min(1,(q.top+q.height/2-H/2)/H));f.querySelector('img').style.translate=`0 ${(m*(ph?[0,10,-10]:[-18,26,52])[j]).toFixed(1)}px`});
 W.forEach(([t,w])=>{const q=t.getBoundingClientRect();if(q.top>H*1.2||q.bottom<-300)return;const p=cl((H*.9-q.top)/(H*.36))*(w.length+3);w.forEach((s,i)=>s.style.setProperty('--w',(.18+.82*cl((p-i)/3)).toFixed(2)))});
 B.forEach((b,j)=>{const q=b.parentNode.getBoundingClientRect();if(q.top>H*1.3||q.bottom<-80)return;const e=ez(cl((H-(ph?b.offsetTop-b.parentNode.offsetTop:0)-q.top)/(H*.45)));b.style.translate=`0 ${((1-e)*(80+j*50)).toFixed(1)}px`;b.style.rotate=ph?'':`${((j?3:-3)*(1-e)).toFixed(2)}deg`})};
let t=0;const g=()=>{if(!t)t=requestAnimationFrame(()=>{t=0;draw()})};addEventListener('scroll',g,{passive:true});addEventListener('resize',g);addEventListener('load',g);draw()})();
/* electric line around the floating Join button, in Barely gold (Jai, 31 Dec: like React Bits ElectricBorder). Three jagged strands run round the edge. Rests while the button is hidden, stands still with reduced motion */
(()=>{const b=document.querySelector('.wj-b');if(!b)return;const c=document.createElement('canvas'),x=c.getContext('2d'),P=26,A=5.5,CL=['#FFE9BD','#E0AE57','#D9A24A'];c.className='wj-e';c.setAttribute('aria-hidden','true');b.append(c);
const h=(i,j)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/2147483648-1},s=t=>t*t*(3-2*t),
/* noise that joins up where the line meets itself */
no=(u,n,t,k)=>{const a=u*n,i=Math.floor(a),f=s(a-i),j=Math.floor(t),g=s(t-j),i0=i%n+k,i1=(i+1)%n+k,p=h(i0,j)+(h(i1,j)-h(i0,j))*f,q=h(i0,j+1)+(h(i1,j+1)-h(i0,j+1))*f;return p+(q-p)*g};
let W=0,H=0,pt=[],raf=0,last=0;
const size=()=>{W=b.offsetWidth;H=b.offsetHeight;const d=Math.min(devicePixelRatio||1,2);c.width=(W+P*2)*d;c.height=(H+P*2)*d;c.style.width=W+P*2+'px';c.style.height=H+P*2+'px';x.setTransform(d,0,0,d,P*d,P*d);
 const r=H/2,l=W-H,cap=Math.PI*r,L0=2*l+2*cap,n=Math.round(L0/2.5);pt=[];for(let i=0;i<n;i++){let q=i/n*L0,a;if(q<l)pt.push([r+q,0,0,-1]);else if((q-=l)<cap){a=q/r-Math.PI/2;pt.push([r+l+Math.cos(a)*r,r+Math.sin(a)*r,Math.cos(a),Math.sin(a)])}else if((q-=cap)<l)pt.push([r+l-q,H,0,1]);else{a=(q-l)/r+Math.PI/2;pt.push([r+Math.cos(a)*r,r+Math.sin(a)*r,Math.cos(a),Math.sin(a)])}}};
const draw=t=>{x.clearRect(-P,-P,W+P*2,H+P*2);x.lineJoin='round';for(let k=2;k>=0;k--){x.beginPath();pt.forEach((p,i)=>{const u=i/pt.length,o=(no(u,9,t*1.6,k*97)+no(u,23,t*3,k*97+31)*.7+no(u,61,t*5,k*97+63)*.45)*A*(1+k*.35);x[i?'lineTo':'moveTo'](p[0]+p[2]*o,p[1]+p[3]*o)});x.closePath();x.strokeStyle=CL[k];
 if(!k){x.globalAlpha=.16;x.lineWidth=9;x.stroke();x.globalAlpha=.3;x.lineWidth=4.5;x.stroke()}x.globalAlpha=k?.6:1;x.lineWidth=k?1.1:1.7;x.stroke()}x.globalAlpha=1};
const go=n=>{raf=0;if(b.classList.contains('off')||document.hidden||!b.isConnected)return;if(n-last>28){last=n;draw(n/1000)}raf=requestAnimationFrame(go)},wake=()=>{if(L.calm)return;if(!raf)raf=requestAnimationFrame(go)};
const fit=()=>{size();draw(1)};fit();new ResizeObserver(fit).observe(b);new MutationObserver(wake).observe(b,{attributes:true,attributeFilter:['class']});document.addEventListener('visibilitychange',wake);wake()})();
