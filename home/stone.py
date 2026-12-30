# Makes img/stone.webp (the wall and table every shop product stands on) and img/merch/socks-stone.webp. Run once by hand: python home/stone.py
import numpy as np
from PIL import Image,ImageFilter
from collections import deque
W,H=1200,900;R=np.random.default_rng(11)
def noise(w,h,cell,sx=1):
    a=R.random((max(2,int(h/cell)+2),max(2,int(w/(cell*sx))+2))).astype('float32')
    return np.asarray(Image.fromarray(a).resize((w,h),Image.BICUBIC))-.5
def fbm(w,h,cells,sx=1):return sum(noise(w,h,c,sx)*(c/cells[0])**.55 for c in cells)
hz=int(H*.79)
# plaster wall, warm grey, with soft worn patches
n=fbm(W,H,(260,120,60,28,13,6));p=np.clip((fbm(W,H,(110,52,24,11,5))-.12)*5,0,1)
wall=np.array([205,199,187],'float32')+n[...,None]*np.array([40,39,37])+p[...,None]*np.array([13,13,13])
# pale stone table
m=fbm(W,H,(200,90,40,18,8),3.2);v=np.exp(-(fbm(W,H,(240,110,50,22),2.4)*16)**2)
top=np.array([231,226,215],'float32')+m[...,None]*np.array([20,20,20])-v[...,None]*np.array([13,13,13])
y=np.arange(H)[:,None];x=np.arange(W)[None]
wall*= (1.05-.12*np.clip((y/hz),0,1)**2)[...,None];edge=np.clip((y-hz)/2.5,0,1)[...,None]
top*= (.9+.13*np.clip((y-hz)/70,0,1))[...,None]
im=wall*(1-edge)+top*edge
# light from the left
im*=(1.06-.13*(x/W)+.0*y)[...,None]
im+=R.normal(0,1.5,(H,W,1))
st=Image.fromarray(np.clip(im,0,255).astype('uint8'));st.save('img/stone.webp',quality=80)
# socks: lift them off their sage background, lay them on the same table seen from above
s=Image.open('img/merch/socks.webp').convert('RGB');a=np.asarray(s).astype('float32');g=(a[...,1]-a[...,2])/a[...,1]>.105
h,w=g.shape;out=np.zeros((h,w),bool);q=deque((i,j) for i in range(h) for j in range(w) if (i in(0,h-1) or j in(0,w-1)) and g[i,j])
for t in q:out[t]=1
while q:
    i,j=q.popleft()
    for u,z in((i+1,j),(i-1,j),(i,j+1),(i,j-1)):
        if 0<=u<h and 0<=z<w and g[u,z] and not out[u,z]:out[u,z]=1;q.append((u,z))
al=Image.fromarray((~out*255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
FW,FH=900,1200
f=np.array([222,216,205],'float32')+fbm(FW,FH,(260,120,56,25,11,5))[...,None]*np.array([26,26,25])-np.exp(-(fbm(FW,FH,(300,140,60,26),1.6)*15)**2)[...,None]*10
f*=(1.05-.12*(np.arange(FW)[None]/FW))[...,None];f=Image.fromarray(np.clip(f,0,255).astype('uint8'))
k=860/800;S=s.resize((860,860),Image.LANCZOS);A=al.resize((860,860),Image.LANCZOS);pos=(20,170)
sh=Image.new('L',(FW,FH),0);sh.paste(A,(pos[0]+12,pos[1]+20));sh=sh.filter(ImageFilter.GaussianBlur(14)).point(lambda v:int(v*.42))
f.paste(Image.new('RGB',(FW,FH),(52,46,36)),(0,0),sh);f.paste(S,pos,A);f.save('img/merch/socks-stone.webp',quality=84)
