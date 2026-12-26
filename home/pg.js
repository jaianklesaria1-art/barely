/* PREVIEW ONLY: page background buttons. Delete with home/pg.css leftovers once chosen */
(()=>{const P={now:'Cream (now)',white:'White',sage:'Sage',foam:'Foam',light:'All white'},B=document.body,d=document.createElement('div');d.className='pgs';d.setAttribute('role','group');d.setAttribute('aria-label','Try a page background');
const set=k=>{B.dataset.pg=k;B.dataset.bg=k==='now'?'3':'0';[...d.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===k));window.ScrollTrigger&&ScrollTrigger.refresh()};
for(const k in P){const b=document.createElement('button');b.type='button';b.dataset.p=k;b.textContent=P[k];b.onclick=()=>set(k);d.append(b)}
B.append(d);const q=new URLSearchParams(location.search).get('pg');set(P[q]?q:'now')})();
