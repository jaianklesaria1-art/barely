# shop.html and club.html. Run by home/build.py. All facts come from barelybrewing.com (read 28 Dec 2026).
def shell(f,title,desc,cur,body,js='',css=(),foot=None):
    _x=lambda t:t.replace('href="index.html','href="home-new.html') if foot else t # preview only, same as kettle.py: drop when home-new becomes index.html
    open(f,'w',encoding='utf-8',newline='\n').write(_x(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{title}</title><meta name="description" content="{desc}"><meta name="robots" content="noindex"><meta name="theme-color" content="#204B2E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600;700;800&family=Yellowtail&display=swap" rel="stylesheet">
{''.join(f'<link rel="stylesheet" href="{c}">' for c in ('css/shop.css','like/l.css','home/h.css','home/b.css','home/phone.css','home/lux.css','home/pg.css','home/nav.css','home/new.css','home/card.css','home/pages.css','home/bag.css','home/brand.css','home/welcome.css','home/foot.css')+tuple(css))}</head>
<body class="page v-b lux" data-pal="brand" data-pg="white" data-top="84">
{NAV(cur)}
<main id="top">{body}</main>{foot or FOOT}
<script src="js/shop.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script><script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script><script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script src="like/l.js"></script><script src="home/nav.js"></script>{'<script src="home/bag.js"></script>' if 'id="box"' in body else ''}<script src="home/pages.js"></script>{js}<script src="home/foot.js"></script><script src="home/welcome.js"></script>
</body></html>
'''))
TK='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.500l4 4 8-9"/></svg>'
exec(compile(open('home/sticker.py',encoding='utf-8').read(),'home/sticker.py','exec')) # the home page's new footer, on the shop and the club
shell('shop.html','Shop · Barely Brewing','Hazy Wit, Juicy Lager, the PR box and merch. Non alcoholic craft beer, brewed and delivered in Pune.','shop',SHOP.replace(FOOT,SFOOT),'<script src="home/shop2.js"></script><script src="home/sticker.js"></script><script src="home/store.js"></script>',('home/shop2.css','home/pop.css','home/sticker.css','home/store.css'),SFOOT)
exec(compile(open('home/club.py',encoding='utf-8').read(),'home/club.py','exec'))
shell('club.html','The Barely Club · Barely Brewing','Join the Barely Club: fresh non alcoholic craft beer delivered every month in Pune, and new beers first.','club',CLUB,'<script src="home/club.js"></script><script src="home/sticker.js"></script>',('home/sticker.css','home/club.css'),SFOOT)
exec(compile(open('home/club2.py',encoding='utf-8').read(),'home/club2.py','exec')) # two animated versions to compare
exec(compile(open('home/club3.py',encoding='utf-8').read(),'home/club3.py','exec')) # the mix Jai picked: Q1, Q5, Q6, Q8
exec(compile(open('home/club4.py',encoding='utf-8').read(),'home/club4.py','exec')) # only Q1
exec(compile(open('home/club5.py',encoding='utf-8').read(),'home/club5.py','exec')) # P3 look, WhatsApp group first
exec(compile(open('home/evopt.py',encoding='utf-8').read(),'home/evopt.py','exec')) # four ways to show the events
