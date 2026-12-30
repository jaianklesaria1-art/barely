# Draws the club page pictures: img/club/fridge.svg and the three "how it works" scenes. Run by hand: python home/clubart.py
# Two layers each: rough crayon colour that runs over the edges, then a wobbly dark line on top (like the fridge on jenis.com, reference M8)
D='#12301D';SG='#A8B893';PN='#204B2E';JU='#2F6340';LI='#EFEDE5';IV='#FFFEFA';OR='#F2A126';YE='#F4CF6B';BR='#8A4516';SK='#C68A5E'
DEF='''<defs><filter id="c" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="15" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".02 .34" numOctaves="2" seed="9" result="s"/><feColorMatrix in="s" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -5.5 4.1" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
<filter id="w" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".016" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter></defs>'''
def art(name,w,h,fill,line,sw=5.5):
    open(f'img/club/{name}.svg','w',encoding='utf-8',newline='\n').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{DEF}<g filter="url(#c)">{fill}</g><g filter="url(#w)" fill="none" stroke="{D}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{line}</g></svg>\n')
P=lambda d,f='none',x='':f'<path d="{d}" fill="{f}" {x}/>'
def orange(x,y,r):
    import math
    seg=''.join(f'M{x} {y}L{x+r*.68*math.cos(a):.1f} {y+r*.68*math.sin(a):.1f}' for a in [i*math.pi/3+.3 for i in range(6)])
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{OR}"/>',f'<circle cx="{x}" cy="{y}" r="{r}"/><circle cx="{x}" cy="{y}" r="{r*.72:.1f}" stroke-width="3"/>'+P(seg,x='stroke-width="3"')
def hop(x,y,s=1):
    f=P(f'M{x} {y-34*s}C{x+30*s} {y-24*s} {x+30*s} {y+18*s} {x} {y+36*s}C{x-30*s} {y+18*s} {x-30*s} {y-24*s} {x} {y-34*s}z','#8FB063')
    l=P(f'M{x} {y-34*s}C{x+30*s} {y-24*s} {x+30*s} {y+18*s} {x} {y+36*s}C{x-30*s} {y+18*s} {x-30*s} {y-24*s} {x} {y-34*s}z')+P(''.join(f'M{x-w*s} {y+q*s}q{w*s/2} {13*s} {w*s} 0q{w*s/2} {13*s} {w*s} 0' for w,q in((14,-16),(21,-2),(17,13))),x='stroke-width="3.5"')+P(f'M{x} {y-34*s}q3 -10 12 -13')
    return f,l
