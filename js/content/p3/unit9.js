// P3 Unit 9 · Adding Up Cases — original content, set in Timor-Leste.
// Topics: passing the ball (count ways step by step); Maths in Life: the water truck's route (every street once, repeat the shortest).
import { svg, T, INK } from './draw.js';

// table of ways: rows = passes, cols = people
function wayTable(names, rows, { label = 'table of ways' } = {}) {
  const head = `<tr><th>pass</th>${names.map(n => `<th>${n}</th>`).join('')}</tr>`;
  const body = rows.map((r, i) => `<tr><th>${i}</th>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('');
  return `<table class="tbl" aria-label="${label}" style="text-align:center"><thead>${head}</thead><tbody>${body}</tbody></table>`;
}
// graph: nodes {k: [x, y, name]} in units (y down); edges [a, b, weight]; hl: edges drawn twice
function graph(nodes, edges, { s = 60, hl = [], start = null, label = 'a map of streets', maxw = 340, odd = false, extra = null } = {}) {
  const ks = Object.keys(nodes), xs = ks.map(k => nodes[k][0]), ys = ks.map(k => nodes[k][1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), pad = 34;
  const P = k => [pad + (nodes[k][0] - x0) * s, pad + (nodes[k][1] - y0) * s];
  const deg = {}; edges.forEach(([a, b]) => { deg[a] = (deg[a] || 0) + 1; deg[b] = (deg[b] || 0) + 1; });
  let g = '';
  edges.forEach(([a, b, w], i) => {
    const [x1, y1] = P(a), [x2, y2] = P(b), twice = hl.includes(i);
    g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${twice ? '#f0523d' : INK}" stroke-width="${twice ? 5 : 3}" stroke-linecap="round" ${twice ? 'stroke-dasharray="9 5"' : ''}/>`;
    if (w !== undefined) {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
      g += `<circle cx="${(mx + nx * 14).toFixed(1)}" cy="${(my + ny * 14).toFixed(1)}" r="11" fill="#fff"/>` + T(mx + nx * 14, my + ny * 14 + 5, String(w), { size: 14, fill: '#1a6fd1' });
    }
  });
  if (extra) g += extra(P);
  ks.forEach(k => {
    const [x, y] = P(k), isOdd = odd && deg[k] % 2 === 1, isStart = k === start;
    g += `<circle cx="${x}" cy="${y}" r="${isStart ? 9 : 7}" fill="${isStart ? '#f0523d' : isOdd ? '#ffd27a' : INK}" stroke="${INK}" stroke-width="2"/>`;
    if (nodes[k][2]) g += T(x + (nodes[k][3] || 0), y + (nodes[k][4] ?? -14), nodes[k][2], { size: 13 });
  });
  const W = (Math.max(...xs) - x0) * s + 2 * pad, H = (Math.max(...ys) - y0) * s + 2 * pad;
  return svg(`0 0 ${W.toFixed(0)} ${H.toFixed(0)}`, g, label, `style="max-width:${Math.min(maxw, W).toFixed(0)}px"`);
}

// the water truck, about 54 wide, standing at (x, y)
const truck = (x, y) => { const st = `stroke="${INK}" stroke-width="2" stroke-linejoin="round"`; return `<g transform="translate(${x} ${y})"><rect x="0" y="-26" width="36" height="18" rx="9" fill="#3fa7d6" ${st}/><path d="M18 -23 q6 7 0 9 q-6 -2 0 -9z" fill="#fff"/><path d="M38 -8 v-15 h9 l7 8 v7z" fill="#ffb81c" ${st}/><path d="M42 -20 h4 l4 5 h-8z" fill="#fff" ${st}/><rect x="0" y="-8" width="54" height="3" fill="${INK}"/><circle cx="10" cy="-4" r="4.5" fill="${INK}"/><circle cx="24" cy="-4" r="4.5" fill="${INK}"/><circle cx="46" cy="-4" r="4.5" fill="${INK}"/></g>`; };

