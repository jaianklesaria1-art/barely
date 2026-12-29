# home-new.html: the home page with the hero, about, shop and "where we're pouring" movements of the free Loud Kettle template (21st.dev), rebuilt with Barely's colours, fonts and photos. (Jai, 29 Dec)
_k=lambda f,a='',w=300,h=300,x='':f'<img src="img/kettle/{f}.webp" width="{w}" height="{h}" alt="{a}" {x}>'
OPEN='<section class="op" aria-label="Barely Brewing"><div class="op-t" aria-hidden="true"><div class="op-b"><div class="op-o">'+''.join(f'<i>{_k(f)}</i>' for f in('hops','grain','orange'))+'</div><div class="op-d"><b></b></div></div></div><div class="op-1" data-hero><h1><span><b class="ol">Craft beer.</b></span><span><b>Zero compromise.</b></span></h1><figure class="op-g">'+_k('glass','A cold glass of Barely on the bar',640,1280,'fetchpriority="high"')+'</figure><div class="op-f"><p>Under 0.5% ABV</p><div><a class="op-k" href="#shop">Order now</a><a class="op-l" href="#bars">Find a bar</a></div><p>Brewed in Mundhwa, Pune</p></div></div>'
OPEN+='<div class="op-2" id="about"><h2 class="sr">About us</h2><p class="op-m">We brew real beer in Pune, with malt from Germany <i>'+_k('c1','',420,210,'loading="lazy"')+'</i> and hops from Europe. Then we pour it <i>'+_k('c2','',420,210,'loading="lazy"')+'</i> with almost no alcohol, so tomorrow is still yours.</p><p class="op-s">India&rsquo;s first non alcoholic craft brewery. <a href="club.html#story">Read our story</a></p></div></section>'
_h=HOME.index('<h2>Pick your beer</h2>');NSHOP=HOME.replace('<section class="hs"','<section class="hs ks"').replace('<h2>Pick your beer</h2>','<h2>Pick your <span class="ol">beer</span></h2>')
_AR={}
for n,a,f in BARS:_AR.setdefault(a,[]).append(n)
assert len(_AR)==5
POUR='<section class="po" id="bars" aria-labelledby="poT"><h2 id="poT"><span>Where we&rsquo;re</span> <b class="ol">pouring</b></h2><ul>'+''.join(f'<li class="po-{i}" style="--i:{i-1}"><s aria-hidden="true"></s><h3>{a}</h3><p>{len(b)} {"bar" if len(b)==1 else "bars"}</p>{_k(f"p{i}","",480,696,chr(108)+"oading=\"lazy\"")}<div>'+''.join(f'<a {_mp(n,a)} aria-label="{n}, {a}. Opens Google Maps">{n}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6"/></svg></a>' for n in b)+'</div></li>' for i,(a,b) in enumerate(_AR.items(),1))+'</ul></section>'
_n=open('home-b.html',encoding='utf-8').read()
def _r(a,b):
    global _n
    assert _n.count(a)==1,(_n.count(a),a[:60]);_n=_n.replace(a,b)
_i=_n.index('<section class="hero2');_j=_n.index('</section>',_i)+10;_n=_n[:_i]+OPEN+_n[_j:]
_r(FIND,'');_r(HOME,NSHOP+POUR)
_r('<title>Barely home, version B</title>','<title>Barely home, new version</title>')
_r('</head>','<link rel="stylesheet" href="home/kettle.css"></head>')
_r('<script src="home/h.js"></script>','<script src="home/kettle.js"></script>')
open('home-new.html','w',encoding='utf-8',newline='\n').write(_n)
