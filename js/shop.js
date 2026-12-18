/* Barely shop: catalogue, stock, cart and cart drawer, shared by every page.
   DESIGN PROTOTYPE: everything is saved in this browser only (localStorage).
   In the real build these come from the Supabase database and Razorpay (see the dashboard PRD). */
(()=>{
const KEY='barely-shop-1';
const PRICES={4:799,6:1149};
const CAT={
  hazy:{id:'hazy',name:'Hazy Wit',style:'Witbier',tag:'The hazy one',img:'img/hazy-art.webp',bg:'#7FA8D9'},
  juicy:{id:'juicy',name:'Juicy Lager',style:'Lager',tag:'The crisp one',img:'img/juicy-art.webp',bg:'#A7B884'},
  variety:{id:'variety',name:'Variety Pack',style:'Hazy Wit + Juicy Lager',tag:'Can’t pick a favourite?',img:'img/variety.webp',bg:'#F4F1E6'}
};
const PLANS={
  single:{id:'single',name:'Pint club, single',pints:6,price:999},
  double:{id:'double',name:'Pint club, double',pints:12,price:1799}
};
/* SAMPLE coupon for the prototype only. Real coupons are made by the owner in the dashboard. */
const COUPONS={WELCOME100:{code:'WELCOME100',off:100,min:799,label:'₹100 off your first order'}};
/* SAMPLE stock in single bottles ("Can sell" in the dashboard). A Variety Pack takes half from each beer. */
const START_STOCK={hazy:96,juicy:30};

const fresh=()=>({cart:[],stock:{...START_STOCK},coupon:null,src:null,orders:{},seq:1040,waitlist:[]});
let S;
try{S=JSON.parse(localStorage.getItem(KEY))||fresh()}catch(e){S=fresh()}
if(new URLSearchParams(location.search).has('reset')){S=fresh()}
const save=()=>{localStorage.setItem(KEY,JSON.stringify(S));subs.forEach(f=>f())};
const subs=[];

/* where the visitor came from (first visit wins), e.g. ?from=instagram, and coupon links ?c=CODE */
const q=new URLSearchParams(location.search);
if(q.get('from')&&!S.src)S.src=q.get('from').toLowerCase().slice(0,20);
if(q.get('c')&&COUPONS[q.get('c').toUpperCase()])S.coupon=q.get('c').toUpperCase();
localStorage.setItem(KEY,JSON.stringify(S));

const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const need=(id,pack)=>id==='variety'?{hazy:pack/2,juicy:pack/2}:{[id]:pack};
function used(except){const u={hazy:0,juicy:0};S.cart.forEach((l,i)=>{if(i===except)return;const n=need(l.id,l.pack);for(const k in n)u[k]+=n[k]*l.qty});return u}
/* how many more packs of this kind can go in the cart */
function canAdd(id,pack,except){const u=used(except),n=need(id,pack);let m=99;for(const k in n)m=Math.min(m,Math.floor((S.stock[k]-u[k])/n[k]));return Math.max(0,m)}
function stockLabel(id){const n=need(id,4);let packs=99;for(const k in n)packs=Math.min(packs,Math.floor(S.stock[k]/n[k]));
  if(packs<=0)return{state:'out',text:'Sold out'};if(packs<=5)return{state:'low',text:'Only '+packs+' four-packs left'};return{state:'in',text:'In stock'}}

function add(id,pack,qty=1){const i=S.cart.findIndex(l=>l.id===id&&l.pack===pack);
  const room=canAdd(id,pack);const n=Math.min(qty,room);if(n<=0)return 0;
  if(i>-1)S.cart[i].qty+=n;else S.cart.push({id,pack,qty:n});save();return n}
function setQty(i,qty){const l=S.cart[i];if(!l)return;if(qty<=0){S.cart.splice(i,1)}else{l.qty=Math.min(qty,canAdd(l.id,l.pack,i))}save()}
function totals(){const sub=S.cart.reduce((a,l)=>a+PRICES[l.pack]*l.qty,0);const c=S.coupon&&COUPONS[S.coupon];
  const off=c&&sub>=c.min?c.off:0;return{sub,off,coupon:c||null,couponOk:!!off,delivery:0,total:Math.max(0,sub-off),bottles:S.cart.reduce((a,l)=>a+l.pack*l.qty,0)}}
function applyCoupon(code){code=(code||'').trim().toUpperCase();if(!code){S.coupon=null;save();return{ok:true}}
  const c=COUPONS[code];if(!c)return{ok:false,msg:'That code isn’t valid.'};S.coupon=code;save();
  const t=totals();return t.couponOk?{ok:true,msg:c.label+' applied.'}:{ok:true,msg:'Add '+inr(c.min-t.sub)+' more to use this code.'}}
const count=()=>S.cart.reduce((a,l)=>a+l.qty,0);
function placeOrder(o){const id='BB-'+(++S.seq);const now=Date.now();
  o.lines.forEach(l=>{if(l.plan)return;const n=need(l.id,l.pack);for(const k in n)S.stock[k]-=n[k]*l.qty});
  S.orders[id]=Object.assign(o,{id,status:'paid',times:{placed:now,paid:now},src:S.src||'website'});
  if(!o.plan){S.cart=[];S.coupon=null}save();return id}

window.Shop={CAT,PRICES,PLANS,COUPONS,inr,get state(){return S},save,add,setQty,totals,applyCoupon,count,canAdd,stockLabel,placeOrder,
  on:f=>subs.push(f),remove:i=>{S.cart.splice(i,1);save()},need};

/* ---------- cart drawer (built here so every page gets the same one) ---------- */
function build(){
  const el=document.createElement('div');el.className='cart';el.id='cart';el.hidden=true;el.setAttribute('data-lenis-prevent','');
  el.innerHTML=`<div class="cart-scrim" data-cclose></div>
  <aside class="cart-sheet" role="dialog" aria-modal="true" aria-labelledby="cartH">
    <div class="cart-top"><h2 id="cartH" class="display">Your cart <span id="cartN"></span></h2><button type="button" class="cart-x" data-cclose aria-label="Close cart">&times;</button></div>
    <div class="cart-free"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg><span><b>Free delivery</b> within 20 km of our Mundhwa brewery</span></div>
    <div class="cart-body" id="cartBody"></div>
    <div class="cart-foot" id="cartFoot"></div>
  </aside>`;
  document.body.appendChild(el);
  const t=document.createElement('div');t.className='toast';t.id='toast';t.setAttribute('role','status');document.body.appendChild(t);
  el.addEventListener('click',e=>{
    if(e.target.closest('[data-cclose]'))close();
    const b=e.target.closest('[data-q]');if(b){const i=+b.dataset.i;const l=S.cart[i];if(!l)return;
      if(b.dataset.q==='+'){if(canAdd(l.id,l.pack)>0){l.qty++;save()}else toast('That’s all we have of this one right now.')}
      else if(b.dataset.q==='-'){if(l.qty>1){l.qty--;save()}else{S.cart.splice(i,1);save()}}
      else if(b.dataset.q==='x'){S.cart.splice(i,1);save()}}
  });
  addEventListener('keydown',e=>{if(!el.hidden&&e.key==='Escape')close()});
}
let last=null;
function render(){
  document.querySelectorAll('[data-cart-count]').forEach(x=>{const n=count();x.textContent=n;x.toggleAttribute('data-empty',n===0)});
  const body=document.getElementById('cartBody');if(!body)return;
  const n=count();document.getElementById('cartN').textContent=n?'('+n+')':'';
  if(!S.cart.length){body.innerHTML=`<div class="cart-empty"><span class="script">Nothing here yet</span><p>Pick a brew and it lands here.</p><a class="pill" href="index.html#brews" data-cclose>Shop the brews</a></div>`;document.getElementById('cartFoot').innerHTML='';return}
  body.innerHTML=S.cart.map((l,i)=>{const c=CAT[l.id];return `<div class="cline">
    <div class="cimg" style="--bg:${c.bg}"><img src="${c.img}" alt=""></div>
    <div class="cinfo"><b>${c.name}</b><span>Pack of ${l.pack} &middot; 330 ml</span>
      <div class="qty" aria-label="Quantity"><button type="button" data-q="-" data-i="${i}" aria-label="One less">&minus;</button><span aria-live="polite">${l.qty}</span><button type="button" data-q="+" data-i="${i}" aria-label="One more">+</button></div></div>
    <div class="cend"><b>${inr(PRICES[l.pack]*l.qty)}</b><button type="button" class="crm" data-q="x" data-i="${i}">Remove</button></div></div>`}).join('');
  const t=totals();
  document.getElementById('cartFoot').innerHTML=`<dl class="csum"><div><dt>Subtotal</dt><dd>${inr(t.sub)}</dd></div>
    ${t.couponOk?`<div class="ok"><dt>${t.coupon.code}</dt><dd>&minus;${inr(t.off)}</dd></div>`:''}
    <div><dt>Delivery</dt><dd class="free">Free</dd></div><div class="tot"><dt>Total</dt><dd>${inr(t.total)}</dd></div></dl>
    ${t.coupon&&!t.couponOk?`<p class="cnote">Add ${inr(t.coupon.min-t.sub)} more to use ${t.coupon.code}.</p>`:''}
    <a class="dw-go cart-go" href="checkout.html">Checkout <span class="ar" aria-hidden="true"><span class="a1">&rarr;</span><span class="a2">&rarr;</span></span></a>
    <p class="cnote">Pay by UPI, card or netbanking. Delivered from Pune.</p>`;
}
function open(){const el=document.getElementById('cart');last=document.activeElement;el.hidden=false;void el.offsetWidth;el.classList.add('open');
  document.documentElement.style.overflow='hidden';window.lenis&&window.lenis.stop();setTimeout(()=>el.querySelector('.cart-x').focus({preventScroll:true}),60)}
function close(){const el=document.getElementById('cart');if(el.hidden)return;el.classList.remove('open');document.documentElement.style.overflow='';window.lenis&&window.lenis.start();
  setTimeout(()=>{el.hidden=true;last&&last.focus&&last.focus({preventScroll:true})},450)}
let tT;function toast(msg){const t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),2600)}
Object.assign(window.Shop,{openCart:open,closeCart:close,toast,render});
function init(){build();render();subs.push(render);
  document.addEventListener('click',e=>{const b=e.target.closest('[data-cart-open]');if(b){e.preventDefault();open()}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
