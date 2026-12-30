/* The lying bottle turns while the brewing steps slide past behind it */
(()=>{const {$,calm,ph,cl}=L,rol=$('.rol');if(!rol)return;const stk=$('.stk'),mvr=$('.mvr');
L.turn($('.l-hazy canvas'),'hazy').then(d=>L.soft(()=>{
 const q=rol.getBoundingClientRect(),m=ph(),H=m?stk.offsetHeight:innerHeight,lg=L.lag(); /* phone: the height that does not change when the address bar hides */
 /* while the label section is still pinned, this bottle waits in the middle of the screen, on top of the label's own bottle */
 const go=stk.offsetHeight*.88-q.top-lg;
 if(!calm){mvr.classList.toggle('fx',q.top>-H*.3);mvr.style.opacity=cl(go/(H*.06))}
 if(q.top>H||q.bottom<0)return;
 d(calm?0:(1-Math.cos(cl(go/(rol.offsetHeight-H*.12))*Math.PI*2))/2*(m?80:145))}));
/* what floats past. kind, step (0 to 4), x in % of the width, y in steps from the middle of that step, size in % of the width, turn, speed, in front. Then x, y, size on phones (0 = not on phones).
   The big pieces sit on the side where the word is not */
const P=[
['hop',1,11,-.1,20,18,.36,1, 8,.06,38],['hop',1,32,-.28,10,-40,.16,0, 0,0,0],['hop',1,30,.34,8,60,.1,0, 34,.42,18],
['hop',4,90,.06,15,-22,.34,1, 92,.04,32]];
let sd=7;const R=(a,b)=>a+(b-a)*((sd=sd*16807%2147483647)/2147483647);
/* grain for the first two steps, bubbles for fermenting */
for(const[k,s,n,a,b]of[['grain',0,26,50,99],['bub',2,7,56,98],['bub',3,20,2,46],['grain',4,8,56,97]])for(let i=0;i<n;i++){const z=k==='bub'?R(1,6.5):R(2.3,4.6),x=R(a,b),y=R(-.5,.5);P.push([k,s,x,y,z,R(-90,90),R(-.05,.32),i%5===4&&k!=='bub'&&s?1:0, i%2?0:a>48?R(76,100):R(2,36),y,z*(k==='bub'?2:2.3)])}
const F={hop:'img/hop.webp',grain:'img/grain-1.webp'},A=[...document.querySelectorAll('.ing')],li=[...document.querySelectorAll('.stp li')];
const it=P.map((p,gi)=>{const e=document.createElement('i');e.className=p[0];if(F[p[0]])e.innerHTML=`<img src="${p[0]==='grain'?`img/grain-${gi%5+1}.webp`:F[p[0]]}" alt="" loading="lazy">`;A[p[7]].append(e);return{e,p}});
let W0=0,H0=0;const lay=()=>{const m=ph(),W=innerWidth,top=rol.getBoundingClientRect().top;W0=W;H0=innerHeight;const c=li.map(l=>{const r=l.getBoundingClientRect();return r.top+r.height/2-top}),step=(c[c.length-1]-c[0])/(c.length-1);
 for(const o of it){const p=o.p,z=(m?p[10]:p[4])*W/100;o.off=m&&!p[8];o.e.style.display=o.off?'none':'';o.e.style.width=z+'px';o.z=z;o.h=z*({hop:1.69,peel:.75,grain:2.9}[p[0]]||1);o.x=(m?p[8]:p[2])*W/100;o.y=c[p[1]]+(m?p[9]:p[3])*step}};
lay();addEventListener('resize',()=>{if(innerWidth!==W0||!ph())lay()});document.fonts&&document.fonts.ready.then(lay);addEventListener('load',lay);
L.soft(()=>{const t=rol.getBoundingClientRect().top+L.lag(),H=H0;if(t>H*1.3||t+rol.offsetHeight<-H*.3)return;
 for(const o of it){if(o.off)continue;const d=calm?0:t+o.y-H/2,b=o.p[0]==='bub';o.e.style.transform=`translate3d(${(o.x-o.z/2).toFixed(1)}px,${(o.y-o.h/2+d*o.p[6]*(b?1.5:1)).toFixed(1)}px,0) rotate(${(o.p[5]+(b?0:d*o.p[6]*.14)).toFixed(2)}deg)`}});
/* the background changes colour with each step: heading, grain, hops, yeast, fermentation, bottle. Second colour is the words */
const C=[['#A8B893','#204B2E'],['#2F6340','#FFFEFA'],['#EBCF95','#204B2E'],['#204B2E','#FFFEFA'],['#17382A','#FFFEFA'],['#A8B893','#204B2E']].map(c=>c.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)))),mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t))})`,hd=$('.stp-h');
let k0='';const paint=()=>{const H=innerHeight,y=[hd,...li].map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2-H*.62});/* the first change waits until this section fills the screen */const top=rol.getBoundingClientRect().top;y[1]=top+H*.2;let i=0;while(i<5&&y[i+1]<0)i++;const t=i>4?0:i?cl((-y[i]/(y[i+1]-y[i])-.66)/.24):cl(-top/(H*.2)),n=Math.min(5,i+1),k=i+':'+t.toFixed(3);if(k===k0)return;k0=k;rol.style.setProperty('--rb',mix(C[i][0],C[n][0],t));rol.style.setProperty('--rt',mix(C[i][1],C[n][1],cl((t-.42)/.16)))};
addEventListener('scroll',()=>requestAnimationFrame(paint),{passive:true});addEventListener('resize',paint);addEventListener('load',paint);paint();
/* the fruit around the standing bottle flies off when you start to read the label */
const lb=$('.lbl');if(lb&&!calm){const f=()=>lb.classList.toggle('gone',-lb.getBoundingClientRect().top>innerHeight*.45);addEventListener('scroll',f,{passive:true});f()}
})();
