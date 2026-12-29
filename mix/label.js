/* Read the label: used by mix-1. Photos: mix/img/info-*.webp (nutrition side), istrip-*.webp (label unwrapped) */
(()=>{
const {$,$$,calm,ph,cl,ez}=L,S=$('.lbl');
if(!S)return;
const bt=$('.bt',S),cv=$('canvas',S),im=$('.bt img',S),ik=$('.bt .ink',S),sp=$('.spot',S),sc=$('.scr',S),st=$$('.st',S),tb=$$('.tbs button',S);
/* where each thing is printed, as parts of the bottle lying on its side: left, right, top, bottom, zoom */
const D={
 hazy:{cal:85,con:'Contains wheat, barley and oats.',r:1109/4242,p:[[0.089,0.200,0.201,0.357,1],[0.083,0.177,0.353,0.615,1],[0.194,0.291,0.474,0.541,1.12],[0.086,0.172,0.719,0.802,1]]},
 juicy:{cal:87,con:'Contains barley.',r:1176/4508,p:[[0.113,0.221,0.200,0.323,1],[0.108,0.199,0.353,0.615,1],[0.217,0.312,0.474,0.541,1.12],[0.113,0.198,0.719,0.802,1]]}
};
/* A: turned to the back, Z: zoomed in, E: where each fact starts, V: how long the move between two facts takes. Phones get longer, calmer moves */
/* data-facts="0,3" on the section shows only those facts (0 ingredients, 1 calories, 2 sugar, 3 preservatives) */
const FX=S.dataset.facts?S.dataset.facts.split(',').map(Number):null,LS=FX?FX.length-1:3;if(FX)for(const v in D)D[v].p=FX.map(i=>D[v].p[i]);
const K0=FX?{A:.206,Z:.364,E:[.364,.576,.788],V:.062}:{A:.17,Z:.3,E:[.3,.475,.65,.825],V:.05},K1=FX?{A:.095,Z:.44,E:[.44,.63,.815],V:.105}:{A:.09,Z:.42,E:[.42,.58,.73,.87],V:.105},K=()=>S.id&&ph()?K1:K0,mix=(a,b,t)=>a+(b-a)*t,T={};
const NX=S.id?$('.rol .lb'):null,ZO=.7;
let k='hazy',draw=null,n=0,cur=-1,pr=null,ps='';
const Q=1.12,size=()=>(ph()?Math.max(2300,innerWidth*6.3):Math.max(2700,innerWidth*2.45))*Q; /* never shown bigger than its own size, so it never goes soft */
/* draw the print once, at the screen's real sharpness, before it is needed (only the part of the bottle that has print) */
const ink=()=>{
 const d=Math.min(devicePixelRatio||1,ph()?2.2:3),l=Math.round(size()*d),w=Math.round(l*D[k].r),id=k+l;
 if(!pr||id===ps)return;
 ps=id;ik.width=w;ik.height=Math.round(l*.42);
 ik.getContext('2d').drawImage(pr,0,0,ik.width,ik.height); /* print-*.webp is that part of the bottle: .51 to .93 of its height */
};
const set=async v=>{
 k=v;S.dataset.k=v;
 $$('.two button',S).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===v));
 $$('[data-t=cal]',S).forEach(e=>e.textContent=D[v].cal);$('[data-t=con]',S).textContent=D[v].con;
 if(calm)return;
 const m=++n;draw=null;
 if(!T[v]){const c=document.createElement('canvas');T[v]={c,f:await L.turn(c,v+'-info')}}
 im.src=`mix/img/info-${v}${ph()?'-s':''}.webp`;
 const g=new Image;g.src=`mix/img/print-${v}.webp`;
 await Promise.all([im.decode().catch(()=>{}),g.decode().catch(()=>{})]);
 if(m!==n)return;
 pr=g;ps='';ink();
 const d=T[v],x=cv.getContext('2d');cv.width=d.c.width;cv.height=d.c.height;
 draw=a=>{d.f(a);x.clearRect(0,0,cv.width,cv.height);x.drawImage(d.c,0,0)};
 go();
};
const go=()=>{
 if(!draw)return;
 const {A,Z,E,V}=K(),r=S.getBoundingClientRect(),lg=L.lag(),rT=r.top+lg,rB=r.bottom+lg,W=innerWidth,H=$('.pin',S).offsetHeight,m=ph(),b=D[k];
 /* home-b only: after the last fact the bottle zooms back out and lies down where the next section's bottle is (NX), so the two read as one bottle */
 const p=NX?cl(-rT/(r.height-H*(1+ZO+1))):cl(-rT/(r.height-innerHeight)),o=NX?ez(cl((H*(2+ZO)-rB)/(H*(ZO+.12)))):0;
 const len=size(),w=len*b.r;
 bt.style.width=w+'px';bt.style.height=len+'px';
 if(r.top>H||r.bottom<0)return;
 const t=ez(cl(p/A)),z=ez(cl((p-A)/(Z-A)));
 if(p<Z)draw(TURN[k+'-info'].off*(1-t));else if(NX)draw(TURN[k+'-info'].off*cl((o-.17)/.78));
 /* which item, and how far on the way to the next one */
 let i=0;while(i<LS&&p>=E[i+1])i++;
 const q=i<LS?ez(cl((p-E[i+1]+V)/V)):0,a=b.p[i],c=b.p[Math.min(LS,i+1)],R=a.map((v,j)=>mix(v,c[j],q));
 const s1=(m?.5:.84)*H/len,s0=m&&S.id?s1*Math.pow(R[4]/Q/s1,z):mix(s1,R[4]/Q,z),s=o?s0*Math.pow(NX.offsetHeight/len/s0,o):s0,th=z*Math.PI/2+(S.id?.13*(1-t):0),fu=mix(mix(.5,(R[2]+R[3])/2,z),.5,o),fv=mix(mix(.5,1-(R[0]+R[1])/2,z),.5,o);
 const tx=mix((m?.5:.69)*W,W/2,o),ty=mix(mix(m?.68:.54,m?.66:.53,z),.5,o)*H;
 const dx=(fu-.5)*w*s,dy=(fv-.5)*len*s,ox=dx*Math.cos(th)-dy*Math.sin(th),oy=dx*Math.sin(th)+dy*Math.cos(th);
 bt.style.transform=`translate(${(tx-ox-w/2).toFixed(1)}px,${(ty-oy-len/2).toFixed(1)}px) rotate(${(th*180/Math.PI).toFixed(2)}deg) scale(${s.toFixed(4)})`;
 im.style.opacity=ik.style.opacity=Math.min(cl((p-A+.005)/.03),1-cl((o-.01)/.15));
 if(S.id)S.classList.toggle('dim',p>Z-.05&&o<=.04);if(NX){S.classList.toggle('end',o>.04);bt.style.visibility=rB<H*1.8?'hidden':''}
 const g=Math.min(cl((p-Z+.04)/.05),1-cl(o/.12)),X=(R[1]-R[0])*len*s,Y=(R[3]-R[2])*w*s;
 sp.style.width=X.toFixed(1)+'px';sp.style.height=Y.toFixed(1)+'px';
 sp.style.transform=`translate(${(tx-X/2).toFixed(1)}px,${(ty-Y/2).toFixed(1)}px)`;
 sp.style.opacity=g;S.style.setProperty('--g2',g);sp.classList.toggle('tab',!FX&&(q>.5?i+1:i)===2);sc.style.opacity=g;
 const c1=o>.04?9:p<Z-.03?0:1+i+(q>.5?1:0);
 if(c1!==cur){cur=c1;st.forEach((e,j)=>e.classList.toggle('on',j===c1));tb.forEach((e,j)=>e.classList.toggle('on',j===c1-1))}
};
$$('.two button',S).forEach(b=>b.onclick=()=>set(b.dataset.k));
tb.forEach((b,i)=>b.onclick=()=>{const y=S.getBoundingClientRect().top+scrollY+(S.offsetHeight-innerHeight)*(K().E[i]+.06);if(window.lenis)lenis.scrollTo(y);else scrollTo({top:y,behavior:'smooth'})});
if(calm){S.classList.add('still');return}
/* load the big photo only when you get near */
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();set(document.body.dataset.beer==='juicy'?'juicy':'hazy')}},{rootMargin:'2600px'}).observe(S);
L.soft(go);
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{ink();go()},200)});
})();
