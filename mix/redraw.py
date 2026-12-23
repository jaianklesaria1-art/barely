"""Redraws the print on the info side of the label as clean vector shapes and wipes the soft print off the photo.
python -I mix/redraw.py <scratch folder with drive/out/hi-*.png and fonts/>   (run from the website folder)
Positions are read from enlarged photos: every line names the picture it was measured in."""
import sys, math
import numpy as np
from PIL import Image
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from scipy.ndimage import gaussian_filter, binary_dilation, percentile_filter
from skimage.measure import find_contours

O = sys.argv[1]
F = {}


def font(n):
    if n not in F:
        if n[0] == 'J':
            f = instantiateVariableFont(TTFont(f'{O}/fonts/{"JostI" if n[1] == "i" else "Jost"}.ttf'), {'wght': int(n[-3:])})
        else:
            f = TTFont(f'{O}/fonts/Poppins-{n}.ttf')
        g = f.getGlyphSet()
        p = BoundsPen(g)
        g['H'].draw(p)
        F[n] = (f, g, f.getBestCmap(), p.bounds[3])
    return F[n]


# picture name -> (pixels per unit, left, top)
PIC = {'l1': (940/450, 375, 235), 'l2': (940/450, 490, 340), 's1': (1600/795, 395, 740), 's2': (1600/860, 510, 880),
       't1': (1600/395, 820, 235), 't2': (1600/415, 955, 330), 'f1': (1600/805, 1225, 225), 'f2': (1600/805, 1385, 325)}


def pt(pic, x, y):
    k, a, b = PIC[pic]
    return x/k + a, y/k + b


def text(pic, s, fn, x0, x1, yb, cap, col, slope=-.008, skew=0, H=1109, just=False):
    """one line of type, fitted to the measured left, right, baseline and capital height"""
    k = PIC[pic][0]
    X0, Y = pt(pic, x0, yb)
    X1, _ = pt(pic, x1, yb)
    cap /= k
    f, g, cm, ch = font(fn)
    sy = cap/ch
    u = min(.9, abs((Y-cap/2)/H*2-1))
    sx = sy/math.sqrt(1-u*u)                       # the bottle is round, so print near its edge looks squashed
    gl = [cm[ord(c)] for c in s]
    p = BoundsPen(g)
    g[gl[0]].draw(p)
    lsb = p.bounds[0]*sx
    p = BoundsPen(g)
    g[gl[-1]].draw(p)
    end = (g[gl[-1]].width-p.bounds[2])*sx
    nat = sum(g[c].width for c in gl)*sx-lsb-end
    gap = (X1-X0-nat)
    if just:                                       # stretched lines: extra room goes between the words
        ls = .075*cap/.7
        sp = (gap-ls*(len(s)-1))/max(1, s.count(' '))
    else:
        ls, sp = gap/max(1, len(s)-1), 0
        if ls < -.05*cap or ls > .4*cap:           # too tight or too loose: scale the letters a little instead
            t = min(max(ls, -.05*cap), .25*cap)
            q = (X1-X0-t*(len(s)-1))/nat
            sx *= q
            lsb *= q
            ls = t
    x = X0-lsb
    out = SVGPathPen(g, lambda v: f'{v:.2f}'.rstrip('0').rstrip('.'))
    for c, n in zip(s, gl):
        y = Y+slope*(x-X0)
        g[n].draw(TransformPen(out, (sx, slope*sx, skew*sy, -sy, x, y)))
        x += g[n].width*sx+ls+(sp if c == ' ' else 0)
    return f'<path fill="{col}" d="{out.getCommands()}"/>'


def quad(pic, P, col, inner=None):
    d = ''
    for q in (P, inner):
        if q:
            d += 'M' + 'L'.join('%.1f %.1f' % pt(pic, *v) for v in q) + 'Z'
    return f'<path fill="{col}" fill-rule="evenodd" d="{d}"/>'


def rule(pic, a, b, w, col):
    (x, y), (X, Y) = pt(pic, *a), pt(pic, *b)
    return f'<path stroke="{col}" stroke-width="{w/PIC[pic][0]:.2f}" d="M{x:.1f} {y:.1f}L{X:.1f} {Y:.1f}"/>'


