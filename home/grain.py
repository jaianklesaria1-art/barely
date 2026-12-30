# Makes img/grain-1..5.webp (barley kernels, 30 Dec). Not part of the build; run by hand from any folder
# Barley kernels, modelled as lit height fields: spindle body, centre crease, husk ridges, papery fibre
import numpy as np
from PIL import Image, ImageFilter
rng=np.random.default_rng(4)
def sm(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def noise(h,w,sy,sx,seed):
    r=np.random.default_rng(seed).random((max(2,int(h/sy))+3,max(2,int(w/sx))+3))
    return np.asarray(Image.fromarray((r*255).astype('uint8')).resize((w,h),Image.BICUBIC)).astype(float)/255-.5
def kernel(roll,bend,seed,wid=.165,tone=0.):
    H,W=1500,700;y,x=np.mgrid[0:H,0:W].astype(float);t=(y-50)/(H-100);X=(x-W/2)/(H-100)
    tt=np.clip(t,0,1)
    # width: blunt lower end (germ), long taper to a dry papery tip
    w=wid*.93*np.power(np.sin(np.pi*np.power(tt,.94)),.50)*(1-.035*np.cos(2*np.pi*tt))*(.74+.26*sm(0,.45,tt))
    w=np.maximum(w,.0001)
    cx=bend*np.sin(np.pi*tt)+.006*np.sin(9*tt+seed)
    edge=1+.018*noise(H,W,170,W,seed+3)
    u=(X-cx)/(w*edge);ins=(np.abs(u)<1)&(t>0)&(t<1)
    ph=np.arcsin(np.clip(u,-1,1));a=ph+roll           # angle round the kernel
    wrap=lambda q:(q+np.pi)%(2*np.pi)-np.pi
    wob=.05*np.sin(5*tt+seed)
    cr=wrap(a+wob);env=sm(.03,.2,tt)*(1-sm(.80,.97,tt))
    crease=np.exp(-(cr/.13)**2)*env
    lips=np.exp(-((np.abs(cr)-.36)/.17)**2)*env
    ridge=sum(np.exp(-(wrap(a-c+wob*.6)/.055)**2) for c in(.95,1.55,2.15,2.75,-.95,-1.55,-2.15,-2.75))*sm(.02,.12,tt)*(1-.5*sm(.85,1,tt))
    # fibres follow the surface: sample stretched noise by angle
    fib=noise(H,900,260,3.2,seed+1);fi2=noise(H,900,90,9,seed+2)
    ix=np.clip(((wrap(a)/np.pi+1)/2*899).astype(int),0,899);iy=y.astype(int)
    f=fib[iy,ix];f2=fi2[iy,ix]
    rad=1-.34*crease+.05*lips+.05*ridge+.012*f+.016*f2
    z=w*.86*np.sqrt(np.clip(1-u*u,0,1))*rad
    z=np.where(ins,z,0);px=1/(H-100)
    gy,gx=np.gradient(z,px,px);gx=np.clip(gx,-5,5);gy=np.clip(gy,-5,5)
    n=np.stack([-gx,-gy,np.ones_like(z)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True)
    L=np.array([-.50,-.50,.72]);L/=np.linalg.norm(L);B=np.array([.8,.35,.35]);B/=np.linalg.norm(B)
    d=np.clip(n@L,0,1);b=np.clip(n@B,0,1);hv=L+np.array([0,0,1]);hv/=np.linalg.norm(hv);s=np.clip(n@hv,0,1)**26
    amb=.36+.22*n[...,2]
    # colour: straw husk, toasted near the ends and in the crease, pale ridges
    c1=np.array([232,200,142.]);c2=np.array([198,146,82.]);c3=np.array([116,68,26.]);c4=np.array([248,228,184.])
    m=np.clip(.34+tone+.75*f2+.34*f+.30*(1-sm(0,.24,tt))+.34*sm(.78,1,tt),0,1)[...,None]
    c=c1*(1-m)+c2*m
    k=np.clip(crease*.85,0,1)[...,None];c=c*(1-k*.85)+c3*k*.85
    k=np.clip(ridge*.55,0,1)[...,None];c=c*(1-k)+c4*k
    ao=(1-.55*crease)*(.62+.38*np.sqrt(np.clip(1-u*u,0,1)))
    lum=(amb+.80*d+.16*b)*ao
    out=c*lum[...,None]*np.array([1.03,1,.95])+np.array([255,236,196])*(s*.20*(1-crease))[...,None]
    aa=np.clip((1-np.abs(u))*w*(H-100)/1.6,0,1)*(t>0)*(t<1)
    im=Image.fromarray(np.dstack([np.clip(out,0,255),aa*255]).astype('uint8'),'RGBA')
    # little stub of awn at the tip and germ
    im=im.crop(im.getbbox());h=640;return im.resize((round(im.width*h/im.height),h),Image.LANCZOS)
S=[(0,.0,1,.165,0),(.75,.018,2,.158,.05),(-.55,-.022,3,.17,-.06),(2.6,.012,4,.162,.02),(1.5,-.028,5,.142,.1)]
K=[kernel(*q) for q in S]
import sys
for i,k in enumerate(K,1):k.save(f'g{i}.webp',quality=88,method=6);print(k.size)
