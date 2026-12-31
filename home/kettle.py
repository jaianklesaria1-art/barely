# home-new.html: the home page with the hero, about, shop and "where we're pouring" movements of the free Loud Kettle template (21st.dev), rebuilt with Barely's colours, fonts and photos. (Jai, 29 Dec)
_k=lambda f,a='',w=300,h=300,x='':f'<img src="img/kettle/{f}.webp" width="{w}" height="{h}" alt="{a}" {x}>'
# the video hero stays as it is, no scroll animation on it (Jai, 29 Dec). About us comes right after
_n=open('home-b.html',encoding='utf-8').read();_i=_n.index('<section class="hero2');_j=_n.index('</section>',_i)+10
OPEN=_n[_i:_j]
OPEN+='<section class="op-2" id="about"><h2 class="sr">About us</h2><p class="op-m">We brew real beer in Pune, with malt from Germany <i>'+_k('c1','',420,210,'loading="lazy"')+'</i> and hops from Europe. Then we pour it <i>'+_k('c2','',420,210,'loading="lazy"')+'</i> with almost no alcohol, so tomorrow is still yours.</p><p class="op-s">India&rsquo;s first non alcoholic craft brewery. <a href="club.html#story">Read our story</a></p></section>'
_h=HOME.index('<h2>Pick your beer</h2>');NSHOP=HOME.replace('<section class="hs"','<section class="hs ks"').replace('<h2>Pick your beer</h2>','<h2>Pick your <span class="ol">beer</span></h2>')
_AR={}
for n,a,f in BARS:_AR.setdefault(a,[]).append(n)
assert len(_AR)==5
# the green logo wall on white from 27 Dec (git 0a268e4), under the big "pouring" heading. Jai: only the logos
_LG={'murphies':(124,400,400),'bntr':(164,520,294),'malaka':(156,506,400),'sante':(88,275,400),'trooh':(98,306,400),'oi':(112,374,400),'grove':(150,519,400),'layers':(170,520,345),'leplaisir':(172,520,304),'gulp':(152,520,379)}
from urllib.parse import quote_plus as _q
# places selling the bottles, from the team notes of 28 Dec (names and areas checked online 31 Dec)
BOTTLES=(('Baked N Wired',''),('The Dressing Room','Koregaon Park'),('Mi Cocina','Baner'),('The Kowloon Tiger','Baner'))
POUR='<section class="fnd po" id="bars" aria-labelledby="fnT"><div class="fw"><h2 id="fnT" class="po-t"><span>Where we&rsquo;re</span> <b class="ol">pouring</b></h2><p class="fw-s">Ask for Barely at these 10 bars in Pune. Tap one to open it in Maps.</p><div class="fw-f" role="group" aria-label="Show bars by area"><button type="button" aria-pressed="true">All <i>10</i></button>'+''.join(f'<button type="button" data-area="{a}" aria-pressed="false">{a} <i>{sum(x[1]==a for x in BARS)}</i></button>' for a in _AR)+'</div><ul class="fw-l" id="fwL">'+''.join(f'<li data-area="{a}"><a style="--n:{i}" href="https://www.google.com/maps/search/?api=1&amp;query={_q(n+" "+a+" Pune")}" target="_blank" rel="noopener" aria-label="{n}, {a}. Open in Google Maps"><span class="fw-g"><i style="-webkit-mask-image:url(img/at-{f}.webp);mask-image:url(img/at-{f}.webp);--w:{_LG[f][0]}px;--r:{_LG[f][1]}/{_LG[f][2]}"></i></span><span class="fw-c" aria-hidden="true"><span>{a}</span><span>Open in Maps</span></span></a></li>' for i,(n,a,f) in enumerate(BARS))+'</ul><div class="po-b"><div class="po-v"><h3>Find our bottles at</h3><p>Pick up a cold Barely at these four places in Pune.</p><div class="po-i" aria-hidden="true"><img src="img/full-juicy.webp" alt="" loading="lazy"><img src="img/full-hazy.webp" alt="" loading="lazy"></div></div><ul>'+''.join(f'<li><a href="https://www.google.com/maps/search/?api=1&amp;query={_q(n+" "+a+" Pune")}" target="_blank" rel="noopener" aria-label="{n}, {a or "Pune"}. Open in Google Maps"><b>{n}</b><span>{a or "Pune"}</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s7-6.300 7-11.500a7 7 0 0 0-14 0C5 14.700 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg></i></a></li>' for n,a in BOTTLES)+'</ul></div></div></section>'
def _r(a,b):
    global _n
    assert _n.count(a)==1,(_n.count(a),a[:60]);_n=_n.replace(a,b)
_n=_n[:_i]+OPEN+_n[_j:]
_r(FIND,POUR);exec(compile(open('home/bento.py',encoding='utf-8').read(),'home/bento.py','exec'))
_a=NSHOP.index('<article class="pn n-bag"');_b=NSHOP.index('</article>',_a)+10;NSHOP=NSHOP[:_a]+NSHOP[_b:];assert '<button type="button">Your bag</button>' in NSHOP
NSHOP=NSHOP.replace('<button type="button">Your bag</button>','')
exec(compile(open('home/open.py',encoding='utf-8').read(),'home/open.py','exec'));_r(GAL,WALL)
_r(HOME,NSHOP);_r(SAY,SAY+BENTO);_r('<script src="home/bag.js"></script>','<script src="home/bento.js"></script>')
_r('<title>Barely home, version B</title>','<title>Barely home, new version</title>')
exec(compile(open('home/sticker.py',encoding='utf-8').read(),'home/sticker.py','exec'))
assert _n.count(FOOT)==3;_n=_n.replace(FOOT,SFOOT)
_r('</head>','<link rel="stylesheet" href="home/find.css"><link rel="stylesheet" href="home/kettle.css"><link rel="stylesheet" href="home/sticker.css"><link rel="stylesheet" href="home/bento.css"><link rel="stylesheet" href="home/wall.css"><link rel="stylesheet" href="home/grid.css"><link rel="stylesheet" href="home/small.css"></head>')
_r('<script src="home/h.js"></script>','<script src="home/h.js"></script><script src="home/find.js"></script><script src="home/kettle.js"></script><script src="home/sticker.js"></script><script src="home/open.js"></script>')
# this is the real home page now (Jai, 31 Dec). home-new.html is the same page, kept so old links work
_r('<title>Barely home, new version</title>','<title>Barely Brewing · Non alcoholic craft beer, delivered in Pune</title><meta name="description" content="Barely Brewing: India’s 1st non alcoholic craft brewery. Brewed in Pune, delivered in Pune."><meta name="theme-color" content="#204B2E">')
for _f in('index.html','home-new.html'):open(_f,'w',encoding='utf-8',newline='\n').write(_n)