def trace(L, box, dark, col):
    """handwriting and logo: follow the edge of the real ink"""
    a, b, c, d = box
    z = 4
    im = Image.fromarray(L[b:d, a:c].astype('float32')).resize(((c-a)*z, (d-b)*z), Image.BICUBIC)
    s = gaussian_filter(np.asarray(im), z*.8)
    lo, hi = np.percentile(s, 1), np.percentile(s, 99)
    out = ''
    for q in find_contours(s, (lo+hi)/2):
        if len(q) < 60:
            continue
        closed = np.allclose(q[0], q[-1])
        if not closed:
            continue
        q = q[:-1]
        q = np.stack([gaussian_filter(q[:, i], 5, mode='wrap') for i in (0, 1)], 1)[::7]
        P = np.stack([(q[:, 1]+.5)/z+a, (q[:, 0]+.5)/z+b], 1)
        n = len(P)
        M = (P+np.roll(P, -1, 0))/2
        out += 'M%.2f %.2f' % tuple(M[-1]) + ''.join('Q%.2f %.2f %.2f %.2f' % (*P[i], *M[i]) for i in range(n)) + 'Z'
    return f'<path fill="{col}" fill-rule="evenodd" d="{out}"/>'


def table(pic, D):
    """rows: (left text, right text, positions...)"""
    ink, dim, faint = D['ink'], D['dim'], D['faint']
    o = [quad(pic, D['quad'], D['bg'])]
    for t in D['rows']:
        s, fn, x0, x1, y, cap = t[:6]
        o.append(text(pic, s, fn, x0, x1, y, cap, dim if len(t) > 6 else ink, -.009, H=D['H']))
    for a, b, w, c in D['rules']:
        o.append(rule(pic, a, b, w, {'i': ink, 'd': dim, 'f': faint}[c]))
    return o


S, M, R = 'SemiBold', 'Medium', 'Regular'
SMALL = ['Children under 4 and', 'lactating mothers should', 'consult a doctor before', 'drinking. Fermentation', 'causes trace amounts ABV.', 'Contains live bacteria']
ADDR = ['Manufactured and Marketed By: Indus', 'Crafts, C-201, Hadapsar, BG Shirke Rd,', 'Jahangir Nagar, Mundhwa, Pune,', 'Maharashtra 411036', 'In case of any queries, feedback or', 'complaints, contact us at:']

T1 = dict(H=1109, ink='#e9e8dc', dim='#a9aaa0', faint='#4a5049', bg='#121a16', quad=[(145, 57), (1543, 43), (1460, 1690), (52, 1692)], rows=[
    ('NUTRITIONAL INFORMATION', S, 188, 1220, 150, 40), ('Serving Size', M, 178, 475, 258, 30), ('330 mL (1 Bottle)', R, 1072, 1470, 252, 28, 1),
    ('Servings Per Container', M, 168, 738, 355, 30), ('1', R, 1450, 1464, 345, 28, 1), ('AMOUNT PER SERVING', R, 160, 603, 459, 22, 1),
    ('Energy', S, 148, 385, 585, 43), ('85 kcal', S, 1088, 1445, 573, 62), ('% RDA', M, 1315, 1437, 690, 24, 1),
    ('Total Fat', M, 135, 350, 804, 33), ('0 g  0%', M, 1265, 1432, 795, 32), ('Sodium', M, 130, 318, 911, 32), ('51.2 mg  3%', M, 1153, 1428, 904, 32),
    ('Total Carbohydrate', M, 122, 615, 1018, 32), ('21.2 g', M, 1290, 1425, 1012, 32), ('Total Sugars', R, 175, 475, 1126, 32, 1), ('0 g', M, 1343, 1422, 1116, 32),
    ('Added Sugars', R, 168, 510, 1232, 32, 1), ('0 g  0%', M, 1247, 1417, 1224, 32), ('Protein', M, 107, 290, 1340, 32), ('0 g', M, 1338, 1415, 1332, 32),
    ('ALCOHOL CONTENT: NOT MORE THAN 0.5% v/v', M, 253, 1262, 1521, 29), ('Contains: Wheat', M, 107, 467, 1628, 27)],
    rules=[((187, 191), (1475, 181), 6, 'i'), ((160, 407), (1460, 395), 7, 'i'), ((140, 644), (1442, 631), 4, 'd'), ((140, 732), (1435, 719), 3, 'd'), ((130, 849), (1430, 836), 3, 'f'),
           ((125, 956), (1428, 943), 3, 'f'), ((115, 1278), (1418, 1266), 3, 'f'), ((107, 1406), (1412, 1393), 7, 'i'), ((103, 1463), (1415, 1450), 3, 'd'), ((1415, 1450), (1412, 1553), 3, 'd'), ((1412, 1553), (103, 1565), 3, 'd'), ((103, 1565), (103, 1463), 3, 'd')])
