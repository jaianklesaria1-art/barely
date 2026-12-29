# Makes home-a.html and home-b.html: video hero in the Collider layout + the travelling bottle + two beer sections. python -I home/build.py
# Also writes index.html, the first page people see: the same page as home-b.html. The previous home page is saved in archive/old-home (not in git).
exec(compile(open('like/build.py',encoding='utf-8').read().split('# 4 BERO')[0],'like/build.py','exec'))
W={'hazy':(397,1500),'juicy':(394,1500)}
bt=lambda k:f'<img class="bot" src="mix/img/front-{k}.webp" alt="Bottle of {D[k][0]}" width="{W[k][0]}" height="1500">'
two='<div class="pair">'+bt('hazy')+bt('juicy')+'</div>'
AR='<svg viewBox="0 0 15 11" aria-hidden="true"><path d="M0 5.500h13M8.500 1l4.500 4.500L8.500 10"/></svg>'
HERO=f'''<header class="nv" id="nv"><div><button type="button" class="bg3" data-menu aria-label="Menu" aria-expanded="false"></button><a class="pl" href="#shop">Shop now</a><a class="pl" href="index.html#bars">Find a tap</a><a class="pl t" href="index.html#about">Our story</a></div><a class="lgo" href="#top"><img class="l1" src="img/logo-cream.webp" alt="Barely Brewing, home"><img class="l2" src="like/img/logo.webp" alt=""></a><div><a class="pl hd t" href="index.html#delivery">Return bag, get <i data-bagpct>15</i>%</a><a class="pl hd" href="order.html">Track order</a><button type="button" class="pl" data-cart-open>Cart (<span data-cart-count>0</span>)</button></div></header>
<nav class="mm" aria-label="Menu"><a href="#shop">Shop</a><a href="index.html#box">Fill your bag</a><a href="index.html#bars">Find a tap</a><a href="index.html#about">Our story</a><a href="index.html#faq">Questions</a><a href="order.html">Track order</a></nav>
<div class="ly" aria-hidden="true"><canvas data-b="hazy"></canvas></div>
<main id="top"><section class="hero2 hr2" aria-label="Barely Brewing"><div class="vd"><picture><source media="(max-width:700px)" srcset="img/hero-phone-poster.webp"><img src="img/hero-poster.webp" alt=""></picture><video data-v muted loop playsinline preload="none" aria-hidden="true"></video></div>
<h1><span>Craft beer, </span><span>zero compromise.</span> <em>Made for the table.</em></h1>
<div class="gl g1"><p><b>India&rsquo;s first non&nbsp;alcoholic craft brewery.</b> <span>Real hops, real ferment, under 0.5% ABV.</span></p><div class="bs2"><a class="pl k" href="#shop">Order now {AR}</a><a class="pl" href="index.html#box">Fill your bag {AR}</a></div></div>
<div class="gl g2"><div class="ics"><span><b>&lt;0.5%</b>ABV</span><span><b>330</b>ml bottles</span><span><b>Pune</b>Brewed here</span></div><p class="fr2">From <i data-from></i> a bottle <span class="tg">Only in Pune</span></p></div>
<button type="button" class="vb" data-vp aria-label="Pause video"><svg class="x" viewBox="0 0 14 14"><path d="M2 1h3.500v12H2zM8.500 1H12v12H8.500z"/></svg><svg class="y" viewBox="0 0 14 14"><path d="M3 1l9 6-9 6z"/></svg></button></section>'''
buy=lambda k:f'<div class="byy" data-buy="{k}"><button type="button" class="pck" data-n="4" aria-label="{D[k][0]}, 4 bottles">4 bottles</button><button type="button" class="pck" data-n="6" aria-label="{D[k][0]}, 6 bottles">6 bottles</button><button type="button" class="adb" data-add aria-label="Add {D[k][0]} to cart"><span>Add to cart</span><span data-price></span></button></div>'
TOP='<h2>Pick your beer</h2><p class="dl"><span class="lp">Order any time, no subscription. </span>Free delivery, only in Pune.</p>'
A='<section class="shp" id="shop">'+TOP+'<div class="row">'+''.join(f'<article class="s-{k}"><div class="bx" data-slot="{k}">{two if k=="variety" else bt(k)}</div><h3>{D[k][0]}</h3><p>{D[k][1]}</p>{buy(k)}</article>' for k in ('hazy','variety','juicy'))+'</div></section>'
BAG_I='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.500 6.500h13l-1 11h-11zM7 8.500V5a3 3 0 0 1 6 0v3.500"/></svg>'
# pack sizes are bottle caps: 21 teeth, like a real crown cap
from math import cos,sin,pi
CAP='M'+'L'.join(f'{30+r*cos(t):.1f} {30+r*sin(t):.1f}' for r,t in ((26.2+2*cos(21*j*2*pi/168),j*2*pi/168) for j in range(168)))+'Z'
cap=lambda n:f'<button type="button" data-n="{n}" aria-label="{n} bottle{"s" if n>1 else ""}"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="{CAP}"/><circle cx="30" cy="30" r="20.500"/></svg><b>{n}</b></button>'
# Build your bag, small (Jai, 29 Dec): takes the place of the Variety Pack. tote = the picture, bagc = the controls. Script in home/bag.js
tote=lambda live=True:'<div class="bga" aria-hidden="true"><div class="bgt"><img src="img/tote-back.svg" alt=""><div class="bgc">'+('' if live else ''.join(f'<img src="img/bottle-{k}.webp" alt="" style="left:{l}%;bottom:33cqw">' for k,l in (('hazy',17),('juicy',50),('hazy',83))))+'</div><img class="bg-f" src="img/tote-front.svg" alt=""><img class="bg-l" src="img/logo.webp" alt=""></div></div>'
_st=lambda k:f'<div role="group" aria-label="{D[k][0]}"><button type="button" data-b="{k}" data-d="-1" aria-label="One less {D[k][0]}">&minus;</button><p><output data-q="{k}">3</output>{D[k][0].split()[0]}</p><button type="button" data-b="{k}" data-d="1" aria-label="One more {D[k][0]}">+</button></div>'
bagc=lambda h:f'<div class="kd"><p class="kd-f">Mix your own</p><div class="kd-t"><{h} id="bgT">Build your bag</{h}><b class="kd-p" data-price></b></div><div class="kd-r"><div class="kd-c" role="group" aria-label="Number of bottles">{"".join(cap(z).replace("data-n","data-z") for z in (3,6,12))}</div><p class="kd-e"><span data-per></span> each</p></div><div class="bgs">{_st("hazy")}{_st("juicy")}</div><p class="bg-m" aria-live="polite"></p><button type="button" class="pi bu kd-b ab2" aria-label="Add your bag to cart"><span>Add to cart</span><i>{BAG_I}</i></button></div>'
def card(k,bg,ln,c,dk,on,p):
    n=D[k][0]
    return f'<article class="cd c-{k}" data-buy="{k}" style="--c:{c};--dk:{dk};--on:{on}">{pat(bg,ln,p)}<div class="bo" data-slot="{k}">{two if k=="variety" else bt(k)}</div><div class="kd"><p class="kd-f">{D[k][2]}</p><div class="kd-t"><h3>{n}</h3><b class="kd-p" data-price></b></div><div class="kd-r"><div class="kd-c" role="group" aria-label="{n} pack size">{"".join(cap(z) for z in (1,3,6,12))}</div><p class="kd-e"><span data-per></span> each</p></div><button type="button" class="pi bu kd-b" data-add aria-label="Add {n} to cart"><span>Add to cart</span><i>{BAG_I}</i></button></div></article>'
