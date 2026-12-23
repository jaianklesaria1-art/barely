/* PREVIEW ONLY: numbers for Jai to compare backgrounds. 0 = flat, 7 = 1 + 2 + 6. Delete once chosen */
(()=>{const B=document.body,d=document.createElement('div');d.className='bgs';d.setAttribute('role','group');d.setAttribute('aria-label','Try a background');
const set=n=>{B.dataset.bg=n==='7'?'1 2 6':n;[...d.children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===n));window.ScrollTrigger&&ScrollTrigger.refresh()};
for(const n of '01234567'){const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-label',n==='0'?'Flat background':'Background '+n);b.onclick=()=>set(n);d.append(b)}
B.append(d);const q=new URLSearchParams(location.search).get('bg');set(/^[0-7]$/.test(q)?q:'0')})();
