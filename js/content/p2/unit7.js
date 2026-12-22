// P2 (Grade 2) Unit 7 · Maths Modelling — original content, set in Timor-Leste.
// Topics: planting trees in a row (gaps and trees); climbing steps (landings and flights); cutting bamboo (cuts and pieces);
// Maths Story: counting coconuts in 3s, 5s and 7s (remainders).
import { svg, T, INK } from './draw.js';
import { cloud } from '../../art.js';

const LILITA = 'Lilita One, sans-serif';
// a path with n trees (or posts); ends: 'both' | 'none' | 'one'; kind: 'tree' | 'post' (fence posts with two rails)
// walls: words for the two buildings at the ends (used with ends: 'none')
export function treeRow(n, { ends = 'both', label = '', gapText = '', kind = 'tree', walls = null } = {}) {
  const gaps = ends === 'both' ? n - 1 : ends === 'none' ? n + 1 : n, gw = Math.min(56, 360 / gaps), pad = walls ? 74 : 20, W = gaps * gw + 2 * pad;
  let g = `<line x1="${pad}" y1="70" x2="${pad + gaps * gw}" y2="70" stroke="#c98b4a" stroke-width="5" stroke-linecap="round"/>`;
  if (walls) walls.forEach((w, i) => { const x = i ? pad + gaps * gw : 6; g += `<rect x="${x}" y="34" width="68" height="38" fill="${i ? '#ffe7b8' : '#cdeffd'}" stroke="${INK}" stroke-width="2"/><path d="M${x - 4} 34 l38 -22 l38 22z" fill="#f0523d" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` + T(x + 34, 58, w, { size: 13 }); });
  else g += `<line x1="${pad}" y1="60" x2="${pad}" y2="80" stroke="${INK}" stroke-width="2"/><line x1="${pad + gaps * gw}" y1="60" x2="${pad + gaps * gw}" y2="80" stroke="${INK}" stroke-width="2"/>`;
  if (kind === 'post') g += [36, 52].map(y => `<path d="M${pad} ${y} h${gaps * gw}" stroke="#d9a05b" stroke-width="5" stroke-linecap="round"/>`).join('');
  const start = ends === 'none' ? 1 : 0;
  for (let i = 0; i < n; i++) {
    const x = pad + (start + i) * gw;
    g += kind === 'post' ? `<rect x="${x - 4}" y="24" width="8" height="46" rx="2" fill="#8a4b22" stroke="${INK}" stroke-width="1.6"/>`
      : `<rect x="${x - 2}" y="46" width="4" height="22" fill="#8a5a2b"/><circle cx="${x}" cy="38" r="${Math.min(13, gw / 2 - 2)}" fill="#5ab14a" stroke="${INK}" stroke-width="1.6"/>`;
  }
  if (gapText) for (let i = 0; i < gaps; i++) g += T(pad + (i + 0.5) * gw, 94, gapText, { size: 11, fill: '#4a5670' });
  return svg(`0 0 ${W} 102`, g, label || `${n} trees along a path, ${gaps} gaps`, `style="max-width:${Math.min(W, 460)}px"`);
}
// steps up a hill by the sea: numbered landings 1 (bottom) to n, with one flight of steps between each pair
function hillSteps(n, { label = '', mark = [] } = {}) {
  const fx = 46, fh = 26, k = 4, W = n * fx + 70, H = (n - 1) * fh + 76, base = H - 18;
  const at = i => [44 + (i - 1) * fx, base - (i - 1) * fh]; // left end of landing i
  let d = `M8 ${base}`;
  for (let i = 1; i <= n; i++) {
    const [x, y] = at(i); d += ` L${x} ${y} h20`;
    if (i < n) for (let s = 0; s < k; s++) d += ` v${-fh / k} h${(fx - 20) / k}`;
  }
  let g = `<rect width="${W}" height="${H}" rx="12" fill="#dff3fb"/><path d="M0 ${H - 16} q40 -8 80 0 t80 0 t80 0 t80 0 t80 0 V${H} H0z" fill="#0b8f8c"/>`;
  g += cloud(16, 22, 0.7);
  g += `<path d="${d} L${W - 4} ${at(n)[1] + 14} V${H - 6} H8z" fill="#5ab14a" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
  for (let i = 1; i <= n; i++) {
    const [x, y] = at(i);
    if (i < n) { let s = `M${x + 20} ${y}`; for (let j = 0; j < k; j++) s += ` v${-fh / k} h${(fx - 20) / k}`; g += `<path d="${s}" fill="none" stroke="#f0523d" stroke-width="3.4" stroke-linejoin="round"/>`; }
    g += `<path d="M${x - 1} ${y} h22" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
    g += `<circle cx="${x + 10}" cy="${y - 13}" r="10" fill="${mark.includes(i) ? '#ffb81c' : '#fff'}" stroke="${INK}" stroke-width="2"/>` + T(x + 10, y - 8, i, { size: 13, font: LILITA });
  }
  return svg(`0 0 ${W} ${H}`, g, label || `Steps up a hill with landings 1 to ${n} and one flight of steps between each pair of landings`, `style="max-width:${W}px"`);
}
// a bamboo pole with k cuts marked
function bambooCuts(k, { label = '' } = {}) {
  const W = 340, L = 300;
  let g = `<rect x="20" y="22" width="${L}" height="30" rx="4" fill="#8cc751" stroke="${INK}" stroke-width="2"/><path d="M24 30 h${L - 14}" stroke="#c6e79b" stroke-width="4" stroke-linecap="round"/>`;
  for (let i = 0; i < 4; i++) g += `<path d="M${57 + i * 75} 21 v32" stroke="#4c8a2b" stroke-width="4"/>`; // the joints of the bamboo
  g += `<ellipse cx="${20 + L}" cy="37" rx="7" ry="15" fill="#e9dca6" stroke="${INK}" stroke-width="2"/><ellipse cx="${20 + L}" cy="37" rx="3" ry="8" fill="#a89a5a"/>`;
  for (let i = 1; i <= k; i++) { const x = 20 + (L * i) / (k + 1); g += `<line x1="${x}" y1="10" x2="${x}" y2="66" stroke="#f0523d" stroke-width="3.4" stroke-dasharray="6 4"/>`; }
  return svg(`0 0 ${W} 74`, g, label || `A bamboo pole with ${k} cuts marked, making ${k + 1} pieces`, 'style="max-width:340px"');
}
// n coconuts in heaps of gsize, with the ones left over on the right in a dashed ring
function heaps(n, gsize, { label = '' } = {}) {
  const full = Math.floor(n / gsize), left = n % gsize, r = 8, low = Math.ceil(gsize / 2);
  const nut = (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#9a6233" stroke="${INK}" stroke-width="1.6"/><path d="M${(x - 3).toFixed(1)} ${(y - 2).toFixed(1)} h.1 M${(x + 3).toFixed(1)} ${(y - 2).toFixed(1)} h.1 M${x.toFixed(1)} ${(y + 3).toFixed(1)} h.1" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  let g = '', x = 10; const y0 = 38, bw = low * 2 * r;
  for (let k = 0; k < full; k++) {
    g += `<ellipse cx="${x + bw / 2}" cy="${y0 + 8}" rx="${bw / 2 + 5}" ry="5" fill="#ffe7a8"/>`;
    for (let i = 0; i < low; i++) g += nut(x + r + i * 2 * r, y0);
    for (let i = 0; i < gsize - low; i++) g += nut(x + bw / 2 - (gsize - low - 1) * r + i * 2 * r, y0 - 14);
    x += bw + 16;
  }
  if (left) { const w = left * 20 + 10; g += `<rect x="${x}" y="${y0 - 15}" width="${w}" height="30" rx="14" fill="#fff" stroke="#f0523d" stroke-width="2" stroke-dasharray="5 4"/>`; for (let i = 0; i < left; i++) g += nut(x + 15 + i * 20, y0); x += w; }
  const W = x + 10;
  return svg(`0 0 ${W} 58`, g, label || `${n} coconuts in heaps of ${gsize}, with ${left} left over`, `style="max-width:${Math.min(W * 1.2, 440)}px"`);
}
// the round pond: a few banana plants on the edge, 3 m apart (not all are drawn)
const pond = () => {
  const p = a => [130 + 74 * Math.cos(a), 78 + 46 * Math.sin(a)], st = -Math.PI * 0.72, dA = Math.PI / 6;
  let g = `<ellipse cx="130" cy="78" rx="74" ry="46" fill="#8fd3f0" stroke="#8a5a2b" stroke-width="5"/><path d="M92 82 q12 -7 24 0 q-12 7 -24 0z m24 0 l8 -6 v12z M142 96 q12 -7 24 0 q-12 7 -24 0z m24 0 l8 -6 v12z" fill="#ffb81c" stroke="${INK}" stroke-width="1.6"/>`;
  for (let i = 0; i < 3; i++) { const [x, y] = p(st + i * dA); g += `<path d="M${x} ${y} v-12 M${x} ${y - 12} q-9 -9 -12 2 M${x} ${y - 12} q9 -9 12 2 M${x} ${y - 12} q-1 -8 4 -11" fill="none" stroke="#3c8f35" stroke-width="4" stroke-linecap="round"/>`; }
  g += T(105, 54, '3 m', { size: 12 }) + T(140, 50, '3 m', { size: 12 }) + T(130, 146, '36 m', { size: 15 });
  return svg('0 0 260 152', g, 'A round fish pond, 36 m around. The first three banana plants on its edge are drawn, 3 m apart.', 'style="max-width:260px"');
};
// ---------- t17 · Planting trees in a row ----------
const t17 = {
  id: 'p2t17',
  title: 'Planting Trees in a Row',
  intro: 'When things are placed along a line at equal distances, count the <b>gaps</b> first: gaps = length ÷ distance. If there is a tree at <b>both ends</b>, trees = gaps + 1. If there are <b>no</b> trees at the ends, trees = gaps − 1. Around a <b>circle</b>, trees = gaps.',
  skills: ['Count the gaps', 'Both ends: + 1', 'No ends: − 1'],
  explore: {
    setup: 'Young coffee bushes in Ermera need shade. Tomás and his parents plant shade trees in a straight row along the edge of their coffee garden. The row is <b>20 m</b> long. There is a tree at <b>both ends</b>, and the trees are <b>5 m</b> apart. How many trees do they plant?',
    art: () => treeRow(5, { ends: 'both', gapText: '5 m', label: '5 shade trees in a 20 m row with a tree at both ends and 4 gaps of 5 m' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '20 ÷ 5 = 4, so 4 trees?' },
      { who: 'leo', mood: 'teach', text: 'Slow and sure! 20 ÷ 5 = 4 counts the <b>gaps</b>, not the trees. Let\'s draw the row.' },
      { who: 'chloe', text: 'Tree, gap, tree, gap, tree, gap, tree, gap, tree. There\'s one more tree at the end: <b>5 trees</b>.' },
      { who: 'leo', mood: 'teach', text: 'With trees at both ends, trees = gaps + 1. If there were no trees at the ends, trees = gaps − 1 = 3.' },
      { who: 'aisyah', mood: 'happy', text: 'It\'s just like my hand: 5 fingers have 4 gaps between them!' },
    ],
  },
  keys: [
    { title: 'Gaps first', text: 'Number of gaps = length ÷ distance between trees.' },
    { title: 'Both ends', text: 'Trees = gaps + 1.' },
    { title: 'No ends', text: 'Trees = gaps − 1.' },
    { title: 'Round a circle', text: 'The start and end are the same place, so trees = gaps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'For 28 November, pupils put up flags along a <b>30 m</b> school fence. The flags are <b>10 m</b> apart, with a flag at both ends. How many flags?',
      template: '{0} flags', blanks: [{ answer: 4 }], hint: '30 ÷ 10 = 3 gaps.', solution: ['3 gaps, with flags at both ends: 3 + 1 = <b>4</b> flags.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tiu Amaro builds one straight side of a goat pen. He sets <b>6</b> posts in a row, with <b>2 m</b> between each post and the next. How far is it from the first post to the last?',
      art: treeRow(6, { ends: 'both', kind: 'post', label: 'A fence with 6 posts in a row and 5 gaps between them' }),
      template: '{0} m', blanks: [{ answer: 10 }], hint: '6 posts have 5 gaps.', solution: ['5 gaps × 2 m = <b>10 m</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The school and the church are <b>24 m</b> apart. Between them, people plant papaya trees in a row, one every <b>4 m</b>. There are <b>no</b> trees right next to the buildings. How many trees?',
      art: treeRow(5, { ends: 'none', walls: ['school', 'church'], label: 'Trees in a row between a school and a church, with no trees next to the buildings' }),
      template: '{0} trees', blanks: [{ answer: 5 }], hint: '24 ÷ 4 = 6 gaps.', solution: ['6 gaps, with no trees at the ends: 6 − 1 = <b>5</b> trees.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'On a muddy beach near Manatuto, a class plants <b>8</b> young mangroves in a straight row, <b>1 m</b> apart. How long is the row, from the first mangrove to the last?',
      template: '{0} m', blanks: [{ answer: 7 }], hint: '8 mangroves, 7 gaps.', solution: ['7 gaps × 1 m = <b>7 m</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A round fish pond is <b>36 m</b> around. Maria\'s family plants a banana plant every <b>3 m</b>, all the way round the edge. How many banana plants?',
      art: pond(),
      template: '{0} plants', blanks: [{ answer: 12 }], hint: 'Around a circle, plants = gaps.', solution: ['36 ÷ 3 = 12 gaps, so <b>12</b> banana plants.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A <b>40 m</b> path goes down to the beach. There are coconut palms on <b>both sides</b> of the path, one every <b>10 m</b>, with palms at both ends. How many palms altogether?',
      template: '{0} palms', blanks: [{ answer: 10 }], hint: 'Work out one side first.', solution: ['One side: 40 ÷ 10 = 4 gaps, 4 + 1 = 5 palms.', 'Both sides: 5 × 2 = <b>10</b> palms.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Off Atauro, Nino\'s aunt grows seaweed on long ropes tied to wooden stakes. <b>10</b> stakes stand in a straight row in the shallow water, <b>3 m</b> apart. How long is the row, from the first stake to the last?',
      template: '{0} m', blanks: [{ answer: 27 }], hint: 'How many gaps do 10 stakes have?', solution: ['10 stakes, 9 gaps.', '9 × 3 m = <b>27 m</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Zélia walks along a row of trees by the sea in Dili. The trees are all the same distance apart. It takes her <b>8</b> seconds to walk from the 1st tree to the 5th tree. At the same speed, how long does it take from the 1st tree to the 9th tree?',
      template: '{0} seconds', blanks: [{ answer: 16 }], hint: '1st to 5th is 4 gaps.', solution: ['4 gaps take 8 seconds, so 1 gap takes 2 seconds.', '1st to 9th is 8 gaps: 8 × 2 = <b>16</b> seconds.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A <b>20 m</b> row in a coffee garden has a shade tree every <b>10 m</b>, with a tree at both ends. The coffee still gets too much sun, so the family wants a tree every <b>5 m</b>. How many <b>more</b> trees must they plant?',
      template: '{0} more', blanks: [{ answer: 2 }], hint: 'Count the trees needed every 5 m, then take away the trees already there.', solution: ['Every 10 m: 20 ÷ 10 + 1 = 3 trees.', 'Every 5 m: 20 ÷ 5 + 1 = 5 trees.', '5 − 3 = <b>2</b> more.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation. The page needs simple division (20 ÷ 5) and builds the logical reasoning and problem-solving the national curriculum asks for in siklu 1, with the strategy "draw a diagram". This "fence-post problem" catches adults too.<br><b>Common mistakes:</b> answering with the number of gaps instead of trees; forgetting that a circle has no ends.<br><b>Tip:</b> lay stones in a row on the ground, one hand-span apart. Count the stones, then count the gaps. Then make a circle and count again.',
};

// ---------- t18 · Climbing steps ----------
const t18 = {
  id: 'p2t18',
  title: 'Climbing Steps',
  intro: 'Long outdoor steps have flat places to rest, called <b>landings</b>. The steps between one landing and the next are a <b>flight</b>. From landing 1 to landing 3 you climb <b>2</b> flights, not 3! The number of flights = top landing − bottom landing. Like the gaps between trees, the <b>flights</b> are what take time.',
  skills: ['Flights = top − bottom', 'Time per flight', 'Work it out for any landing'],
  explore: {
    setup: 'Nino has come from Atauro to visit Dili. He climbs the steps to Cristo Rei with his grandmother, and they stop to rest on the landings. Nino numbers them: the bottom is landing <b>1</b>. They reach landing <b>4</b> in <b>6</b> minutes. If they keep the same speed, how long will it take from landing 1 to landing <b>7</b>?',
    art: () => hillSteps(7, { mark: [1, 4, 7], label: 'Steps up a hill by the sea with landings 1 to 7: 3 flights to landing 4 and 6 flights to landing 7' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Landing 4 in 6 minutes… so each landing takes 6 ÷ 4 minutes?' },
      { who: 'leo', mood: 'teach', text: 'From landing 1 to landing 4, how many <b>flights</b> did you climb? You started on landing 1, so it\'s 4 − 1 = <b>3</b> flights.' },
      { who: 'chloe', text: '3 flights in 6 minutes means <b>2 minutes</b> for each flight.' },
      { who: 'leo', mood: 'teach', text: 'Landing 1 to landing 7 is 7 − 1 = <b>6</b> flights. 6 × 2 = <b>12 minutes</b>.' },
      { who: 'weiming', mood: 'happy', text: 'So I count the flights, not the landings. The bottom landing doesn\'t need climbing!' },
    ],
  },
  keys: [
    { title: 'Count flights', text: 'Landing 1 to landing n has n − 1 flights.' },
    { title: 'One flight', text: 'Time for one flight = time ÷ number of flights.' },
    { title: 'Between two landings', text: 'Landing 3 to landing 8: 8 − 3 = 5 flights.' },
    { title: 'Steps', text: 'Total steps = steps in one flight × number of flights.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many flights of steps are there from landing 1 to landing 5?',
      art: hillSteps(5, { mark: [1, 5] }),
      template: '{0} flights', blanks: [{ answer: 4 }], hint: '5 − 1.', solution: ['5 − 1 = <b>4</b> flights.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Stone steps go down to the public pool. Each flight has <b>10</b> steps. How many steps are there from landing 1 to landing 4?',
      template: '{0} steps', blanks: [{ answer: 30 }], hint: 'Landing 1 to landing 4 is 3 flights.', solution: ['3 × 10 = <b>30</b> steps.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Rosa carries a small can of water up a hill path with steps. She climbs <b>1</b> flight in <b>2</b> minutes. How long does she take from landing 1 to landing 6?',
      template: '{0} minutes', blanks: [{ answer: 10 }], hint: '5 flights.', solution: ['6 − 1 = 5 flights; 5 × 2 = <b>10</b> minutes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A path near Maubisse goes up to a chapel. Big white stones, all the same distance apart, are numbered 1, 2, 3 and so on. Tomás walks from stone 1 to stone 3 in <b>4</b> minutes. At the same speed, how long will he take from stone 1 to stone 9?',
      template: '{0} minutes', blanks: [{ answer: 16 }], hint: 'Stone 1 to stone 3 is 2 gaps.', solution: ['2 gaps in 4 minutes: 2 minutes for each gap.', 'Stone 1 to stone 9 is 8 gaps: 8 × 2 = <b>16</b> minutes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Zélia is on landing <b>8</b>. Her friend Bui is resting on landing <b>3</b>. Each flight has <b>12</b> steps. How many steps must Zélia walk down to reach Bui?',
      template: '{0} steps', blanks: [{ answer: 60 }], hint: '8 − 3 = 5 flights.', solution: ['5 × 12 = <b>60</b> steps.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Nino starts on landing 1 and climbs <b>45</b> steps. Each flight has <b>15</b> steps. Which landing is he on now?',
      template: 'landing {0}', blanks: [{ answer: 4 }], hint: '45 ÷ 15 = 3 flights. Start counting from landing 1.', solution: ['3 flights up from landing 1: 1 + 3 = <b>landing 4</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'After the rice harvest near Baucau, a dog runs up the empty rice terraces. It takes <b>3</b> seconds to go from one terrace to the next. How long does it take from terrace 2 to terrace 10?',
      template: '{0} seconds', blanks: [{ answer: 24 }], hint: '10 − 2 = 8 climbs.', solution: ['10 − 2 = 8 climbs.', '8 × 3 = <b>24</b> seconds.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Rosa climbs from landing 1 to landing 5 in <b>8</b> minutes. Her brother is twice as fast. How long does he take from landing 1 to landing 9?',
      template: '{0} minutes', blanks: [{ answer: 8 }], hint: 'First, how long does one flight take Rosa?', solution: ['Rosa: 4 flights in 8 minutes, 2 minutes for each flight.', 'Her brother: 1 minute for each flight.', 'Landing 1 to landing 9 is 8 flights: <b>8</b> minutes.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'At 4 o\'clock the church bell rings <b>4</b> times. It takes <b>6</b> seconds from the first ring to the last. At 7 o\'clock it rings <b>7</b> times, just as evenly. How long does it take from the first ring to the last?',
      template: '{0} seconds', blanks: [{ answer: 12 }], hint: 'Count the gaps between the rings, like flights between landings.', solution: ['4 rings have 3 gaps: 6 ÷ 3 = 2 seconds for each gap.', '7 rings have 6 gaps: 6 × 2 = <b>12</b> seconds.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation; builds the reasoning the national curriculum asks for in siklu 1. It is the same "gaps" idea as Planting Trees in a Row, and it needs simple multiplication and division.<br><b>Common mistakes:</b> dividing by the landing number (4) instead of the number of flights (3).<br><b>Tip:</b> put 7 stones in a line on the ground and walk a finger from stone 1 to stone 4. Count the jumps, not the stones.',
};

// ---------- t19 · Cutting bamboo ----------
const t19 = {
  id: 'p2t19',
  title: 'Cutting Bamboo',
  intro: 'Cutting a bamboo pole <b>once</b> makes <b>2</b> pieces. Each extra cut adds one more piece, so <b>pieces = cuts + 1</b> and <b>cuts = pieces − 1</b>. If each cut takes the same time, the total time depends on the number of <b>cuts</b>.',
  skills: ['Pieces = cuts + 1', 'Time per cut', 'Draw the pole'],
  explore: {
    setup: 'The school garden group needs pots for its seedlings. Tiu Domingos saws one thick bamboo pole into <b>4</b> pieces, and uses every piece. Each cut takes <b>3</b> minutes. How long does he spend sawing?',
    art: () => bambooCuts(3, { label: 'A bamboo pole with 3 cut lines, making 4 pieces' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: '4 pieces × 3 minutes = 12 minutes?' },
      { who: 'leo', mood: 'teach', text: 'Look at the picture. To get 4 pieces, how many <b>cuts</b> do you need?' },
      { who: 'arjun', text: 'One, two, three cuts! The last piece doesn\'t need its own cut.' },
      { who: 'leo', mood: 'teach', text: 'Yes: cuts = pieces − 1 = <b>3</b>. So the time is 3 × 3 = <b>9 minutes</b>.' },
      { who: 'chloe', mood: 'happy', text: 'It\'s like trees and gaps again: the pieces are like the trees and the cuts are like the gaps!' },
    ],
  },
  keys: [
    { title: 'One cut, two pieces', text: 'Each cut adds one piece.' },
    { title: 'Pieces = cuts + 1', text: '5 cuts make 6 pieces.' },
    { title: 'Cuts = pieces − 1', text: 'For 8 pieces, make 7 cuts.' },
    { title: 'Time', text: 'Total time = number of cuts × time for one cut.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A bamboo pole is cut <b>5</b> times. How many pieces are there?',
      template: '{0} pieces', blanks: [{ answer: 6 }], hint: 'Pieces = cuts + 1.', solution: ['5 + 1 = <b>6</b> pieces.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Joaninha has one long strip of coloured cloth. She wants <b>7</b> pieces, to tie on seven dancers\' wrists. How many cuts does she need?',
      template: '{0} cuts', blanks: [{ answer: 6 }], hint: 'Cuts = pieces − 1.', solution: ['7 − 1 = <b>6</b> cuts.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Mariano saws a dry branch for the kitchen fire. Each cut takes <b>2</b> minutes. How long does it take to cut the branch into <b>5</b> pieces?',
      template: '{0} minutes', blanks: [{ answer: 8 }], hint: '5 pieces need 4 cuts.', solution: ['4 cuts × 2 minutes = <b>8</b> minutes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'For a fish-drying rack, a <b>12 m</b> bamboo pole is cut into pieces that are each <b>2 m</b> long. How many cuts are needed?',
      template: '{0} cuts', blanks: [{ answer: 5 }], hint: 'First, how many pieces?', solution: ['12 ÷ 2 = 6 pieces.', '6 − 1 = <b>5</b> cuts.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tiu Juvinal makes school benches. He saws a thick plank into <b>3</b> pieces in <b>10</b> minutes. How long will it take him to saw another plank like it into <b>6</b> pieces?',
      template: '{0} minutes', blanks: [{ answer: 25 }], hint: '3 pieces is 2 cuts.', solution: ['2 cuts take 10 minutes, so 1 cut takes 5 minutes.', '6 pieces need 5 cuts: 5 × 5 = <b>25</b> minutes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Zélia makes decorations for the neighbourhood\'s nativity scene. She cuts a long strip of paper <b>4</b> times. Then she cuts <b>every</b> piece once more. How many pieces does she have now?',
      template: '{0} pieces', blanks: [{ answer: 10 }], hint: 'After 4 cuts she has 5 pieces. Each of those becomes 2.', solution: ['4 cuts: 5 pieces.', 'Cutting each piece once: 5 × 2 = <b>10</b> pieces.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A carpenter in Lospalos saws a big log. The sawing takes <b>24</b> minutes, and each cut takes <b>4</b> minutes. How many pieces are there?',
      template: '{0} pieces', blanks: [{ answer: 7 }], hint: 'Number of cuts first: 24 ÷ 4.', solution: ['24 ÷ 4 = 6 cuts.', '6 + 1 = <b>7</b> pieces.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Careful, this one is different! At a First Communion party, a <b>round</b> cake is cut from the centre to the edge <b>6</b> times. How many slices are there?',
      template: '{0} slices', blanks: [{ answer: 6 }], hint: 'Like trees round a circle: the start joins up with the end.', solution: ['Around a circle, slices = cuts: <b>6</b> slices.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Two sisters saw bamboo poles that are just as thick. Olinda cuts a pole into <b>4</b> pieces in <b>9</b> minutes. Delfina cuts a pole into <b>3</b> pieces in <b>8</b> minutes. Who is faster, and how many minutes does one cut take her?',
      template: 'the faster sister takes {0} minutes for one cut', blanks: [{ answer: 3 }], hint: 'Olinda makes 3 cuts. Delfina makes 2 cuts.', solution: ['Olinda: 9 ÷ 3 = 3 minutes for one cut.', 'Delfina: 8 ÷ 2 = 4 minutes for one cut.', 'Olinda is faster: <b>3</b> minutes for one cut.'] },
  ],
  adult: '<b>Curriculum link:</b> number and calculation; builds the reasoning the national curriculum asks for in siklu 1. This is the third "gaps" page, after trees and steps, and it needs simple × and ÷.<br><b>Common mistakes:</b> using the number of pieces instead of the number of cuts.<br><b>Tip:</b> tear a banana leaf or a strip of paper. Count aloud after each tear: "one cut, two pieces; two cuts, three pieces …".',
};

// ---------- S2 · Maths Story: counting coconuts in 3s, 5s and 7s ----------
const S2 = {
  id: 'p2S2',
  title: 'Counting Coconuts in 3s, 5s and 7s',
  intro: 'More than 1500 years ago, a Chinese maths book asked: "There are some things. Counting in 3s leaves 2. Counting in 5s leaves 3. Counting in 7s leaves 2. How many things?" You can solve it by <b>listing</b> the numbers that fit each clue and finding the <b>first</b> number that is on every list.',
  skills: ['Left over when grouping', 'List the numbers that fit', 'Find the number on every list'],
  explore: {
    setup: 'On Atauro, Nino\'s grandmother counts her coconuts in heaps before she sells them. "If I make heaps of <b>3</b>, <b>2</b> are left over. In heaps of <b>5</b>, <b>3</b> are left over. In heaps of <b>7</b>, <b>2</b> are left over. I have fewer than 50." How many coconuts does she have?',
    art: () => heaps(23, 5, { label: '23 coconuts in heaps of 5: 4 heaps with 3 left over' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Avó, that\'s three clues at once! Where do I start?' },
      { who: 'leo', mood: 'teach', text: 'Start with the <b>7s</b>, because there are fewer numbers to try. In 7s with 2 left over: 2, 9, 16, 23, 30, 37, 44.' },
      { who: 'aisyah', text: 'Now check the 5s clue: which of them leaves 3? 23 does (4 fives and 3). And 44? No, 44 leaves 4. Only 23!' },
      { who: 'leo', mood: 'teach', text: 'Check the 3s: 23 = 7 threes and <b>2</b> left over ✓. So Nino\'s grandmother has <b>23</b> coconuts.' },
      { who: 'chloe', mood: 'happy', text: 'The next answer would be 23 + 105 = 128, because 3 × 5 × 7 = 105. But she has fewer than 50!' },
    ],
  },
  keys: [
    { title: 'Left over', text: '23 in 5s is 4 fives and 3 left over.' },
    { title: 'List one clue', text: 'Write the numbers that fit the biggest group size first.' },
    { title: 'Test the others', text: 'Cross out the numbers that break a clue.' },
    { title: 'Repeats', text: 'Answers repeat every 3 × 5 × 7 = 105.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>17</b> coconuts are put in heaps of <b>5</b>. How many heaps are there, and how many coconuts are left over?',
      art: heaps(17, 5, { label: '17 coconuts in heaps of 5: 3 heaps with 2 left over' }),
      template: '{0} heaps and {1} left over', blanks: [{ answer: 3, label: 'heaps' }, { answer: 2, label: 'left over' }], hint: '5, 10, 15…', solution: ['3 fives = 15, and 17 − 15 = <b>2</b> left over.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Which number <b>less than 20</b> leaves <b>1</b> when grouped in <b>3s</b> and <b>1</b> when grouped in <b>5s</b>? (Not 1.)',
      template: '{0}', blanks: [{ answer: 16 }], hint: 'In 5s leaving 1: 6, 11, 16.', solution: ['6 in 3s leaves 0. 11 in 3s leaves 2. 16 in 3s leaves 1 ✓', 'The answer is <b>16</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A number less than 15 leaves <b>2</b> in 3s and <b>2</b> in 4s. What is it? (Not 2.)',
      template: '{0}', blanks: [{ answer: 14 }], hint: 'Numbers that leave 2 in 4s: 2, 6, 10, 14.', solution: ['6 and 10 in 3s leave 0 and 1. 14 in 3s leaves 2 ✓', 'The answer is <b>14</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Zélia\'s class lines up for the Monday flag-raising. In rows of <b>2</b>, <b>1</b> pupil is left. In rows of <b>5</b>, none are left. There are between 20 and 30 pupils. How many?',
      template: '{0} pupils', blanks: [{ answer: 25 }], hint: 'Multiples of 5 from 20 to 30: 20, 25, 30. Which is odd?', solution: ['20 and 30 are even. <b>25</b> is odd, so rows of 2 leave 1 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A number leaves <b>3</b> in 4s and <b>3</b> in 5s. It is between 20 and 30. What is it?',
      template: '{0}', blanks: [{ answer: 23 }], hint: 'Both leave 3, so the number − 3 is in both the 4 and 5 times tables.', solution: ['Number − 3 must be a multiple of 4 and of 5: 20.', 'So the number is 20 + 3 = <b>23</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Marbles are shared among <b>3</b> friends, and <b>1</b> is left. Shared among <b>4</b> friends, <b>1</b> is left. What is the smallest number of marbles, if there are more than 10?',
      template: '{0}', blanks: [{ answer: 13 }], hint: 'Number − 1 is in both the 3 and 4 times tables.', solution: ['Number − 1 = 12 (in both tables).', 'The number is <b>13</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'If Nino\'s grandmother had 50 coconuts or more, what is the <b>second</b> smallest number that fits all three clues in the story?',
      template: '{0}', blanks: [{ answer: 128 }], hint: 'Answers repeat every 3 × 5 × 7.', solution: ['3 × 5 × 7 = 105.', '23 + 105 = <b>128</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A number leaves <b>1</b> in 2s, <b>2</b> in 3s and <b>3</b> in 4s. What is the smallest such number?',
      template: '{0}', blanks: [{ answer: 11 }], hint: 'Each time, it is 1 less than a full group. So number + 1 fits 2s, 3s and 4s exactly.', solution: ['Number + 1 is in the 2, 3 and 4 times tables: 12.', 'Number = <b>11</b>. Check: 11 = 5 twos + 1, 3 threes + 2, 2 fours + 3 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Tia Celeste fries fewer than 40 banana fritters. On plates of <b>6</b>, <b>4</b> are left over. On plates of <b>5</b>, <b>3</b> are left over. How many fritters are there?',
      template: '{0} fritters', blanks: [{ answer: 28 }], hint: 'Plates of 6 with 4 left: 4, 10, 16, 22, 28, 34.', solution: ['Check plates of 5: 4 (4 left), 10 (0), 16 (1), 22 (2), 28 (3 ✓), 34 (4).', 'Tia Celeste has <b>28</b> fritters.'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge that goes beyond what most Grade 2 classes do. It needs the times tables and the idea of a remainder, and builds the logical reasoning asked for in siklu 1.<br><b>Where the idea comes from:</b> the problem is in the <i>Sunzi Suanjing</i>, a Chinese book from about the 3rd to 5th century. The method grew into the Chinese Remainder Theorem, still used in computer science today.<br><b>Common mistakes:</b> stopping after checking only two clues.<br><b>Tip:</b> take 23 maize grains or beans and really make the heaps, first in 3s, then in 5s, then in 7s.',
};

export default { p2t17: t17, p2t18: t18, p2t19: t19, p2S2: S2 };
