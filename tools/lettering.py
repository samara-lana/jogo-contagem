"""Writes public/feira-*.woff2, the hand of the signs in the square as a font.

    uv run --with fonttools --with brotli --with shapely tools/lettering.py [folder]

Every letter is a skeleton gone over with a flat brush. Capitals and small letters are two takes of the same
capital, so a word never repeats a letter exactly. Two weights: 500 for reading, 800 for shouting.
"""
import math, random, re, sys
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont, newTable
from shapely.geometry import MultiPoint, Polygon
from shapely.ops import unary_union

# Six wide, ten tall, y down: the same skeletons as LETTERS in src/ink.js.
INK = open(__file__.replace('tools/lettering.py', 'src/ink.js') if '/' in __file__ else 'src/ink.js').read()
SHAPES = dict(re.findall(r"\b([A-Z]): '(M[^']+)'", INK[INK.index('export const LETTERS'):]))
SHAPES.update({
  '0': 'M3 .2C-.6 .2 -.5 10 3 9.9C6.500 9.800 6.300 .1 3 .2Z', '1': 'M.9 2.300L3.300 .2L3.400 10', '2': 'M.5 2.500Q1.200 0 3.200 .2Q5.800 .5 5.200 3.200Q4.600 5.600 .4 9.700L5.900 9.500',
  '3': 'M.6 1Q5.400 -1 5.200 2.400Q5 4.500 2.300 4.700Q6 4.700 5.700 7.500Q5.200 10.900 .4 9', '4': 'M4.300 10L4.200 .2L.1 6.900L6 6.600', '5': 'M5.400 .2L1 .5L.7 4.600Q5.700 3.400 5.600 6.900Q5.300 10.800 .4 9.200',
  '6': 'M5 .5Q.6 1.700 .5 6.500Q.6 10 3.200 9.900Q5.900 9.600 5.500 6.900Q4.800 4.500 .7 6.200', '7': 'M.2 .5L5.800 .2Q3.400 4.500 2.300 10', '8': 'M3 4.700Q-.3 3.500 1.200 1.200Q3 -.6 4.900 1.200Q6 3.500 3 4.700Q-.9 6.300 .8 8.900Q3 10.800 5.300 8.900Q6.700 6.200 3 4.700Z', '9': 'M5.300 3.600Q1.200 5.800 .6 3.200Q.4 .4 2.900 .2Q5.700 .2 5.500 3.500Q5.300 8.400 2 9.900',
  '.': 'M.4 9.300L.7 9.700', ',': 'M.9 9L.2 11.400', ':': 'M.5 3.600L.7 4M.5 8.600L.7 9', ';': 'M.7 3.600L.9 4M.9 8.600L.2 11', '!': 'M.7 .1L.5 6.300M.4 9.300L.6 9.700', '?': 'M.3 2Q1.200 -.2 3 .2Q5.500 .8 4.700 3Q4.200 4.500 2.500 5.200L2.400 6.600M2.300 9.300L2.500 9.700',
  '-': 'M.2 5.400L2.900 5.200', '–': 'M.2 5.400L4.600 5.100', '—': 'M.1 5.400L6.600 5.100', '…': 'M.4 9.300L.7 9.700M3 9.300L3.300 9.700M5.600 9.300L5.900 9.700', "'": 'M.6 0L.4 2.300', '"': 'M.5 0L.4 2.200M2.300 0L2.200 2.200', '/': 'M3.700 -.4L.2 10.600', '+': 'M2.400 2.700L2.300 8M-.1 5.500L4.800 5.200', '·': 'M.4 5.200L.7 5.600',
  '(': 'M2.200 -.5Q-.9 5 2.100 10.700', ')': 'M.2 -.5Q3.300 5 .3 10.700', '&': 'M6 9.900Q1 4.500 1.300 2Q1.900 -.2 3.500 .5Q4.900 2 2.200 4.200Q-.6 6.500 .8 8.800Q3 11 5.700 6.200', '%': 'M5.900 .2L.7 9.900M1.300 .6Q-.4 1.400 .5 3Q2.300 3.900 2.500 1.700Q2.300 .4 1.300 .6ZM5.300 6.700Q3.700 7.300 4.300 9Q5.900 10.300 6.500 8.200Q6.400 6.500 5.300 6.700Z',
  '_': 'M0 11.400L5.600 11.200', '=': 'M.2 3.900L4.500 3.700M.2 6.700L4.500 6.500', '*': 'M1.900 .2L1.800 4.200M.1 1.200L3.600 3.200M3.600 1.100L.1 3.300', '#': 'M2 .8L1.200 9.300M4.700 .7L3.900 9.200M.2 3.500L5.800 3.300M0 6.700L5.600 6.500', '@': 'M4.500 6.800Q2.500 8 2 5.800Q2.100 3 4.400 3.500L4.500 6.700Q6.700 7 6.600 4Q6 .4 3.200 .6Q0 1 0 5.200Q.3 10 5.200 9.300',
  'º': 'M1.500 .1Q-.2 .5 .2 2.100Q1.300 4 2.700 2.200Q3.300 .1 1.500 .1Z', 'ª': 'M2.700 1.900Q1.700 -.5 .5 1Q-.2 3 1.300 3.200Q2.600 2.700 2.700 .5L2.900 3.300', '©': 'M3.500 .8C-.9 .8 -.9 9.600 3.500 9.500C8 9.400 8 .9 3.500 .8ZM5 3.900Q3 2.500 2.300 5Q2.600 7.900 5 6.500',
})
SMALL = {'©'}
MARKS = {'acute': 'M2.500 -2.300L4.300 -4.100', 'grave': 'M3.700 -2.300L1.700 -4', 'circumflex': 'M.9 -2.100L3 -4.100L5.100 -2.200', 'tilde': 'M.5 -2.400Q1.700 -4.300 3 -3.200T5.500 -3.900', 'dieresis': 'M1.300 -3L1.500 -2.700M4.300 -3.100L4.500 -2.800', 'cedilla': 'M3.300 10.400Q4.900 12 2.200 12.800'}
ACCENTED = {'acute': 'ÁÉÍÓÚÝ', 'grave': 'ÀÈÌÒ', 'circumflex': 'ÂÊÎÔÛ', 'tilde': 'ÃÕÑ', 'dieresis': 'ÄËÏÖÜ', 'cedilla': 'Ç'}
PLAIN = dict(zip('ÁÉÍÓÚÝÀÈÌÒÂÊÎÔÛÃÕÑÄËÏÖÜÇ', 'AEIOUYAEIOAEIOUAONAEIOUC'))
UNIT = 70  # font units in one of ours: capitals stand 700 tall
WEIGHTS = {500: (1.5, 0.92), 800: (2.5, 1.5)}