exec(compile(open('home/merch.py',encoding='utf-8').read(),'home/merch.py','exec'))
B='<section class="shp" id="shop">'+TOP+'<div class="tabs3" role="group" aria-label="Beers"><button type="button">Hazy Wit</button><button type="button">Juicy Lager</button><button type="button">Your bag</button></div><div class="row">'+card('hazy','#F5CE5A','#EFC143','#0F2A1B','#0F2A1B','#F5CE5A','arcs')+card('juicy','#1F5A34','#2A6A40','#DDE36A','#0B2415','#0B2415','waves')+'<article class="cd c-variety c-bag" id="box" aria-labelledby="bgT" style="--c:#204B2E;--dk:#204B2E;--on:#FFFEFA">'+pat('#EFEDE5','#EFEDE5','rays')+tote()+bagc('h3')+'</article></div>'+MERCH+'</section>'
LY='<div class="ly" aria-hidden="true"><canvas data-b="hazy"></canvas></div>\n'
exec(compile(open('home/more.py',encoding='utf-8').read(),'home/more.py','exec'))
# menu bar for every page in the new design. cur = the page we are on
_ro=lambda t:f'<span class="kx-o" data-alt="{t}"><span>{t}</span></span>'
def NAV(cur=''):
    h='' if cur=='home' else 'index.html'
    a=lambda u,t,k='',c='':f'<a class="kx-a {c}" href="{u}"{" aria-current=page" if k==cur else ""}>{_ro(t)}</a>'
    order='#shop' if cur in('home','shop') else 'shop.html'
    return f"""<header class="kx{'' if cur=='home' else ' kx-p'}" id="nv"><nav class="kx-l" aria-label="Main"><button type="button" class="kx-m" aria-label="Open menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg></button>{a('shop.html','Our beers','shop')}{a('club.html','The club','club')}{a(h+'#bars','Find us')}</nav><a class="kx-g" href="{'#top' if cur=='home' else 'index.html'}"><img src="img/logo-cream.webp" alt="Barely Brewing, home"></a><div class="kx-r">{a('order.html','Track order','','kx-t')}<button type="button" class="kx-a" data-cart-open>{_ro('Cart')}<span class="kx-n" data-cart-count>0</span></button><a class="kx-b" href="{order}">{_ro('Order now')}<i>{AR}</i></a></div></header>
<dialog class="kw-m" aria-label="Menu"><div class="kw-t0"><img src="img/logo-cream.webp" alt="Barely Brewing"><button type="button" class="kw-x" aria-label="Close menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><nav class="kw-n" aria-label="Main"><a href="shop.html">Our beers</a><a href="{'' if cur in('home','shop') else h}#box">Build your bag</a><a href="club.html">The club</a><a href="club.html#story">Our story</a><a href="{h}#bars">Find us</a><a href="{h}#faq">Questions</a></nav><div class="kw-e"><a href="{order}">Order now</a><a href="order.html">Track order</a></div></dialog>"""
FOOT='<footer class="ft"><div><img src="img/logo-cream.webp" alt="Barely Brewing"><nav aria-label="Footer"><a href="shop.html">Our beers</a><a href="club.html">The club</a><a href="index.html#bars">Find us</a><a href="order.html">Track order</a><a href="policies.html">Policies</a><a href="https://instagram.com/barelybrewingco" target="_blank" rel="noopener">Instagram</a></nav><p>Brewed in Mundhwa, Pune. Under 0.5% ABV.</p></div></footer>'
HB=NAV('home')+HERO[HERO.index('</nav>')+6:]
for _a,_b in ((LY,''),('<h1><span>Craft beer, </span><span>zero compromise.</span> <em>Made for the table.</em></h1>','<h1>Barely Brewing, non-alcoholic craft beer in Pune</h1>'),('index.html#box','#box'),('Fill your bag','Build your bag')):
    assert _a in HB,_a
    HB=HB.replace(_a,_b)
