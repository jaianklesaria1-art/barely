/* Where to find us: area buttons and the logos arriving on scroll */
(()=>{const L=document.getElementById('fwL');if(!L)return;const B=[...document.querySelectorAll('.fw-f button')],I=[...L.children];
B.forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.area;B.forEach(x=>x.setAttribute('aria-pressed',x===b));L.classList.toggle('pick',!!a);I.forEach(l=>l.classList.toggle('hit',!!a&&l.dataset.area===a));
b.parentNode.scrollTo({left:b.offsetLeft-b.parentNode.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})}));
if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
L.classList.add('wait');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();L.classList.replace('wait','come')}},{rootMargin:'0px 0px -12% 0px'}).observe(L)})();
