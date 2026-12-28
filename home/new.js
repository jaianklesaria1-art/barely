/* comparison, gallery and reviews on the home page */
(()=>{const {$,$$,calm}=L;
const cx=$('.cx-t');if(cx&&!calm){cx.classList.add('pre');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){cx.classList.remove('pre');o.disconnect()}},{rootMargin:'0px 0px -25%'}).observe(cx)}
$$('.gx figure').forEach(f=>{const v=+f.dataset.v;L.scrub(f,[{y:v},{y:-v}],'.gx')});
const s=$('.sy-l');if(s){const go=d=>s.scrollBy({left:d*s.clientWidth*.7,behavior:calm?'auto':'smooth'});$$('.sy-b button').forEach((b,i)=>b.onclick=()=>go(i?1:-1))}
})();
