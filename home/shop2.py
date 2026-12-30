# The beers (Jai, 29 Dec 2026): tall colour panels + details popup on the home page, one full screen for each beer on the shop page. Run by home/build.py; all facts come from V in home/facts.py.
_fr=lambda k,x,y,z,r,s,c='':f'<i class="fy {c}" style="left:{x}%;top:{y}%;width:{z}cqmin;--r:{r}deg" data-s="{s}"><img src="img/{k}.{"svg" if k in("peel","grain") else "webp"}" alt=""></i>'
def pbuy(k):
    n=D[k][0]
    return f'<div class="yb" data-buy="{k}"><div class="yb-c" role="group" aria-label="{n}, number of bottles">{"".join(f"""<button type="button" data-n="{z}" aria-label="{z} bottle{"s" if z>1 else ""}">{z}</button>""" for z in (1,3,6,12))}<span>bottles</span></div><button type="button" class="yb-a" data-add aria-label="Add {n} to cart"><span>Add to cart</span><b data-price></b></button><p><span data-per></span> a bottle. Free delivery, only in Pune.</p></div>'
FR={'hazy':[('orange',70,30,33,14,.10,'fb'),('orange',-9,64,38,-18,.2,'ff'),('peel',10,24,15,20,.14,'fb'),('orange',78,70,20,40,.32,'ff')],
    'juicy':[('hop',72,24,22,24,.10,'fb'),('hop',3,48,30,-20,.24,'ff'),('hop',12,20,13,-46,.14,'fb'),('hop',78,66,17,60,.32,'ff')]}
fruit=lambda k:''.join(_fr(*x) for x in FR[k])
# 3D hover (Jai, 29 Dec, like bombon.rs): the ingredients fly out past the edges of the panel. x, y, width in % of the panel, turn, tilt x, tilt y, depth
# Jai, 30 Dec: small, and behind the bottle, which stands in the middle (about 38% to 62%)
ZZ={'hazy':[('orange',16,20,25,-20,28,-34,1.2),('orange',57,7,22,24,-30,28,.8),('orange',21,46,19,40,-26,-38,1.6),('orange',58,36,27,-12,24,36,1.4),('peel',70,26,16,-30,0,0,.6),('peel',13,38,13,20,0,0,.9),('grain',31,13,3.6,-38,0,0,1),('grain',79,60,4,28,0,0,1.8)],
    'juicy':[('hop',20,18,20,-34,0,-24,1.2),('hop',58,5,17,30,0,24,.8),('hop',21,44,16,24,0,-20,1.6),('hop',60,33,22,-22,0,22,1.4),('grain',76,28,4,-24,0,0,.6),('grain',16,40,3.6,40,0,0,.9),('grain',32,12,3.6,-60,0,0,1),('grain',80,60,4,30,0,0,1.8)],
    'bag':[('orange',-5,22,17,-18,28,-34,1.2),('hop',84,8,13,28,0,24,.8),('hop',-4,50,12,-26,0,-20,1.6),('orange',86,40,17,16,24,34,1.4),('grain',7,42,3,40,0,0,.8),('grain',88,30,3,-24,0,0,.7),('grain',96,62,3,30,0,0,1.8)]}
def burst(k):
    return '<span class="zz" aria-hidden="true">'+''.join(f'<i style="left:{x}%;top:{y}%;width:{w}cqw;--sx:{50-x-w/2:.0f}cqw;--sy:{42-y:.0f}cqh;--r:{r}deg;--tx:{a}deg;--ty:{b}deg;--z:{z};--d:{i*28}ms"><img src="img/{f"grain-{i%5+1}" if p=="grain" else p}.{"svg" if p=="peel" else "webp"}" alt="" loading="lazy"></i>' for i,(p,x,y,w,r,a,b,z) in enumerate(ZZ[k]))+'</span>'
# HOME: big title, three tall panels, and a popup with the details when you click a beer
def panel(k):
    n=D[k][0]
    return f'<article class="pn n-{k}" id="{k}"><h3>{n}</h3><p class="pn-f">{D[k][2]}</p><div class="pn-b" data-slot="{k}">{bt(k)}<button type="button" class="pn-o" data-pop="{k}" aria-haspopup="dialog" aria-label="{n}, see the details"><span>Details<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg></span></button></div>{pbuy(k)}{burst(k)}</article>'