# ---- the fridge
f=l=''
f+=P('M62 118C64 70 100 62 160 62H430C480 62 506 78 506 120V800H62z',SG)+P('M104 116H470V596H104z','#DCE7D2')+P('M104 470H470V596H104z','#F4F1E6')
f+=P('M508 128C530 78 660 76 704 108C722 130 722 588 704 612C660 640 530 634 508 588z',SG)+P('M534 140C560 116 650 116 680 138C690 160 690 566 680 584C650 604 560 602 534 578z',IV)
l+=P('M60 806C64 640 58 300 62 126C64 74 100 62 160 62C250 58 350 64 430 62C480 62 506 78 506 124C510 300 502 640 508 806')+P('M104 128C104 116 112 110 126 112C240 116 350 108 452 112C466 112 470 120 470 132V580C470 592 462 598 450 596C330 592 230 600 122 596C110 596 104 590 104 580z')
l+=P('M104 286H470M104 452H470')                                                   # shelves
l+=P('M118 482C230 476 350 484 456 480V584C340 588 230 582 118 586z')+P('M250 500H322')   # drawer
l+=P('M62 626C200 620 360 630 506 624')+P('M92 660V756M108 662V716')                  # lower door
l+=P('M508 128C530 78 660 76 704 108C722 130 722 588 704 612C660 640 530 634 508 588')+P('M534 140C560 116 650 116 680 138C690 160 690 566 680 584C650 604 560 602 534 578z')
l+=P('M716 262C738 260 744 268 744 284V430C744 446 738 452 716 450')+P('M718 280C726 280 728 284 728 292V420C728 430 726 434 718 434',x='stroke-width="4"')
f+=P('M530 330H686V366H530z',SG)+P('M530 520H686V556H530z',SG);l+=P('M530 330C580 336 640 326 688 330V364C640 368 580 362 530 366z')+P('M530 520C580 526 640 516 688 520V556C640 560 580 554 530 558z')
for a in(orange(176,540,29),orange(236,548,25),hop(306,536,.9),hop(362,546,.8),orange(416,540,28)):f+=a[0];l+=a[1]
# note and magnets on the lower door
f+=P('M300 660L452 652L458 742L306 750z',IV)+P('M368 646h20v16h-20z',OR);l+=P('M300 660L452 652L458 742L306 750z',x='stroke-width="4"')+'<circle cx="378" cy="656" r="9" stroke-width="4"/>'
a=orange(184,706,30);f+=a[0];l+=a[1]
# cap on top of the fridge
f+=P('M196 62C196 14 236 -2 276 4C312 8 330 30 330 60z',JU)+P('M322 44C370 40 398 52 404 64C380 70 350 64 322 62z',JU);l+=P('M196 62C194 14 236 0 276 4C314 8 330 30 332 62')+P('M322 44C370 40 398 52 404 64C370 72 260 60 196 62')+P('M262 4C262 -4 274 -4 276 4M262 6C250 22 246 40 248 60',x='stroke-width="4"')
# glass of beer in the door
f+=P('M620 440H668L660 518H628z',YE)+P('M618 424H670V444H618z',IV);l+=P('M616 424C630 414 640 430 650 420C660 414 668 420 670 428L660 518H628z')+P('M620 446C636 452 654 442 668 446',x='stroke-width="4"')
# string of lights
LT=[(60,150,OR),(52,246,JU),(64,350,YE),(50,450,PN),(66,560,OR),(100,50,YE),(150,74,JU),(424,48,OR),(476,72,YE),(516,96,PN)]
w='M508 84C480 40 440 66 420 50M160 62C130 44 110 60 92 58C50 80 72 120 60 140C40 190 60 220 52 240C40 300 72 320 62 346C46 400 58 420 50 446C44 500 72 530 64 560'
l+=P(w,x='stroke-width="4"')
art('fridge',780,830,'<g transform="translate(14 18)">'+f+'</g>','<g transform="translate(14 18)">'+l+'</g>')
open('home/clublights.txt','w').write(';'.join(f'{x+14},{y+18},{c}' for x,y,c in LT))
# ---- 1: the brewery
f=P('M78 70C78 46 172 46 172 70V190L138 236H112L78 190z',SG)+P('M196 104H276V232H196z','#D9A95A')+P('M108 236H142V252H108z',PN)
l=P('M78 70C78 46 172 46 172 70V190L138 236H112L78 190z')+P('M78 92C110 100 140 98 172 92M78 190C110 198 142 196 172 190')+P('M84 196V262M166 196V262M112 236V250H138V236')+P('M172 150C186 150 186 126 196 126')
l+=P('M196 112C222 104 250 104 276 112V232C250 240 222 240 196 232z')+P('M196 138C222 146 250 146 276 138M196 206C222 214 250 214 276 206')+P('M40 264H300')+P('M104 34C96 24 112 18 104 6M126 32C118 22 134 16 126 2M148 34C140 24 156 18 148 6',x='stroke-width="4"')
l+=P('M112 120C112 112 138 110 138 124C138 134 118 134 118 134C146 132 146 156 128 158C116 158 112 154 112 154V120',x='stroke-width="5"')
a=hop(236,172,.72);f+=a[0];l+=a[1];art('brew',320,280,'<g transform="translate(0 6)">'+f+'</g>','<g transform="translate(0 6)">'+l+'</g>')
# ---- 2: the rider on a hill
f=P('M20 262C90 176 230 176 300 262z','#8FB063')+P('M66 74H128V130H66z',JU)+P('M112 138C140 150 176 150 196 132L214 96L228 100L222 150C206 172 130 172 104 160z',OR)+P('M150 78C164 66 184 74 184 92L182 132H146z',IV)+P('M150 44C150 20 194 18 196 44L194 58H152z',PN)+P('M152 128H188L200 158H184L172 142H150z',PN)
bt=lambda x:(P(f'M{x-7} 74V50L{x-4} 38V26H{x+4}V38L{x+7} 50V74z',BR),P(f'M{x-7} 74V52C{x-7} 44 {x-4} 42 {x-4} 34V24H{x+4}V34C{x+4} 42 {x+7} 44 {x+7} 52V74',x='stroke-width="4"'))
for x in(80,97,114):
    a=bt(x);f+=a[0];f+=P(f'M{x-7} 56H{x+7}V72H{x-7}z',IV if x!=97 else SG);l_=a[1];l=(l if x!=80 else '')+l_
