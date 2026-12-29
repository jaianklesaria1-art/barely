# run from the site folder: python -I brew/make.py
HEAD=lambda n,t,css:f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>D{n}. {t}</title><link rel="icon" href="data:,"><link href="https://fonts.googleapis.com/css2?family=Fahkwang:wght@700&family=Jost:wght@400;600;700&family=Yellowtail&display=swap" rel="stylesheet"><link rel="stylesheet" href="home/brand.css"><link rel="stylesheet" href="brew/b.css"><style>{css}</style></head><body class="page" data-n="{n}">'''
LIB='<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>'
B='<div class="b"><img src="brew/m/open.webp" alt="Barely Hazy Wit bottle"><img class="cap" src="brew/m/cap.webp" alt=""></div>'
P={}
P[1]=('The bottle tips and pours','''
.st{height:900svh}.pin{background:#EFEDE5}.w1,.w2{left:0;right:0;text-align:center;will-change:transform}.w1{top:21svh}.w2{top:50svh}
canvas{inset:0;width:100%;height:100%}.tr{inset:0;display:flex;width:max-content;will-change:transform}
.pn{position:relative;flex:none;width:100vw;height:100%}.pn .no{position:absolute;font:700 min(62svh,40vw)/.8 var(--hf);color:#FFF6DC;opacity:.75;left:5vw;top:12svh}
.pn .tx{position:absolute;left:8vw;bottom:19svh;width:33vw}.pn h3{font-size:clamp(38px,5vw,92px);text-wrap:balance}.pn p{margin-top:18px;font-size:clamp(18px,1.5vw,24px);max-width:21em}
.pn .ph{position:absolute}.p1{left:46vw;top:11svh;width:min(30vw,52svh);height:72svh;rotate:-3deg}.p2{left:75vw;top:36svh;width:min(19vw,34svh);height:43svh;rotate:5deg}.pn:nth-child(even) .p1{rotate:3deg;top:14svh}.pn:nth-child(even) .p2{rotate:-5deg;top:12svh}
.bar{left:8vw;right:8vw;bottom:84px;height:3px;background:rgba(32,75,46,.25)}.bar i{position:absolute;inset:0;background:#204B2E;transform-origin:0 50%}
.fin{position:absolute;inset:0;display:grid;place-content:center end;padding-right:18vw;text-align:left}.fin h3{font-size:clamp(44px,7vw,130px)}.fin p{margin-top:16px;font-size:22px}
@media(max-width:760px){.w1{top:16svh}.w2{top:62svh}.big{font-size:21vw}.pn .no{font-size:38svh;top:8svh;left:auto;right:4vw}.p1{left:7vw;top:12svh;width:60vw;height:40svh}.p2,.pn:nth-child(even) .p2{left:58vw;top:36svh;width:34vw;height:22svh}.pn:nth-child(even) .p1{top:11svh}.pn .tx{left:7vw;right:7vw;width:auto;bottom:calc(84px + 5svh)}.pn h3{font-size:38px}.pn p{margin-top:10px}.fin{place-content:start center;padding:12svh 7vw 0;text-align:center}}''',
'''<section class="st" id="s"><div class="pin"><div class="w1 big">How we</div><div class="w2 big">brew</div><canvas id="c"></canvas><div id="items" class="abs" style="inset:0"></div>'''+B+'''<div class="tr" id="tr"></div><div class="bar" id="bar"><i></i></div><p class="hint" id="hint">Scroll to pour</p></div></section>''',
'''const {$,seg,ez,out,mix,cl,STEPS,PIC,med,rnd,ph}=B,b=$('.b'),cap=$('.cap'),tr=$('#tr'),draw=B.beer($('#c'));
tr.innerHTML=STEPS.map((s,i)=>`<article class="pn"><div class="no">${i+1}</div><div class="ph p1">${med(s)}</div><div class="ph p2">${s.v?`<img src="brew/m/${s.i}.webp" alt="">`:s.v2?`<video src="mix/clips/${s.v2}.mp4" poster="mix/clips/${s.v2}.jpg" muted loop playsinline preload="metadata"></video>`:`<img src="brew/m/${s.j}.webp" alt=""${s.j===s.i?' style="object-position:20% 50%;transform:scale(1.5)"':''}>`}</div><div class="tx"><h3>${s.t}</h3><p>${s.d}</p></div></article>`).join('')+'<article class="pn"><div class="fin"><h3>That&rsquo;s it.</h3><p>Brewed and bottled in Pune.</p></div></article>';
const I=[];for(let i=0;i<34;i++){const k=i%17<9?'grain':i%17<12?'hop':i%17<15?'orange':'peel',a=i*2.4+rnd(),w={grain:[16,30],hop:[62,120],orange:[90,170],peel:[80,130]}[k],e=document.createElement('div');e.className='it';const z=mix(w[0],w[1],rnd())*(ph()?.62:1);e.style.width=z+'px';e.innerHTML=`<img src="${PIC[k]}" alt="">`;$('#items').append(e);I.push({e,z,x:Math.cos(a)*mix(.24,.62,rnd()),y:Math.sin(a)*mix(.24,.6,rnd()),r:mix(-340,340,rnd()),d:rnd()*.35,g:mix(.1,.4,rnd())})}
B.run($('#s'),(p,t)=>{const W=innerWidth,H=innerHeight,m=ph(),bh=H*(m?.52:.74);b.style.setProperty('--bh',bh+'px');const bw=bh*397/1500;
 const tip=ez(seg(p,.035,.12)),gone=ez(seg(p,.2,.27)),slide=seg(p,.27,.94),N=STEPS.length,X=slide*N*W,back=ez(seg(p,.86,.95));
 let th=mix(0,m?128:118,tip),cx=mix(W/2,W*(m?.4:.36),tip),cy=mix(H*.5,H*(m?.3:.33),tip)-gone*H*1.1;
 if(back>0){th=mix(-30,0,back);cx=mix(W*1.2,W*(m?.5:.3),back);cy=H*(m?.62:.47)}
 b.style.transform=`translate(${cx-bw/2}px,${cy-bh/2}px) rotate(${th}deg)`;
 const cf=out(seg(p,.02,.09)),cd=ez(seg(p,.945,.985));cap.style.transform=back>0?`translateY(${-(1-cd)*H*.6}px)`:`translate(${cf*W*.32}px,${-cf*H*.55+cf*cf*H*.1}px) rotate(${cf*300}deg)`;cap.style.opacity=back>0?(cd>0?1:0):1-seg(cf,.9,1);
 $('.w1').style.transform=`translateX(${-tip*W*.16}px)`;$('.w2').style.transform=`translateX(${tip*W*.16}px)`;$('#hint').style.opacity=1-seg(p,0,.02);
 const fl=ez(seg(p,.095,.25)),y=mix(H+60,-60,fl),a=th*Math.PI/180,mx=cx+Math.sin(a)*bh*.485,my=cy-Math.cos(a)*bh*.485,on=tip>.8&&gone<.6&&back===0;
 draw(y,t,W,H,on?{x:mx,y:my,w:bw*.2*seg(tip,.8,1)*(1-seg(gone,.3,.6)),dx:bw*.5,to:mix(my,Math.max(my+4,y+20),seg(p,.085,.105))}:null);
 I.forEach(i=>{const q=out(cl((seg(p,.045,.17)-i.d*.4)/.7)),f=seg(p,.17,.4),X2=W/2+i.x*W*q-f*W*(1.15+i.g),Y=H*.42+i.y*H*q+q*q*H*.06+Math.sin(t*.9+i.r)*7*q;i.e.style.transform=`translate(${X2-i.z/2}px,${Y-i.z/2}px) rotate(${i.r*q+f*120}deg) scale(${q})`;i.e.style.visibility=q>0&&X2>-200?'visible':'hidden'});
 const inn=ez(seg(p,.225,.27));tr.style.transform=`translate(${(1-inn)*W-X}px,0)`;tr.style.visibility=inn>0?'visible':'hidden';$('#bar').style.opacity=inn*(1-seg(p,.93,.96));$('#bar i').style.transform=`scaleX(${cl(X/((N-1)*W))})`});''')
P[2]=('The bottle fills up as you scroll','''
.st{height:760svh}.pin{background:#12301D;color:#fff}.bg{inset:0;opacity:0;transition:opacity .7s}.bg.on{opacity:1}.bg>*{width:100%;height:100%;object-fit:cover;filter:brightness(.62) saturate(.8);scale:1.06}.bg::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(18,48,29,.25),rgba(18,48,29,.82))}
.word{left:0;right:0;top:31%;translate:0 -50%;text-align:center;color:#A8B893;opacity:0;transition:opacity .5s,transform .7s cubic-bezier(.2,.8,.2,1);transform:translateY(40px)}.word.on{opacity:.95;transform:none}.word.up{transform:translateY(-40px)}
.word.big{font-size:clamp(56px,15.5vw,300px)}
.tx{left:6vw;bottom:15svh;width:25vw;opacity:0;transition:opacity .4s}.tx.on{opacity:1}.tx h2{font-size:clamp(30px,2.9vw,52px)}.tx p{margin-top:14px;font-size:clamp(18px,1.4vw,22px)}
.dots{right:6vw;bottom:15svh;display:grid;gap:7px;font-weight:600;font-size:18px}.dots span{opacity:.5;transition:opacity .3s}.dots .on{opacity:1}.dots b{display:inline-block;width:1.4em}
.b .liq{-webkit-mask:url(brew/m/shape.webp) center/100% 100%;mask:url(brew/m/shape.webp) center/100% 100%}.b .lab{will-change:clip-path}
.intro{left:0;right:0;top:50%;translate:0 -50%}.intro h1{font-size:clamp(56px,9.5vw,190px);display:grid;grid-template-columns:1fr 1fr;gap:20vw;white-space:nowrap}.intro h1 span:first-child{text-align:right}
@media(max-width:760px){.word{top:30%}.word.big{font-size:21vw}.tx{left:16px;right:16px;width:auto;bottom:84px;text-align:center}.tx h2{font-size:32px}.tx p{margin-top:8px}.dots{display:none}.intro{top:9svh}.intro h1{display:block;text-align:center;font-size:12vw}}''',
'''<section class="st" id="s"><div class="pin"><div id="bgs" class="abs" style="inset:0"></div><div id="ws" class="abs" style="inset:0"></div><div class="intro" id="intro"><h1><span>How we</span> <span>brew</span></h1></div><div class="b"><canvas class="liq" width="397" height="1500"></canvas><img src="brew/m/glass.webp" alt="Barely bottle filling up"><img class="lab" src="brew/m/label.webp" alt=""><img class="cap" src="brew/m/cap.webp" alt=""></div><div id="ts" class="abs" style="inset:0"></div><div class="dots" id="dots"></div></div></section>''',
'''const {$,$$,seg,ez,out,mix,cl,STEPS,med,ph}=B,b=$('.b'),cap=$('.cap'),lab=$('.lab'),x=$('.liq').getContext('2d');
$('#bgs').innerHTML=STEPS.map(s=>`<div class="bg abs">${med(s)}</div>`).join('');$('#ws').innerHTML=STEPS.map(s=>`<div class="word big abs">${s.s}</div>`).join('');$('#ts').innerHTML=STEPS.map(s=>`<div class="tx abs"><h2>${s.t}</h2><p>${s.d}</p></div>`).join('');$('#dots').innerHTML=STEPS.map((s,i)=>`<span><b>${i+1}</b>${s.s}</span>`).join('');
const G=[['bg'],['word'],['tx']].map(c=>$$('.'+c)),D=$$('#dots span'),U=Array.from({length:40},()=>[B.rnd(),B.rnd(),B.rnd()]);let last=-2;
B.run($('#s'),(p,t)=>{const W=innerWidth,H=innerHeight,m=ph(),bh=H*(m?.5:.8),bw=bh*397/1500;b.style.setProperty('--bh',bh+'px');
 const q=seg(p,.05,.97)*6,i=p<.05?-1:Math.min(5,Math.floor(q));if(i!==last){G.forEach(g=>g.forEach((e,k)=>{e.classList.toggle('on',k===i);e.classList.toggle('up',k<i)}));D.forEach((e,k)=>e.classList.toggle('on',k===i));$('#intro').style.cssText=`transition:opacity .4s;opacity:${i<0?1:0}`;last=i}
 b.style.transform=`translate(${W/2-bw/2}px,${(m?H*.4:H*.49)-bh/2+Math.sin(t*.8)*4}px) rotate(${Math.sin(p*20)*2.2}deg)`;
 const f=ez(cl(q/4.6)),y=mix(1495,190,f),w=X=>y+Math.sin(X/60+t*2.4)*7*(f>0&&f<1?1:.4);x.clearRect(0,0,397,1500);
 if(f>0){const g=x.createLinearGradient(0,y,0,1500);g.addColorStop(0,'#FFD27A');g.addColorStop(1,'#E8A032');x.fillStyle=g;x.beginPath();x.moveTo(0,1500);for(let X=0;X<=400;X+=10)x.lineTo(X,w(X));x.lineTo(400,1500);x.fill();x.fillStyle='rgba(255,248,225,.75)';U.forEach(([a,c,r])=>{const Y=1490-((c+t*(.05+r*.08))%1)*(1490-y);x.beginPath();x.arc(20+a*357,Y,2+r*5,0,7);x.fill()});x.fillStyle='#FFF6DC';x.beginPath();x.moveTo(0,w(0)+34);for(let X=0;X<=400;X+=10)x.lineTo(X,w(X)-8);for(let X=400;X>=0;X-=10)x.lineTo(X,w(X+40)+30);x.fill()}
 lab.style.clipPath=`inset(0 ${100-ez(seg(q,4.75,5.3))*100}% 0 0)`;const c=ez(seg(q,5.35,5.8));cap.style.transform=`translateY(${-(1-c)*bh*.5}px) rotate(${(1-c)*40}deg)`;cap.style.opacity=seg(c,0,.15)});''')
P[3]=('The bottle travels down the page','''
.pg{position:relative;background:#FFFEFA;overflow:clip;padding:26svh 0 16svh}.pg>h1{text-align:center;position:relative;z-index:1;margin-bottom:14svh}
#ln{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}#ln path{fill:none;stroke:#A8B893;stroke-width:16;stroke-linecap:round}
.row{position:relative;z-index:1;min-height:92svh;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:22vw;padding:0 7vw}.row:nth-of-type(even) .ph{order:2}.row .ph{height:min(74svh,46vw)}.row .no{font:700 clamp(80px,9vw,170px)/.8 var(--hf);color:#A8B893}.row h2{font-size:clamp(36px,4vw,74px);margin-top:18px;text-wrap:balance}.row p{margin-top:16px;font-size:clamp(18px,1.4vw,22px);max-width:20em}
.lay{position:absolute;inset:0;z-index:3;pointer-events:none}.lay .pin{overflow:visible;overflow-x:clip}.b canvas{width:100%;height:100%;filter:drop-shadow(0 26px 26px rgba(18,48,29,.35))}
@media(max-width:760px){.pg{padding-top:20svh}.pg>h1{font-size:15vw;margin-bottom:52svh}.row{grid-template-columns:1fr;gap:22px;padding:0 16px;min-height:0;margin-bottom:12svh}.row .ph,.row:nth-of-type(even) .ph{order:0;height:48svh;width:100%}.row>*{width:66vw}.row .no{display:none}.row h2{margin:0;font-size:36px}.row p{margin-top:8px}#ln path{stroke-width:10}}''',
'''<section class="pg" id="s"><svg id="ln" aria-hidden="true"><path></path></svg><h1 class="big" style="font-size:clamp(56px,11vw,210px)">How we brew</h1><div id="rows"></div><div class="lay"><div class="pin"><div class="b"><canvas></canvas></div></div></div></section>''',
'''const {$,$$,seg,ez,mix,cl,STEPS,med,ph}=B,s=$('#s'),b=$('.b'),path=$('#ln path');
$('#rows').innerHTML=STEPS.map((k,i)=>`<section class="row"><div class="ph">${med(k)}</div><div><div class="no">${i+1}</div><h2>${k.t}</h2><p>${k.d}</p></div></section>`).join('');
let turn=null;L.turn($('.b canvas'),'hazy').then(f=>turn=f);let K=[],Len=0;
const lay=()=>{const m=ph(),W=innerWidth,T=s.getBoundingClientRect().top,R=$$('.row');K=[[W/2,innerHeight*.62]];R.forEach((r,i)=>{const e=r.getBoundingClientRect(),h=m?$('.ph',r).getBoundingClientRect():e;K.push([m?W*(i%2?.86:.84):W*(i%2?.47:.53),h.top-T+h.height/2])});K.push([W/2,s.offsetHeight-innerHeight*.45]);
 let d=`M${K[0]}`;for(let i=1;i<K.length;i++){const a=K[i-1],c=K[i],h=(c[1]-a[1])/2,o=W*(m?.05:.075)*(i%2?1:-1);d+=`C${a[0]+o},${a[1]+h*.7} ${c[0]+o},${c[1]-h*.7} ${c}`}path.setAttribute('d',d);Len=path.getTotalLength();path.style.strokeDasharray=Len};
lay();addEventListener('resize',lay);document.fonts.ready.then(lay);addEventListener('load',lay);
B.run(s,(p,t)=>{const H=innerHeight,m=ph(),bh=H*(m?.4:.7),bw=bh*397/1500;b.style.setProperty('--bh',bh+'px');const sy=p*(s.offsetHeight-H),mid=mix(H*.62,H*(m?.42:.5),seg(sy,0,H*.7)),y=sy+mid;
 let i=0;while(i<K.length-2&&y>K[i+1][1])i++;let a=0,z=Len;for(let k=0;k<16;k++){const c=(a+z)/2;path.getPointAtLength(c).y<y?a=c:z=c}const q=seg(y,K[i][1],K[i+1][1]),X=path.getPointAtLength(a).x,side=(i%2?-1:1)*Math.sin(q*Math.PI);
 b.style.transform=`translate(${X-bw/2}px,${mid-bh/2}px) rotate(${side*(m?9:13)}deg)`;if(turn)turn(Math.sin(q*Math.PI)*125);
 path.style.strokeDashoffset=Len-a});''')
P[4]=('A wheel that turns to the next step','''
.st{height:700svh}.pin{transition:background .8s,color .6s;background:#204B2E;color:#fff}
.ring{border:2px solid currentColor;border-radius:50%;opacity:.28;left:0;top:0}.o{position:absolute;left:0;top:0;border-radius:50%;overflow:hidden;will-change:transform;background:#12301D}.o>*{width:100%;height:100%;object-fit:cover}
.tx{left:6vw;top:50%;translate:0 -50%;width:27vw;opacity:0;transform:translateY(34px);transition:opacity .45s,transform .6s cubic-bezier(.2,.8,.2,1)}.tx.on{opacity:1;transform:none}.tx.up{transform:translateY(-34px)}.tx .no{font:700 clamp(70px,8vw,150px)/.85 var(--hf);opacity:.5}.tx h2{font-size:clamp(36px,4.2vw,78px);margin-top:14px;text-wrap:balance}.tx p{margin-top:16px;font-size:clamp(18px,1.4vw,22px);max-width:19em}
.ttl{left:6vw;top:5svh;font:400 clamp(34px,3vw,54px)/1 Yellowtail,cursive}
@media(max-width:760px){.ttl{left:0;right:0;text-align:center;top:4svh}.tx{left:20px;right:20px;width:auto;top:11svh;translate:none;text-align:center}.tx .no{display:none}.tx h2{font-size:36px;margin:0}.tx p{margin:8px auto 0}}''',
'''<section class="st" id="s"><div class="pin"><div class="ttl">How we brew</div><div id="items" class="abs" style="inset:0"></div><div class="ring"></div>'''+B+'''<div id="os" class="abs" style="inset:0"></div><div id="ts" class="abs" style="inset:0"></div></div></section>''',
'''const {$,$$,seg,ez,mix,cl,STEPS,PIC,med,ph,rnd}=B,b=$('.b'),pin=$('.pin'),ring=$('.ring');
const C=[['#204B2E','#fff'],['#A8B893','#204B2E'],['#12301D','#fff'],['#EDBE5B','#204B2E'],['#EFEDE5','#204B2E'],['#204B2E','#fff']];
$('#os').innerHTML=STEPS.map(s=>`<div class="o">${med(s)}</div>`).join('');$('#ts').innerHTML=STEPS.map((s,i)=>`<div class="tx abs"><div class="no">${i+1}</div><h2>${s.t}</h2><p>${s.d}</p></div>`).join('');
/* ingredients that fall past for each step */
const SP=[[.44,.06],[.93,.1],[.96,.72],[.5,.92],[.86,.95],[.38,.86],[.7,.03],[.985,.42]],MP=[[.06,.38],[.95,.36],[.05,.9],[.95,.88],[.5,.97],[.98,.62],[.02,.64]],I=[];
STEPS.forEach((s,k)=>(ph()?MP:SP).forEach(([x,y],j)=>{const r={grain:[34,58],hop:[90,150],orange:[110,190],peel:[100,150]}[s.k],z=mix(r[0],r[1],rnd())*(ph()?.6:1),e=document.createElement('div');e.className='it';e.style.width=z+'px';e.innerHTML=`<img src="${PIC[s.k]}" alt="">`;$('#items').append(e);I.push({e,k,x,y,z,r:rnd()*360,d:rnd()*.25})}));
const O=$$('.o'),T=$$('.tx');let last=-1;
B.run($('#s'),(p,t)=>{const W=innerWidth,H=innerHeight,m=ph(),bh=H*(m?.36:.6),bw=bh*397/1500;b.style.setProperty('--bh',bh+'px');
 const cx=W*(m?.5:.68),cy=H*(m?.64:.5),R=m?Math.min(W*.4,H*.24):Math.min(H*.38,W*.27),u=p*5.4,k=Math.min(5,Math.floor(u+.5)),fr=u-Math.floor(u),v=Math.min(5,Math.floor(u)+ez(seg(fr,.22,.78)));
 if(k!==last){pin.style.background=C[k][0];pin.style.color=C[k][1];T.forEach((e,i)=>{e.classList.toggle('on',i===k);e.classList.toggle('up',i<k)});last=k}
 ring.style.width=ring.style.height=2*R+'px';ring.style.transform=`translate(${cx-R}px,${cy-R}px)`;
 b.style.transform=`translate(${cx-bw/2}px,${cy-bh/2+Math.sin(t*.8)*3}px) rotate(${Math.sin((v-Math.floor(v))*Math.PI)*-14}deg)`;
 O.forEach((e,i)=>{const a=(m?-90:180)+(i-v)*60,g=a*Math.PI/180,n=1-cl(Math.abs(i-v)),D=(m?H*.105:H*.17)*(1+n*(m?.42:.75));e.style.width=e.style.height=D+'px';e.style.transform=`translate(${cx+Math.cos(g)*R*(1+n*(m?.12:.1))-D/2}px,${cy+Math.sin(g)*R*(1+n*(m?.12:.1))-D/2}px)`});
 I.forEach(i=>{const a=v-i.k,q=a<0?ez(cl((a+.75-i.d)/.5)):1,o=a>0?ez(cl((a-.1-i.d)/.5)):0,Y=mix(-.25,i.y,q)+o*1.2;i.e.style.visibility=q>0&&o<1?'visible':'hidden';i.e.style.transform=`translate(${i.x*W-i.z/2}px,${Y*H-i.z/2+Math.sin(t+i.r)*5}px) rotate(${i.r+(q+o)*90}deg)`})});''')
for n,(t,css,html,js) in P.items():
    L=LIB+('<script src="mix/turn-data.js"></script><script>window.L={$:s=>document.querySelector(s),$$:s=>[...document.querySelectorAll(s)],calm:false,ph:()=>innerWidth<=760}</script><script src="mix/m.js"></script>' if n==3 else '')
    open(f'brew-d{n}.html','w',encoding='utf-8').write(HEAD(n,t,css)+html+L+'<script src="brew/b.js"></script><script>(()=>{'+js+'})()</script></body></html>')