# The popup (narrower at the sides, Jai 30 Dec; the small card version is in git e3643b7), like the product pages on kesbeke.onform.studio (Jai, 29 Dec): bottle, about, BrewLab, food, other products, footer
# fruit in the popup stays in the corners, off the big words
FP={'hazy':[('orange',5,5,24,14,.1,'fb tp'),('orange',-13,70,40,-18,.2,'fb'),('peel',28,14,14,20,.14,'fb tp'),('orange',90,68,32,40,.3,'fb'),('peel',72,12,12,-30,.2,'fb tp')],'juicy':[('hop',6,3,18,24,.1,'fb tp'),('hop',-5,62,28,-20,.24,'fb'),('hop',82,2,14,-46,.14,'fb tp'),('hop',88,60,25,60,.3,'fb')]}
OT={'hazy':'juicy','juicy':'hazy'}
CP=lambda t:f'<li><svg viewBox="0 0 60 60" aria-hidden="true"><path d="{CAP}"/><circle cx="30" cy="30" r="23"/></svg><span>{t}</span></li>'
def popup(k,home=True):
    v=V[k];n=D[k][0];a,b=n.split();o=OT[k];on=D[o][0]
    pics={'hazy':('mix/img/4041.webp','Oranges being peeled at the brewery'),'juicy':('mix/img/4274.webp','Hops being weighed at the brewery')}[k]
    mk={'hazy':'orange','juicy':'hop'}[k]
    lab=f'<div class="k3-t"><p class="pn-f">From the BrewLab</p><blockquote>&ldquo;{v["lab"]}&rdquo;</blockquote><p class="k3-n"><b>Tanish Sanghvi</b>, founder</p></div>'
    sc=''.join(f'<li><span>{t}</span><i style="--v:{z}%"><img src="img/{mk}.webp" alt=""></i></li>' for t,z in SCALE[k])
    nut=''.join(f'<div><dt>{x}</dt><dd>{y}</dd></div>' for x,y in v['nut'])
    rep=lambda t:f'<span class="k5-r" aria-hidden="true">{(t+" ")*24}</span>'
    more=(f'<li><button type="button" class="k5-c n-{o}" data-go="{o}">{rep(on)}{bt(o)}<b>{on}</b></button></li>'
      f'<li><a class="k5-c n-pr" href="{"shop.html" if home else ""}#pr">{rep("PR box")}<span class="prx" data-c="1">{PRB}</span><b>PR box</b></a></li>'
      f'<li><a class="k5-c n-bag" href="{"" if home else "index.html"}#box">{rep("Your bag")}{tote(False)}<b>Build your bag</b></a></li>')
    return f'''<dialog class="pop n-{k}" id="pop-{k}" aria-labelledby="h-{k}" data-lenis-prevent><form method="dialog"><button class="pop-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></form>
<div class="kw"><div class="k1"><h3 id="h-{k}"><span>{a}</span> <span>{b}</span></h3><div class="k1-f">{"".join(_fr(*x) for x in FP[k])}</div>{bt(k)}<p class="k1-a">{D[k][2]}</p><p class="k1-b">330 ml, {v["nut"][0][1].split()[0]} calories</p></div>
<div class="k2"><div class="k2-t"><h4>About</h4><p class="k2-l">{v["about"]}</p><ul class="k2-c" aria-label="Ingredients">{"".join(CP(i.strip().capitalize()) for i in v["ing"].split(","))}</ul><p class="k2-s">{v["al"]}</p></div>
<div class="k2-n"><h4>Aromas, notes and style</h4><ul class="k2-p"><li>Under 0.5% ABV</li><li>{v["ibu"]} IBU</li><li>Vegan</li><li>Non-GMO</li>{"".join(f"<li>{i}</li>" for i in v["notes"])}</ul><h4>Nutritional info</h4><dl>{nut}</dl><p class="k2-s">Per 330 ml bottle</p></div></div>
<div class="k3">{lab}<div class="k3-r"><img src="{pics[0]}" alt="{pics[1]}" loading="lazy"><ul>{sc}</ul></div></div>
<div class="k4"><h4>Drink it with</h4><ul>{"".join(f"<li><img src='img/food/{f}.webp' width='720' height='920' alt='' loading='lazy'><b>{t}</b></li>" for t,f in EAT[k])}</ul></div>
<div class="k5"><h4>Something else?</h4><ul>{more}</ul></div>
<div class="kb">{pbuy(k)}</div></div>{FOOT}</dialog>'''
HOME='<section class="hs" id="shop"><div class="h1t"><h2>Pick your beer</h2><p>Order any time, no subscription. Free delivery, only in Pune.</p></div><div class="tabs3" role="group" aria-label="Beers"><button type="button">Hazy Wit</button><button type="button">Juicy Lager</button><button type="button">Your bag</button></div><div class="pns">'+panel('hazy')+panel('juicy')+'<article class="pn n-bag" id="box" aria-labelledby="bgT"><h3>Build your bag</h3><p class="pn-f">Mix your own</p>'+tote()+bagc('h4')+burst('bag')+'</article></div>'+popup('hazy')+popup('juicy')+'</section>'
# SHOP PAGE, after the Graza shop (reference L3, Jai, 30 Dec): one stone wall behind every product, tabs in one bar, the price inside the button. Same 1240px column as the home page.
# The picture shows as many bottles as the pack you pick. Script in home/store.js, wall made by home/stone.py. The Liquid Light version is in git 2744c48
_pk=lambda n,z,at='data-n':f'<div class="it-n" role="group" aria-label="{n}, number of bottles">'+''.join(f'<button type="button" {at}="{x}" aria-label="{x} bottle{"s" if x>1 else ""}">{x}</button>' for x in z)+'</div>'
_go=lambda n:f'<button type="button" class="it-a" data-add aria-label="Add {n} to cart"><span>Add</span><b data-price></b></button>'
_plus='<span class="it-i" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M8 2v12M2 8h12"/></svg></span>'
# hover photos: beer in a Barely glass. TO CONFIRM WITH TANISH that these glasses really are Hazy Wit and Juicy Lager
_HV={'hazy':'tap','juicy':'roof'}
def item(k):
    n=D[k][0];v=V[k]
    return f'<li class="it" data-k="beer" id="{k}" data-buy="{k}"><button type="button" class="it-p" data-pop="{k}" aria-haspopup="dialog" aria-label="{n}, see the details"><span class="it-w">{bt(k)}</span><img class="it-h" src="img/{_HV[k]}.webp" alt="" loading="lazy">{_plus}</button><h2>{n}</h2><p class="it-s">{v["style"]}, {v["nut"][0][1].split()[0]} calories</p>{_pk(n,(1,3,6,12))}{_go(n)}</li>'