// ---------- t23 · Passing the ball ----------
const t23 = {
  id: 'p3t23',
  title: 'Passing the Ball',
  intro: 'How many different ways can a ball travel between friends? Don\'t list every way. Make a <b>table</b>: after each pass, write how many ways the ball can be with each person. To fill in a box, <b>add up</b> the boxes of everyone who could have passed to that person.',
  skills: ['Ways after each pass', 'Add the ways from everyone else', 'Watch the rules'],
  explore: {
    setup: 'Nino, Rosa and Zélia stand in a ring and pass a volleyball. Nobody may keep the ball, so each pass goes to one of the other two. Nino starts. In how many ways can the ball be back with <b>Nino</b> after <b>4</b> passes?',
    art: () => wayTable(['Nino', 'Rosa', 'Zélia'], [[1, 0, 0], [0, 1, 1], [2, 1, 1], [2, 3, 3], [6, 5, 5]], { label: 'Table of ways: before any pass Nino 1; after pass 1: 0, 1, 1; pass 2: 2, 1, 1; pass 3: 2, 3, 3; pass 4: 6, 5, 5' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'From me to Rosa, to Zélia, to… there are so many paths to list!' },
      { who: 'leo', mood: 'teach', text: 'Use a table. Before any pass, the ball is with Nino: 1 way. After pass 1, it is with Rosa (1 way) or with Zélia (1 way).' },
      { who: 'aisyah', text: 'To have the ball after pass 2, it must come from one of the <b>other two</b> people. So Nino gets 1 + 1 = 2 ways.' },
      { who: 'leo', mood: 'teach', text: 'Each box = the sum of the other boxes in the row above. Keep going to pass 4.' },
      { who: 'chloe', mood: 'happy', text: 'Pass 4, Nino\'s box: 3 + 3 = <b>6 ways</b>!' },
    ],
  },
  keys: [
    { title: 'Start with 1', text: 'Write 1 under the starting person and 0 under everyone else.' },
    { title: 'Add from the row above', text: 'A box = sum of the ways of everyone who could pass to that person.' },
    { title: 'Follow the rules', text: 'If two people may not pass to each other, leave that one out of the sum.' },
    { title: 'Read the answer', text: 'Look at the right person in the row for the last pass.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Three friends pass a ball; each pass goes to one of the other two. Nino starts. In how many ways is the ball back with Nino after <b>2</b> passes?',
      template: '{0} ways', blanks: [{ answer: 2 }],
      hint: 'After pass 1 it is with Rosa or Zélia.', solution: ['Nino → Rosa → Nino, and Nino → Zélia → Nino: <b>2 ways</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The same three friends play, and Nino starts. In how many ways is the ball back with Nino after <b>3</b> passes?',
      template: '{0} ways', blanks: [{ answer: 2 }],
      hint: 'Use the table row for pass 3.', solution: ['Row for pass 3: 2, 3, 3. Nino: <b>2 ways</b>', 'They are Nino → Rosa → Zélia → Nino, and Nino → Zélia → Rosa → Nino.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The same three friends play, and Nino starts. In how many ways is the ball with <b>Rosa</b> after <b>3</b> passes?',
      template: '{0} ways', blanks: [{ answer: 3 }],
      hint: 'Row for pass 3.', solution: ['Row for pass 3: 2, 3, 3. Rosa: <b>3 ways</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Now <b>four</b> friends pass the ball: Tomás, Rosa, Nino and Zélia. Each pass goes to one of the other three. Tomás starts. In how many ways is the ball back with Tomás after <b>2</b> passes?',
      template: '{0} ways', blanks: [{ answer: 3 }],
      hint: 'After pass 1, 3 people have 1 way each.', solution: ['Pass 1: 0, 1, 1, 1. Pass 2: Tomás = 1 + 1 + 1 = <b>3</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The same four friends play, and Tomás starts. In how many ways is the ball back with Tomás after <b>3</b> passes?',
      art: wayTable(['Tomás', 'Rosa', 'Nino', 'Zélia'], [[1, 0, 0, 0], [0, 1, 1, 1], [3, 2, 2, 2], ['?', '', '', '']], { label: 'Table for four friends with the pass 3 box for Tomás marked' }),
      template: '{0} ways', blanks: [{ answer: 6 }],
      hint: 'Add the other three boxes in the pass 2 row.', solution: ['Pass 2: 3, 2, 2, 2.', 'Pass 3, Tomás: 2 + 2 + 2 = <b>6</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Three friends play again, and Nino starts. In how many ways is the ball back with Nino after <b>5</b> passes?',
      template: '{0} ways', blanks: [{ answer: 10 }],
      hint: 'Continue the table: pass 4 was 6, 5, 5.', solution: ['Pass 5: Nino = 5 + 5 = <b>10</b> (the others: 6 + 5 = 11 each).'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Four friends play again, and Tomás starts. In how many ways is the ball back with Tomás after <b>4</b> passes?',
      template: '{0} ways', blanks: [{ answer: 21 }],
      hint: 'Pass 3 row: 6, 7, 7, 7.', solution: ['Pass 3: Tomás 6, each other 3 + 2 + 2 = 7.', 'Pass 4, Tomás: 7 + 7 + 7 = <b>21</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Abílio, Bui, Celeste and Domingos (A, B, C and D) pass a ball on the beach. Abílio and Bui stand too far apart, so they <b>cannot pass to each other</b>. Abílio starts. In how many ways is the ball with <b>Celeste</b> after <b>3</b> passes?',
      template: '{0} ways', blanks: [{ answer: 5 }],
      hint: 'A can pass only to C or D. B can pass only to C or D.', solution: ['Pass 1: A 0, B 0, C 1, D 1.', 'Pass 2: A = C + D = 2, B = 2, C = D = 1, D = C = 1.', 'Pass 3, C: A + B + D = 2 + 2 + 1 = <b>5</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A bird flies between four trees, A, B, C and D. Each flight goes to another tree, but <b>not back</b> to the tree it has just left, and it <b>never</b> flies between A and B, because they are too far apart. Starting at A, in how many ways can it be at D after <b>5</b> flights?',
      art: graph({ A: [0, 0, 'A', -18, 5], C: [1.5, -0.8, 'C', 0, -14], D: [1.5, 0.8, 'D', 0, 24], B: [3, 0, 'B', 18, 5] }, [['A', 'C'], ['A', 'D'], ['C', 'D'], ['C', 'B'], ['D', 'B']], { start: 'A', s: 70, label: 'Four trees A, B, C and D. Lines show the possible flights: A to C, A to D, C to D, C to B and D to B. There is no line between A and B' }),
      template: '{0} ways', blanks: [{ answer: 3 }],
      hint: 'List carefully: from A it can go only to C or D.', solution: ['The routes are A-C-D-A-C-D, A-C-D-B-C-D and A-D-B-C-A-D.', 'So there are <b>3 ways</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge that needs only addition. It builds orderly, logical thinking, which the national curriculum asks for. This is the "addition principle" in counting: total ways = the sum of the ways through each route. The same idea is used in computing (dynamic programming).<br><b>Common mistakes:</b> including the person themselves in the sum; forgetting a rule such as "Abílio and Bui cannot pass to each other".<br><b>Tip:</b> check small cases by listing, then trust the table. Pass a real ball, or a rolled-up sock, and write down each way.',
};

// ---------- L4 · Maths in Life: the water truck's route ----------
const PO = { P: [0, 2, 'water station', 14, 24], A: [4, 2, 'A', 18, 5], B: [4, 0, 'B', 16, -8], C: [0, 0, 'C', -16, -8] };
const POE = [['P', 'A', 4], ['A', 'B', 3], ['B', 'C', 4], ['C', 'P', 3], ['A', 'C', 5]];
const L4 = {
  id: 'p3L4',
  title: 'The Water Truck\'s Route',
  intro: 'A water truck fills the tanks of every home, so it must drive along <b>every</b> street at least once and then come back to the water station. Can it do this without driving along any street twice? Count the streets that meet at each corner. If every corner has an <b>even</b> number, yes! Each <b>odd</b> corner has to be joined to another odd corner by driving along some streets again. Choose the <b>shortest</b> way.',
  skills: ['Odd and even corners', 'One-stroke drawings', 'Repeat the shortest streets'],
  explore: {
    setup: 'It is the dry season, and Tiu Domingos drives the water truck. There are homes with empty tanks along all five streets on the map. He starts at the water station, must drive along every street, and must come back to the water station. The lengths are in hundreds of metres. What is the shortest total distance?',
    art: () => graph(PO, POE, { start: 'P', odd: true, hl: [4], s: 74, maxw: 420, extra: P => truck(P('P')[0] + 34, P('P')[1] - 12), label: 'A map: water station to A 4, A to B 3, B to C 4, C to the water station 3, and a diagonal street A to C 5. Corners A and C are odd, and the diagonal street is dashed because the truck drives along it twice' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'If he drives round the outside, he misses the diagonal street from A to C. The homes there get no water!' },
      { who: 'leo', mood: 'teach', text: 'Count the streets at each corner: water station 2, B 2, but <b>A has 3</b> and <b>C has 3</b>. Odd corners are where you get stuck.' },
      { who: 'chloe', text: 'So he has to drive along some street twice, to join A and C.' },
      { who: 'leo', mood: 'teach', text: 'The shortest way from A to C is the diagonal itself: 5. All the streets add up to 4 + 3 + 4 + 3 + 5 = 19.' },
      { who: 'arjun', mood: 'happy', text: 'So the shortest route is 19 + 5 = <b>24</b> (2.4 km). For example: water station, A, C, A, B, C, water station.' },
    ],
  },
  keys: [
    { title: 'Count at each corner', text: 'A corner is odd if an odd number of streets meet there.' },
    { title: 'All even', text: 'You can drive along every street exactly once and finish where you started.' },
    { title: 'Two odd corners', text: 'You can draw it in one stroke, starting at one odd corner and ending at the other.' },
    { title: 'Repeat the shortest', text: 'To return to the start, add the shortest way between odd corners.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many corners of this house shape are <b>odd</b> (an odd number of lines meet there)?',
      art: graph({ a: [0, 3], b: [2, 3], c: [2, 1], d: [0, 1], e: [1, 0] }, [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'a'], ['c', 'e'], ['e', 'd']], { label: 'A house shape: a square with a triangle roof on top' }),
      template: '{0} odd corners', blanks: [{ answer: 2 }],
      hint: 'The two corners where the roof meets the walls have 3 lines.', solution: ['The two top corners of the square have 3 lines each.', 'So there are <b>2</b> odd corners.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Can the house shape above be drawn in <b>one stroke</b>, without lifting your pencil or going over a line twice?',
      options: ['Yes, starting at any corner', 'Yes, but only starting at an odd corner', 'No'], answer: [1],
      hint: 'There are exactly 2 odd corners.', solution: ['With exactly 2 odd corners, it can be drawn in one stroke.', 'You must <b>start at one odd corner</b> and finish at the other.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'A square with <b>both diagonals</b> drawn (they cross in the middle). Can it be drawn in one stroke?',
      art: graph({ a: [0, 0], b: [2, 0], c: [2, 2], d: [0, 2], m: [1, 1] }, [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'a'], ['a', 'm'], ['m', 'c'], ['b', 'm'], ['m', 'd']], { label: 'A square with both diagonals crossing at the centre' }),
      options: ['Yes', 'No'], answer: [1],
      hint: 'Count the odd corners.', solution: ['All four corners have 3 lines: 4 odd corners.', 'More than 2 odd corners: <b>no</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The water truck drives along every street round this block of homes and returns to the start. What is the shortest distance (in hundreds of metres)?',
      art: graph({ s: [0, 2, 'start', 0, 22], x: [3, 2], y: [3, 0], z: [0, 0] }, [['s', 'x', 5], ['x', 'y', 3], ['y', 'z', 5], ['z', 's', 3]], { start: 's', label: 'A rectangle of streets: 5, 3, 5 and 3' }),
      template: '{0}', blanks: [{ answer: 16 }],
      hint: 'Are any corners odd?', solution: ['Every corner has 2 streets: all even.', 'No street is repeated: 5 + 3 + 5 + 3 = <b>16</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In another part of town, the block has a <b>diagonal</b> street of 7 from the start to the far corner. What is the shortest route along every street and back to the start (in hundreds of metres)?',
      art: graph({ s: [0, 2, 'start', 0, 22], x: [3, 2], y: [3, 0], z: [0, 0] }, [['s', 'x', 6], ['x', 'y', 4], ['y', 'z', 6], ['z', 's', 4], ['s', 'y', 7]], { start: 's', odd: true, label: 'A rectangle of streets 6, 4, 6, 4 with a diagonal of 7 from the start to the opposite corner' }),
      template: '{0}', blanks: [{ answer: 34 }],
      hint: 'The two odd corners are the ends of the diagonal.', solution: ['All streets: 6 + 4 + 6 + 4 + 7 = 27.', 'Shortest way between the odd corners: the diagonal, 7 (going round is 10).', '27 + 7 = <b>34</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A nurse visits families in the hills by motorbike. She leaves the clinic, rides along every road on the map and returns to the clinic. What is the shortest total distance (km)?',
      art: graph({ S: [1, 0, 'clinic', 0, -14], A: [3, 0], B: [3.6, 1.2], C: [2.2, 2.4], D: [0, 3] }, [['S', 'A', 3], ['A', 'B', 2], ['B', 'C', 3], ['C', 'S', 3], ['C', 'D', 4], ['D', 'S', 5]], { start: 'S', odd: true, label: 'A map of hill roads: clinic to A 3, A to B 2, B to C 3, C to the clinic 3, C to D 4, D to the clinic 5' }),
      template: '{0} km', blanks: [{ answer: 23 }],
      hint: 'Find the two odd corners, then the shortest way between them.', solution: ['Odd corners: the clinic and C (3 roads each).', 'All roads: 3 + 2 + 3 + 3 + 4 + 5 = 20.', 'The shortest way from the clinic to C is the direct road, 3. Total: <b>23 km</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Tiu Natalino checks the shade trees along every path of his coffee garden and returns to the gate. What is the shortest total distance (in tens of metres)?',
      art: graph({ g: [0, 1, 'gate', 0, 22], m: [1, 1], r: [2, 1], R: [2, 0], M: [1, 0], G: [0, 0] }, [['g', 'm', 4], ['m', 'r', 4], ['r', 'R', 3], ['R', 'M', 4], ['M', 'G', 4], ['G', 'g', 3], ['m', 'M', 3]], { start: 'g', odd: true, label: 'Two rectangles side by side: outer paths of 4 along the top and bottom, 3 on the ends, and a middle path of 3' }),
      template: '{0}', blanks: [{ answer: 28 }],
      hint: 'The odd corners are the two ends of the middle path.', solution: ['All paths: 4 × 4 + 3 × 3 = 25.', 'Odd corners are joined by the middle path, 3.', '25 + 3 = <b>28</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A square yard in front of a church has a path of <b>4</b> along each side. Four more paths, each <b>3</b> long, go from the corners to a big tree in the middle. The cleaning group sweeps every path and returns to the start. What is the shortest total distance (in tens of metres)?',
      art: graph({ a: [0, 0], b: [2, 0], c: [2, 2], d: [0, 2, 'start', 0, 22], m: [1, 1] }, [['a', 'b', 4], ['b', 'c', 4], ['c', 'd', 4], ['d', 'a', 4], ['a', 'm', 3], ['m', 'c', 3], ['b', 'm', 3], ['m', 'd', 3]], { start: 'd', odd: true, s: 100, label: 'A square yard with sides of 4 and four paths of 3 from the corners to the tree in the middle' }),
      template: '{0}', blanks: [{ answer: 36 }],
      hint: 'Four odd corners. Join them in pairs with the shortest paths.', solution: ['All paths: 4 × 4 + 4 × 3 = 28.', 'Pair the four corners using two sides: 4 + 4 = 8 (pairing across the middle costs 6 + 6 = 12).', '28 + 8 = <b>36</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'What is the <b>fewest</b> number of strokes needed to draw the square with both diagonals (question c)?',
      template: '{0} strokes', blanks: [{ answer: 2 }],
      hint: 'Each stroke can use up two odd corners.', solution: ['4 odd corners ÷ 2 = <b>2 strokes</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge that needs only addition and odd and even numbers. It builds the logical reasoning the national curriculum asks for. These ideas come from graph theory, which is used to plan routes for trucks that must serve every street.<br><b>Where the idea comes from:</b> in 1736 Leonhard Euler solved the "Seven Bridges of Königsberg" puzzle using odd and even corners. The route problem is often called the "Chinese postman problem", after the mathematician Kwan Mei-Ko, who studied it in 1960.<br><b>Common mistakes:</b> counting corners where 3 lines meet as even; repeating a long street when a shorter way joins the odd corners.<br><b>Tip:</b> draw the map in the sand and drive a small stone along it. See where you get stuck.',
};

export default { p3t23: t23, p3L4: L4 };