T2 = dict(H=1176, ink='#1c211c', dim='#666961', faint='#b9b7ab', bg='#d9d3c6', quad=[(97, 63), (1551, 45), (1510, 1675), (55, 1693)], rows=[
    ('NUTRITIONAL INFORMATION', S, 147, 1215, 172, 47), ('Serving Size', M, 138, 442, 302, 33), ('330 mL (1 Bottle)', R, 1062, 1476, 292, 33, 1),
    ('Servings Per Container', M, 130, 718, 413, 33), ('1', M, 1460, 1472, 397, 32), ('AMOUNT PER SERVING', R, 122, 578, 530, 26, 1),
    ('Energy', S, 118, 357, 668, 45), ('87 kcal', S, 1105, 1460, 652, 66), ('% RDA', M, 1325, 1452, 781, 24, 1),
    ('Total Fat', M, 110, 330, 913, 36), ('0 g  0%', M, 1282, 1452, 899, 34), ('Sodium', M, 106, 302, 1028, 34), ('11.9 mg  1%', M, 1187, 1449, 1016, 34),
    ('Total Carbohydrate', M, 106, 610, 1143, 34), ('21.7 g', M, 1317, 1447, 1132, 34), ('Total Sugars', R, 160, 468, 1256, 34, 1), ('0 g', M, 1373, 1447, 1245, 34),
    ('Added Sugars', R, 160, 511, 1367, 34, 1), ('0 g  0%', M, 1278, 1447, 1355, 34), ('Protein', M, 106, 290, 1480, 34), ('0 g', M, 1373, 1447, 1468, 34), ('Contains: Barley', M, 110, 472, 1627, 26)],
    rules=[((143, 223), (1482, 208), 8, 'i'), ((125, 468), (1468, 453), 8, 'i'), ((112, 737), (1458, 721), 5, 'i'), ((112, 834), (1456, 818), 4, 'i'), ((105, 958), (1453, 945), 3, 'f'),
           ((105, 1075), (1450, 1062), 3, 'f'), ((105, 1411), (1447, 1400), 3, 'f'), ((108, 1548), (1447, 1532), 8, 'i')])