def points(path):
    """Strokes of an SVG path, as lists of points close together."""
    tokens = re.findall(r'[A-Za-z]|-?(?:\d*\.\d+|\d+)', path)
    out, at, i, cmd, start, control = [], (0, 0), 0, None, (0, 0), None
    def take(n):
        nonlocal i
        values = [float(t) for t in tokens[i:i + n]]; i += n
        return values
    def curve(ps):
        for k in range(1, 15):
            t = k / 14; q = ps
            while len(q) > 1: q = [((1 - t) * a[0] + t * b[0], (1 - t) * a[1] + t * b[1]) for a, b in zip(q, q[1:])]
            out[-1].append(q[0])
    while i < len(tokens):
        if tokens[i].isalpha(): cmd = tokens[i]; i += 1
        rel = cmd.islower(); o = at if rel else (0, 0); c = cmd.upper()
        if c == 'Z': out[-1].append(start); at = start; continue
        pairs = lambda n: [(v[0] + o[0], v[1] + o[1]) for v in (take(2) for _ in range(n))]
        if c == 'M': at = start = pairs(1)[0]; out.append([at]); cmd = 'l' if rel else 'L'
        elif c == 'L': a = at; at = pairs(1)[0]; out[-1] += [(a[0] + (at[0] - a[0]) * k / 6, a[1] + (at[1] - a[1]) * k / 6) for k in range(1, 7)]
        elif c == 'Q': control, end = pairs(2); curve([at, control, end]); at = end
        elif c == 'T': control = (2 * at[0] - control[0], 2 * at[1] - control[1]); end = pairs(1)[0]; curve([at, control, end]); at = end
        elif c == 'C': a, b, end = pairs(3); curve([at, a, b, end]); at = end
        else: raise ValueError(cmd)
    return out

