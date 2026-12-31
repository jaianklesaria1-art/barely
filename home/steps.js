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
/* the fruit around the standing bottle flies off when you start to read the label */
const lb=$('.lbl');if(lb&&!calm){const f=()=>lb.classList.toggle('gone',-lb.getBoundingClientRect().top>innerHeight*.45);addEventListener('scroll',f,{passive:true});f()}
})();
/* soft light from the top of Nothing to hide (Jai, 31 Dec: like React Bits LightRays). Cream light on the same green. Fades when the label is read, rests off screen, stands still with reduced motion */
(()=>{const lb=document.querySelector('.lbl'),pin=lb&&lb.querySelector('.pin');if(!pin)return;const c=document.createElement('canvas');c.className='rays';c.setAttribute('aria-hidden','true');const g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!g)return;pin.prepend(c);
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},P=g.createProgram();
g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision highp float;uniform vec2 r;uniform float t,m;
float ray(float a,float k,float s,float o){return .5+.5*sin(a*k+t*s+o);}
void main(){vec2 u=gl_FragCoord.xy/r;vec2 d=vec2((u.x-.5)*r.x/r.y,1.12-u.y);float L=length(d),a=atan(d.x,d.y)+m*.16;
float b=ray(a,17.,.22,0.)*ray(a,29.,-.17,1.7)+.7*ray(a,43.,.31,4.1)*ray(a,11.,-.12,2.)+.35*ray(a,71.,-.4,.6)*ray(a,23.,.2,3.);
float cone=smoothstep(1.05,.1,abs(a)),fall=pow(max(0.,1.-L/1.35),1.25),v=b*cone*fall*.42+.3*exp(-L*3.2);
float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);v=clamp(v+(n-.5)*.012,0.,.6);gl_FragColor=vec4(vec3(1.,.97,.86)*v,v);}`));
g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS)){c.remove();return}g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
const R=g.getUniformLocation(P,'r'),T=g.getUniformLocation(P,'t'),M=g.getUniformLocation(P,'m');let on=false,raf=0,mx=0,m=0,last=0;
const size=()=>{const k=.6;c.width=Math.max(1,Math.round(pin.offsetWidth*k));c.height=Math.max(1,Math.round(pin.offsetHeight*k));g.viewport(0,0,c.width,c.height)},draw=n=>{m+=(mx-m)*.05;g.uniform2f(R,c.width,c.height);g.uniform1f(T,n);g.uniform1f(M,m);g.drawArrays(g.TRIANGLES,0,3)};
const go=n=>{raf=0;if(!on||document.hidden||lb.matches('.dim,.gone,.end'))return;if(n-last>30){last=n;draw(n/1000)}raf=requestAnimationFrame(go)},wake=()=>{if(!raf&&!L.calm)raf=requestAnimationFrame(go)};
new ResizeObserver(()=>{size();draw(3)}).observe(pin);new IntersectionObserver(E=>{on=E[0].isIntersecting;if(on)wake()}).observe(lb);new MutationObserver(wake).observe(lb,{attributes:true,attributeFilter:['class']});document.addEventListener('visibilitychange',wake);
if(matchMedia('(hover:hover)').matches)lb.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1},{passive:true});
})();
