/* The lying bottle turns while the brewing steps slide past behind it */
(()=>{const {$,calm,ph,cl}=L,rol=$('.rol');if(!rol)return;const stk=$('.stk'),mvr=$('.mvr'),li=[...document.querySelectorAll('.stp li')];
const bs=[...rol.querySelectorAll('.bsw button')],D={};let k='hazy',ang=0;
const load=b=>D[b]||(D[b]=()=>{},L.turn($(`.l-${b} canvas`),b).then(d=>{D[b]=d;d(ang)}));
const pick=b=>{if(b===k)return;k=b;load(b);const n=b==='juicy'?1:0;rol.dataset.k=b;bs.forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===b));
 li.forEach((l,i)=>{const h=l.children[0],p=l.children[1],t=l.dataset.t.split('|')[n],d=l.dataset.d.split('|')[n];if(h.textContent!==t&&!calm)[h,p].forEach(e=>e.animate([{opacity:0,transform:'translateY(.25em)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'}));h.textContent=t;p.textContent=d});lay()};
bs.forEach(b=>b.onclick=()=>pick(b.dataset.k));
load('hazy');L.soft(()=>{
 const q=rol.getBoundingClientRect(),m=ph(),H=m?stk.offsetHeight:innerHeight,lg=L.lag(); /* phone: the height that does not change when the address bar hides */
 /* while the label section is still pinned, this bottle waits in the middle of the screen, on top of the label's own bottle */
 const go=stk.offsetHeight*.88-q.top-lg;
 if(!calm){mvr.classList.toggle('fx',q.top>-H*.3);mvr.style.opacity=cl(go/(H*.06))}
 if(k==='juicy'&&q.top>H*.72&&q.top<H*2)pick('hazy'); /* scrolling back up: the label section above shows Hazy Wit */
 if(q.top>H*1.5||q.bottom<0)return;load('juicy');if(q.top>H)return;
 ang=calm?0:(1-Math.cos(cl(go/(rol.offsetHeight-H*.12))*Math.PI*4))/2*(m?80:145);D[k](ang)});
/* what floats past. kind, step (0 to 5), x in % of the width, y in steps from the middle of that step, size in % of the width, turn, speed, in front. Then x, y, size on phones (0 = not on phones).
   The big pieces sit on the side where the word is not */
const P=[
['hop',0,88,-.5,13,24,.3,0, 88,-.62,30],['orange',0,70,.02,12,0,.12,0, 0,0,0],
['orange',1,9,.1,23,-14,.34,1, 6,.02,42],['peel',1,33,.36,8,20,.15,0, 0,0,0],['hop',1,31,-.3,8,-50,.1,0, 0,0,0],
['hop',2,87,.06,19,18,.36,1, 90,-.06,40],['hop',2,68,-.22,11,-38,.14,0, 0,0,0],['hop',2,66,.34,9,70,.08,0, 72,.42,20],
['orange',3,11,.14,27,20,.36,1, 5,.04,48],['orange',3,33,-.28,14,0,.16,0, 0,0,0],['peel',3,30,.32,10,-20,.1,0, 30,.44,17],['peel',3,4,-.4,8,60,.2,0, 0,0,0],
['hop',4,92,-.36,11,-26,.26,0, 0,0,0],
['hop',5,8,.06,18,-22,.34,1, 4,.02,36],['orange',5,28,.26,15,10,.16,0, 0,0,0],['orange',5,47,.2,9,0,.06,0, 50,.6,22]];
let sd=7;const R=(a,b)=>a+(b-a)*((sd=sd*16807%2147483647)/2147483647);
/* grain for the first two steps, bubbles for fermenting */
for(const[k,s,n,a,b]of[['grain',0,16,52,99],['grain',1,11,2,46],['bub',4,15,50,98],['grain',5,8,3,44]])for(let i=0;i<n;i++){const z=k==='bub'?R(1,6.5):R(2,3.7),x=R(a,b),y=R(-.5,.5);P.push([k,s,x,y,z,R(-90,90),R(-.05,.32),i%5===4&&k!=='bub'&&s?1:0, i%2?0:a>48?R(62,98):R(2,36),y,z*(k==='bub'?2:2.3)])}
/* what belongs to one beer only: oranges and peel are Hazy Wit, corn is Juicy Lager (home/more.py has the steps) */
P.forEach(p=>{p[11]=/orange|peel/.test(p[0])||p[0]==='hop'&&(p[1]===2||p[1]===1)||p[0]==='grain'&&p[1]===1?'hazy':''});
for(const p of [['ker',0,70,.02,7,20,.12,0, 0,0,0],['corn',1,11,.06,13,-24,.34,1, 9,.04,24],['corn',1,30,-.24,7,28,.14,0, 0,0,0],['corn',2,90,.1,11,20,.3,1, 0,0,0],['hop',2,70,-.3,10,-38,.14,0, 0,0,0],
['hop',3,11,.12,21,18,.36,1, 6,.04,40],['hop',3,33,-.28,11,-40,.16,0, 0,0,0],['hop',3,31,.34,9,60,.1,0, 30,.44,19],['hop',5,29,.26,10,30,.16,0, 0,0,0],['ker',5,46,.2,5,0,.06,0, 50,.6,11]])P.push([...p,'juicy']);
for(const[k,s,n,a,b]of[['ker',1,15,2,46],['grain',2,10,52,98],['ker',2,4,54,96],['ker',5,5,4,44]])for(let i=0;i<n;i++){const z=k==='ker'?R(1.8,3.6):R(2,3.7),x=R(a,b),y=R(-.5,.5);P.push([k,s,x,y,z,R(-90,90),R(-.05,.32),i%5===4?1:0, i%2?0:a>48?R(62,98):R(2,36),y,z*2.2,'juicy'])}
const F={corn:'img/corn.svg',ker:'img/kernel.svg',hop:'img/hop.webp',orange:'img/orange.webp',peel:'img/peel.svg',grain:'img/grain.svg'},A=[...document.querySelectorAll('.ing')];
const it=P.map(p=>{const e=document.createElement('i');e.className=p[0]+(p[11]?' o-'+p[11]:'');if(F[p[0]])e.innerHTML=`<img src="${F[p[0]]}" alt="" loading="lazy">`;A[p[7]].append(e);return{e,p}});
let W0=0,H0=0;const lay=()=>{const m=ph(),W=innerWidth,top=rol.getBoundingClientRect().top;W0=W;H0=innerHeight;const c=li.map(l=>{const r=l.getBoundingClientRect();return r.top+r.height/2-top}),step=(c[5]-c[0])/5;
 for(const o of it){const p=o.p,z=(m?p[10]:p[4])*W/100;o.off=m&&!p[8];o.e.style.display=o.off?'none':'';o.e.style.width=z+'px';o.z=z;o.h=z*({hop:1.69,peel:.75,grain:2.17,corn:2.33,ker:1.16}[p[0]]||1);o.x=(m?p[8]:p[2])*W/100;o.y=c[p[1]]+(m?p[9]:p[3])*step}};
lay();addEventListener('resize',()=>{if(innerWidth!==W0||!ph())lay()});document.fonts&&document.fonts.ready.then(lay);addEventListener('load',lay);
L.soft(()=>{const t=rol.getBoundingClientRect().top+L.lag(),H=H0;if(t>H*1.3||t+rol.offsetHeight<-H*.3)return;
 for(const o of it){if(o.off)continue;const d=calm?0:t+o.y-H/2,b=o.p[0]==='bub';o.e.style.transform=`translate3d(${(o.x-o.z/2).toFixed(1)}px,${(o.y-o.h/2+d*o.p[6]*(b?1.5:1)).toFixed(1)}px,0) rotate(${(o.p[5]+(b?0:d*o.p[6]*.14)).toFixed(2)}deg)`}});
})();
