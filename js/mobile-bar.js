/* thumb bar on phones: shows after the hero, becomes the cart once it has something in it */
(()=>{const b=document.querySelector('.mbar'),h=document.querySelector('.hero');if(!b||!window.Shop)return;
  const ui=()=>{const n=Shop.count(),t=Shop.totals();b.classList.toggle('has',n>0);
    b.querySelector('.ct').innerHTML='<span>View cart ('+n+')</span><span>'+Shop.inr(t.total)+'</span>'};
  Shop.on(ui);ui();
  new IntersectionObserver(e=>b.classList.toggle('on',!e[0].isIntersecting),{rootMargin:'0px 0px -45% 0px'}).observe(h)})();
