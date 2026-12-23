# Makes mix-1..3.html: three directions from Jai's December references, with the real bottles, photos and clips. python -I mix/build.py
import math
exec(compile(open('pop/build.py',encoding='utf-8').read().rsplit('main()',1)[0],'pop/build.py','exec'))
W={'hazy':(397,1500),'juicy':(394,1500)}
bt=lambda k,c='':f'<img class="bot {c}" src="mix/img/front-{k}.webp" alt="Bottle of {D[k][0]}" width="{W[k][0]}" height="1500">'
two='<div class="pair">'+bt('hazy')+bt('juicy')+'</div>'
im=lambda n,a,c='':f'<img class="{c}" src="mix/img/{n}.webp" alt="{a}" loading="lazy">'
vd=lambda n,a,c='':f'<video class="{c}" data-c src="mix/clips/{n}.mp4" poster="mix/clips/{n}.jpg" muted loop playsinline preload="metadata" aria-label="{a}"></video>'
fruit=lambda k,c='':f'<img class="fr {c}" src="img/{"orange" if k=="hazy" else "hop"}.webp" alt="">'
bag2=f'''<section class="bag" id="bag">{vd(1510,"The Barely tote bag, printed with Brewed For Easy Days")}<div><h2>Bring back the bag</h2><p>Your beer comes in this tote. Order again, give the rider your old bag and get 15% off.</p><a class="btn" href="index.html#box">Fill your bag</a></div></section>'''
STORY='We believe great taste and feeling your best shouldn&rsquo;t be a trade-off, so we crafted a range of refreshing, fermented, non-alcoholic brews that let you enjoy the ritual minus the compromise.'
def page(n,title,fonts,body,cls=''):
    open(f'mix-{n}.html','w',encoding='utf-8',newline='\n').write(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Barely: {title}</title><meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?{fonts}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/shop.css"><link rel="stylesheet" href="like/l.css"><link rel="stylesheet" href="pop/p.css"><link rel="stylesheet" href="mix/m.css"><link rel="stylesheet" href="mix/{n}.css">{'<link rel="stylesheet" href="mix/label.css">' if str(n)=='1' else ''}</head>
<body class="page x{n} {cls}" data-beer="hazy" data-top="70">
{body}
<footer class="ftt"><img class="fl" src="img/logo-cream.webp" alt="Barely Brewing">{LINKS}{LEG}</footer><a class="obr" href="#shop">Order now</a>
<script src="js/shop.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script><script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script><script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script src="like/l.js"></script><script src="pop/p.js"></script><script src="mix/turn-data.js"></script><script src="mix/m.js"></script><script src="mix/{n}.js"></script>{'<script src="mix/label.js"></script>' if str(n)=='1' else ''}
</body></html>
''')

# ---------- 1. Tap and switch ----------
WORD={'hazy':('Hazy','Cloudy'),'juicy':('Juicy','Crisp'),'variety':('Both','Half &amp; half')}
rep=lambda w,n=6:'<span>'+(w+' ')*n+'</span>'
panel=lambda k:f'<div class="pan" data-for="{k}"><{"h1" if k=="hazy" else "h2"}>{D[k][0]}</{"h1" if k=="hazy" else "h2"}><p>{D[k][1]}</p></div>'
FL=['a','b','c','d','e']
scene=lambda k:f'''<section class="scn s-{k}" data-scn><div class="wd w1" aria-hidden="true">{rep(WORD[k][1])}</div>{bt(k)}<div class="wd w2" aria-hidden="true">{rep(WORD[k][0])}</div>{''.join(fruit(k,c) for c in 'abc')}<div class="bar"><div><h2>{D[k][0]}</h2><p>{D[k][1]}</p></div>{buy(k)}</div></section>'''
b1=f'''{head()}
<main id="top"><section class="sw">
<div class="gh" aria-hidden="true">{''.join(f'<b data-for="{k}">{WORD[k][0]}</b>' for k in K)}</div>
{''.join(f'<i class="fw" data-for="hazy">{fruit("hazy",c)}</i><i class="fw" data-for="juicy">{fruit("juicy",c)}</i><i class="fw" data-for="variety">{fruit("hazy" if c in "ace" else "juicy",c)}</i>' for c in FL)}
<div class="stage"><div data-for="hazy">{bt('hazy')}</div><div data-for="juicy">{bt('juicy')}</div><div data-for="variety">{two}</div></div>
<div class="lft">{''.join(panel(k) for k in K)}{''.join(f'<div data-for="{k}">{buy(k)}</div>' for k in K)}</div>
<div class="rgt"><p class="q">Pick your beer</p><div class="thm" role="group" aria-label="Pick your beer">{''.join(f'<button type="button" data-beer="{k}" aria-pressed="{"true" if k=="hazy" else "false"}">{"<span>"+bt(k)+"</span>" if k!="variety" else "<span>"+two+"</span>"}<em>{["Hazy","Juicy","Both"][i]}</em></button>' for i,k in enumerate(K))}</div><p class="dl">Free delivery, only in Pune.<br>Order any time, no subscription.</p></div>
</section>
<div id="shop">{scene('hazy')}{scene('juicy')}</div>
<section class="hlf"><div class="tx"><h2>Can&rsquo;t choose? Have both.</h2><p>{D['variety'][1]}</p>{buy('variety')}</div>{im(2542,'Both beers and a Barely cap on a garden table')}</section>
<section class="lbl" id="about" data-k="hazy" aria-label="What is in the beer"><div class="pin"><div class="bt"><canvas></canvas><img alt=""><canvas class="ink"></canvas></div><i class="spot"></i><i class="scr"></i>
<div class="two" role="group" aria-label="Choose a label to read"><button data-k="hazy" aria-pressed="true">Hazy Wit</button><button data-k="juicy" aria-pressed="false">Juicy Lager</button></div>
<div class="sts"><div class="st on"><h2>Read<br>the label.</h2><p>Everything in the bottle is printed on its side.</p></div>
<div class="st"><h3>What’s in it</h3><p>Water, malted barley, corn, hops and yeast. <span data-t="con">Contains wheat.</span></p></div>
<div class="st"><h3><b data-t="cal">85</b> calories</h3><p>For the whole 330 ml bottle.</p></div>
<div class="st"><h3>0 g sugar</h3><p>None in it, and none added.</p></div>
<div class="st"><h3>No added preservatives</h3><p>So keep it in the fridge.</p></div></div>
<div class="tbs"><button>Ingredients</button><button>Calories</button><button>Sugar</button><button>Preservatives</button></div></div></section>
<section class="brw"><h2>Real oranges. Real hops.<br>A real brewery.</h2><p class="sty">{STORY}</p><div class="mos"><figure class="m1">{im(4023,'Peeling oranges by hand at the brewery')}<figcaption>Oranges, peeled by hand for Hazy Wit</figcaption></figure><figure class="m2">{im(4274,'Hops being weighed')}<figcaption>Hops, weighed for every brew</figcaption></figure><figure class="m3">{vd(4541,'Grain being poured into the mill')}<figcaption>Barley, on its way to the mill</figcaption></figure><figure class="m4">{im(4052,'A brewer looking into the brew pot')}<figcaption>All of it in Mundhwa, Pune</figcaption></figure></div></section>
<section class="fod">{im(2522,'Both beers next to a plate of toast')}<div><h2>Good with brunch. Even better the morning after.</h2><a class="btn" href="#shop">Get some in the fridge</a></div></section>
{bars()}{bag2}{faq()}</main>'''
page(1,'tap and switch','family=Dela+Gothic+One&family=Outfit:wght@400;500;700;800&family=Jost:wght@400;500;600;700&family=Yellowtail',b1)

# ---------- 2. The rolling bottle ----------
li=''.join(f'<article class="s-{k}"><div class="bx" data-slot="{k}">{bt(k) if k!="variety" else two}</div><h3>{D[k][0]}</h3><p>{D[k][1]}</p>{buy(k)}</article>' for k in ['hazy','variety','juicy'])
b2=f'''{head()}
<div class="ly" aria-hidden="true"><canvas data-b="hazy"></canvas></div>
<main id="top"><section class="hr2"><h1><span>Barely</span></h1><div class="in"><p>India&rsquo;s first non alcoholic craft brewery. Real hops, real ferment, under 0.5% ABV.</p><a class="btn" href="#shop">Pick your beer</a></div></section>
<section class="shp" id="shop"><h2>Pick your beer</h2><p class="dl">Order any time, no subscription. Free delivery, only in Pune.</p><div class="row">{li}</div></section>
<section class="rol" id="about"><div class="stk"><div class="lb"><canvas data-b="juicy"></canvas></div></div>
<div class="go"><div class="r1"><p class="ol">Keep<br>the<br>ritual</p><p class="so">Ditch<br>the<br>regret</p></div>
<div class="r2">{vd(2993,'Beer being poured from the tap')}<p>It pours, it foams and it tastes like beer, because that is how we brew it.</p></div>
<div class="r1 rv"><p class="so">Made for<br>tonight</p><p class="ol">Good for<br>tomorrow</p></div>
<div class="r2 rv">{im(1621,'Both beers by candlelight')}<p>Take it to a long dinner. Keep the early alarm.</p></div></div></section>
<section class="nck"><div class="nb">{bt('hazy')}</div><div class="tx"><h2>A craft brew revolution</h2><p>{STORY}</p><p class="sm">That&rsquo;s printed on every bottle.</p></div></section>
<section class="hw2"><h2>How we brew it</h2><ol><li>{im(4246,'A scoop of barley')}<h3>Barley</h3></li><li>{im(4281,'A cup of hops over the brew pot')}<h3>Hops</h3></li><li>{im(4041,'Freshly peeled oranges')}<h3>Oranges, for Hazy Wit</h3></li><li>{im(4253,'The brew from above')}<h3>A real ferment</h3></li></ol></section>
<section class="fd2">{im(2526,'Juicy Lager on a cafe table with a plate of toast')}{im(2715,'A friend laughing over dinner with a glass of beer')}<h2>There&rsquo;s always room for one more.</h2></section>
{bars()}{bag2}{faq()}</main>'''
page(2,'the rolling bottle','family=Alfa+Slab+One&family=Zilla+Slab:wght@400;500;600;700&family=Jost:wght@400;500;600;700&family=Yellowtail',b2)

# ---------- 3. The party ----------
def burst(cls,cols,k=12,amp=.17):
    def ring(R,ph):
        P=[];N=k*16
        for i in range(N):
            a=i/N*2*math.pi;r=R*(1+amp*math.sin(k*a+ph)+amp*.32*math.sin(k/2*a-ph));P.append(f'{500+r*math.cos(a):.0f} {500+r*math.sin(a):.0f}')
        return 'M'+'L'.join(P)+'Z'
    return f'<svg class="bur {cls}" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+''.join(f'<path d="{ring(R,i*.55)}" fill="{cols[i%len(cols)]}"/>' for i,R in enumerate([760,620,500,395,300,215,140]))+'</svg>'
O=burst('bz',['#FF9A1F','#FFC93C','#F2600C']);G2=burst('bj',['#2F8F4E','#A9D65C','#1C6B39']);M=burst('bv',['#F2600C','#FFC93C','#2F8F4E'])
par=lambda h='':''.join(f'<button type="button" data-goto="{i%2}" {h}>{bt("hazy" if i%2==0 else "juicy")}<em>Pick me</em></button>' for i in range(8))
orb=''.join(f'<div class="ob" data-k="{i}"><button type="button" data-to="{i}" aria-label="Show {D[k][0]}">{bt(k) if k!="variety" else two}</button></div>' for i,k in enumerate(K))
pns=''.join(f'<div class="pn" data-k="{i}" data-pan><h3>{D[k][0]}</h3><p>{D[k][1]}</p>{buy(k)}</div>' for i,k in enumerate(K))
b3=f'''{head()}
<main id="top"><section class="hr3"><div class="vds">{vd(2764,'Glasses of Barely on a tray','side')}{vd(2765,'Friends clinking glasses of Barely')}{vd(2993,'Beer being poured','side')}</div><h1>Tomorrow<br>over tonight</h1><div class="par"><div>{par()}{par('tabindex="-1" aria-hidden="true"')}</div></div></section>
<section class="pic" id="shop" data-pick data-i="0"><div class="bgs"><div class="bg" data-k="0">{O}</div><div class="bg" data-k="1">{G2}</div><div class="bg" data-k="2">{M}</div></div>
<h2>Pick your beer</h2><div class="orb">{''.join(fruit('hazy','fo f'+str(i))+fruit('juicy','fh f'+str(i)) for i in range(4))}{orb}</div><button type="button" class="ar l" data-go="-1" aria-label="Previous beer">&#8592;</button><button type="button" class="ar r" data-go="1" aria-label="Next beer">&#8594;</button><div class="pns">{pns}</div><p class="dl"><span class="no">Order any time, no subscription. </span>Free delivery, only in Pune.</p></section>
<section class="shp3"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="wv" clipPathUnits="objectBoundingBox"><path d="M0.945 0.500L0.962 0.515L0.976 0.531L0.984 0.548L0.986 0.564L0.980 0.579L0.968 0.593L0.950 0.605L0.930 0.615L0.909 0.624L0.891 0.633L0.878 0.642L0.870 0.653L0.867 0.666L0.871 0.683L0.877 0.702L0.885 0.722L0.893 0.744L0.896 0.765L0.896 0.783L0.889 0.798L0.876 0.809L0.858 0.814L0.837 0.816L0.815 0.815L0.792 0.812L0.772 0.811L0.756 0.812L0.744 0.817L0.735 0.828L0.730 0.844L0.726 0.863L0.723 0.885L0.718 0.908L0.711 0.928L0.701 0.943L0.688 0.953L0.671 0.955L0.653 0.952L0.634 0.942L0.615 0.930L0.597 0.917L0.581 0.905L0.566 0.898L0.552 0.897L0.540 0.901L0.527 0.912L0.514 0.928L0.500 0.945L0.485 0.962L0.469 0.976L0.452 0.984L0.436 0.986L0.421 0.980L0.407 0.968L0.395 0.950L0.385 0.930L0.376 0.909L0.367 0.891L0.358 0.878L0.347 0.870L0.334 0.867L0.317 0.871L0.298 0.877L0.278 0.885L0.256 0.893L0.235 0.896L0.217 0.896L0.202 0.889L0.191 0.876L0.186 0.858L0.184 0.837L0.185 0.815L0.188 0.792L0.189 0.772L0.188 0.756L0.183 0.744L0.172 0.735L0.156 0.730L0.137 0.726L0.115 0.722L0.092 0.718L0.072 0.711L0.057 0.701L0.047 0.688L0.045 0.671L0.048 0.653L0.058 0.634L0.070 0.615L0.083 0.597L0.095 0.581L0.102 0.566L0.103 0.552L0.099 0.540L0.088 0.527L0.072 0.514L0.055 0.500L0.038 0.485L0.024 0.469L0.016 0.452L0.014 0.436L0.020 0.421L0.032 0.407L0.050 0.395L0.070 0.385L0.091 0.376L0.109 0.367L0.122 0.358L0.130 0.347L0.133 0.334L0.129 0.317L0.123 0.298L0.115 0.277L0.107 0.256L0.104 0.235L0.104 0.217L0.111 0.202L0.124 0.191L0.142 0.186L0.163 0.184L0.185 0.185L0.208 0.188L0.228 0.189L0.244 0.188L0.256 0.183L0.265 0.172L0.270 0.156L0.274 0.137L0.277 0.115L0.282 0.092L0.289 0.072L0.299 0.057L0.312 0.047L0.329 0.045L0.347 0.048L0.366 0.058L0.385 0.070L0.403 0.083L0.419 0.095L0.434 0.102L0.448 0.103L0.460 0.099L0.473 0.088L0.486 0.072L0.500 0.055L0.515 0.038L0.531 0.024L0.548 0.016L0.564 0.014L0.579 0.020L0.593 0.032L0.605 0.050L0.615 0.070L0.624 0.091L0.633 0.109L0.642 0.122L0.653 0.130L0.666 0.133L0.683 0.129L0.702 0.123L0.723 0.115L0.744 0.107L0.765 0.104L0.783 0.104L0.798 0.111L0.809 0.124L0.814 0.142L0.816 0.163L0.815 0.185L0.812 0.208L0.811 0.228L0.812 0.244L0.817 0.256L0.828 0.265L0.844 0.270L0.863 0.274L0.885 0.278L0.908 0.282L0.928 0.289L0.943 0.299L0.953 0.312L0.955 0.329L0.952 0.347L0.942 0.366L0.930 0.385L0.917 0.403L0.905 0.419L0.898 0.434L0.897 0.448L0.901 0.460L0.912 0.473L0.928 0.486Z"/></clipPath></svg><h2>Comes to your door.<br>Leaves you clear.</h2><div class="cut"><div class="c1">{vd(1525,'Carrying the cool box out for delivery')}</div><div class="c2">{im(1318,'Someone holding up four bottles of Barely')}</div><div class="c3">{vd(347,'A bottle of Hazy Wit held up on a Pune street')}</div></div></section>
<section class="trn" id="about" data-turn><div class="pin"><h2 aria-hidden="true"><span>Read</span><span>me</span></h2><div class="cv"><canvas data-b="juicy"></canvas></div><p class="say">{STORY}</p></div></section>
<section class="rid" data-ride><div class="pin"><div class="trk"><h2>From orange<br>to glass</h2>{im(4041,'Peeled oranges')}{im(4246,'A scoop of barley')}{im(4274,'Weighing hops')}{im(4253,'The brew from above')}{im(4052,'A brewer looking into the brew pot')}{im(3637,'A cold glass of Barely on a bar')}</div></div></section>
<section class="tbl">{im(2697,'Two friends raising glasses at a restaurant')}<h2>Same table. Same clink.</h2></section>
{bars()}{bag2}{faq()}</main>'''
page(3,'the party','family=Bagel+Fat+One&family=Jost:wght@400;500;600;700;800&family=Yellowtail',b3)
print('built')
