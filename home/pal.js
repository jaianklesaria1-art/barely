/* PREVIEW ONLY: colour dots for Jai to pick with. Delete this file and .pals once a colour is chosen */
(()=>{const P={butter:'#F5CE5A',green:'#1F5A34',blush:'#F6B6C8',cream:'#FFF3DC',lime:'#C9EE4F',honey:'#F9E39B',pink:'#FBDCE4',mint:'#BFE3C6'},q=new URLSearchParams(location.search).get('c'),B=document.body,d=document.createElement('div');
d.className='pals';d.setAttribute('role','group');d.setAttribute('aria-label','Try a colour');
const set=k=>{B.dataset.pal=k;[...d.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===k));try{localStorage.setItem('barely-pal',k)}catch(e){}};
for(const k in P){const b=document.createElement('button');b.type='button';b.dataset.p=k;b.title=k;b.setAttribute('aria-label',k);b.style.setProperty('--x',P[k]);b.onclick=()=>set(k);d.append(b)}
B.append(d);let s;try{s=localStorage.getItem('barely-pal')}catch(e){}set(P[q]?q:P[s]?s:'butter')})();
