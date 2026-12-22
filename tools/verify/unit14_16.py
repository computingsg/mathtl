# Independent check of units 14 to 16 (Everyday Maths, Grade 4). Stored answers are read from the site's own files.
import json, subprocess, os
from math import gcd
from decimal import Decimal as D, ROUND_HALF_UP
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
js = "import('./js/content/index.js').then(({TOPICS:T})=>{const o={};for(const id of ['t27','t28','t29','t30','t31','t32'])for(const q of T[id].practice)o[id+'/'+q.id]=q.type==='mcq'?[].concat(q.answer):q.blanks.map(b=>b.answer);console.log(JSON.stringify(o))})"
stored = json.loads(subprocess.check_output(['node', '-e', js], cwd=root))
C = {}
# Dili monthly averages in mm (weather-atlas.com), rounded to the nearest 10 mm
mm = dict(Apr='104.3', May='74.9', Jun='58.4', Jul='20.1', Sep='9', Oct='12.8', Nov='61.4', Dec='144.9')
rain = {k: int((D(v) / 10).quantize(D(1), ROUND_HALF_UP)) * 10 for k, v in mm.items()}; bread = [4, 6, 5]
assert rain == dict(Apr=100, May=70, Jun=60, Jul=20, Sep=10, Oct=10, Nov=60, Dec=140)
C['t27/a'] = [rain['Jun']]; C['t27/b'] = [rain['Apr'] - rain['Jul']]
C['t27/c'] = [bread[1] * 20]; C['t27/d'] = [sum(bread) * 20]; C['t27/e'] = [80 // 20]; C['t27/f'] = [(80 + 100) // 2]
ticks = [0, 10, 20, 40, 50]; C['t27/g'] = [1 if len({b - a for a, b in zip(ticks, ticks[1:])}) > 1 else 0]
C['t27/h'] = [120 - 30 - 45 - 20]; C['t27/i'] = [gcd(gcd(150, 200), 350)]
C['t28/a'] = [70 - 60]; C['t28/b'] = [0]; C['t28/c'] = [2]
a, b = 5 * 10, 3 * 20; C['t28/d'] = [0 if a > b else 1 if b > a else 2]; C['t28/e'] = [1]
m, t, w, h = 20, 35, 30, 10
C['t28/f'] = [i for i, x in enumerate([t == max(m, t, w, h), w == 3 * h, 2 * m == t, m + t + w + h == 95]) if x]
C['t28/g'] = [(140 - 100) // (120 - 100), 140 - 120]; C['t28/h'] = [120 // 20, 140 // 20]; C['t28/i'] = [40 + 3 * (50 - 40)]
C['t29/a'] = [2 * 100 - 140]; C['t29/b'] = [next(n for n in range(1, 99) if 90 * n >= 450)]; C['t29/c'] = [1]
C['t29/d'] = [150 + 100, 90 + 45, 150 + 100 - 90 - 45]; C['t29/e'] = [2 if 300 - 80 - 120 == 150 - 50 else -1]; C['t29/f'] = [50 - 22 - 18]
C['t29/g'] = [4 + D('1.50') - D('2.20') - D('0.80')]; C['t29/h'] = [D(max(s for s in range(251) if 6 * (250 - s) >= 900)) / 100]
C['t29/i'] = [n for n in range(100) if 180 + 40 * n == 60 + 70 * n]
r5 = lambda x: (D(x) / D('0.05')).quantize(D(1), ROUND_HALF_UP) * D('0.05')
C['t30/a'] = [D(100) / 4]; C['t30/b'] = [50 - D('12.30') - D('8.70')]; C['t30/c'] = [2]
C['t30/d'] = [0 if D('1.50') / 6 < D('1.20') / 4 else 1]; C['t30/e'] = [r5('7.43'), r5('12.61')]
C['t30/f'] = [5 - 3 * D('1.35')]; mk = 8 - D('1.50') + D('0.50'); C['t30/g'] = [mk, (mk - D('6.75')) * 100]
C['t30/h'] = [sum(D('0.20') for i in range(1, 10) if i % 3)]; C['t30/i'] = [2 * r5('2.42'), r5(2 * D('2.42'))]
C['t31/a'] = [1]; C['t31/b'] = [4 * 15000]; C['t31/c'] = [5 * D('0.70')]; C['t31/d'] = [90000 // 15000]; C['t31/e'] = [14 / D('0.70')]
C['t31/f'] = [1 if 20 * D('0.70') < 15 else 0]; C['t31/g'] = [60000 // 15000, 6 - 60000 // 15000]; C['t31/h'] = [20 * 16000 - 20 * 15000]; C['t31/i'] = [(10 * 15000 - 105000) // 15000]
def word(k, n): return 0 if k == 0 else 4 if k == n else 2 if 2 * k == n else 3 if 2 * k > n else 1
C['t32/a'] = [word(0, 6)]; C['t32/b'] = [word(4, 8)]; C['t32/c'] = [word(sum(x < 7 for x in range(1, 7)), 6)]
C['t32/d'] = [word(1, 10)]; C['t32/e'] = [word(24, 30)]
C['t32/f'] = [i for i, (r, b) in enumerate([(3, 5), (4, 4), (2, 6)]) if r == b]; C['t32/g'] = [0 if D(3) / 4 > D(5) / 10 else 1]
C['t32/h'] = [2]; C['t32/i'] = [n for n in range(50) if 2 * (3 + n) == 9 + n]
bad = 0
for k in stored:
    good = [float(x) for x in C.get(k, [])] == [float(x) for x in stored[k]]
    bad += not good
    print(f"{k}: computed {[float(x) for x in C.get(k, [])]} stored {stored[k]} {'OK' if good else 'MISMATCH'}")
assert set(C) == set(stored)
print('ALL MATCH' if not bad else 'PROBLEMS')
