# Drawings for "Drink it with". Swap in Barely's own food photos when there are some
_P,_G,_S,_I,_O,_R,_Y='#204B2E','#2F6340','#A8B893','#FFFEFA','#EE9A2B','#C4552B','#F3C766'
_v=lambda b:f'<svg viewBox="0 0 200 160" aria-hidden="true">{b}</svg>'
_o=lambda x,y,rx,ry,c,r=0:f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" transform="rotate({r} {x} {y})"/>'
_d=lambda d,c:f'<path d="{d}" fill="{c}"/>'
_s=lambda d,c,w:f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
_plate=lambda c=_I,e=_S:_o(100,88,92,64,e)+_o(100,84,92,64,c)+_o(100,84,68,46,e)+_o(100,85,66,44,c)
_leaf=lambda x,y,r,c=_G,k=1:f'<g transform="translate({x} {y}) rotate({r}) scale({k})"><path d="M0 0c4-18 22-22 38-14-4 16-22 24-38 14z" fill="{c}"/><path d="M3-1 32-12" stroke="{_S}" stroke-width="2"/></g>'
_lime=lambda x,y,r:f'<g transform="translate({x} {y}) rotate({r})"><path d="M-24 0a24 24 0 0 0 48 0z" fill="#5C8A3A"/><path d="M-19 0a19 19 0 0 0 38 0z" fill="#DDE7A6"/><path d="M0 0v17M0 0l-13 12M0 0l13 12" stroke="#A9C25C" stroke-width="2.500"/></g>'
def _tik(y,r):
    b=''.join(f'<rect x="{44+i*30}" y="{y-14}" width="27" height="28" rx="8" fill="{c}"/>'+(_s(f"M{50+i*30} {y-7}l8 14M{58+i*30} {y-8}l8 14",'#7B2F14',3) if c==_R else '') for i,c in enumerate((_R,_G,_R,_O,_R)))
    return f'<g transform="rotate({r} 100 {y})">{_s(f"M14 {y}H192",_P,4)}{b}</g>'
_prawn=lambda x,y,r,k:f'<g transform="translate({x} {y}) rotate({r}) scale({k})">'+_s('M-26 14C-34-18 4-38 24-14 34 0 26 20 10 22','#EE8A4A',19)+_s('M-29 2l12 2M-20-15l8 9M-2-24l2 12M18-18l-7 9M27-1l-11 2',_I,3)+_d('M6 14 0 38l12-6 10 8 0-20z',_R)+'</g>'
FOOD={
'tandoori':_v(_plate()+_tik(68,-14)+_tik(104,-14)+_lime(158,128,-20)),
'prawns':_v(_plate(_I,_Y)+_prawn(68,72,-10,1)+_prawn(124,64,40,1)+_prawn(98,110,160,.95)+_leaf(130,112,-10)+_leaf(38,112,-50,_G,.7)),
'pizza':_v(_o(100,84,76,72,'#C98A3C')+_o(100,82,74,70,'#E3AE5C')+_o(100,82,62,58,_R)+_o(100,82,58,54,_Y)+''.join(_o(x,y,10,9,_R) for x,y in((74,58),(122,50),(98,86),(140,92),(66,102),(112,118)))+_leaf(78,82,-30,_G,.6)+_leaf(118,78,10,_G,.6)+_leaf(92,118,-60,_G,.55)+_s('M100 82 100 6M100 82 170 116M100 82 34 122','#B8792E',2.5)),
'fries':_v(''.join(f'<rect x="{x}" y="{y}" width="13" height="{110-y}" rx="3" fill="{c}" transform="rotate({r} {x+6} 110)"/>' for x,y,r,c in((58,30,-13,_Y),(72,14,-7,_O),(84,26,-3,_Y),(97,8,1,_Y),(110,22,5,_O),(122,16,9,_Y),(134,34,15,_Y),(66,42,-9,_Y),(104,38,3,_Y),(126,44,11,_O)))+_d('M48 74q52 26 104 0l-13 76H61z',_G)+_d('M48 74q52 26 104 0l-2 11q-50 25-100 0z',_P)+_s('M78 112q22 10 44 0M82 126q18 8 36 0',_S,3)),
'salads':_v(''.join(_leaf(x,y,r,c,k) for x,y,r,c,k in((54,80,-80,_G,1.5),(76,74,-60,'#6E9445',1.5),(100,72,-40,_G,1.6),(122,78,-20,'#6E9445',1.5),(140,82,0,_G,1.2),(40,84,-120,'#6E9445',1.1)))+_o(84,60,13,13,_R)+_o(118,56,12,12,_R)+_o(100,44,15,15,_I)+_o(100,44,7,7,_O)+_d('M18 80h164c0 44-34 70-82 70S18 124 18 80z',_I)+_d('M18 80h164l-1 10H19z',_S)),
'seafood':_v(_plate()+_d('M30 86c28-42 82-44 112-8l28-20c-4 18-4 34 2 52l-32-18c-32 32-82 30-110-6z','#7F9C8A')+_d('M30 86c28-20 82-22 112-6 0 6-1 8-2 12-32 32-82 30-110-6z','#C9D3BE')+_s('M66 66q10 20 0 42M84 74q6 8 0 16M100 72q6 10 0 20M116 74q5 8 0 16',_P,3)+_o(50,82,4.5,4.5,_P)+_lime(128,132,10)),
'curries':_v(_d('M20 74h160c0 44-32 74-80 74S20 118 20 74z',_G)+_o(100,74,80,26,_P)+_o(100,73,72,21,_Y)+_o(100,75,66,17,_O)+_o(76,72,13,8,_I)+_o(120,78,14,8,_I)+_s('M58 80q14 8 28 2M112 66q16-4 30 4',_Y,4)+_leaf(92,72,-20,_G,.75)+_s('M74 34c-8-10 8-14 0-26M100 30c-8-10 8-14 0-26M126 34c-8-10 8-14 0-26',_S,5)),
'lime':_v(_o(78,82,58,58,'#5C8A3A')+_o(78,82,50,50,'#F1F4D6')+_o(78,82,45,45,'#C9DB7C')+_s('M78 38v88M34 82h88M47 51l62 62M109 51l-62 62','#F1F4D6',5)+_o(78,82,6,6,'#F1F4D6')+f'<g transform="translate(148 108) rotate(-28) scale(1.35)">{_lime(0,0,0)}</g>'+_o(150,48,7,10,'#DDE7A6',20)+_o(170,70,5,7,'#DDE7A6',-10))}
EAT={'juicy':(('Tandoori anything','tandoori'),('Butter garlic prawns','prawns'),('Pizza','pizza'),('Fries you said you wouldn&rsquo;t order','fries')),
     'hazy':(('Salads','salads'),('Seafood','seafood'),('Light curries','curries'),('Anything with a squeeze of lime','lime'))}
# taste levels, read from the product pages on barelybrewing.com on 29 Dec 2026
SCALE={'hazy':(('Citrus',78),('Spice',42),('Body',55)),'juicy':(('Fruity hops',62),('Bitterness',30),('Body',38))}
