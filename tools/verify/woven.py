# Independent check of js/content/woven.js ("Woven in Timor-Leste"). Stored answers are read from the site's own file.
import json, subprocess, os
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
js = "import('./js/content/woven.js').then(({default:T})=>{const o={};for(const t of Object.values(T))for(const q of t.practice)o[t.id+'/'+q.id]=q.type==='mcq'?[].concat(q.answer):q.blanks.map(b=>b.answer);console.log(JSON.stringify(o))})"
stored = json.loads(subprocess.check_output(['node', '-e', js], cwd=root))
C = {}
nxt = lambda part, n: part[(n - 1) % len(part)]  # colour of stripe n
C['p1T1/a'] = ['ryk'.index(nxt('ry', 6))]; C['p1T1/b'] = ['ryyryyryy'.count('r')]
C['p1T1/c'] = [[p for p in ('rk', 'rrk', 'rkk')].index(next(p for p in ('rk', 'rrk', 'rkk') if 'rrkrrkrrk' == (p * 9)[:9]))]
C['p1T1/d'] = ['kyr'.index(nxt('kyr', 5))]; C['p1T1/e'] = [len('ryy') * 4]; C['p1T1/f'] = [8 - 5]
C['p1T1/g'] = ['ry'.index(nxt('ry', 10))]; C['p1T1/h'] = [next(i for i, c in enumerate('rykrykrky', 1) if c != nxt('ryk', i))]
A, P = 25, 15
C['p2T1/a'] = [50 - A]; C['p2T1/b'] = [3 * A]; C['p2T1/c'] = [[15, 20, 10, 25].index(P)]; C['p2T1/d'] = [2 * P + A]
C['p2T1/e'] = [100 - A]; C['p2T1/f'] = [100 - 4 * P]; C['p2T1/g'] = [1 if 100 - 2 * A - (25 + 10 + 10) == 5 else -1]
sol = [(a, p) for a in range(5) for p in range(8) if a * A + p * P == 80]; assert len(sol) == 1; C['p2T1/h'] = list(sol[0])
w, m, b, c = 14, 8, 6, 2; assert w + m + b + c == 30
C['p2T2/a'] = [m]; C['p2T2/b'] = [[w, m, b, c].index(min(w, m, b, c))]; C['p2T2/c'] = [w - b]; C['p2T2/d'] = [30 - w]
true = [i for i, x in enumerate([2 * w == 30, w > m + c, m == b]) if x]; assert len(true) == 1; C['p2T2/e'] = true
C['p2T2/f'] = [w - 2, c + 2]; C['p2T2/g'] = [17 - 8 - 6]; C['p2T2/h'] = [[c, w, b].index(max(c, w, b))]
C['p3T1/a'] = [20 / 5]; C['p3T1/b'] = [6 * 5]; C['p3T1/c'] = [(1250 + 750) / 1000]; C['p3T1/d'] = [30 * 10 / 100]
C['p3T1/e'] = [12 + 9 + 14, (12 + 9 + 14) / 5]; C['p3T1/f'] = [(27 - 2) / 5]; C['p3T1/g'] = [20 / 5 * 2 - 20 * 30 / 100]
C['p3T1/h'] = next([x, 26 - x] for x in range(27) if x - (26 - x) == 4)
F = dict(Mon=40, Tue=25, Wed=30, Thu=15, Fri=50)
C['p3T2/a'] = [F['Wed']]; C['p3T2/b'] = [F['Thu']]; C['p3T2/c'] = [F['Mon'] - F['Thu']]
C['p3T2/d'] = [i for i, d in enumerate(['Mon', 'Tue', 'Wed', 'Thu']) if 2 * F[d] == F['Fri']]
C['p3T2/e'] = [sum(F.values())]; C['p3T2/f'] = [F['Wed'] / 5]; C['p3T2/g'] = [F['Mon'] / 5 * 2]; C['p3T2/h'] = [F['Wed'] + F['Thu'] + 10]
# symmetry: test every fold of the outline's corner points (wide diamond, square)
def folds(pts, lines): return sum({f(p) for p in pts} == set(pts) for f in lines)
D4 = [lambda p: (-p[0], p[1]), lambda p: (p[0], -p[1]), lambda p: (p[1], p[0]), lambda p: (-p[1], -p[0])]
C['T1/a'] = [folds([(86, 0), (-86, 0), (0, 65), (0, -65)], D4)]; C['T1/d'] = [folds([(1, 1), (-1, 1), (1, -1), (-1, -1)], D4)]
C['T1/b'] = [['tyo', 'oyt', 'yot'].index('tyo'[::-1])]; C['T1/c'] = [[s == s[::-1] for s in ('ryry', 'rryy', 'ryyr')].index(True)]
C['T1/e'] = [2, 7 - 2]; C['T1/f'] = [16 - 3]; C['T1/g'] = [4 + 4 + 1]
C['T1/h'] = [len({(r, c) for r in (1, 6) for c in (2, 5)}) - 1]
R = dict(Apr=100, May=70, Jun=60, Jul=20, Nov=60, Dec=140)
C['p5T1/a'] = [30 * 10]; C['p5T1/b'] = [40 * R['Dec']]; C['p5T1/c'] = [2000 / 25]; C['p5T1/d'] = [5400 / 90]; C['p5T1/e'] = [50 * 30 * 4 / 5]
C['p5T1/f'] = [(R['Apr'] + R['May'] + R['Jun'] + R['Jul']) / 4]; C['p5T1/g'] = [600 * 1000 / (100 * 100)]; C['p5T1/h'] = [30 * 31 - 45 * R['Jul']]
C['p6T1/a'] = [12 * 5 * 6]; C['p6T1/b'] = [50 * 2 / 100]; C['p6T1/c'] = [100 * 18 / 30]; C['p6T1/d'] = [80 + 3 * 80 * 2 / 100]
C['p6T1/e'] = [240 * 3 / 8, 240 * 5 / 8]; C['p6T1/f'] = [100 * 60 / 400]; o = [2 * 2, 10, 6]; C['p6T1/g'] = [o.index(min(o))]; C['p6T1/h'] = [540 / 0.75]
bad = 0
for k in stored:
    if [float(x) for x in C.get(k, [])] != [float(x) for x in stored[k]]: bad += 1; print('BAD', k, C.get(k), stored[k])
print(len(stored), 'checked,', bad, 'BAD')
