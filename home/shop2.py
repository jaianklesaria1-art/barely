# Two new designs for the shop page, for Jai to choose (29 Dec 2026). H1 = tall colour panels, H2 = everything on one screen. Run by home/pages.py; all facts come from V there.
_fr=lambda k,x,y,z,r,s,c='':f'<i class="fy {c}" style="left:{x}%;top:{y}%;width:{z}cqmin;--r:{r}deg" data-s="{s}"><img src="img/{k}.{"svg" if k in("peel","grain") else "webp"}" alt=""></i>'
def tabs(k):
    v=V[k];n=D[k][0];li=lambda x:f'<ul class="tb-n">{"".join(f"<li>{i}</li>" for i in x)}</ul>'
    T=[('Taste',f'<p>{v["lab"]}</p>{li(v["notes"])}'),
       ('Drink with',f'<p>{v["eat"]}</p><p class="tb-s">Keep it cold all the time and drink it within 7 days.</p>'),
       ('Inside',f'<p>{v["ing"]}.</p><p><b>{v["al"]}</b></p>'),
       ('Nutrition','<dl>'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in v['nut'])+'</dl><p class="tb-s">In one 330 ml bottle</p>'),
       ('Reviews',f'<p class="tb-r"><b>{v["rate"][0]}</b> out of 5, {v["rate"][1]}</p>'+''.join(f'<p>&ldquo;{t}&rdquo; <span class="tb-s">{a}</span></p>' for a,d,s,t in v['rev'][:2]))]
    return f'<div class="tb" data-tabs><div class="tb-b" role="tablist" aria-label="About {n}">'+''.join(f'<button type="button" role="tab" id="t-{k}{i}" aria-controls="p-{k}{i}" aria-selected="{"false" if i else "true"}"{" tabindex=-1" if i else ""}>{t}</button>' for i,(t,_) in enumerate(T))+'</div><div class="tb-p">'+''.join(f'<div role="tabpanel" id="p-{k}{i}" aria-labelledby="t-{k}{i}" class="{"" if i else "on"}">{b}</div>' for i,(_,b) in enumerate(T))+'</div></div>'
def pbuy(k):
    n=D[k][0]
    return f'<div class="yb" data-buy="{k}"><div class="yb-c" role="group" aria-label="{n}, number of bottles">{"".join(f"""<button type="button" data-n="{z}" aria-label="{z} bottle{"s" if z>1 else ""}">{z}</button>""" for z in (1,3,6,12))}<span>bottles</span></div><button type="button" class="yb-a" data-add aria-label="Add {n} to cart"><span>Add to cart</span><b data-price></b></button><p><span data-per></span> a bottle. Free delivery, only in Pune.</p></div>'
FR={'hazy':[('orange',70,30,33,14,.10,'fb'),('orange',-9,64,38,-18,.2,'ff'),('peel',10,24,15,20,.14,'fb'),('orange',78,70,20,40,.32,'ff')],
    'juicy':[('hop',72,24,22,24,.10,'fb'),('hop',3,48,30,-20,.24,'ff'),('hop',12,20,13,-46,.14,'fb'),('hop',78,66,17,60,.32,'ff')]}
fruit=lambda k:''.join(_fr(*x) for x in FR[k])
FACT='<ul class="fx"><li>{0}<span>calories</span></li><li>0 g<span>sugar</span></li><li>&lt;0.5%<span>alcohol</span></li><li>330 ml<span>bottle</span></li></ul>'
END=f'<section class="pz"><h2>Want it every month?</h2><div><a class="pz-a" href="club.html">See the club {AR}</a></div></section>'
JS='<script src="home/shop2.js"></script>'
# H1
def panel(k):
    return f'<article class="pn n-{k}" id="{k}"><h2>{D[k][0]}</h2><p class="pn-f">{D[k][2]}</p><div class="pn-b">{fruit(k)}{bt(k)}</div>{pbuy(k)}</article>'
H1='<section class="h1t"><h1>Shop</h1><p>Real hops, real ferment, under 0.5% alcohol.</p>'+_fr('orange',3,34,17,-14,.3,'ff')+_fr('hop',86,16,13,24,.24,'ff')+_fr('hop',22,8,6,-40,.12,'fb')+_fr('orange',74,62,8,30,.16,'fb hp')+'</section><section class="pns" aria-label="Our beers">'+panel('hazy')+panel('juicy')+'<article class="pn n-bag" id="box" aria-labelledby="bgT"><h2>Build your bag</h2><p class="pn-f">Mix your own</p>'+tote()+bagc('h3')+'</article></section><section class="h1d" aria-label="About the beers">'+''.join(f'<article class="dc n-{k}"><h2>{D[k][0]}</h2>{tabs(k)}{FACT.format(V[k]["nut"][0][1].split()[0])}</article>' for k in('hazy','juicy'))+'</section>'+END
shell('shop-h1.html','Shop H1 · Barely Brewing','Preview of shop design H1','shop',H1,JS,('home/shop2.css',))
# H2
def stage(k):
    v=V[k];n=D[k][0]
    return f'<section class="sg n-{k}" id="{k}" aria-labelledby="h-{k}"><div class="sg-p"><div class="sg-f">{fruit(k)}{bt(k)}</div></div><div class="sg-d"><p class="pn-f">{D[k][2]}</p><h2 id="h-{k}">{n}</h2>{tabs(k)}{FACT.format(v["nut"][0][1].split()[0])}{pbuy(k)}</div></section>'
H2='<section class="h2t"><h1>Shop</h1><nav aria-label="Beers"><a href="#hazy">Hazy Wit</a><a href="#juicy">Juicy Lager</a><a href="#box">Build your bag</a></nav></section>'+stage('hazy')+stage('juicy')+'<section class="sg n-bag" id="box" aria-labelledby="bgT"><div class="sg-p">'+tote()+'</div><div class="sg-d">'+bagc('h2')+'</div></section>'+END
shell('shop-h2.html','Shop H2 · Barely Brewing','Preview of shop design H2','shop',H2,JS,('home/shop2.css',))
