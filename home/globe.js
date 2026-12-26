/* Where to find us globe: vanilla port of Jai's cobe TestimonialGlobe (same projection, pins, leader line, autoplay).
   All 10 bars are in Pune, so the pins fan out around the Pune point in their real relative layout. */
(()=>{const {$,$$}=L,reduce=L.calm,root=$('#gl');if(!root)return;
  const LOGOS=['murphies','bntr','grove','layers','trooh','oi','leplaisir','malaka','sante','gulp'],NAMES=['Murphies','BNTR','Grove','Layers','Trooh','Oi Brewing Co.','Le Plaisir','Malaka Spice','Santé','Gulp Beer Garden'];
  const PUNE=[18.5204,73.8567];
  // relative layout from real coordinates (illustrated-map units, 1000x600), area, exact?
  const BARS=[[905,392,'Koregaon Park',1],[955,300,'Koregaon Park',1],[300,95,'Baner',0],[92,205,'Baner',1],[935,175,'Kalyani Nagar',1],[790,128,'Kalyani Nagar',1],[420,538,'Deccan',1],[830,455,'Koregaon Park',1],[700,430,'Koregaon Park',1],[595,455,'FC Road',0]];
  const COL={'Koregaon Park':'#CDAF7A','Kalyani Nagar':'#F1EADB','Baner':'#8FB79B','Deccan':'#B98B4E','FC Road':'#B98B4E'};
  const LU=f=>`home/bars/${f}.webp`;
  const R=.8,THETA=.32,ALT=.05,TURN=1200,IV=3600;
  const toC=(lat,lng)=>{const la=lat*Math.PI/180,lo=lng*Math.PI/180-Math.PI,c=Math.cos(la);return [-c*Math.cos(lo),Math.sin(la),c*Math.sin(lo)]};
  const project=([x,y,z],phi,th)=>{const cp=Math.cos(phi),sp=Math.sin(phi),ct=Math.cos(th),st=Math.sin(th),r=R*(1+ALT);
    const sx=(cp*x+sp*z)*r,sy=(sp*st*x+ct*y-cp*st*z)*r,d=-sp*ct*x+st*y+cp*ct*z;return {x:(sx+1)/2,y:(1-sy)/2,depth:d}};
  const facing=lng=>3*Math.PI/2-lng*Math.PI/180,near=(f,a)=>a+2*Math.PI*Math.round((f-a)/(2*Math.PI));
  const sm=t=>t*t*(3-2*t),cl=v=>Math.min(1,Math.max(0,v)),ease=t=>t>=1?1:(1-Math.pow(2,-10*t))/(1-Math.pow(2,-10));
  const box=$('#glBox'),host=$('#glCanvas'),pinsEl=$('#glPins'),pune=$('#glPune'),card=$('#glCard'),num=$('#glNum'),wrap=$('#glCardWrap');
  // stars outside the sphere
  {let sd=11;const r=()=>(sd=(sd*1103515245+12345)&0x7fffffff)/0x7fffffff;const st=box.querySelector('.gl-stars');let n=0;
   while(n<36){const x=.02+r()*.96,y=.02+r()*.96;if(Math.hypot(x-.5,y-.5)<.44)continue;const i=document.createElement('i'),z=r()<.75?1:2;
     i.style.cssText=`left:${x*100}%;top:${y*100}%;width:${z}px;height:${z}px;--de:${(r()*4).toFixed(2)}s;--du:${(2.5+r()*3).toFixed(2)}s`;st.appendChild(i);n++}}
  // pins
  const cx=BARS.reduce((a,b)=>a+b[0],0)/BARS.length,cy=BARS.reduce((a,b)=>a+b[1],0)/BARS.length;
  const NS='http://www.w3.org/2000/svg',spokes=document.createElementNS(NS,'svg');spokes.setAttribute('class','gl-spokes');box.insertBefore(spokes,pinsEl);
  const pins=BARS.map((b,i)=>{const el=document.createElement('button');el.type='button';el.className='gl-pin';el.setAttribute('aria-label','Show '+NAMES[i]+', '+b[2]);
    el.style.setProperty('--c',COL[b[2]]);el.style.setProperty('--pd',(i%5)*.6+'s');
    el.innerHTML=`<span class="pg" aria-hidden="true"></span><span class="fc"><img src="${LU(LOGOS[i])}" alt="" draggable="false"></span><span class="tt">${NAMES[i]}</span>`;
    el.addEventListener('click',()=>{if(s.moved){s.moved=false;return}feature(i,true)});
    el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){s.hover=true;feature(i,false)}});
    el.addEventListener('pointerleave',()=>{s.hover=false});
    el.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();step(k);pins[cur].focus({preventScroll:true})}});
    pinsEl.appendChild(el);const ln=document.createElementNS(NS,'line');spokes.appendChild(ln);return {el,ln,dx:(b[0]-cx),dy:(b[1]-cy)}});
  const s={settled:true,phi:facing(PUNE[1]),theta:THETA,vel:0,drag:false,pressed:false,moved:false,px:0,lx:0,lt:0,turn:null,hover:false,touched:0,inView:false,size:0,lastUser:0};
  const V=toC(...PUNE);let cur=0,globe=null,raf=0,last=0,auto=0,growT=0;
  function step(d){feature((cur+d+BARS.length)%BARS.length,true)}
  $('#glPrev').onclick=()=>step(-1);$('#glNext').onclick=()=>step(1);
  function render(i){const b=BARS[i],q=encodeURIComponent(NAMES[i]+' '+b[2]+' Pune');card.style.setProperty('--c',COL[b[2]]);
    card.innerHTML=`<div class="q">${b[2]}</div><blockquote>Ask for <b>Barely</b> at ${NAMES[i]}. Same clink, clear head tomorrow.</blockquote>
      <figcaption><img src="${LU(LOGOS[i])}" alt=""><span class="who"><b>${NAMES[i]}</b><small>${b[2]}, Pune</small></span><a class="go" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Open in Maps</a></figcaption>${b[3]?'':'<span class="ap">Check the exact spot on the map before you go.</span>'}`;
    card.classList.remove('in');void card.offsetWidth;card.classList.add('in');num.textContent=String(i+1).padStart(2,'0')+' / '+String(BARS.length).padStart(2,'0')}
  function feature(i,user){if(user){s.lastUser=Date.now()}if(i===cur&&card.innerHTML)return;cur=i;pins.forEach((p,k)=>{p.el.classList.toggle('on',k===i);p.el.setAttribute('aria-current',k===i?'true':'false')});render(i);growT=performance.now();kick()}
  // fan geometry (px) scales with the globe
  function place(now){const d=s.size;if(!d)return;const pt=project(V,s.phi,s.theta),px=pt.x*d,py=pt.y*d;
    const vis=pt.depth>0?.35+.65*sm(cl(pt.depth/.3)):0,ps=Math.round(Math.max(34,Math.min(46,d*.1))),O=offs(d,ps);
    pune.style.opacity=vis;pune.style.transform=`translate(${px-5}px,${py-10}px)`;
    pins.forEach((p,i)=>{const x=px+O[i][0],y=py+O[i][1];p.el.style.setProperty('--ps',ps+'px');p.el.style.opacity=vis;p.el.style.pointerEvents=vis>.4?'auto':'none';
      p.el.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`;p.el.style.zIndex=i===cur?20:10;
      p.ln.setAttribute('x1',px);p.ln.setAttribute('y1',py);p.ln.setAttribute('x2',x);p.ln.setAttribute('y2',y);p.ln.style.opacity=vis;p.x=x;p.y=y});
    // leader line featured pin -> card (wide layout)
    const g=$('#glLeadG'),wide=innerWidth>900;if(!wide||vis<.5||s.turn){g.style.opacity=0;return}
    const rr=root.getBoundingClientRect(),br=box.getBoundingClientRect(),cr=wrap.getBoundingClientRect(),P=pins[cur];
    const x0=br.left-rr.left+P.x,y0=br.top-rr.top+P.y,ax=cr.left-rr.left,ay=cr.top-rr.top+Math.min(44,cr.height/2),dx=ax-x0,dy=ay-y0,dist=Math.hypot(dx,dy)||1,gap=ps/2*1.35+6;
    const grow=reduce?1:sm(cl((now-growT)/360)),sx=x0+dx/dist*gap,sy=y0+dy/dist*gap,len=Math.max(0,dist-gap)*grow;
    $('#glLeadL').style.transform=`translate(${sx}px,${sy}px) rotate(${Math.atan2(dy,dx)}rad) scaleX(${Math.max(.001,len)})`;
    $('#glLeadA').style.transform=`translate(${sx}px,${sy}px)`;$('#glLeadB').style.transform=`translate(${ax}px,${ay}px) scale(${grow>=1?1:0})`;g.style.opacity=1;
    s.growing=grow<1}
  /* spread pins so none overlap each other or the Pune label (relaxed once per size) */
  let oK='',oV=null;
  function offs(d,ps){const key=d+':'+ps;if(key===oK)return oV;const k=d/1000*.74,lim=d*.36,gap=ps*1.12;
    const P=pins.map(p=>[p.dx*k,p.dy*k*1.25]),F=[[24,0,34]];// label: centre x,y, radius
    for(let it=0;it<120;it++){for(let a=0;a<P.length;a++){for(let b=a+1;b<P.length;b++){const dx=P[b][0]-P[a][0],dy=P[b][1]-P[a][1],dd=Math.hypot(dx,dy)||.01;if(dd<gap){const m=(gap-dd)/2/dd;P[a][0]-=dx*m;P[a][1]-=dy*m;P[b][0]+=dx*m;P[b][1]+=dy*m}}
        for(const f of F){const dx=P[a][0]-f[0],dy=P[a][1]-f[1],dd=Math.hypot(dx,dy)||.01,mn=f[2]+ps/2;if(dd<mn){P[a][0]+=dx/dd*(mn-dd);P[a][1]+=dy/dd*(mn-dd)}}
        const r=Math.hypot(P[a][0],P[a][1]);if(r>lim){P[a][0]*=lim/r;P[a][1]*=lim/r}}}
    oK=key;oV=P;return P}
  const home=()=>near(s.phi,facing(PUNE[1]));
  function frame(now){raf=0;const dt=last?Math.min((now-last)/1000,.1):0;last=now;
    if(s.turn){const t=reduce?1:cl((now-s.turn.t0)/TURN);s.phi=s.turn.from+(s.turn.to-s.turn.from)*ease(t);if(t>=1){s.turn=null;s.settled=true}}
    else if(!s.drag){if(Math.abs(s.vel)>1e-4){const st=dt*60;s.phi+=s.vel*st;s.vel*=Math.pow(.92,st)}
      else{s.vel=0;if(!reduce)s.wob=(s.wob||0)+dt;const tgt=home()+(reduce?0:Math.sin((s.wob||0)*.5)*.05);
        if(s.settled)s.phi=tgt;else if(Date.now()-s.lastUser>1200)s.turn={from:s.phi,to:tgt,t0:now,home:1}}}
    if(globe)globe.phi=s.phi;place(now);
    if(s.inView&&!document.hidden)raf=requestAnimationFrame(frame);else last=0}
  function kick(){if(!raf)raf=requestAnimationFrame(frame)}
  // drag to spin
  box.addEventListener('pointerdown',e=>{if(!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0))return;s.pressed=true;s.moved=false;s.px=s.lx=e.clientX;s.lt=e.timeStamp;s.vel=0;s.turn=null;s.settled=false;s.pid=e.pointerId});
  box.addEventListener('pointermove',e=>{if(!s.pressed||e.pointerId!==s.pid)return;if(!s.drag){if(Math.abs(e.clientX-s.px)<6)return;s.drag=true;s.moved=true;try{box.setPointerCapture(e.pointerId)}catch(_){}}
    const dl=(e.clientX-s.lx)/Math.max(s.size,1)*Math.PI,el=Math.max(e.timeStamp-s.lt,1);s.lx=e.clientX;s.lt=e.timeStamp;s.phi+=dl;s.vel=dl/el*(1000/60);s.lastUser=Date.now();kick()});
  const up=e=>{if(!s.pressed)return;s.pressed=false;if(s.drag){if(e.timeStamp-s.lt>80)s.vel=0;s.drag=false;s.lastUser=Date.now()}kick()};
  box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
  // swipe the card on touch
  {let sw=null;wrap.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')sw={x:e.clientX,y:e.clientY}});
   wrap.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;sw=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1)})}
  wrap.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')s.hover=true});wrap.addEventListener('pointerleave',()=>{s.hover=false});
  // autoplay
  function tick(){clearTimeout(auto);if(!reduce&&s.inView&&!s.hover&&!s.drag&&Date.now()-s.lastUser>8000&&!document.hidden)feature((cur+1)%BARS.length,false);auto=setTimeout(tick,IV)}
  // size + globe
  const measure=()=>{s.size=box.clientWidth;if(globe){globe.width=s.size;globe.height=s.size}kick()};
  new ResizeObserver(measure).observe(box);measure();
  new IntersectionObserver(es=>{s.inView=es[es.length-1].isIntersecting;if(s.inView){kick();if(!auto)auto=setTimeout(tick,IV)}},{threshold:.2}).observe(root);
  feature(0,false);
  new Promise((ok,no)=>new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();import(new URL('home/cobe.js',document.baseURI)).then(ok,no)}},{rootMargin:'900px'}).observe(root)).then(m=>{const create=m.default||m.createGlobe;const cv=document.createElement('canvas');host.appendChild(cv);
    const dpr=Math.min(devicePixelRatio||1,2),st={phi:s.phi,width:s.size,height:s.size};globe=st;
    create(cv,{devicePixelRatio:dpr,width:s.size*dpr,height:s.size*dpr,phi:s.phi,theta:THETA,dark:1,diffuse:1.2,mapSamples:16000,mapBrightness:7,
      baseColor:[.2,.5,.38],markerColor:[.8,.69,.48],glowColor:[.3,.52,.42],markers:[{location:PUNE,size:.04}],
      onRender:o=>{o.phi=st.phi;o.width=st.width*dpr;o.height=st.height*dpr}});
    root.classList.add('ready')}).catch(()=>root.classList.add('nogl'));
})();
