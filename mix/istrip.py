import sys,json,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,map_coordinates,median_filter
from skimage.restoration import inpaint_biharmonic
name,fi,bi=sys.argv[1:4]
def clean(i):
    im=np.asarray(Image.open(f'out/{i}.png')).astype(float);J=json.load(open(f'out/{i}.json'));n,W,T=J['n'],J['W'],J['T']
    X=np.abs(np.arange(W)-W/2+.5);Y=np.arange(n)[:,None]
    l=im[...,:3].mean(-1);bad=(Y>n*.952)&(X[None]>T*.78)&(l>70);bad=gaussian_filter(bad.astype(float),2)>.12
    im[bad,:3]=(38,18,8)
    # soften the pale rim light left by the wall on the glass
    return im,J
def lab(im,J,g):
    n,W,T=J['n'],J['W'],J['T'];s=gaussian_filter(im[...,:3],(2,1,0));m=(s[...,0]-s[...,1]<-4) if g else (s.mean(-1)>140)
    us,t,b=[],[],[]
    for x in range(int(W/2-T*.9),int(W/2+T*.9),4):
        c=m[int(n*.45):int(n*.97),x].astype(float);c=median_filter(c,41);q=np.where(c>.5)[0]
        if len(q)<n*.2: continue
        us.append((x-W/2)/T);t.append(q[0]+int(n*.45));b.append(q[-1]+int(n*.45))
    us=np.array(us);F=[]
    for v in(np.array(t,float),np.array(b,float)):
        k=np.ones(len(us),bool);A=np.stack([np.ones_like(us),1-np.sqrt(1-us**2),us],1)
        for _ in range(6):
            p=np.linalg.lstsq(A[k],v[k],rcond=None)[0];e=np.abs(A@p-v);k=e<max(4,np.median(e)*2.2)
        F.append(p)
    return F
g=name=='juicy';H=760;P=6.0                      # strip pixels per degree
out={}
def unwrap(im,J,F,a0,a1):
    ph=np.radians(np.arange(a0*P,a1*P)/P);u=np.sin(ph)*.995;e=lambda p:p[0]+p[1]*(1-np.sqrt(1-u**2))+p[2]*u
    v=np.linspace(.004,.996,H)[:,None];y=e(F[0])[None]*(1-v)+e(F[1])[None]*v;x=np.repeat((J['W']/2-.5+u*J['T'])[None],H,0)
    s=np.stack([map_coordinates(im[...,k],[y,x],order=1,mode='nearest') for k in range(3)],-1)
    q=np.percentile(s,50 if g else 80,axis=0);q=gaussian_filter(q,(P*4,0));return s,q
A,JA=clean(fi);Bk,JB=clean(bi)
if g:                                          # scuffs on this bottle's back label
    l=Bk[...,:3].mean(-1);n=JB['n'];W=JB['W'];z=np.zeros(l.shape,bool)
    for y0,y1,x0,x1 in((0,0,0,0),): z[int(n*y0):int(n*y1),int(W*x0):int(W*x1)]=1
    b=gaussian_filter((z&(l>62)).astype(float),1.6)>.08
    Bk[b,:3]=np.median(Bk[int(n*.6):int(n*.64),int(W*.2):int(W*.3),:3].reshape(-1,3),axis=0)
FA,FB=lab(A,JA,g),lab(Bk,JB,g);print(name,'front',[np.round(p) for p in FA],'back',[np.round(p) for p in FB],JA['n'],JB['n'])
sa,qa=unwrap(A,JA,FA,-82,82);sb,qb=unwrap(Bk,JB,FB,-82,82)
base=np.array((27,50,35.) if g else (238,238,232.))
def flat(s,q): return s-q+base if g else s/q*base
sa,sb=np.clip(flat(sa,qa),0,255),np.clip(flat(sb,qb),0,255)
# line the two photos up where they overlap (end of the word Brewing)
best=None;ga=sa.mean(-1);gb=sb.mean(-1)
for off in range(118,162):
    o=int(off*P);w=ga.shape[1]-o
    if w<8*P: break
    aa=ga[:,o:];bb=gb[:,:w]
    aa=aa[80:-60,int(1*P):];bb=bb[80:-60,int(1*P):];m=min(aa.shape[1],bb.shape[1])
    for dy in range(-14,15,2):
        c=np.corrcoef(gaussian_filter(np.roll(bb,dy,0)[:,:m],3).ravel(),gaussian_filter(aa[:,:m],3).ravel())[0,1]
        if best is None or c>best[0]: best=(c,off,dy)
print('match',best);off,dy=best[1],best[2];o=int(off*P);sb=np.roll(sb,dy,0)
N=o+sb.shape[1];S=np.zeros((H,N,3));S[:,:sa.shape[1]]=sa;w=sa.shape[1]-o;c=o+w//2;f=np.clip((np.arange(N)-c)/10+.5,0,1)[None,:,None]
t=np.zeros_like(S);t[:,o:]=sb;S=np.where(np.arange(N)[None,:,None]<o,S,S*(1-f)+t*f)
Image.fromarray(S.clip(0,255).astype('uint8')).save(f'out/istrip-{name}.png')
# light on the label, measured from the front photo
ph=np.radians(np.arange(-82*P,82*P)/P);lum=qa.mean(-1);u=np.linspace(-.985,.985,25);sh=np.interp(np.arcsin(u),ph,lum);sh=(sh/sh.max()).round(3).tolist()
Image.fromarray(A.clip(0,255).astype('uint8'),'RGBA').save(f'out/x1-{name}.png');Image.fromarray(Bk.clip(0,255).astype('uint8'),'RGBA').save(f'out/x2-{name}.png')
json.dump(dict(n=JA['n'],W=JA['W'],T=JA['T'],t=FA[0].tolist(),b=FA[1].tolist(),off=off,a0=-82,P=P,N=N,H=H,sh=sh),open(f'out/iturn-{name}.json','w'))
