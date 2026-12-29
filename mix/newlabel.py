"""Wraps the flat label artwork (Dec 2026 labels) round the photographed bottles.
python -I mix/newlabel.py <folder with hazy-5x.png and juicy-5x.png, 8000x3840>   run from the website folder
Reads the original bottle photos from mix/img/old/ and writes front-, strip-, istrip-, info-, print- into mix/img."""
import sys, json, re
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter
Image.MAX_IMAGE_PIXELS = None
O = sys.argv[1]; R = 'mix/img/'
X0, DEG = 52, .235                     # first artwork column on the bottle, degrees per artwork pixel
FRONT, INFO, FLAGS = [(x-X0)*DEG for x in (808, 225, 1397)]
SH = [0.80,0.87,0.905,0.912,0.92,0.93,0.941,0.956,0.976,0.994,1.0,0.993,0.977,0.958,0.938,0.924,0.915,0.906,0.896,0.883,0.867,0.847,0.82,0.77,0.68]
turn = json.loads(re.search(r'=(\{.*\})', open('mix/turn-data.js').read())[1])

def flat(k, w):
    i = Image.open(f'{O}/{k}-5x.png').convert('RGB')
    return np.asarray(i.resize((w, round(w*.48)), Image.LANCZOS)).astype('float32') if w != i.width else np.asarray(i).astype('float32')

def look(A, th, v):
    """colour of the label at an angle (degrees) and height (0 to 1). The gap between the label's two ends shows glass"""
    th = np.mod(th, 360); x = X0+th/DEG; z = A.shape[1]/1600
    gap = x > 1583
    c = [np.clip(v, 0, 1)*(A.shape[0]-1), np.clip(x, 0, 1599)*z]
    o = np.stack([map_coordinates(A[..., j], c, order=1, mode='nearest') for j in range(3)], -1)
    o[gap] = (38, 16, 8)
    return o

def wrap(base, k, A, cx, T, t, b, th0, crop=None, z=1.):
    """base: RGBA array (or size), geometry in base pixels, z: output scale"""
    H, W = base.shape[:2]; y0, y1 = crop or (0, H)
    yy, xx = np.mgrid[0:round((y1-y0)*z), 0:round(W*z)].astype('float32'); yy = (yy+.5)/z+y0; xx = (xx+.5)/z
    u = np.clip((xx-cx)/T, -.998, .998); e = lambda p: p[0]+p[1]*(1-np.sqrt(1-u*u))+p[2]*u
    et, eb = e(t), e(b); v = (yy-et)/(eb-et)
    c = look(A, th0+np.degrees(np.arcsin(u)), v)*np.interp(u, np.linspace(-1, 1, len(SH)), SH)[..., None]
    m = np.clip((yy-et)*z+.5, 0, 1)*np.clip((eb-yy)*z+.5, 0, 1)
    return c, m

for k in ('hazy', 'juicy'):
    g = turn[k]; A = flat(k, 4000)
    # front of the bottle
    im = np.asarray(Image.open(f'{R}old/front-{k}.webp').convert('RGBA')).astype('float32').copy()
    t, b = list(g['t']), list(g['b']); t[0] -= 2; b[0] += 2     # a hair taller, so nothing of the old label shows
    c, m = wrap(im, k, A, g['w']/2, g['T'], t, b, FRONT)
    im[..., :3] = im[..., :3]*(1-m[..., None])+c*m[..., None]
    f = Image.fromarray(im.clip(0, 255).astype('uint8')); f.save(f'{R}front-{k}.webp', quality=90)
    # label unrolled, for the turning bottle: s/6 degrees, the middle of the bottle is at 82
    for nm, th, G in (('strip', FRONT, g), ('istrip', INFO, turn[k+'-info'])):
        yy, xx = np.mgrid[0:760, 0:G['N']].astype('float32')
        Image.fromarray(look(A, th+xx/6-82, yy/759).clip(0, 255).astype('uint8')).save(f'{R}{nm}-{k}.webp', quality=90)
    g['off'] = round(FLAGS-FRONT); g['sh'] = SH
    n = turn[k+'-info']; n['off'] = n['home'] = round(FRONT-INFO); n['sh'] = SH
    for q in (g, n): q['t'], q['b'] = [round(v, 1) for v in t], [round(v, 1) for v in b]
    # the info side, big. Same glass as the front photo's geometry, measured on the big photo
    big = np.asarray(Image.open(f'{R}old/info-{k}.webp').convert('RGBA')).astype('float32').copy()
    H, W = big.shape[:2]
    P = json.load(open('mix/label-geo.json'))[k]
    B = flat(k, 8000)
    c, m = wrap(big, k, B, P['cx'], P['T'], P['t'], P['b'], INFO)
    big[..., :3] = big[..., :3]*(1-m[..., None])+c*m[..., None]
    i = Image.fromarray(big.clip(0, 255).astype('uint8')); i.save(f'{R}info-{k}.webp', quality=86)
    i.resize((round(W*2600/H), 2600), Image.LANCZOS).save(f'{R}info-{k}-s.webp', quality=84)
    # the print again on its own at 8000 px, so it stays sharp when the page zooms in. Covers .51 to .93 of the bottle
    s = 8000/H; c, m = wrap(big, k, B, P['cx'], P['T'], P['t'], P['b'], INFO, (.51*H, .93*H), s)
    a = np.asarray(Image.fromarray(big[round(.51*H):round(.93*H), :, 3].astype('uint8')).resize((c.shape[1], c.shape[0])))/255
    Image.fromarray(np.dstack([c, m*a*255]).clip(0, 255).astype('uint8')).save(f'{R}print-{k}.webp', quality=80, alpha_quality=60)
open('mix/turn-data.js', 'w').write('window.TURN='+json.dumps(turn, separators=(',', ':')))
