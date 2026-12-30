/* club-join.html: one number, one tick, done. Saved through /api/club with the exact words people said yes to */
(()=>{const F=[...document.querySelectorAll('.wa-f')],bar=document.querySelector('.wj-b');if(!F.length)return;
const done=()=>F.forEach(f=>{const g=f.dataset.group,d=f.querySelector('.wa-d'),a=d.querySelector('a');f.querySelector('.wa-i').hidden=f.querySelector('.wa-c').hidden=true;f.querySelector('.wa-e').textContent='';d.hidden=false;
 d.querySelector('p').textContent=g?'One last tap and you’re in the group.':'We’ll send your group invite on WhatsApp.';if(/^https:\/\/chat\.whatsapp\.com\//.test(g)){a.href=g;a.hidden=false}});
F.forEach(f=>{const e=f.querySelector('.wa-e'),b=f.querySelector('button'),bad=(m,x)=>{e.textContent=m;x&&x.focus()};
 f.phone.addEventListener('input',()=>F.forEach(o=>{if(o!==f)o.phone.value=f.phone.value}));
 f.addEventListener('submit',async v=>{v.preventDefault();const p=f.phone.value.replace(/\D/g,'').replace(/^(0|91)(?=\d{10}$)/,'');
  if(!/^[6-9]\d{9}$/.test(p))return bad('Please check the number. It should have 10 digits.',f.phone);if(!f.ok.checked)return bad('Please tick the box so we can message you.',f.ok);
  bad('');b.disabled=true;try{await Shop.api('/api/club',{phone:p,agree:true,said:f.querySelector('.wa-c span').textContent.trim()});done();bar.remove();f.querySelector('.wa-d').focus({preventScroll:true})}catch(x){bad('That didn’t go through. Please try again, or message us on Instagram.')}b.disabled=false})});
/* the small button hides while a form is on the screen */
const on=new Set;new IntersectionObserver(E=>{E.forEach(x=>on[x.isIntersecting?'add':'delete'](x.target));bar.classList.toggle('off',on.size>0)},{threshold:.2}).observe(F[0]);const io=new IntersectionObserver(E=>{E.forEach(x=>on[x.isIntersecting?'add':'delete'](x.target));bar.classList.toggle('off',on.size>0)});F.slice(1).forEach(f=>io.observe(f));io.observe(document.querySelector('.sf'));bar.classList.add('off');
bar.addEventListener('click',()=>setTimeout(()=>F[0].phone.focus({preventScroll:true}),1300));
})();