_MI={'socks':'socks-stone'}
ITEMS=item('hazy')+item('juicy')+f'''<li class="it it-pr" data-k="pr" id="pr"><button type="button" class="it-p" data-turn aria-label="Turn the PR box around"><span class="prx" data-c="2">{PRB*4}</span></button><label class="it-m"><span>Hazy</span><input type="range" min="0" max="6" value="3" aria-label="How many Hazy Wit bottles, the rest are Juicy Lager"><span>Juicy</span></label><h2>PR box</h2><p class="it-s" data-mix aria-live="polite"></p>{_pk("PR box",(3,6,12),"data-z")}{_go("PR box")}</li>
<li class="it it-bag" data-k="beer"><a class="it-p" href="index.html#box" tabindex="-1" aria-hidden="true">{tote(False)}</a><h2>Build your bag</h2><p class="it-s">Mix both beers your way</p><p class="it-r">Return the bag, get 15% off</p><a class="it-a" href="index.html#box">Fill your bag</a></li>'''+''.join(f'<li class="it it-g" data-k="merch"{' id="merch"' if f=="tshirt" else ""}><div class="it-p"><img src="img/merch/{_MI.get(f,f)}.webp" alt="{a}" width="800" height="{1067 if f in _MI else 800}" loading="lazy"></div><h2>{t}</h2><p class="it-c">Coming soon</p></li>' for t,f,a in MERCH)
SHOP=f'<section class="zs"><h1>Shop</h1><p class="zs-p">Beer, the PR box and merch. Free delivery, only in Pune.</p><div class="zs-f" role="group" aria-label="Show">'+''.join(f'<button type="button" data-f="{f}" aria-pressed="{"true" if f=="all" else "false"}">{t}</button>' for f,t in (('all','All'),('beer','Beer'),('pr','PR box'),('merch','Merch')))+f'</div><ul class="zs-g">{ITEMS}</ul><a class="zs-c" href="club.html"><span><b>The Barely Club</b>Fresh beer every month, and new beers first.</span><i>See the club {AR}</i></a></section>'+popup('hazy',False)+popup('juicy',False)
