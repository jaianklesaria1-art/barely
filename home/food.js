/* PREVIEW: four phone designs for the food section. home-b.html?food=1 to 10 */
(()=>{const {$,$$,calm,ph}=L,k=new URLSearchParams(location.search).get('food')||'5',fd=$('.fdn'),fc=$('.fcs'),ds=$$('.fcd',fd);
document.body.dataset.food=k;let i=0,on=false,tm=0;
const cap=document.createElement('div'),sl=document.createElement('div');cap.className='fcap';cap.setAttribute('aria-hidden','true');sl.className='fsl';fc.append(sl,cap);
const op=n=>{i=n;ds.forEach((d,j)=>d.classList.toggle('op',j===n))},say=n=>{cap.innerHTML=`<b>${$('h3',ds[n]).textContent} + ${$('b',ds[n]).textContent.replace('.','')}</b><span>${$('span',ds[n]).textContent}</span>`;cap.classList.remove('no')};
let start=()=>{},stop=()=>clearTimeout(tm);
if(k==='1'||k==='5'||k==='8'){const Q=k!=='1';let A=[],raf=0;const F={slot:sl,len:200,rot:0};
 const lay=()=>{if(!ph()){window.FOOD=null;return}window.FOOD=F;const w=fc.clientWidth,h=fc.clientHeight-84,d=Q?w*.36:Math.min(w*.37,h*.3),e=Q?h*.32:d,dx=Q?w/2-d/2-14:w/2-d*.6-8,dy=Q?h/2-e/2-10:h/2-d*.6-4,P=[[-dx,-dy],[dx,-dy],[-dx,dy],[dx,dy]];
  A=P.map(([x,y])=>Math.atan2(y,x)*180/Math.PI);fc.style.setProperty('--my',h/2+'px');ds.forEach((g,j)=>{g.style.setProperty('--d',d+'px');g.style.setProperty('--e',e+'px');g.style.setProperty('--x',w/2+P[j][0]+'px');g.style.setProperty('--y',h/2+P[j][1]+'px')});
  sl.style.cssText=`left:${w/2-1}px;top:${h/2-1}px;width:2px;height:2px`;F.len=Q?Math.min(w*.58,2*Math.hypot(dx-d/2,dy-e/2)-4):Math.min(w*.62,2*(Math.hypot(dx,dy)-d*.62)-6)};
 lay();new ResizeObserver(lay).observe(fc);const seq=[1,2,0,3];let s=-1;
 const turn=()=>{s=(s+1)%4;const n=seq[s],a=F.rot,g=(((A[n]-a)%360)+360)%360,b=a+g+(g<170?360:0),t0=performance.now(),T=2300;ds.forEach(d=>d.classList.remove('op'));cap.classList.add('no');
  const f=q=>{const t=Math.min(1,(q-t0)/T);F.rot=a+(b-a)*t*t*t*(t*(t*6-15)+10);if(t<1&&on)raf=requestAnimationFrame(f);else if(on){op(n);say(n);tm=setTimeout(turn,k==='8'?1900:1500)}};raf=requestAnimationFrame(f)};
 start=()=>{if(calm){F.rot=A[1];op(1);say(1)}else turn()};stop=()=>{clearTimeout(tm);cancelAnimationFrame(raf)}}
else if(k==='2'){const F={slot:sl,len:0,rot:-4};const lay=()=>{if(!ph()){window.FOOD=null;return}window.FOOD=F;const a=ds[0],b=ds[2],y=(a.offsetTop+a.offsetHeight+b.offsetTop)/2+4;sl.style.cssText=`left:50%;top:${y}px;width:2px;height:2px`;F.len=Math.min(innerWidth*.72,(b.offsetTop-a.offsetTop-a.offsetHeight)*3.1)};lay();new ResizeObserver(lay).observe(fc);start=()=>fc.classList.add('in2');if(calm)start()}
else if(k==='6'){const F={slot:sl,len:200,rot:-90},tb=document.createElement('div');tb.className='ftb';fc.prepend(tb);let w,h,d,a0=0,raf=0;
 /* plates sit at a quarter turn each; 90 degrees is the front */
 const put=()=>ds.forEach((e,j)=>{const g=(a0+90+j*90)*Math.PI/180,x=Math.cos(g),y=Math.sin(g),z=.98+.42*y;e.style.transform=`translate(${(w/2+x*w*.33-d/2).toFixed(1)}px,${(h*.49+y*h*.27-d/2).toFixed(1)}px) scale(${z.toFixed(3)})`;e.style.zIndex=y>.05?2:0});
 const lay=()=>{if(!ph()){window.FOOD=null;return}window.FOOD=F;w=fc.clientWidth;h=fc.clientHeight-74;d=Math.min(w*.36,h*.31);ds.forEach(e=>e.style.setProperty('--d',d+'px'));tb.style.cssText=`width:${w*1.04}px;height:${h*.8}px;top:${h*.52}px`;sl.style.cssText=`left:${w/2-1}px;top:${h*.4}px;width:2px;height:2px`;F.len=h*.6;put()};
 lay();new ResizeObserver(lay).observe(fc);let n=0;say(0);
 const turn=()=>{const a=a0,t0=performance.now();n=(n+1)%4;cap.classList.add('no');const f=q=>{const t=Math.min(1,(q-t0)/950),v=t<.5?4*t*t*t:1-(2-2*t)**3/2;a0=a-90*v;put();if(t<1&&on)raf=requestAnimationFrame(f);else{a0=a-90;put();say(n);if(on)tm=setTimeout(turn,1500)}};raf=requestAnimationFrame(f)};
 if(!calm)start=()=>tm=setTimeout(turn,1300)}
else if(k==='9'){const F={slot:sl,len:200,rot:-90};let w=0,h=0,sd=1,raf=0,x=0,want=-1;const E=t=>t<.5?2*t*t:1-(2-2*t)**2/2;
 const at=(v,g)=>{x=v;F.rot=-90+g;sl.style.cssText=`left:${v-1}px;top:${h*.37-1}px;width:2px;height:2px`},lay=()=>{if(!ph()){window.FOOD=null;return}window.FOOD=F;w=fc.clientWidth;h=fc.clientHeight;F.len=Math.min(h*.6,w*.95);if(!raf)at(sd>0?w*.84:w*.16,0)};
 cap.removeAttribute('aria-hidden');cap.innerHTML=ds.map(d=>`<button type="button">${$('h3',d).textContent}</button>`).join('');const bs=$$('button',cap),mark=n=>bs.forEach((e,j)=>e.classList.toggle('o',j===n));
 lay();new ResizeObserver(lay).observe(fc);op(0);mark(0);
 /* the bottle leaves at its own side, then crosses the photo and uncovers the next one behind it */
 const turn=to=>{const n=typeof to==='number'?to:(i+1)%4;if(n===i)return;const N=ds[n],s=sd,x0=x,o=s>0?w+50:-50,z=s>0?-50:w+50,r=s>0?w*.16:w*.84,t0=performance.now(),clip=v=>N.style.clipPath=s>0?`inset(0 0 0 ${Math.max(0,v)}px)`:`inset(0 ${Math.max(0,w-v)}px 0 0)`;let dn=false;clip(s>0?w:0);N.classList.add('nx');mark(n);
  const f=q=>{const t=Math.max(0,q-t0);if(t<320)at(x0+(o-x0)*E(t/320),0);else if(t<1420){const v=E((t-320)/1100);at(o+(z-o)*v,-s*9*Math.sin(v*Math.PI));clip(x)}else{if(!dn){dn=true;N.style.clipPath='';op(n);N.classList.remove('nx');sd=-s}const v=Math.min(1,(t-1420)/420);at(z+(r-z)*(1-(1-v)**3),0);if(v===1){raf=0;if(on&&want<0)tm=setTimeout(turn,1500);return}}raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
 bs.forEach((e,j)=>e.addEventListener('click',()=>{if(raf)return;clearTimeout(tm);want=j;if(calm){op(j);mark(j)}else turn(j)}));
 if(!calm)start=()=>{if(want<0&&!raf)tm=setTimeout(turn,1300)}}
else if(k==='10'){const F={slot:sl,len:200,rot:-104};let w=0,h=0,u=.64,v=.6;const G=3,T=[[.64,.6],[.36,.6],[.64,.4],[.36,.4]],R=[-104,-76,-104,-76];
 const put=()=>{const x=w*u,y=h*v;ds.forEach((d,j)=>{const r=j%2,b=j>1;d.style.cssText=`left:${r?x+G:0}px;top:${b?y+G:0}px;width:${r?w-x-G:x-G}px;height:${b?h-y-G:y-G}px`});sl.style.cssText=`left:${x-1}px;top:${y-1}px;width:2px;height:2px`},lay=()=>{if(!ph()){window.FOOD=null;return}window.FOOD=F;w=fc.clientWidth;h=fc.clientHeight;F.len=Math.min(h*.42,w*.66);put()};
 lay();new ResizeObserver(lay).observe(fc);op(0);
 const turn=()=>{const n=[1,3,0,2][i],a=[u,v,F.rot],b=[...T[n],R[n]],t0=performance.now();op(n);const f=q=>{const t=Math.max(0,Math.min(1,(q-t0)/900)),e=t<.5?4*t*t*t:1-(2-2*t)**3/2;u=a[0]+(b[0]-a[0])*e;v=a[1]+(b[1]-a[1])*e;F.rot=a[2]+(b[2]-a[2])*e;put();if(t<1)requestAnimationFrame(f);else if(on)tm=setTimeout(turn,1500)};requestAnimationFrame(f)};
 if(!calm)start=()=>{clearTimeout(tm);tm=setTimeout(turn,1500)}}
else if(k==='7'){let o=[0,1,2,3];const put=()=>o.forEach((j,p)=>ds[j].dataset.p=p);put();
 const toss=()=>{const j=o[0];ds[j].classList.add('fly');setTimeout(()=>{o=[...o.slice(1),j];put()},170);setTimeout(()=>{const e=ds[j];e.style.transition='none';e.classList.remove('fly');void e.offsetWidth;e.style.transition=''},560);tm=setTimeout(toss,2300)};if(!calm)start=()=>tm=setTimeout(toss,1700)}
else{if(k==='3')cap.innerHTML='<i></i><i></i><i></i><i></i>';const go=n=>{op(n);if(k==='3')$$('i',cap).forEach((e,j)=>e.classList.toggle('o',j===n))};go(0);if(!calm)start=()=>{tm=setTimeout(function f(){go((i+1)%4);tm=setTimeout(f,k==='3'?2600:2000)},k==='3'?2400:1800)}}
new IntersectionObserver(e=>{const v=e[e.length-1].intersectionRatio>=(on?.6:.72);if(v===on||!ph())return;on=v;document.body.classList.toggle('fon',v);stop();if(v)start()},{threshold:[0,.6,.72]}).observe(fd);
})();
