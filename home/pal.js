/* PREVIEW ONLY: colour dots for Jai to pick with. Delete this file and .pals once a colour is chosen */
(()=>{const P={emerald:'#0D3B2E',oxblood:'#4A1420',olive:'#2F3A22',teal:'#1B3B48',cacao:'#2E1C17',butter:'#F5CE5A'},q=new URLSearchParams(location.search).get('c'),B=document.body,d=document.createElement('div');
d.className='pals';d.setAttribute('role','group');d.setAttribute('aria-label','Try a colour');
const set=k=>{B.dataset.pal=k;B.classList.toggle('lux',k!=='butter');[...d.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===k));try{localStorage.setItem('barely-pal',k)}catch(e){}};
for(const k in P){const b=document.createElement('button');b.type='button';b.dataset.p=k;b.title=k;b.setAttribute('aria-label',k);b.style.setProperty('--x',P[k]);b.onclick=()=>set(k);d.append(b)}
B.append(d);let s;try{s=localStorage.getItem('barely-pal')}catch(e){}set(P[q]?q:P[s]?s:'butter')})();
