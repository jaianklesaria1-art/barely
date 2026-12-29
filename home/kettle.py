# home-new.html: the home page with the hero, about, shop and "where we're pouring" movements of the free Loud Kettle template (21st.dev), rebuilt with Barely's colours, fonts and photos. (Jai, 29 Dec)
_k=lambda f,a='',w=300,h=300,x='':f'<img src="img/kettle/{f}.webp" width="{w}" height="{h}" alt="{a}" {x}>'
# the video hero stays as it is (Jai, 29 Dec): it is pinned, a green circle grows over it and becomes About us
_n=open('home-b.html',encoding='utf-8').read();_i=_n.index('<section class="hero2');_j=_n.index('</section>',_i)+10
OPEN='<div class="op"><div class="op-t"><div class="op-b">'+_n[_i:_j]+'<div class="op-o" aria-hidden="true">'+''.join(f'<i>{_k(f)}</i>' for f in('hops','grain','orange'))+'</div><div class="op-d" aria-hidden="true"></div></div></div><div class="op-1" data-hero></div>'
OPEN+='<section class="op-2" id="about"><h2 class="sr">About us</h2><p class="op-m">We brew real beer in Pune, with malt from Germany <i>'+_k('c1','',420,210,'loading="lazy"')+'</i> and hops from Europe. Then we pour it <i>'+_k('c2','',420,210,'loading="lazy"')+'</i> with almost no alcohol, so tomorrow is still yours.</p><p class="op-s">India&rsquo;s first non alcoholic craft brewery. <a href="club.html#story">Read our story</a></p></section></div>'
_h=HOME.index('<h2>Pick your beer</h2>');NSHOP=HOME.replace('<section class="hs"','<section class="hs ks"').replace('<h2>Pick your beer</h2>','<h2>Pick your <span class="ol">beer</span></h2>')
_AR={}
for n,a,f in BARS:_AR.setdefault(a,[]).append(n)
assert len(_AR)==5
# bar logos: file number, zoom (some have a lot of empty space round them)
_LG={'Murphies':(0,1),'BNTR':(1,1.5),'Grove':(2,1.25),'Layers':(3,1.3),'Trooh':(4,1.6),'Oi Brewing Co.':(5,1),'Le Plaisir':(6,1.06),'Malaka Spice':(7,1.1),'Santé':(8,1),'Gulp Beer Garden':(9,1.6)}
POUR='<section class="po" id="bars" aria-labelledby="poT"><h2 id="poT"><span>Where we&rsquo;re</span> <b class="ol">pouring</b></h2><ul>'+''.join(f'<li class="po-{i}" style="--i:{i-1}"><s aria-hidden="true"></s><h3>{a}</h3><p>{len(b)} {"bar" if len(b)==1 else "bars"}</p>{_k(f"p{i}","",480,696,chr(108)+"oading=\"lazy\"")}<div>'+''.join(f'<a {_mp(n,a)} aria-label="{n}, {a}. Opens Google Maps"><span><img src="img/bar-{_LG[n][0]}.webp" width="200" height="200" alt="" loading="lazy" style="scale:{_LG[n][1]}"></span>{n}</a>' for n in b)+'</div></li>' for i,(a,b) in enumerate(_AR.items(),1))+'</ul></section>'
def _r(a,b):
    global _n
    assert _n.count(a)==1,(_n.count(a),a[:60]);_n=_n.replace(a,b)
_n=_n[:_i]+OPEN+_n[_j:]
_r(FIND,POUR);_r(HOME,NSHOP)
_r('<title>Barely home, version B</title>','<title>Barely home, new version</title>')
exec(compile(open('home/sticker.py',encoding='utf-8').read(),'home/sticker.py','exec'))
assert _n.count(FOOT)==3;_n=_n.replace(FOOT,SFOOT)
_r('</head>','<link rel="stylesheet" href="home/kettle.css"><link rel="stylesheet" href="home/sticker.css"></head>')
_r('<script src="home/h.js"></script>','<script src="home/h.js"></script><script src="home/kettle.js"></script><script src="home/sticker.js"></script>')
open('home-new.html','w',encoding='utf-8',newline='\n').write(_n)
