/* Barely shop: catalogue, stock, cart and cart drawer, shared by every page.
   Opened from the order server (Barely backend) it is LIVE: prices, stock, coupons and orders come from there.
   Opened as a file it is a DESIGN PROTOTYPE: everything stays in this browser only (localStorage). */
(()=>{
const KEY='barely-shop-1';
/* From Jai, 29 Dec 2026: 1 bottle is the MRP, then packs of 3, 6 and 12 */
const PRICES={1:200,3:599,6:999,12:1799};
/* BAG RETURN OFFER: Barely said 15 to 20% off. Change this one number and every page follows. */
let BAG=15;
/* false hides the bag return everywhere. Set to true to bring it back */
const BAG_ON=true;
const CAT={
  hazy:{id:'hazy',name:'Hazy Wit',style:'Witbier',tag:'The hazy one',img:'img/cart-hazy.webp',bg:'#A8B893'},
  juicy:{id:'juicy',name:'Juicy Lager',style:'Lager',tag:'The crisp one',img:'img/cart-juicy.webp',bg:'#819382'},
  variety:{id:'variety',name:'Variety Pack',style:'Hazy Wit + Juicy Lager',tag:'Can’t pick a favourite?',img:'img/cart-variety.webp',bg:'#FFFEFA'},
  box:{id:'box',name:'Your bag',style:'Hazy Wit + Juicy Lager',tag:'Your own mix',img:'img/tote-mini.webp',bg:'#E6EBD8'},
  pr:{id:'pr',name:'PR box',style:'Hazy Wit + Juicy Lager',tag:'Our carry box',img:'img/pr/cart.webp',bg:'#A8B893'}
};
/* SAMPLE coupon for the prototype only. Real coupons are made by the owner in the dashboard. */
const COUPONS={WELCOME100:{code:'WELCOME100',off:100,min:799,label:'₹100 off your first order'}};
/* SAMPLE stock in single bottles ("Can sell" in the dashboard). A Variety Pack takes half from each beer. */
const START_STOCK={hazy:96,juicy:30};

const fresh=()=>({cart:[],stock:{...START_STOCK},coupon:null,src:null,orders:{},seq:1040,waitlist:[]});
let S;
try{S=JSON.parse(localStorage.getItem(KEY))||fresh()}catch(e){S=fresh()}
if(!BAG_ON)S.bag=false;
/* a saved cart may hold a pack size we no longer sell */
const tidy=()=>{S.cart=S.cart.filter(l=>PRICES[l.pack])};tidy();
if(new URLSearchParams(location.search).has('reset')){S=fresh()}
const save=()=>{localStorage.setItem(KEY,JSON.stringify(S));subs.forEach(f=>f())};
const subs=[];

/* where the visitor came from (first visit wins), e.g. ?from=instagram, and coupon links ?c=CODE */
const q=new URLSearchParams(location.search);
if(q.get('from')&&!S.src)S.src=q.get('from').toLowerCase().slice(0,20);
if(q.get('c')&&COUPONS[q.get('c').toUpperCase()])S.coupon=q.get('c').toUpperCase();
localStorage.setItem(KEY,JSON.stringify(S));

const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const need=(id,pack,mix)=>id==='box'||id==='pr'?{hazy:mix.hazy,juicy:mix.juicy}:id==='variety'?{hazy:pack/2,juicy:pack/2}:{[id]:pack};
function used(except){const u={hazy:0,juicy:0};S.cart.forEach((l,i)=>{if(i===except)return;const n=need(l.id,l.pack,l.mix);for(const k in n)u[k]+=n[k]*l.qty});return u}
/* how many more packs of this kind can go in the cart */
function canAdd(id,pack,except,mix){const u=used(except),n=need(id,pack,mix);let m=99;for(const k in n)if(n[k]>0)m=Math.min(m,Math.floor((S.stock[k]-u[k])/n[k]));return Math.max(0,m)}
function stockLabel(id){const n=need(id,6);let packs=99;for(const k in n)packs=Math.min(packs,Math.floor(S.stock[k]/n[k]));
  if(packs<=0)return{state:'out',text:'Sold out'};if(packs<=5)return{state:'low',text:'Only '+packs+' six-packs left'};return{state:'in',text:'In stock'}}

/* a box line also carries its mix, e.g. {hazy:4,juicy:2} */
const sameMix=(a,b)=>(!a&&!b)||(a&&b&&a.hazy===b.hazy&&a.juicy===b.juicy);
function add(id,pack,qty=1,mix){const i=S.cart.findIndex(l=>l.id===id&&l.pack===pack&&sameMix(l.mix,mix));
  const room=canAdd(id,pack,undefined,mix);const n=Math.min(qty,room);if(n<=0)return 0;
  if(i>-1)S.cart[i].qty+=n;else S.cart.push(mix?{id,pack,qty:n,mix}:{id,pack,qty:n});save();return n}
function setQty(i,qty){const l=S.cart[i];if(!l)return;if(qty<=0){S.cart.splice(i,1)}else{l.qty=Math.min(qty,canAdd(l.id,l.pack,i,l.mix))}save()}
/* one offer per order: the bag return replaces a coupon */
function totals(){const sub=S.cart.reduce((a,l)=>a+PRICES[l.pack]*l.qty,0);const bag=S.bag?Math.round(sub*BAG/100):0,c=!S.bag&&(LIVE?S.couponInfo:S.coupon&&COUPONS[S.coupon]);
  const off=bag||(c&&sub>=c.min?(LIVE?Math.min(sub-1,c.kind==='%'?Math.round(sub*c.val/100):c.val):c.off):0);return{sub,off,bag,offName:bag?'Bag return, '+BAG+'% off':c?c.code:'',coupon:c||null,couponOk:!!off&&!bag,delivery:0,total:Math.max(0,sub-off),bottles:S.cart.reduce((a,l)=>a+l.pack*l.qty,0)}}
/* LIVE only: the server checks the code */
async function useCoupon(code){code=(code||'').trim().toUpperCase();if(!code){S.couponInfo=null;save();return{ok:true}}
  if(S.bag)return{ok:false,msg:'One offer per order. Your bag discount is already on.'};
  try{S.couponInfo=await api('/api/coupon',{code,lines:cartLines()});save();const t=totals();return{ok:true,msg:t.couponOk?code+' applied.':'Add '+inr(S.couponInfo.min-t.sub)+' more to use this code.'}}
  catch(e){return{ok:false,msg:e.message}}}
function applyCoupon(code){code=(code||'').trim().toUpperCase();if(!code){S.coupon=null;save();return{ok:true}}
  if(S.bag)return{ok:false,msg:'One offer per order. Your bag discount is already on.'};
  const c=COUPONS[code];if(!c)return{ok:false,msg:'That code isn’t valid.'};S.coupon=code;save();
  const t=totals();return t.couponOk?{ok:true,msg:c.label+' applied.'}:{ok:true,msg:'Add '+inr(c.min-t.sub)+' more to use this code.'}}
const count=()=>S.cart.reduce((a,l)=>a+l.qty,0);
function placeOrder(o){const id='BB-'+(++S.seq);const now=Date.now();
  o.lines.forEach(l=>{const n=need(l.id,l.pack,l.mix);for(const k in n)S.stock[k]-=n[k]*l.qty});
  S.orders[id]=Object.assign(o,{id,status:'paid',times:{placed:now,paid:now},src:S.src||'website'});
  S.cart=[];S.coupon=null;S.bag=false;save();return id}
/* how a cart or order line reads everywhere (cart, checkout, order page) */
function lineInfo(l){const c=CAT[l.id]||CAT.variety;
  const mix=l.mix?[l.mix.hazy&&l.mix.hazy+' Hazy Wit',l.mix.juicy&&l.mix.juicy+' Juicy Lager'].filter(Boolean).join(', '):'';
  return{name:l.id==='box'?'Bag of '+l.pack:l.id==='pr'?'PR box, '+l.pack+' bottles':c.name,sub:mix||(l.pack===1?'1 bottle':'Pack of '+l.pack),img:c.img,bg:c.bg}}
/* PROTOTYPE RULE: Pune pincodes 411001-411062 count as inside the delivery area.
   The real site measures the distance from the Mundhwa brewery (20 km) using the full address. */
const inArea=p=>/^4110(0[1-9]|[1-5]\d|6[0-2])$/.test(p);
function setPin(p){S.draft=S.draft||{};S.draft.pin=p;save()}

/* the "I'm returning a bag" switch, same one in the cart and at checkout */
const bagRow=()=>!BAG_ON?'':`<label class="bagrow"><input type="checkbox" data-bag ${S.bag?'checked':''}><img src="img/tote-mini.webp" alt="" width="40" height="46"><span><b>I’m returning a Barely bag</b><small>Hand it to the rider and get ${BAG}% off this order</small></span></label>`;
document.addEventListener('change',e=>{if(e.target.matches('[data-bag]')){S.bag=e.target.checked;save();const x=document.activeElement===document.body&&document.querySelector('.cart.open [data-bag],main [data-bag]');x&&x.focus({preventScroll:true})}});

/* ---------- LIVE connection to the order server ---------- */
let LIVE=false;
const WEB=location.protocol.startsWith('http');
async function api(url,data){let r,j;
  try{r=await fetch(url,data?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}:{cache:'no-store'});j=await r.json()}
  catch(e){throw Object.assign(new Error('We can’t reach our shop right now. Check your internet and try again.'),{code:0})}
  if(r.status!==200)throw Object.assign(new Error(j.error||'Something went wrong. Please try again.'),{code:r.status});return j}
const cartLines=()=>S.cart.map(l=>({id:l.id,pack:l.pack,qty:l.qty,mix:l.mix}));
async function refresh(){const d=await api('/api/shop');LIVE=true;for(const k in PRICES)delete PRICES[k];Object.assign(PRICES,d.prices);tidy();BAG=d.bag;S.stock={...d.can};Shop.live=d;
  document.querySelectorAll('[data-bagpct]').forEach(e=>e.textContent=BAG);save();return d}
/* tracking links of orders made in this browser, newest first */
const remember=t=>{S.mine=[t,...(S.mine||[]).filter(x=>x!==t)].slice(0,10);save()};

window.Shop={BAG_ON,get BAG(){return BAG},WEB,live:null,api,refresh,remember,useCoupon,cartLines,bagRow,CAT,PRICES,lineInfo,inArea,setPin,COUPONS,inr,get state(){return S},save,add,setQty,totals,applyCoupon,count,canAdd,stockLabel,placeOrder,
  on:f=>subs.push(f),remove:i=>{S.cart.splice(i,1);save()},need};

/* ---------- cart drawer (built here so every page gets the same one) ---------- */
function build(){
  const el=document.createElement('div');el.className='cart';el.id='cart';el.hidden=true;el.setAttribute('data-lenis-prevent','');
  el.innerHTML=`<div class="cart-scrim" data-cclose></div>
  <aside class="cart-sheet" role="dialog" aria-modal="true" aria-labelledby="cartH">
    <div class="cart-top"><h2 id="cartH" class="display">Your cart <span id="cartN"></span></h2><button type="button" class="cart-x" data-cclose aria-label="Close cart">&times;</button></div>
    ${BAG_ON?'<div class="cart-bag" id="cartBag"></div>':''}<div class="cart-free"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg><span><b>Free delivery, only in Pune</b></span></div>
    <div class="cart-body" id="cartBody"></div>
    <div class="cart-foot" id="cartFoot"></div>
  </aside>`;
  document.body.appendChild(el);
  const t=document.createElement('div');t.className='toast';t.id='toast';t.setAttribute('role','status');document.body.appendChild(t);
  el.addEventListener('click',e=>{
    if(e.target.closest('[data-cclose]'))close();
    const b=e.target.closest('[data-q]');if(b){const i=+b.dataset.i;const l=S.cart[i];if(!l)return;
      if(b.dataset.q==='+'){if(canAdd(l.id,l.pack,undefined,l.mix)>0){l.qty++;save()}else toast('That’s all we have of this one right now.')}
      else if(b.dataset.q==='-'){if(l.qty>1){l.qty--;save()}else{S.cart.splice(i,1);save()}}
      else if(b.dataset.q==='x'){S.cart.splice(i,1);save()}}
  });
  addEventListener('keydown',e=>{if(!el.hidden&&e.key==='Escape')close()});
}
let last=null;
function render(){
  document.querySelectorAll('[data-cart-count]').forEach(x=>{const n=count();x.textContent=n;x.toggleAttribute('data-empty',n===0)});
  const body=document.getElementById('cartBody');if(!body)return;
  const cb=document.getElementById('cartBag');if(cb)cb.innerHTML=`<img src="img/tote-mini.webp" alt="" width="34" height="39"><span><b>${S.bag?BAG+'% off is on':'Return a bag, get '+BAG+'% off'}</b><small>${S.bag?'Give your old Barely bag to the rider.':'Tell us at checkout and give it to the rider.'}</small></span>`;
  const n=count();document.getElementById('cartN').textContent=n?'('+n+')':'';
  if(!S.cart.length){body.innerHTML=`<div class="cart-empty"><span class="script">Nothing here yet</span><p>Pick a brew and it lands here.</p><a class="pill" href="index.html#shop" data-cclose>Shop the brews</a></div>`;document.getElementById('cartFoot').innerHTML='';return}
  body.innerHTML=S.cart.map((l,i)=>{const c=lineInfo(l);return `<div class="cline">
    <div class="cimg" style="--bg:${c.bg}"><img src="${c.img}" alt=""></div>
    <div class="cinfo"><b>${c.name}</b><span>${c.sub} &middot; 330 ml</span>
      <div class="qty" aria-label="Quantity"><button type="button" data-q="-" data-i="${i}" aria-label="One less">&minus;</button><span aria-live="polite">${l.qty}</span><button type="button" data-q="+" data-i="${i}" aria-label="One more">+</button></div></div>
    <div class="cend"><b>${inr(PRICES[l.pack]*l.qty)}</b><button type="button" class="crm" data-q="x" data-i="${i}">Remove</button></div></div>`}).join('');
  const t=totals();
  document.getElementById('cartFoot').innerHTML=`<dl class="csum"><div><dt>Subtotal</dt><dd>${inr(t.sub)}</dd></div>
    ${t.off?`<div class="ok"><dt>${t.offName}</dt><dd>&minus;${inr(t.off)}</dd></div>`:''}
    <div><dt>Delivery</dt><dd class="free">Free</dd></div><div class="tot"><dt>Total</dt><dd>${inr(t.total)}</dd></div></dl>
    ${t.coupon&&!t.couponOk?`<p class="cnote">Add ${inr(t.coupon.min-t.sub)} more to use ${t.coupon.code}.</p>`:''}
    <a class="dw-go cart-go" href="checkout.html">Checkout <span class="ar" aria-hidden="true"><span class="a1">&rarr;</span><span class="a2">&rarr;</span></span></a>
    <p class="cnote">Pay by UPI, card or netbanking. We deliver only in Pune.</p>`;
}
function open(){const el=document.getElementById('cart');last=document.activeElement;el.hidden=false;void el.offsetWidth;el.classList.add('open');
  document.documentElement.style.overflow='hidden';window.lenis&&window.lenis.stop();setTimeout(()=>el.querySelector('.cart-x').focus({preventScroll:true}),60)}
function close(){const el=document.getElementById('cart');if(el.hidden)return;el.classList.remove('open');document.documentElement.style.overflow='';window.lenis&&window.lenis.start();
  setTimeout(()=>{el.hidden=true;last&&last.focus&&last.focus({preventScroll:true})},450)}
let tT;function toast(msg){const t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2600)}
Object.assign(window.Shop,{openCart:open,closeCart:close,toast,render});
function init(){build();render();subs.push(render);
  document.addEventListener('click',e=>{const b=e.target.closest('[data-cart-open]');if(b){e.preventDefault();open()}})}
/* on the web, never fall back to the pretend shop: if the server is down, checkout says so */
Shop.ready=WEB?refresh().catch(e=>{console.warn('Shop is offline:',e.message);return null}):Promise.resolve(null);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