assert LY in HERO  # B has no travelling bottle (Jai, 23 Dec)
FONT={'a':'family=Alfa+Slab+One&','b':''}
for v,s in (('a',A),('b',B)):
    open(f'home-{v}.html','w',encoding='utf-8',newline='\n').write(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Barely home, version {v.upper()}</title><meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?{FONT[v]}{'family=Inter+Tight:wght@400;500;600;700&' if v=='a' else ''}family=Jost:wght@400;500;600;700;800&family=Yellowtail&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/shop.css"><link rel="stylesheet" href="like/l.css"><link rel="stylesheet" href="pop/p.css"><link rel="stylesheet" href="mix/m.css"><link rel="stylesheet" href="home/h.css"><link rel="stylesheet" href="home/{v}.css">{'<link rel="stylesheet" href="mix/label.css"><link rel="stylesheet" href="home/c.css"><link rel="stylesheet" href="home/phone.css"><link rel="stylesheet" href="home/lux.css"><link rel="stylesheet" href="home/pg.css"><link rel="stylesheet" href="home/bottles.css"><link rel="stylesheet" href="home/find.css"><link rel="stylesheet" href="home/hero.css"><link rel="stylesheet" href="home/card.css"><link rel="stylesheet" href="home/nav.css"><link rel="stylesheet" href="home/cmp.css"><link rel="stylesheet" href="home/new.css"><link rel="stylesheet" href="home/steps.css"><link rel="stylesheet" href="home/merch.css"><link rel="stylesheet" href="home/bag.css"><link rel="stylesheet" href="home/brand.css">' if v=="b" else ""}</head>
<body class="page v-{v}{' lux' if v=='b' else ''}"{' data-pal="brand" data-pg="white"' if v=='b' else ''} data-beer="hazy" data-top="66">
{HERO if v=='a' else HB}
{s}{MORE if v=='b' else ''}</main>{FOOT if v=="b" else ""}<a class="obr" href="#shop">Order now</a>
<script src="js/shop.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script><script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script><script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script src="like/l.js"></script><script src="pop/p.js"></script><script src="mix/turn-data.js"></script><script src="mix/m.js"></script><script src="home/h.js"></script>{'<script src="mix/label.js"></script><script src="home/steps.js"></script><script src="home/bag.js"></script><script src="home/phone.js"></script><script src="home/nav.js"></script><script src="home/new.js"></script>' if v=="b" else ""}
</body></html>
''')
h=open('home-b.html',encoding='utf-8').read();a='<title>Barely home, version B</title>';assert h.count(a)==1
open('index.html','w',encoding='utf-8',newline='\n').write(h.replace(a,'<title>Barely Brewing · Non alcoholic craft beer, delivered in Pune</title><meta name="description" content="Barely Brewing: India’s 1st non alcoholic craft brewery. Brewed in Pune, delivered in Pune."><meta name="theme-color" content="#204B2E">'))
exec(compile(open('home/pages.py',encoding='utf-8').read(),'home/pages.py','exec'))
print('home-a.html home-b.html index.html shop.html club.html')
