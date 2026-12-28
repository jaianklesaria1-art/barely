/* Where to find us: point at a bar and the photo, dish and beer change. On touch the first tap changes the photo, a second tap opens Maps */
(()=>{const L=document.getElementById('feL');if(!L)return;const A=[...L.querySelectorAll('a')],P=[...document.getElementById('feP').children],T=!matchMedia('(hover:hover)').matches;
const pick=i=>{A.forEach((a,k)=>a.classList.toggle('on',k===i));P.forEach((p,k)=>p.classList.toggle('on',k===i))};
A.forEach((a,i)=>{if(!T){a.addEventListener('mouseenter',()=>pick(i));a.addEventListener('focus',()=>pick(i))}
else a.addEventListener('click',e=>{if(!a.classList.contains('on')){e.preventDefault();pick(i)}})});
if(T)document.querySelector('.fe-t').textContent='Tap a bar'})();
