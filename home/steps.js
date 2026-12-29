/* The lying bottle turns while the brewing steps slide past behind it */
(()=>{const {$,calm,ph,cl}=L,rol=$('.rol');if(!rol)return;const stk=$('.stk'),mvr=$('.mvr');
L.turn($('.l-hazy canvas'),'hazy').then(d=>L.soft(()=>{
 const q=rol.getBoundingClientRect(),m=ph(),H=m?stk.offsetHeight:innerHeight,lg=L.lag(); /* phone: the height that does not change when the address bar hides */
 /* while the label section is still pinned, this bottle waits in the middle of the screen, on top of the label's own bottle */
 const go=stk.offsetHeight*.88-q.top-lg;
 if(!calm){mvr.classList.toggle('fx',q.top>-H*.3);mvr.style.opacity=cl(go/(H*.06))}
 if(q.top>H||q.bottom<0)return;
 d(calm?0:(1-Math.cos(cl(go/(rol.offsetHeight-H*.12))*Math.PI*4))/2*(m?80:145))}));
})();