l+=P('M66 74H128V130H66z')+P('M82 96C88 88 98 92 94 100C104 98 104 114 92 114H84V96',x='stroke-width="4"')
l+=P('M60 132H134C146 150 176 148 194 134L214 92M206 90L232 86M214 96L226 152')+P('M104 134C96 146 98 156 104 160')
l+=P('M150 44C150 20 194 18 196 44L194 60C186 72 160 72 152 60z')+P('M172 44H198V56H174z',x='stroke-width="4"')+P('M150 80C164 66 184 74 184 92L182 132H148z')+P('M172 88C182 104 198 104 212 98')+P('M186 134L200 158H212M182 134L176 150')
l+='<circle cx="104" cy="172" r="21"/><circle cx="104" cy="172" r="7"/><circle cx="226" cy="172" r="21"/><circle cx="226" cy="172" r="7"/>'+P('M20 262C60 214 90 200 160 197C230 200 262 214 300 262M8 264H312')+P('M10 96H46M22 122H50M6 148H60',x='stroke-width="4"')+P('M70 240V226M64 230L70 222L76 230M248 236V222M242 226L248 218L254 226M160 234V222M154 226L160 218L166 226',x='stroke-width="4"')
f+='<circle cx="104" cy="172" r="19" fill="#EFEDE5"/><circle cx="226" cy="172" r="19" fill="#EFEDE5"/>'
art('ride',320,280,'<g transform="translate(0 6)">'+f+'</g>','<g transform="translate(0 6)">'+l+'</g>')
# ---- 3: someone on a chair with a cold one
f=P('M58 116C58 92 96 92 98 116V178H196V222H58z',SG)+P('M118 122C120 100 160 98 166 122L170 180H116z',IV)+P('M120 176H196L212 184L222 246H200L190 200H120z',PN)+P('M126 60C126 36 164 34 166 60C166 84 158 92 146 92C132 92 126 82 126 60z',SK)+P('M122 58C118 30 168 24 170 54L160 48L128 52z','#2A1A10')+P('M214 90H242L238 134H218z',YE)+P('M212 80H244V94H212z',IV)+P('M196 246H232V258H196z',OR)
l=P('M58 222V116C58 92 96 92 98 116V178C130 172 170 182 196 178C208 178 208 190 206 222H58zM70 222V260M192 222V260')
l+=P('M118 122C120 100 160 98 166 122L170 178M118 122V176')+P('M160 116C176 130 192 124 214 112')+P('M206 184C216 200 214 224 222 246M190 206L200 246')+P('M196 246H226C234 248 236 256 232 260H196z')
l+=P('M126 60C126 84 132 92 146 92C158 92 166 84 166 60')+P('M122 60C116 28 170 22 170 56C160 44 140 52 128 50z')+P('M138 74C144 82 152 80 156 74',x='stroke-width="4"')+P('M138 62V64M154 62V64')
l+=P('M212 84C220 74 226 88 232 80C238 74 246 80 244 88L238 134H218z')+P('M226 60V48M206 66L198 56M246 66L254 56',x='stroke-width="4"')+P('M30 262H300')
f+=P('M254 178H292V188H254z',BR);l+=P('M250 182C264 176 282 176 296 182M273 182V260M260 260H286')
a=orange(273,160,15);f+=a[0];l+=a[1]
art('sip',320,280,'<g transform="translate(0 6)">'+f+'</g>','<g transform="translate(0 6)">'+l+'</g>')
