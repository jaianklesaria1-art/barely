/* colour cards: the price on the card follows the pack you pick, and the fruit turns a little as you scroll */
(()=>{const cards=[...document.querySelectorAll('.sg .bc')];
const price=c=>c.querySelector('.sg-pr').textContent=c.querySelector('.bc-packs [aria-pressed="true"] b').textContent;
cards.forEach(c=>{price(c);new MutationObserver(()=>price(c)).observe(c.querySelector('.bc-packs'),{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
  if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
    gsap.fromTo(c.querySelectorAll('.ig'),{'--s':'-38deg'},{'--s':'18deg',ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'bottom top',scrub:.5}})})})();
