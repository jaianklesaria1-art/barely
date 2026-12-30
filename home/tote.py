# Makes img/tote-back.webp and img/tote-front.webp from one AI made photo of a blank canvas bag (ElevenLabs, 31 Dec). Not a photo of the real Barely bag.
# Not part of the build. Run by hand from the site folder: python home/tote.py <photo.png>
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
im=Image.open(sys.argv[1]).convert('RGB');a=np.asarray(im).astype(float);W,H=im.size
sat=a.max(-1)-a.min(-1);m=(sat>19)|(a.max(-1)<140)
m=nd.binary_closing(m,iterations=3);l,n=nd.label(m);m=l==1+np.argmax(nd.sum(m,l,range(1,n+1)));m=nd.binary_fill_holes(m);m=nd.binary_opening(m,iterations=4);m=nd.gaussian_filter(m.astype(float),5)>.52 # smooth, clean edges
m=np.clip((nd.gaussian_filter(m.astype(float),1.6)-.5)*2.6+.12,0,1)
rim=[(160,163),(167,167),(175,174),(192,180),(260,189.5),(335,199.5),(410,209),(457,214),(458,211),(539,210),(540,217),(620,220),(720,222),(820,221.5),(920,219),(960,217.5),(996,215.5),(997,211),(1078,211),(1080,213.5),(1196,198),(1275,185),(1340,173),(1354,168.5),(1363,164),(1380,160)]
f=Image.new('L',(W*3,H*3));ImageDraw.Draw(f).polygon([(x*3,y*3) for x,y in rim]+[(1500*3,H*3),(0,H*3)],fill=255);f=np.asarray(f.resize((W,H),Image.LANCZOS)).astype(float)/255
# a touch warmer, and darker inside the bag
c=np.clip(a*np.array([1.03,1.0,.94])*1.02,0,255)
ins=nd.gaussian_filter((f>.5).astype(float),(34,8));back=c*(1-.42*np.clip(ins*2,0,1))[...,None]
# the logo is printed on the cloth, so the weave shows through
g=Image.open('img/logo-cream.webp').convert('RGBA');w=330;g=g.resize((w,round(g.height*w/g.width)),Image.LANCZOS);L=np.asarray(g).astype(float);x,y=768-w//2,470-g.height//2
al=L[...,3:]/255*.93;ink=np.array([30,72,44.]);r=c[y:y+g.height,x:x+w];tex=r.mean(-1,keepdims=True)/nd.gaussian_filter(r.mean(-1),9)[...,None]
front=c.copy();front[y:y+g.height,x:x+w]=r*(1-al)+ink*np.clip(tex,.7,1.3)*al
ys,xs=np.where(m>.5);b=(xs.min()-2,ys.min()-2,xs.max()+3,ys.max()+2)
for n,q,k in (('back',back,m),('front',front,m*f)):
    i=Image.fromarray(np.dstack([np.clip(q,0,255),k*255]).astype('uint8'),'RGBA').crop(b);i=i.resize((1000,round(i.height*1000/i.width)),Image.LANCZOS);i.save(f'img/tote-{n}.webp',quality=86,method=6);print(n,i.size)
# small picture for the cart
B=Image.open('img/tote-back.webp');F=Image.open('img/tote-front.webp');M=Image.new('RGBA',(1000,1150));top=1130-B.height;M.alpha_composite(B,(0,top))
for n,x in(('hazy',215),('juicy',500),('hazy',785)):
    q=Image.open(f'img/bottle-{n}.webp').convert('RGBA');q=q.resize((round(q.width*580/q.height),580),Image.LANCZOS);M.alpha_composite(q,(x-q.width//2,1130-330-580-20))
M.alpha_composite(F,(0,top));M.resize((240,276),Image.LANCZOS).save('img/tote-mini.webp',quality=88,method=6)