def paint(path, weight, rnd, squeeze=1.0):
    """Drags a flat brush, held at a slant, along the skeleton."""
    wide, thin = WEIGHTS[weight]
    slant = -0.42 + rnd.uniform(-.05, .05)
    pieces = []
    for stroke in points(path):
        phase = rnd.uniform(0, 6)
        dots = []
        for k, (x, y) in enumerate(stroke):
            f = k / max(1, len(stroke) - 1)
            press = 1.04 - .16 * f + .05 * math.sin(phase + f * 5)
            a, b = wide * press / 2, thin * press / 2
            corners = [(a * .8, b), (a, b * .55), (a, -b * .7), (a * .75, -b), (-a * .8, -b), (-a, -b * .6), (-a, b * .7), (-a * .78, b)]
            dots.append([(x * squeeze + p * math.cos(slant) - q * math.sin(slant), y + p * math.sin(slant) + q * math.cos(slant)) for p, q in corners])
        pieces += [MultiPoint(a + b).convex_hull for a, b in zip(dots, dots[1:])]
    return unary_union(pieces)

def build(weight):
    rnd = random.Random(weight)
    shapes, widths, cmap = {'.notdef': Polygon()}, {'.notdef': 300, 'space': 250 if weight == 500 else 270}, {32: 'space', 160: 'space'}
    shapes['space'] = Polygon()
    side = .62 if weight == 500 else .56
    def put(name, code, path, take, marks=None):
        jitter = random.Random(f'{weight}{name[0]}{take}')
        body = paint(path, weight, jitter)
        left, _, right, _ = body.bounds
        parts = [body]
        if marks: 
            mid = (left + right) / 2 - 3
            parts.append(paint(marks, weight if weight == 500 else weight, jitter).buffer(0))
            from shapely.affinity import translate
            parts[1] = translate(parts[1], mid, -.25 if weight == 800 and 'M3.3 ' not in marks else 0)
        # The second take leans and hops a little against the first.
        from shapely.affinity import rotate, scale, translate
        shape = unary_union(parts)
        if take: shape = translate(scale(rotate(shape, jitter.uniform(-3.2, 3.2), origin=((left + right) / 2, 5)), jitter.uniform(.95, 1.02), jitter.uniform(.93, .99), origin=(3, 10)), 0, jitter.uniform(-.12, .12))
        left, right = min(left, shape.bounds[0]) if not marks else left, max(right, body.bounds[2])
        shapes[name] = translate(shape, side - left, 0)
        widths[name] = round((right - left + side * 2) * UNIT * (1 if name[0].isalpha() or True else 1))
        cmap[code] = name
    bodies = {}
    for ch, path in SHAPES.items():
        if ch.isalpha() and ch.isascii():
            put(ch, ord(ch), path, 0); put(ch + '.b', ord(ch.lower()), path, 1)
        else: put(f'uni{ord(ch):04X}', ord(ch), path, 0)
    for mark, letters in ACCENTED.items():
        for ch in letters:
            put(f'uni{ord(ch):04X}', ord(ch), SHAPES[PLAIN[ch]], 0, MARKS[mark]); put(f'uni{ord(ch.lower()):04X}', ord(ch.lower()), SHAPES[PLAIN[ch]], 1, MARKS[mark])
    for a, b in {'’': "'", '‘': "'", '“': '"', '”': '"', '•': '·', '−': '–'}.items(): cmap[ord(a)] = f'uni{ord(b):04X}'
    # Figures share a width, so the metres do not shake while they climb.
    digits = [f'uni{ord(c):04X}' for c in '0123456789']
    figure = max(widths[d] for d in digits if d != 'uni0031')
    from shapely.affinity import translate
    for d in digits: shapes[d] = translate(shapes[d], (figure - widths[d]) / 2 / UNIT, 0); widths[d] = figure

    glyphs = {}
    for name, shape in shapes.items():
        pen = TTGlyphPen(None)
        shape = shape.simplify(.035)
        for poly in getattr(shape, 'geoms', [shape]):
            if poly.is_empty: continue
            for ring, clockwise in [(poly.exterior, True), *((r, False) for r in poly.interiors)]:
                if Polygon(ring).area < .05: continue
                ps = [(round(x * UNIT), round((10 - y) * UNIT)) for x, y in ring.coords[:-1]]
                area = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(ps, ps[1:] + ps[:1]))
                if (area < 0) != clockwise: ps.reverse()
                # Each corner becomes a soft one: the points are the handles, the curve passes between them.
                pen.qCurveTo(*ps, None)
                pen.closePath()
        glyphs[name] = pen.glyph()

    # Pairs that leave a hole between them are pulled together.
    kerns = []
    caps = [c for c in SHAPES if c.isalpha() and c.isascii()]
    levels = [k * .9 + .5 for k in range(11)]
    def edge(shape, y, right):
        from shapely.geometry import LineString
        cut = shape.intersection(LineString([(-5, y), (15, y)]))
        return None if cut.is_empty else cut.bounds[2 if right else 0]
    edges = {c: ([edge(shapes[c], y, True) for y in levels], [edge(shapes[c], y, False) for y in levels]) for c in caps}
    def gap(a, b):
        rows = []
        w = widths[a] / UNIT
        for r, l in zip(edges[a][0], edges[b][1]): rows.append(min(4, (w - r if r is not None else 3) + (l if l is not None else 3)))
        near = min(rows)
        return near * .55 + sum(rows) / len(rows) * .45
    usual = sorted(gap(a, b) for a in caps for b in caps)[len(caps) ** 2 // 3]
    for a in caps:
        for b in caps:
            pull = -round((gap(a, b) - usual) * UNIT * .85)
            if pull < -22: kerns.append(f'pos [{a} {a}.b] [{b} {b}.b] {max(pull, -150)};')

    fb = FontBuilder(1000, isTTF=True)
    fb.setupGlyphOrder(list(glyphs)); fb.setupCharacterMap(cmap); fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics({n: (widths[n], glyphs[n].xMin if glyphs[n].numberOfContours else 0) for n in glyphs})
    fb.setupHorizontalHeader(ascent=960, descent=-240)
    fb.setupNameTable({'familyName': 'Feira', 'styleName': 'Black' if weight == 800 else 'Regular'})
    fb.setupOS2(sTypoAscender=960, sTypoDescender=-240, sTypoLineGap=0, usWinAscent=1050, usWinDescent=260, usWeightClass=weight, sCapHeight=700, sxHeight=690)
    fb.setupPost()
    addOpenTypeFeaturesFromString(fb.font, 'languagesystem DFLT dflt; languagesystem latn dflt; feature kern { ' + ' '.join(kerns) + ' } kern;')
    return fb.font

out = sys.argv[1] if len(sys.argv) > 1 else 'public'
for weight in WEIGHTS:
    font = build(weight)
    font.flavor = 'woff2'
    font.save(f'{out}/feira-{weight}.woff2')
