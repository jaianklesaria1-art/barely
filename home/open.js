/* Gallery: a tunnel lined with photos. Scroll moves you down it, then you turn to face the wall. Rebuilt from the 21st.dev "cylinder tunnel gallery", with js/three.min.js loaded only when you get close */
(()=>{const {$,calm}=L,S=$('.ow'),box=$('.ow-s',S),cv=$('canvas',S);
const flat=()=>{if(S.classList.contains('flat'))return;S.classList.add('flat');cv.remove();box.append($('template',S).content.cloneNode(true));window.ScrollTrigger&&ScrollTrigger.refresh()};
if(calm)return flat();
const R=6,LEN=70,AR=14,RINGS=28,FILL=.93,N=16,STEP=Math.PI*2/AR,PITCH=LEN/RINGS;
const c01=v=>v<0?0:v>1?1:v,sm=(a,b,v)=>{const k=c01((v-a)/(b-a));return k*k*(3-2*k)};
const start=()=>{const T=THREE;let gl;try{gl=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){return flat()}
 gl.setPixelRatio(Math.min(devicePixelRatio||1,2));gl.setClearColor(0xEFEDE5,1);
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.1,200),tube=new T.Group();cam.rotation.order='YXZ';sc.add(tube);
 const wg=new T.CylinderGeometry(R+.45,R+.45,LEN+2,64,1,true);wg.rotateX(Math.PI/2);wg.translate(0,0,-LEN/2);
 tube.add(new T.Mesh(wg,new T.MeshBasicMaterial({color:0xEFEDE5,side:T.BackSide})));
 const end=new T.Mesh(new T.CircleGeometry(R+.5,64),new T.MeshBasicMaterial({color:0x204B2E}));end.position.z=-LEN+.02;tube.add(end);
 /* soft corners for the photos */
 const mc=document.createElement('canvas');mc.width=mc.height=256;const g=mc.getContext('2d'),r=20,a=4,b=252;g.fillRect(0,0,256,256);g.fillStyle='#fff';g.beginPath();g.moveTo(a+r,a);g.arcTo(b,a,b,b,r);g.arcTo(b,b,a,b,r);g.arcTo(a,b,a,a,r);g.arcTo(a,a,b,a,r);g.fill();const mask=new T.CanvasTexture(mc);
 let ready=false;const man=new T.LoadingManager(()=>{ready=true;cv.classList.add('ow-in')}),ld=new T.TextureLoader(man),an=Math.min(8,gl.capabilities.getMaxAnisotropy());
 const geo=new T.PlaneGeometry(R*STEP*FILL,PITCH*FILL),slots=Array.from({length:N},()=>[]),m4=new T.Matrix4();
 /* neighbours never show the same photo */
 for(let k=0;k<RINGS;k++)for(let i=0;i<AR;i++)slots[(i*3+k*5+(k%2)*7)%N].push([k,i]);
 const put=(me,j,q)=>{const [k,i]=me.userData.s[j],th=i*STEP+(k%2?STEP/2:0),s=Math.sin(th),c=Math.cos(th),z=1+.08*q,l=1-.06*q;
  m4.makeBasis(new T.Vector3(s*z,-c*z,0),new T.Vector3(0,0,z),new T.Vector3(-c,-s,0));m4.setPosition(R*c*l,R*s*l,-(k+.5)*PITCH);me.setMatrixAt(j,m4);me.instanceMatrix.needsUpdate=true};
 const ms=slots.map((s,n)=>{const t=ld.load(`img/tunnel/${String(n+1).padStart(2,'0')}.webp`);t.anisotropy=an;
  const me=new T.InstancedMesh(geo,new T.MeshBasicMaterial({map:t,alphaMap:mask,alphaTest:.5}),s.length);me.userData.s=s;me.frustumCulled=false;s.forEach((_,j)=>put(me,j,0));tube.add(me);return me});
 /* the photo under the mouse lifts off the wall a little */
 const ray=new T.Raycaster(),pt=new T.Vector2(9,9);let hot=null,amt=0,W=0,H=0;
 cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')pt.set(e.offsetX/W*2-1,1-e.offsetY/H*2)});cv.addEventListener('pointerleave',()=>pt.set(9,9));
 new ResizeObserver(()=>{W=Math.max(1,cv.clientWidth);H=Math.max(1,cv.clientHeight);gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}).observe(cv);
 /* our logo waits at the end of the tunnel, it does not turn with the photos */
 const lt=ld.load('img/logo-cream.webp',t=>{const w=6.4;lg.scale.set(w,w*t.image.height/t.image.width,1)}),lg=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:lt,transparent:true}));lg.position.z=-LEN+.2;sc.add(lg);
 let p=0,tw=0,last=0,raf=0,on=false;
 const goal=()=>{const q=S.getBoundingClientRect();return c01(-q.top/((q.height-innerHeight)*.9))}; /* the last bit of scroll holds on the wall */
 const frame=now=>{raf=on?requestAnimationFrame(frame):0;if(!ready||!W)return;const dt=Math.min(.05,(now-last)/1000);last=now;
  p+=(goal()-p)*Math.min(1,dt*6);tw+=dt*1.4*Math.PI*2/60;tube.rotation.z=tw;
  const d=sm(0,.62,p),t=sm(.55,1,p);cam.position.set(0,-t*R*.18,-2-d*(LEN-16)-t*4);cam.rotation.set(t*Math.PI/2,0,0);cam.updateMatrixWorld();tube.updateMatrixWorld(true);
  let hit=null;if(pt.x<2){ray.setFromCamera(pt,cam);const x=ray.intersectObjects(ms)[0];if(x)hit=[x.object,x.instanceId]}
  if(!hit||!hot||hit[0]!==hot[0]||hit[1]!==hot[1]){if(hot)put(hot[0],hot[1],0);hot=hit;amt=0}
  if(hot){amt+=(1-amt)*Math.min(1,dt*10);put(hot[0],hot[1],amt)}
  gl.render(sc,cam)};
 new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on&&!raf){last=performance.now();raf=requestAnimationFrame(frame)}}).observe(cv)};
const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();const s=document.createElement('script');s.src='js/three.min.js';s.onload=start;s.onerror=flat;document.head.append(s)},{rootMargin:'150% 0px'});io.observe(S);
})();
