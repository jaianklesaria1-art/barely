/* Slide to pay. The button only starts the payment: "Paid" shows after the server confirms it, never before.
   Finger or mouse: drag the round handle to the end. Keyboard and screen readers: it is a normal button, Enter or Space works */
window.SlidePay=(b,go)=>{const h=b.querySelector('.sp-h'),t=b.querySelector('.sp-t'),live=b.parentElement.querySelector('.sp-live'),first=t.innerHTML;let x=0,max=0,st='idle',id=null,x0=0,moved=false,tm=0;
const put=(v,ease)=>{x=v;b.classList.toggle('ease',!!ease);b.style.setProperty('--x',v+'px');b.style.setProperty('--p',max?v/max:0)},measure=()=>{max=b.clientWidth-h.offsetWidth-12},say=s=>{live.textContent=s},set=(s,txt)=>{st=s;b.dataset.s=s;if(txt!=null)t.textContent=txt};
const start=()=>{if(b.disabled||st!=='idle')return;measure();clearTimeout(tm);set('busy','Opening payment…');put(max,true);say('Opening payment');go()};
b.addEventListener('pointerdown',e=>{if(st!=='idle'||b.disabled||e.button)return;measure();const r=h.getBoundingClientRect();if(e.clientX<r.left-14||e.clientX>r.right+14)return;id=e.pointerId;x0=e.clientX-x;moved=false;b.setPointerCapture(id)});
b.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const v=Math.max(0,Math.min(max,e.clientX-x0));if(v>3)moved=true;put(v)});
const up=e=>{if(e.pointerId!==id)return;id=null;if(e.type==='pointerup'&&x>max*.86)start();else put(0,true)};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);
/* a tap is not enough: the handle hops to show what to do. detail 0 is the keyboard or a screen reader */
b.addEventListener('click',e=>{if(st!=='idle')return;if(e.detail===0)return start();if(!moved&&x<4){b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')}moved=false});
b.addEventListener('contextmenu',e=>e.preventDefault());addEventListener('resize',()=>{measure();if(st!=='idle')put(max)});
return{busy(s){measure();clearTimeout(tm);set('busy',s);put(max,true);say(s)},back(){if(st==='idle')return;clearTimeout(tm);set('idle');t.innerHTML=first;b.dispatchEvent(new Event('sp:text'));put(0,true)},fail(s){clearTimeout(tm);set('fail',s);say(s);put(0,true);tm=setTimeout(()=>{set('idle');t.innerHTML=first;b.dispatchEvent(new Event('sp:text'))},1900)},done(){measure();clearTimeout(tm);set('done','Paid');put(max,true);say('Paid');return new Promise(r=>setTimeout(r,1100))}}};
