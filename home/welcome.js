/* Welcome popup: money off the first order for a WhatsApp number or an email. Shows once, then not again for 30 days.
   It only shows while a coupon called WELCOME is live in the dashboard, and the amount comes from there. Add ?welcome to the address to see it again.
   Indian rules it follows: the tick is empty at the start, says what we send, closing is easy, and the exact words are saved with the yes. */
(()=>{const K='barely-welcome',q=new URLSearchParams(location.search),force=q.has('welcome');
const seen=()=>{try{const v=localStorage.getItem(K);return v==='1'||Date.now()-(+v||0)<2592e6}catch(e){return false}},mark=v=>{try{localStorage.setItem(K,v)}catch(e){}};
const SAID='Yes, send me Barely offers and beer news on WhatsApp or email. I am 18 or older.';
function show(w){const S=Shop.state,off=w.kind==='%'?w.val+'%':Shop.inr(w.val),d=document.createElement('dialog');d.className='wel';d.setAttribute('aria-labelledby','welH');d.setAttribute('data-lenis-prevent','');
 d.innerHTML=`<div class="wel-p"><img src="mix/img/1323.webp" alt="Arms full of Barely bottles"></div><div class="wel-d"><div class="wel-1"><p class="wel-s">Welcome to Barely</p><h2 id="welH" tabindex="-1" autofocus>${off} off your first order</h2><p class="wel-t">${w.min>1?`On orders of ${Shop.inr(w.min)} or more. `:''}You&rsquo;ll also hear about new beers first.</p>
<form novalidate><label class="wel-f"><span>+91</span><input name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="WhatsApp number" aria-label="WhatsApp number" aria-describedby="welE"></label><label class="wel-f"><input name="email" type="email" autocomplete="email" placeholder="or your email" aria-label="Email" aria-describedby="welE"></label>
<label class="wel-c"><input type="checkbox" name="agree"><span>${SAID}</span></label><p class="wel-e" id="welE" role="alert"></p><button class="wel-b">Get my ${off} off</button><button type="button" class="wel-n" data-x>No thanks</button>
<p class="wel-q">Stop any time: reply STOP or message us on <a href="https://instagram.com/barelybrewingco" target="_blank" rel="noopener">Instagram</a>. <a href="policies.html#privacy" target="_blank">Privacy policy</a></p></form></div>
<div class="wel-2" hidden><p class="wel-s">Cheers!</p><h2 tabindex="-1">Your ${off} is waiting</h2><p class="wel-t">It comes off by itself when you order${w.min>1?` for ${Shop.inr(w.min)} or more`:''}. First order only.</p><p class="wel-k">${w.code}</p><form><button type="button" class="wel-b" data-go>Pick your beer</button></form></div></div>
<button type="button" class="wel-x" data-x aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
 document.body.append(d);const f=d.querySelector('form'),e=d.querySelector('.wel-e'),b=f.querySelector('.wel-b'),bad=(m,...n)=>{e.textContent=m;for(const k of ['phone','email'])f[k].closest('.wel-f').toggleAttribute('data-bad',n.includes(k));n[0]&&f[n[0]].focus()};
 d.addEventListener('close',()=>{if(!d.dataset.in)mark(Date.now());window.lenis&&lenis.start();d.remove()});
 d.addEventListener('click',v=>{if(v.target===d||v.target.closest('[data-x]'))d.close();
  if(v.target.closest('[data-go]')){d.close();const s=document.querySelector('#shop,#hazy');if(s)setTimeout(()=>window.lenis?(lenis.start(),lenis.scrollTo(s)):s.scrollIntoView(),60)}});
 f.addEventListener('submit',async v=>{v.preventDefault();const p=f.phone.value.replace(/\D/g,'').replace(/^(0|91)(?=\d{10}$)/,''),m=f.email.value.trim();
  if(!p&&!m)return bad('Please add your WhatsApp number or your email.','phone','email');if(p&&!/^[6-9]\d{9}$/.test(p))return bad('Please enter a 10-digit mobile number.','phone');if(m&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m))return bad('Please check your email address.','email');
  if(!f.agree.checked)return bad('Please tick the box so we can message you.','agree');bad('');b.disabled=true;
  try{const c=await Shop.api('/api/join',{phone:p,email:m,agree:true,said:SAID,src:S.src});S.couponInfo=c;Shop.save();mark('1');d.dataset.in=1;d.querySelector('.wel-1').hidden=true;const t=d.querySelector('.wel-2');t.hidden=false;d.scrollTop=0;t.querySelector('h2').focus()}
  catch(x){bad(x.message)}b.disabled=false});
 d.showModal();window.lenis&&lenis.stop()}
if(document.querySelector('.wa-f'))return; /* the club page already asks for the number */
Shop.ready.then(l=>{const w=l&&l.welcome,S=Shop.state;if(!w||!force&&(seen()||S.couponInfo||q.get('c')||(S.mine||[]).length))return;
 setTimeout(()=>{if(force||!document.querySelector('dialog[open],.cart.open'))show(w)},force?200:1500)});
})();