B = {
 'hazy': dict(ink='#17201a', hand='#0f1f17', T=('t1', T1), l='l1', s='s1', f='f1',
   ing=[('Ingredients: Water,', 98, 865, 85, 45), ('Malted Barley, Corn,', 88, 917, 158, 45), ('Hops, Yeast', 82, 552, 234, 44)],
   keep=[('KEEP REFRIGERATED', 22, 772, 160, 43), ('NO ADDED', 30, 436, 260, 40), ('PRESERVATIVES.', 36, 628, 319, 39)],
   small=[(853, 1573, 82, 35), (855, 1573, 132, 34), (857, 1573, 180, 33), (859, 1575, 231, 33), (863, 1571, 274, 31), (867, 1449, 320, 31)],
   box=([(65, 38), (1350, 25), (1320, 1005), (30, 1018)], [(85, 55), (1328, 42), (1300, 988), (50, 997)]), bc='#0d0f0e',
   lic=(470, 1183, 156, 36), addr=[(97, 1105, 383, 35), (94, 1153, 438, 35), (88, 968, 492, 35), (90, 625, 547, 35), (85, 1037, 744, 34), (83, 765, 803, 34)], ph=(85, 533, 912, 34), em=(622, 1188, 908, 34),
   mrp=[('MRP:', 87, 270, 1090, 44), ('MFD Date:', 87, 480, 1165, 44), ('Best Before:', 92, 548, 1236, 44)], mc='#2b3326',
   veg=([(1120, 1102), (1300, 1102), (1300, 1257), (1120, 1257)], [(1127, 1109), (1293, 1109), (1293, 1250), (1127, 1250)], (1210, 1180, 53, 47), None),
   hand_b=[(392, 412, 606, 560), (375, 590, 732, 684)], logo=(1900, 402, 2002, 728), keepout=[(1270, 262, 1450, 345)], lim=(380, 205, 1996, 925)),
 'juicy': dict(ink='#a9b54c', hand='#e8e9e4', T=('t2', T2), l='l2', s='s2', f='f2',
   ing=[('Ingredients: Water,', 68, 878, 87, 51), ('Malted Barley, Corn,', 60, 932, 172, 52), ('Hops, Yeast', 55, 550, 262, 54)],
   keep=[('KEEP REFRIGERATED', 37, 765, 141, 39), ('NO ADDED', 50, 443, 225, 35), ('PRESERVATIVES.', 61, 634, 275, 32)],
   small=[(872, 1570, 69, 32), (876, 1575, 114, 32), (880, 1575, 156, 30), (886, 1578, 200, 30), (892, 1570, 237, 27), (898, 1459, 274, 27)],
   box=([(45, 33), (1415, 18), (1398, 1080), (33, 1092)], [(68, 50), (1393, 40), (1375, 1062), (55, 1072)]), bc='#c0d070',
   lic=(475, 1238, 175, 43), addr=[(84, 1157, 430, 37), (82, 1210, 490, 37), (78, 1015, 550, 37), (82, 650, 609, 37), (82, 1090, 814, 36), (82, 805, 873, 36)], ph=(88, 562, 985, 36), em=(656, 1255, 979, 36),
   mrp=[('MRP:', 96, 290, 1162, 44), ('MFD Date:', 102, 515, 1232, 43), ('Best Before:', 107, 592, 1298, 40)], mc='#c9ccc4',
   veg=([(1190, 1178), (1385, 1178), (1387, 1313), (1198, 1313)], [(1199, 1186), (1377, 1186), (1379, 1305), (1206, 1305)], (1288, 1246, 58, 45), [(1180, 1168), (1392, 1168), (1396, 1322), (1187, 1322)]),
   hand_b=[(498, 542, 702, 716), (490, 728, 864, 820)], logo=(2098, 545, 2184, 828), keepout=[(1426, 366, 1612, 455)], lim=(505, 312, 2200, 1040)),
}
for k, b in B.items():
    im = Image.open(f'{O}/drive/out/hi-{k}.png').rotate(-90, expand=True)
    A = np.asarray(im).astype(float).copy()
    H, W = A.shape[:2]
    L = A[..., :3].mean(-1)
    ink = b['ink']
    o = []
    for s, x0, x1, y, c in b['ing']:
        o.append(text(b['l'], s, 'J500' if k == 'hazy' else 'J400', x0, x1, y, c, ink, -.006, .06, H))
    for s, x0, x1, y, c in b['keep']:
        o.append(text(b['s'], s, 'J500' if k == 'hazy' else 'J400', x0, x1, y, c, ink, -.004, 0, H))
    for s, (x0, x1, y, c) in zip(SMALL, b['small']):
        o.append(text(b['s'], s, 'Ji500' if k == 'hazy' else 'Ji400', x0, x1, y, c, ink, -.005, 0, H, just=s[-3:] in ('and', 'uld', 'ore', 'ion')))
    o += table(*b['T'])
    o.append(quad(b['f'], b['box'][0], b['bc'], b['box'][1]))
    w = 'J500' if k == 'hazy' else 'J400'
    o.append(text(b['f'], 'LIC No.: 11526079000037', w, *b['lic'], ink, -.008, 0, H))
    for s, q in zip(ADDR, b['addr']):
        o.append(text(b['f'], s, w, *q, ink, -.007, 0, H))
    o.append(text(b['f'], '+91 9822557664', 'Ji' + w[1:], *b['ph'], ink, -.007, 0, H))
    o.append(text(b['f'], 'customer@barely.com', 'Ji' + w[1:], *b['em'], ink, -.007, 0, H))
    for s, x0, x1, y, c in b['mrp']:
        o.append(text(b['f'], s, 'J400', x0, x1, y, c, b['mc'], -.004, 0, H))
    q, q2, (cx, cy, rx, ry), white = b['veg']
    if white:
        o.append(quad(b['f'], white, '#e4e6df'))
    o.append(quad(b['f'], q, '#3d7a35', q2))
    x, y = pt(b['f'], cx, cy)
    o.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx/PIC[b["f"]][0]:.1f}" ry="{ry/PIC[b["f"]][0]:.1f}" fill="#3a7a30"/>')
    o.append(trace(L, b['hand_b'][0], k == 'hazy', b['hand']))
    # the word is the same drawing on both labels and Juicy's photo of it is cleaner
    J = np.asarray(Image.open(f'{O}/drive/out/hi-juicy.png').rotate(-90, expand=True)).astype(float)[..., :3].mean(-1)
    w = trace(J, B['juicy']['hand_b'][1], False, b['hand'])
    o.append(w if k == 'juicy' else f'<g transform="translate(385 602) scale({336/352:.4f} {69/68:.4f}) translate(-500 -740)">{w}</g>')
    o.append(trace(L, b['logo'], k == 'hazy', b['hand']))
    open(f'mix/img/print-{k}.svg', 'w', encoding='utf-8').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">' + ''.join(o) + '</svg>')
    # wipe the soft print off the photo
    x0, y0, x1, y1 = b['lim']
    sub = A[y0:y1, x0:x1, :3]
    l = gaussian_filter(sub.mean(-1), 1.2)
    small = Image.fromarray(l.astype('float32')).resize(((x1-x0)//6, (y1-y0)//6), Image.BOX)
    base = gaussian_filter(percentile_filter(np.asarray(small), 75 if k == 'hazy' else 22, 41), 5)  # the bare paper: light on Hazy, dark on Juicy
    base = np.asarray(Image.fromarray(base).resize((x1-x0, y1-y0), Image.BICUBIC))
    bad = np.abs(l-base) > (11 if k == 'hazy' else 10)
    from PIL import ImageDraw
    m = Image.new('L', (W, H))
    d = ImageDraw.Draw(m)
    tq = [pt(b['T'][0], *v) for v in b['T'][1]['quad']]
    d.polygon(tq, fill=255)
    if white:
        d.polygon([pt(b['f'], *v) for v in white], fill=255)
    d.polygon([pt(b['f'], *v) for v in b['box'][0]], outline=255, width=16)
    bx = Image.new('L', (W, H))
    e = ImageDraw.Draw(bx)
    e.polygon([pt(b['f'], *v) for v in b['box'][0]], fill=255)
    e.polygon([pt(b['f'], *v) for v in b['box'][1]], fill=0)
    tm = (np.asarray(m)[y0:y1, x0:x1] > 0) | (np.asarray(bx)[y0:y1, x0:x1] > 0)
    bad = binary_dilation(bad | tm, iterations=7)
    for a, c, e, g in b['keepout']:
        bad[c-y0:g-y0, a-x0:e-x0] = False
    good = (~bad).astype(float)
    acc = np.zeros(sub.shape)
    wt = np.zeros(good.shape)
    for sg, f in ((9, 1), (28, .02), (90, .0004)):
        wt += f*gaussian_filter(good, sg)
        for c in range(3):
            acc[..., c] += f*gaussian_filter(sub[..., c]*good, sg)
    fill = acc/np.maximum(wt, 1e-9)[..., None]+np.random.default_rng(2).normal(0, .8, good.shape)[..., None]
    a = gaussian_filter(bad.astype(float), 1.5)[..., None]
    A[y0:y1, x0:x1, :3] = sub*(1-a)+fill*a
    clean = Image.fromarray(A.clip(0, 255).astype('uint8'), 'RGBA')
    clean.save(f'{O}/clean-{k}.png')
    up = clean.rotate(90, expand=True)
    up.save(f'mix/img/info-{k}.webp', quality=84)
    up.resize((round(H*2600/W), 2600), Image.LANCZOS).save(f'mix/img/info-{k}-s.webp', quality=82)
    print(k, W, H, len(''.join(o))//1024, 'KB print')
