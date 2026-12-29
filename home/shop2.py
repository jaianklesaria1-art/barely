# The beers (Jai, 29 Dec 2026): tall colour panels + details popup on the home page, one full screen for each beer on the shop page. Run by home/build.py; all facts come from V in home/facts.py.
_fr=lambda k,x,y,z,r,s,c='':f'<i class="fy {c}" style="left:{x}%;top:{y}%;width:{z}cqmin;--r:{r}deg" data-s="{s}"><img src="img/{k}.{"svg" if k in("peel","grain") else "webp"}" alt=""></i>'
def tabs(k):
    v=V[k];n=D[k][0];li=lambda x:f'<ul class="tbx-n">{"".join(f"<li>{i}</li>" for i in x)}</ul>'
    T=[('Taste',f'<p>{v["lab"]}</p>{li(v["notes"])}'),
       ('Drink with',f'<p>{v["eat"]}</p><p class="tbx-s">Keep it cold all the time and drink it within 7 days.</p>'),
       ('Inside',f'<p>{v["ing"]}.</p><p><b>{v["al"]}</b></p><p class="tbx-s">{v["style"]}, {v["ibu"]} IBU. Vegan, non-GMO, small batch.</p>'),
       ('Nutrition','<dl>'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in v['nut'])+'</dl><p class="tbx-s">In one 330 ml bottle</p>'),
       ('Reviews',f'<p class="tbx-r"><b>{v["rate"][0]}</b> out of 5, {v["rate"][1]}</p>'+''.join(f'<p>&ldquo;{t}&rdquo; <span class="tbx-s">{a}</span></p>' for a,d,s,t in v['rev'][:2]))]
    return f'<div class="tbx" data-tabs><div class="tbx-b" role="tablist" aria-label="About {n}">'+''.join(f'<button type="button" role="tab" id="t-{k}{i}" aria-controls="p-{k}{i}" aria-selected="{"false" if i else "true"}"{" tabindex=-1" if i else ""}>{t}</button>' for i,(t,_) in enumerate(T))+'</div><div class="tbx-p">'+''.join(f'<div role="tabpanel" id="p-{k}{i}" aria-labelledby="t-{k}{i}" class="{"" if i else "on"}">{b}</div>' for i,(_,b) in enumerate(T))+'</div></div>'
def pbuy(k):
    n=D[k][0]
    return f'<div class="yb" data-buy="{k}"><div class="yb-c" role="group" aria-label="{n}, number of bottles">{"".join(f"""<button type="button" data-n="{z}" aria-label="{z} bottle{"s" if z>1 else ""}">{z}</button>""" for z in (1,3,6,12))}<span>bottles</span></div><button type="button" class="yb-a" data-add aria-label="Add {n} to cart"><span>Add to cart</span><b data-price></b></button><p><span data-per></span> a bottle. Free delivery, only in Pune.</p></div>'
FR={'hazy':[('orange',70,30,33,14,.10,'fb'),('orange',-9,64,38,-18,.2,'ff'),('peel',10,24,15,20,.14,'fb'),('orange',78,70,20,40,.32,'ff')],
    'juicy':[('hop',72,24,22,24,.10,'fb'),('hop',3,48,30,-20,.24,'ff'),('hop',12,20,13,-46,.14,'fb'),('hop',78,66,17,60,.32,'ff')]}
fruit=lambda k:''.join(_fr(*x) for x in FR[k])
FACT='<ul class="bfx"><li>{0}<span>calories</span></li><li>0 g<span>sugar</span></li><li>&lt;0.5%<span>alcohol</span></li><li>330 ml<span>bottle</span></li></ul>'
# HOME: big title, three tall panels, and a popup with the details when you click a beer
def panel(k):
    n=D[k][0]
    return f'<article class="pn n-{k}" id="{k}"><h3>{n}</h3><p class="pn-f">{D[k][2]}</p><div class="pn-b" data-slot="{k}">{fruit(k)}{bt(k)}<button type="button" class="pn-o" data-pop="{k}" aria-haspopup="dialog" aria-label="{n}, see the details"><span>Details<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg></span></button></div>{pbuy(k)}</article>'
def popup(k):
    n=D[k][0]
    return f'<dialog class="pop n-{k}" id="pop-{k}" aria-labelledby="h-{k}" data-lenis-prevent><div class="pop-p">{fruit(k)}{bt(k)}</div><div class="pop-d"><p class="pn-f">{D[k][2]}</p><h3 id="h-{k}">{n}</h3>{tabs(k)}{FACT.format(V[k]["nut"][0][1].split()[0])}{pbuy(k)}</div><form method="dialog"><button class="pop-x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></form></dialog>'
HOME='<section class="hs" id="shop"><div class="h1t"><h2>Pick your beer</h2><p>Order any time, no subscription. Free delivery, only in Pune.</p>'+_fr('orange',1,30,15,-14,.3,'ff')+_fr('hop',88,8,11,24,.24,'ff')+_fr('hop',17,4,5,-40,.12,'fb hp')+_fr('orange',80,58,7,30,.16,'fb hp')+'</div><div class="tabs3" role="group" aria-label="Beers"><button type="button">Hazy Wit</button><button type="button">Juicy Lager</button><button type="button">Your bag</button></div><div class="pns">'+panel('hazy')+panel('juicy')+'<article class="pn n-bag" id="box" aria-labelledby="bgT"><h3>Build your bag</h3><p class="pn-f">Mix your own</p>'+tote()+bagc('h4')+'</article></div>'+MERCH+popup('hazy')+popup('juicy')+'</section>'
# SHOP PAGE: one screen for each beer
END=f'<section class="pz"><h2>Want it every month?</h2><div><a class="pz-a" href="club.html">See the club {AR}</a></div></section>'
def stage(k):
    v=V[k];n=D[k][0]
    return f'<section class="sg n-{k}" id="{k}" aria-labelledby="h-{k}"><div class="sg-p"><div class="sg-f">{fruit(k)}{bt(k)}</div></div><div class="sg-d"><p class="pn-f">{D[k][2]}</p><h2 id="h-{k}">{n}</h2>{tabs(k)}{FACT.format(v["nut"][0][1].split()[0])}{pbuy(k)}</div></section>'
SHOP='<section class="h2t"><h1>Shop</h1><nav aria-label="Beers"><a href="#hazy">Hazy Wit</a><a href="#juicy">Juicy Lager</a><a href="#box">Build your bag</a></nav></section>'+stage('hazy')+stage('juicy')+'<section class="sg n-bag" id="box" aria-labelledby="bgT"><div class="sg-p">'+tote()+'</div><div class="sg-d">'+bagc('h2')+'</div></section>'+END
