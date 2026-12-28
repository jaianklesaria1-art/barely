/* shop page photos, and the club join form */
(()=>{const {$,$$}=L;
$$('.pb-g').forEach(g=>{const b=$$('.pb-t button',g),m=[$('.pb-s',g),...$$('.pb-i',g)];b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>y.setAttribute('aria-pressed',i===j));m.forEach((y,j)=>y.hidden=i!==j)})});
const f=$('.cj-f');if(!f)return;const say=(t,bad)=>{const m=$('.cj-m',f);m.textContent=t;m.classList.toggle('bad',!!bad)};
$$('[data-plan]').forEach(b=>b.onclick=()=>{f.plan.value=b.dataset.plan;const y=f.getBoundingClientRect().top+scrollY-110;window.lenis?lenis.scrollTo(y):scrollTo(0,y);f.phone.focus({preventScroll:true})});
f.addEventListener('submit',async e=>{e.preventDefault();const p=f.phone.value.replace(/\D/g,'').replace(/^(0|91)(?=\d{10}$)/,''),z=f.pin.value.trim(),bt=$('button',f);
 if(!/^[6-9]\d{9}$/.test(p)){say('Please check the phone number. It should have 10 digits.',1);return f.phone.focus()}
 if(!/^\d{6}$/.test(z)){say('Please check the pincode. It should have 6 digits.',1);return f.pin.focus()}
 if(!f.ok.checked){say('Please tick the box so we can message you.',1);return f.ok.focus()}
 bt.disabled=true;try{await Shop.api('/api/waitlist',{phone:p,pin:z,plan:f.plan.value});$('.cj-i',f).hidden=true;$('.cj-ok',f).hidden=true;say('You’re on the list. We’ll message you on WhatsApp.')}catch(x){say('That didn’t go through. Please try again, or message us on Instagram.',1)}bt.disabled=false});
})();
