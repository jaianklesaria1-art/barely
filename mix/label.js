/* Read the label: used by mix-1. Photos: mix/img/info-*.webp (nutrition side), istrip-*.webp (label unwrapped) */
(()=>{
const {$,$$,calm,ph,cl,ez}=L,S=$('.lbl');
if(!S)return;
const bt=$('.bt',S),cv=$('canvas',S),im=$('.bt img',S),ik=$('.bt .ink',S),sp=$('.spot',S),sc=$('.scr',S),st=$$('.st',S),tb=$$('.tbs button',S);
/* where each thing is printed, as parts of the bottle lying on its side: left, right, top, bottom, zoom */
const D={
 hazy:{cal:85,con:'Contains wheat.',r:1109/4242,p:[[.091,.197,.205,.335,1],[.086,.176,.365,.63,1],[.194,.287,.21,.6,1.12],[.091,.19,.7,.835,1]]},
 juicy:{cal:87,con:'Contains barley.',r:1176/4508,p:[[.111,.213,.285,.415,1],[.107,.194,.46,.705,1],[.212,.304,.282,.665,1.12],[.114,.21,.78,.9,1]]}
};
const A=.17,Z=.3,E=[.3,.475,.65,.825],mix=(a,b,t)=>a+(b-a)*t,T={};
const NX=S.id?$('.rol .lb'):null,ZO=.7;
let k='hazy',draw=null,n=0,cur=-1,pr=null,ps='';
const Q=1.12,size=()=>(ph()?Math.max(2300,innerWidth*6.3):Math.max(2700,innerWidth*2.45))*Q; /* never shown bigger than its own size, so it never goes soft */
/* draw the print once, at the screen's real sharpness, before it is needed (only the part of the bottle that has print) */
const ink=()=>{
 const d=Math.min(devicePixelRatio||1,3),l=Math.round(size()*d),w=Math.round(l*D[k].r),id=k+l;
 if(!pr||id===ps)return;
 ps=id;ik.width=w;ik.height=Math.round(l*.42);
 const x=ik.getContext('2d');x.translate(0,l*.49);x.rotate(-Math.PI/2);x.drawImage(pr,0,0,l,w);
};
const set=async v=>{
 k=v;S.dataset.k=v;
 $$('.two button',S).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===v));
 $$('[data-t=cal]',S).forEach(e=>e.textContent=D[v].cal);$('[data-t=con]',S).textContent=D[v].con;
 if(calm)return;
 const m=++n;draw=null;
 if(!T[v]){const c=document.createElement('canvas');T[v]={c,f:await L.turn(c,v+'-info')}}
 im.src=`mix/img/info-${v}${ph()?'-s':''}.webp`;
 const g=new Image;g.src=`mix/img/print-${v}.svg`;
 await Promise.all([im.decode().catch(()=>{}),g.decode().catch(()=>{})]);
 if(m!==n)return;
 pr=g;ps='';ink();
 const d=T[v],x=cv.getContext('2d');cv.width=d.c.width;cv.height=d.c.height;
 draw=a=>{d.f(a);x.clearRect(0,0,cv.width,cv.height);x.drawImage(d.c,0,0)};
 go();
};
const go=()=>{
 if(!draw)return;
 const r=S.getBoundingClientRect(),W=innerWidth,H=$('.pin',S).offsetHeight,m=ph(),b=D[k];
 /* home-b only: after the last fact the bottle zooms back out and lies down where the next section's bottle is (NX), so the two read as one bottle */
 const p=NX?cl(-r.top/(r.height-H*(1+ZO+1))):cl(-r.top/(r.height-innerHeight)),o=NX?ez(cl((H*(2+ZO)-r.bottom)/(H*(ZO+.12)))):0;
 const len=size(),w=len*b.r;
 bt.style.width=w+'px';bt.style.height=len+'px';
 if(r.top>H||r.bottom<0)return;
 const t=ez(cl(p/A)),z=ez(cl((p-A)/(Z-A)));
 if(p<Z)draw(TURN[k+'-info'].off*(1-t));else if(NX)draw(TURN[k+'-info'].off*cl((o-.17)/.78));
 /* which item, and how far on the way to the next one */
 let i=0;while(i<3&&p>=E[i+1])i++;
 const q=i<3?ez(cl((p-E[i+1]+.05)/.05)):0,a=b.p[i],c=b.p[Math.min(3,i+1)],R=a.map((v,j)=>mix(v,c[j],q));
 const s0=mix((m?.5:.84)*H/len,R[4]/Q,z),s=o?s0*Math.pow(NX.offsetHeight/len/s0,o):s0,th=z*Math.PI/2+(S.id?.13*(1-t):0),fu=mix(mix(.5,(R[2]+R[3])/2,z),.5,o),fv=mix(mix(.5,1-(R[0]+R[1])/2,z),.5,o);
 const tx=mix((m?.5:.69)*W,W/2,o),ty=mix(mix(m?.68:.54,m?.66:.53,z),.5,o)*H;
 const dx=(fu-.5)*w*s,dy=(fv-.5)*len*s,ox=dx*Math.cos(th)-dy*Math.sin(th),oy=dx*Math.sin(th)+dy*Math.cos(th);
 bt.style.transform=`translate(${(tx-ox-w/2).toFixed(1)}px,${(ty-oy-len/2).toFixed(1)}px) rotate(${(th*180/Math.PI).toFixed(2)}deg) scale(${s.toFixed(4)})`;
 im.style.opacity=ik.style.opacity=Math.min(cl((p-A+.005)/.03),1-cl((o-.01)/.15));
 if(NX){S.classList.toggle('end',o>.04);S.classList.toggle('dim',p>Z-.05&&o<=.04);bt.style.visibility=r.bottom<H*1.8?'hidden':''}
 const g=Math.min(cl((p-Z+.04)/.05),1-cl(o/.12)),X=(R[1]-R[0])*len*s,Y=(R[3]-R[2])*w*s;
 sp.style.width=X.toFixed(1)+'px';sp.style.height=Y.toFixed(1)+'px';
 sp.style.transform=`translate(${(tx-X/2).toFixed(1)}px,${(ty-Y/2).toFixed(1)}px)`;
 sp.style.opacity=g;S.style.setProperty('--g2',g);sp.classList.toggle('tab',(q>.5?i+1:i)===2);sc.style.opacity=g;
 const c1=o>.04?9:p<Z-.03?0:1+i+(q>.5?1:0);
 if(c1!==cur){cur=c1;st.forEach((e,j)=>e.classList.toggle('on',j===c1));tb.forEach((e,j)=>e.classList.toggle('on',j===c1-1))}
};
$$('.two button',S).forEach(b=>b.onclick=()=>set(b.dataset.k));
tb.forEach((b,i)=>b.onclick=()=>{const y=S.getBoundingClientRect().top+scrollY+(S.offsetHeight-innerHeight)*(E[i]+.06);if(window.lenis)lenis.scrollTo(y);else scrollTo({top:y,behavior:'smooth'})});
if(calm){S.classList.add('still');return}
/* load the big photo only when you get near */
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();set(document.body.dataset.beer==='juicy'?'juicy':'hazy')}},{rootMargin:'2600px'}).observe(S);
L.onscroll(go);
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{ink();go()},200)});
})();
