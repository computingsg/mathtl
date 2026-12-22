// P3 Unit 6 · Maths Modelling — original content, set in Timor-Leste.
// Topics: meeting problems; catching up; overlapping lengths; Maths in Life: the counting-off game.
import { svg, T, INK } from './draw.js';
import { beiro } from '../../art.js';

const CORAL = '#f0523d', BLUE = '#1d6fa5', GREEN = '#357a2c', CREAM = '#fffdf6';

// A small traveller standing at (x, y) and facing d (1 = right, -1 = left).
function mover(kind, x, y, d, c) {
  const st = `stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
  const wheel = (cx, r, f) => `<circle cx="${cx}" cy="${-r}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="2.5"/>`;
  const rider = `<path d="M-3 -17 q0 -9 4 -10" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M2 -24 l8 4" stroke="#8a5a34" stroke-width="3" stroke-linecap="round"/><circle cx="3" cy="-36" r="6" fill="#8a5a34" ${st}/>`;
  const pony = sacks => `<path d="M-13 0 V-14 M-8 0 V-14 M8 0 V-14 M13 0 V-14" stroke="#7a4a24" stroke-width="4" stroke-linecap="round"/><path d="M-16 -20 q-7 3 -6 12" fill="none" stroke="#4a2d16" stroke-width="3" stroke-linecap="round"/><path d="M-16 -13 v-9 q0 -4 5 -4 h20 l7 -13 l9 6 l-2 4 l-7 0 l-3 11 q0 5 -5 5z" fill="#a8733f" ${st}/>${sacks ? `<ellipse cx="-3" cy="-24" rx="10" ry="8" fill="#ffe7a8" ${st}/><path d="M-3 -31 v14" stroke="${INK}" stroke-width="1.5"/>` : ''}`;
  const art = {
    walk: () => `<path d="M0 -14 L-6 0 M0 -14 L7 0" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M0 -15 V-25" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M0 -24 l8 7" stroke="#8a5a34" stroke-width="3" stroke-linecap="round"/><circle cx="1" cy="-37" r="7" fill="#8a5a34" ${st}/>`,
    bike: () => `${wheel(-12, 8, '#fff')}${wheel(12, 8, '#fff')}<path d="M-12 -8 L-3 -18 H9 L12 -8 M-3 -18 L1 -8 H-12 M9 -18 v-4" fill="none" stroke="${INK}" stroke-width="2"/>${rider}`,
    moto: () => `${wheel(-13, 7, INK)}${wheel(13, 7, INK)}<path d="M-15 -14 q6 -5 14 -3 l8 -1 l5 6 l-5 5 h-14z" fill="${c}" ${st}/><path d="M9 -17 l3 -6" ${st}/>${rider}`,
    bus: () => `<rect x="-26" y="-34" width="52" height="28" rx="6" fill="${c}" ${st}/>${[-20, -7, 6].map(q => `<rect x="${q}" y="-29" width="10" height="10" fill="#e8f7fb" ${st}/>`).join('')}<path d="M19 -29 h7 v10 h-7z" fill="#e8f7fb" ${st}/>${wheel(-14, 6, INK)}${wheel(14, 6, INK)}`,
    pony: () => pony(false), sacks: () => pony(true),
    beiro: () => beiro(-26, 0, 0.4, c),
    dog: () => `<path d="M-11 0 V-9 M-6 0 V-9 M6 0 V-9 M10 0 V-9" stroke="#7a4a24" stroke-width="3" stroke-linecap="round"/><path d="M-13 -13 l-6 -7" ${st}/><path d="M-13 -8 v-7 h20 l4 -8 l8 5 l-1 4 l-6 1 l-2 6z" fill="#d9a05b" ${st}/>`,
    ball: () => `<circle cx="0" cy="-9" r="9" fill="${c}" ${st}/><path d="M-6 -14 q6 5 12 0 M-6 -4 q6 -5 12 0" fill="none" stroke="#fff" stroke-width="2"/>`,
  }[kind]();
  return `<g transform="translate(${x.toFixed(1)} ${y}) scale(${d} 1)">${art}</g>`;
}
// A straight path with travellers. ends: [leftText, rightText]; walkers: [{ at: 0..1, dir: 1 | -1, text, color, kind }];
// spans: [{ from, to, text, row }] braces under the path (fractions of the path length); scene: 'hills' | 'sea' | 'plain'.
function path({ ends = ['', ''], walkers = [], spans = [], scene = 'plain', label = 'a path', W = 440 } = {}) {
  const x0 = 34, x1 = W - 34, y = 84, X = f => x0 + f * (x1 - x0);
  let g = `<rect width="${W}" height="${y}" rx="12" fill="${scene === 'sea' ? '#eaf6fd' : CREAM}"/>`;
  if (scene === 'hills') g += `<path d="M0 ${y} V56 L70 26 L130 58 L215 18 L300 60 L370 30 L${W} 56 V${y}z" fill="#dcefd2"/>`;
  g += scene === 'sea'
    ? `<path d="M0 ${y - 3} q27.5 -8 55 0 t55 0 t55 0 t55 0 t55 0 t55 0 t55 0 t55 0 V${y + 12} H0z" fill="#8fd0e8"/><path d="M${x0} ${y} H${x1}" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"/>`
    : `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#b07a45" stroke-width="5" stroke-linecap="round"/>`;
  [x0, x1].forEach((x, i) => { g += `<circle cx="${x}" cy="${y}" r="6" fill="${INK}"/>` + T(x, y + 26, ends[i], { size: 14 }); });
  walkers.forEach(w => {
    const x = X(w.at), c = w.color || CORAL, d = w.dir, a = w.kind === 'beiro' || w.kind === 'bus' ? 34 : 26;
    g += mover(w.kind || 'walk', x, y - 3, d, c);
    if (!w.still) g += `<path d="M${x + d * a} ${y - 14} l${d * 20} 0 m${-d * 7} -6 l${d * 7} 6 l${-d * 7} 6" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (w.text) g += T(Math.min(W - 82, Math.max(82, x + d * 20)), y - 56, w.text, { size: 14, fill: c });
  });
  spans.forEach(s => {
    const a = X(s.from), b = X(s.to), yy = y + 40 + 24 * (s.row || 0);
    g += `<path d="M${a} ${yy - 6} V${yy} H${b} V${yy - 6}" fill="none" stroke="${s.color || '#4a5670'}" stroke-width="2"/>` + T((a + b) / 2, yy + 17, s.text, { size: 14, fill: s.color || '#4a5670' });
  });
  const H = y + 40 + 24 * (Math.max(0, ...spans.map(s => s.row || 0)) + 1) + 4;
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${W}px"`);
}
// Pieces laid end to end with overlaps. lens: lengths; ov: overlap(s); unit: px per cm; bamboo: draw poles with knots
function strips(lens, ov, { unit = 3, label = 'overlapping strips', text = '', bamboo = false } = {}) {
  const ovs = Array.isArray(ov) ? ov : lens.slice(1).map(() => ov);
  let x = 12, g = '';
  const cols = ['#ffd27a', '#9fd8ff', '#ffb3a8', '#b8e6c4'];
  lens.forEach((L, i) => {
    const y = 22 + (i % 2) * 14;
    g += `<rect x="${x}" y="${y}" width="${L * unit}" height="20" rx="${bamboo ? 8 : 4}" fill="${bamboo ? '#cfe09a' : cols[i % 4]}" stroke="${INK}" stroke-width="2" opacity="0.92"/>`;
    if (bamboo) for (let k = 1; k * 40 < L * unit - 8; k++) g += `<path d="M${x + k * 40} ${y + 1} v18" stroke="#6f8a35" stroke-width="3"/>`;
    if (i < lens.length - 1) x += (L - ovs[i]) * unit;
  });
  const W = x + lens[lens.length - 1] * unit + 12;
  if (text) g += T(W / 2, 82, text, { size: 14, fill: '#4a5670' });
  return svg(`0 0 ${W.toFixed(0)} ${text ? 92 : 66}`, g, label, `style="max-width:${Math.min(W, 460).toFixed(0)}px"`);
}
// ropes tied end to end: n ropes, n - 1 knots
function ropes(n, label) {
  const L = 74, W = n * L + 24, cols = ['#d9a05b', '#c98a42'];
  let g = '';
  for (let i = 0; i < n; i++) g += `<path d="M${12 + i * L + 6} 30 q${L / 4} -12 ${(L - 12) / 2} 0 t${(L - 12) / 2} 0" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M${12 + i * L + 6} 30 q${L / 4} -12 ${(L - 12) / 2} 0 t${(L - 12) / 2} 0" fill="none" stroke="${cols[i % 2]}" stroke-width="5" stroke-linecap="round"/>`;
  for (let i = 1; i < n; i++) g += `<circle cx="${12 + i * L}" cy="30" r="8" fill="${CORAL}" stroke="${INK}" stroke-width="2.5"/><path d="M${8 + i * L} 26 l8 8" stroke="${INK}" stroke-width="2"/>`;
  return svg(`0 0 ${W} 56`, g, label, `style="max-width:${Math.min(W, 440)}px"`);
}
// children in a ring with numbers; out: numbers crossed out; win: highlighted
function ring(n, { out = [], win = null, label = '' } = {}) {
  const R = n > 12 ? 104 : 78, W = 2 * R + 64, c = W / 2;
  let g = `<circle cx="${c}" cy="${c}" r="${R + 26}" fill="#fff3da"/><circle cx="${c}" cy="${c}" r="${R}" fill="none" stroke="#c9b48a" stroke-width="2" stroke-dasharray="4 5"/>`;
  for (let k = 1; k <= n; k++) {
    const a = -Math.PI / 2 + (k - 1) * 2 * Math.PI / n, x = c + R * Math.cos(a), y = c + R * Math.sin(a), o = out.includes(k), w = k === win;
    g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="${w ? '#ffb81c' : o ? '#eef1f6' : '#fff'}" stroke="${w ? CORAL : o ? '#b9c3d4' : INK}" stroke-width="${w ? 3 : 2}"/>`;
    g += T(x, y + 5, String(k), { size: 14, fill: o ? '#66728a' : INK });
    if (o) g += `<line x1="${(x - 10).toFixed(1)}" y1="${(y - 10).toFixed(1)}" x2="${(x + 10).toFixed(1)}" y2="${(y + 10).toFixed(1)}" stroke="${CORAL}" stroke-width="2"/>`;
  }
  return svg(`0 0 ${W} ${W}`, g, label || `${n} children in a ring, numbered 1 to ${n}`, `style="max-width:${Math.min(W, 280)}px"`);
}

// ---------- t14 · Meeting problems ----------
const t14 = {
  id: 'p3t14',
  title: 'Meeting Problems',
  intro: 'When two people move <b>towards each other</b>, the gap between them shrinks by <b>both</b> their distances every minute. So: time to meet = distance apart ÷ (what they cover together each minute).',
  skills: ['Add the two distances per minute', 'Time to meet', 'How far each one goes'],
  explore: {
    setup: 'Rosa is staying with Tomás\'s family in the coffee hills of Ermera. An <b>800 m</b> hill path joins the chapel and the school. Rosa starts at the chapel and Tomás starts at the school, at the same time, and they walk towards each other. Rosa walks <b>45 m</b> each minute and Tomás walks <b>55 m</b> each minute. When do they meet?',
    art: () => path({ scene: 'hills', ends: ['chapel', 'school'], walkers: [{ at: 0.06, dir: 1, text: 'Rosa: 45 m a minute' }, { at: 0.94, dir: -1, text: 'Tomás: 55 m a minute', color: GREEN }], spans: [{ from: 0, to: 1, text: '800 m' }], label: 'An 800 m hill path. Rosa starts at the chapel on the left and walks right at 45 m a minute; Tomás starts at the school on the right and walks left at 55 m a minute' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'We walk at different speeds. How can we work out when we meet?' },
      { who: 'leo', mood: 'teach', text: 'Look at the <b>gap</b> between you. In one minute, Rosa closes 45 m and Tomás closes 55 m. Together the gap shrinks by <b>100 m</b> a minute.' },
      { who: 'aisyah', text: 'The gap is 800 m, so 800 ÷ 100 = <b>8 minutes</b>!' },
      { who: 'leo', mood: 'teach', text: 'And where do you meet? In 8 minutes Rosa walks 45 × 8 = <b>360 m</b>, and Tomás walks 55 × 8 = 440 m. Check: 360 + 440 = 800 ✓' },
    ],
  },
  keys: [
    { title: 'Together each minute', text: 'Moving towards each other: add the two distances per minute.' },
    { title: 'Time to meet', text: 'Distance apart ÷ distance together each minute.' },
    { title: 'Distance apart', text: 'Distance together each minute × number of minutes.' },
    { title: 'Check', text: 'The two distances always add up to the distance apart.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Loi and Filomena are at two ends of a <b>600 m</b> beach. They walk towards each other. Loi walks 40 m and Filomena walks 60 m each minute. After how many minutes do they meet?',
      art: path({ ends: ['', ''], walkers: [{ at: 0.06, dir: 1, text: '40 m a minute' }, { at: 0.94, dir: -1, text: '60 m a minute', color: BLUE }], spans: [{ from: 0, to: 1, text: '600 m' }], label: 'A 600 m beach with Loi at the left end and Filomena at the right end, walking towards each other at 40 m and 60 m a minute' }),
      template: '{0} minutes', blanks: [{ answer: 6 }],
      hint: 'How much does the gap shrink each minute?', solution: ['Together: 40 + 60 = 100 m a minute.', '600 ÷ 100 = <b>6 minutes</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Zélia and Nino walk towards each other along the seafront in Dili. They meet after <b>5 minutes</b>. Zélia walks 50 m and Nino walks 70 m each minute. How far apart were they at the start?',
      template: '{0} m', blanks: [{ answer: 600 }],
      hint: 'Together they cover 50 + 70 m each minute.', solution: ['Together: 120 m a minute.', '120 × 5 = <b>600 m</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Zito and Bui have made toy trucks from empty tins. The trucks start <b>360 cm</b> apart, and the children pull them towards each other with string. One truck rolls 25 cm and the other 20 cm each second. After how many seconds do the trucks bump?',
      template: '{0} seconds', blanks: [{ answer: 8 }],
      hint: 'The gap shrinks by 25 + 20 cm each second.', solution: ['Together: 45 cm a second.', '360 ÷ 45 = <b>8 seconds</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Two beiros are <b>900 m</b> apart on the sea near Atauro. The fishers paddle towards each other and meet after <b>4 minutes</b>. One beiro goes 100 m each minute. How far does the other beiro go each minute?',
      art: path({ scene: 'sea', walkers: [{ at: 0.07, dir: 1, text: '100 m a minute', kind: 'beiro' }, { at: 0.93, dir: -1, text: '? m a minute', color: BLUE, kind: 'beiro' }], spans: [{ from: 0, to: 1, text: '900 m' }], label: 'Two beiros 900 m apart on the sea, moving towards each other; one goes 100 m a minute and the other is unknown' }),
      template: '{0} m', blanks: [{ answer: 125 }],
      hint: 'First find how much they cover together each minute.', solution: ['Together: 900 ÷ 4 = 225 m a minute.', 'The other beiro: 225 − 100 = <b>125 m</b> a minute.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A pony carries coffee sacks down the hill at 70 m each minute. Olinda sets off at the same time from the bottom of the same path and climbs up at 50 m each minute. When they meet, the pony has walked <b>240 m more</b> than Olinda. How long is the path?',
      art: path({ scene: 'hills', walkers: [{ at: 0.07, dir: 1, text: '70 m a minute', kind: 'sacks', color: '#8a4b22' }, { at: 0.94, dir: -1, text: '50 m a minute', color: BLUE }], spans: [{ from: 0, to: 1, text: '? m' }], label: 'A pony with coffee sacks walks right at 70 m a minute and Olinda walks left towards it at 50 m a minute; the length of the path is unknown' }),
      template: '{0} m', blanks: [{ answer: 1440 }],
      hint: 'Each minute, the pony walks 20 m more than Olinda. How many minutes did they walk?', solution: ['The pony gets 20 m further each minute: 240 ÷ 20 = 12 minutes.', 'Together: (70 + 50) × 12 = <b>1440 m</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Celeste cycles slowly and João walks. They start <b>1000 m</b> apart on a bumpy road between the rice fields of Maliana, and go towards each other. They meet after <b>5 minutes</b>, at a spot <b>100 m</b> from the middle of the road. Celeste is the <b>faster</b> one. How far does she go each minute?',
      art: path({ walkers: [{ at: 0.54, dir: 1, kind: 'bike', still: true }, { at: 0.66, dir: -1, color: BLUE, still: true }], spans: [{ from: 0, to: 0.5, text: '500 m' }, { from: 0.5, to: 0.6, text: '100 m', row: 1, color: CORAL }], label: 'A 1000 m road. Celeste on her bicycle has come from the left and meets João 100 m past the middle' }),
      template: '{0} m', blanks: [{ answer: 120 }],
      hint: 'The faster one went past the middle: 500 + 100 m.', solution: ['Celeste covered 500 + 100 = 600 m in 5 minutes.', '600 ÷ 5 = <b>120 m</b> a minute.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A straight track joins the main road and the salt huts in Manatuto. It is <b>920 m</b> long. Natalino leaves the huts first, walking 60 m each minute. <b>2 minutes</b> later, Anita leaves the main road and walks towards him at 40 m each minute. How many minutes after <b>Anita</b> starts do they meet?',
      template: '{0} minutes', blanks: [{ answer: 8 }],
      hint: 'How far apart are they when Anita starts?', solution: ['In 2 minutes, Natalino walks 120 m. The gap is 920 − 120 = 800 m.', 'Then together: 100 m a minute. 800 ÷ 100 = <b>8 minutes</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Tomás and Rosa are <b>600 m</b> apart and walk towards each other, each at 50 m a minute. Tomás\'s dog runs from Tomás to Rosa, back to Tomás, and so on, at <b>150 m</b> a minute, until they meet. How far does the dog run?',
      art: path({ scene: 'hills', walkers: [{ at: 0.05, dir: 1, color: GREEN, text: 'Tomás' }, { at: 0.32, dir: 1, kind: 'dog', color: INK }, { at: 0.95, dir: -1, text: 'Rosa' }], spans: [{ from: 0, to: 1, text: '600 m' }], label: 'Tomás and Rosa walk towards each other from the two ends of a 600 m path, with the dog running between them' }),
      template: '{0} m', blanks: [{ answer: 900 }],
      hint: 'Don\'t follow the dog! How long does the dog keep running?', solution: ['Tomás and Rosa meet after 600 ÷ (50 + 50) = 6 minutes.', 'The dog runs for 6 minutes: 150 × 6 = <b>900 m</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'On the road between Baucau and Dili, a motorbike and a biskota (a big bus) come towards each other. The motorbike goes 700 m and the biskota 500 m each minute. How far apart are they <b>2 minutes before</b> they meet?',
      art: path({ walkers: [{ at: 0.08, dir: 1, text: '700 m a minute', kind: 'moto' }, { at: 0.92, dir: -1, text: '500 m a minute', color: '#3fa7d6', kind: 'bus' }], spans: [{ from: 0, to: 1, text: '? m, 2 minutes before they meet' }], label: 'A motorbike going right at 700 m a minute and a big bus going left at 500 m a minute, 2 minutes before they meet' }),
      template: '{0} m', blanks: [{ answer: 2400 }],
      hint: 'You don\'t need to know where they started! Think backwards from the meeting.', solution: ['In the last 2 minutes they close the gap completely.', 'So the gap was (700 + 500) × 2 = <b>2400 m</b>'] },
  ],
  adult: '<b>Curriculum link:</b> multiplying and dividing with metres and minutes; it builds the logical reasoning the national curriculum asks for. Speed is not needed as a topic: here it appears only as "metres each minute". The key idea, the gap shrinking by the sum of both distances, comes back in the Grade 4 travel problems and in secondary school.<br><b>Common mistakes:</b> subtracting the two distances when the walkers move towards each other; forgetting that one of them started earlier.<br><b>Tip:</b> act it out in the yard. Stand 20 steps apart, walk towards each other, and count the steps you both take each second.',
};

// ---------- t15 · Catching up ----------
const t15 = {
  id: 'p3t15',
  title: 'Catching Up',
  intro: 'When a faster person <b>chases</b> a slower one in the same direction, the gap shrinks by the <b>difference</b> in their distances each minute. So: time to catch up = head start ÷ (difference each minute). The <b>head start</b> is how far ahead the slower one is when the chase begins.',
  skills: ['Find the head start', 'Take away the two distances per minute', 'Time to catch up'],
  explore: {
    setup: 'On Atauro, Nino leaves home for school, walking <b>60 m</b> each minute. <b>5 minutes</b> later, his sister sees his exercise book on the table. She cycles after him at <b>160 m</b> each minute. How long does she take to catch him?',
    art: () => path({ ends: ['home', 'school'], walkers: [{ at: 0.06, dir: 1, text: 'sister: 160 m a minute', color: BLUE, kind: 'bike' }, { at: 0.5, dir: 1, text: 'Nino: 60 m a minute' }], spans: [{ from: 0, to: 0.5, text: '300 m head start' }], label: 'A path from home to school. Nino is 300 m ahead, walking at 60 m a minute; his sister starts from home on a bicycle at 160 m a minute' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I had a 5-minute head start. How far ahead was I?' },
      { who: 'leo', mood: 'teach', text: '60 × 5 = <b>300 m</b> ahead. Now each minute your sister rides 160 m but you walk 60 m, so she gains <b>160 − 60 = 100 m</b>.' },
      { who: 'chloe', text: '300 ÷ 100 = <b>3 minutes</b> to catch up!' },
      { who: 'leo', mood: 'happy', text: 'Check: in 3 minutes she rides 480 m. Nino has walked 300 + 180 = 480 m. Same place ✓' },
    ],
  },
  keys: [
    { title: 'Head start', text: 'The gap when the chase begins. Often: slower distance per minute × minutes of head start.' },
    { title: 'Gain each minute', text: 'Same direction: take away the two distances per minute.' },
    { title: 'Time to catch up', text: 'Head start ÷ gain each minute.' },
    { title: 'Round a track', text: 'On a loop, the faster runner passes the slower one again each time she has gained one whole lap.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'It is Monday, and Tomás and Zélia are walking the same way to the flag-raising. Tomás is <b>200 m</b> ahead of Zélia. Zélia walks 80 m and Tomás 60 m each minute. How long does Zélia take to catch him?',
      art: path({ ends: ['', ''], walkers: [{ at: 0.05, dir: 1, text: 'Zélia: 80 m a minute', color: BLUE }, { at: 0.5, dir: 1, text: 'Tomás: 60 m a minute', color: GREEN }], spans: [{ from: 0.05, to: 0.5, text: '200 m' }], label: 'Zélia is 200 m behind Tomás, and both are walking the same way' }),
      template: '{0} minutes', blanks: [{ answer: 10 }],
      hint: 'Zélia gains 80 − 60 m each minute.', solution: ['Gain: 20 m a minute.', '200 ÷ 20 = <b>10 minutes</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A pony with no load walks 90 m a minute. It catches up with a pony carrying coffee, which walks 70 m a minute, after <b>6 minutes</b>. How far ahead was the pony with the coffee?',
      art: path({ scene: 'hills', walkers: [{ at: 0.07, dir: 1, text: '90 m a minute', kind: 'pony', color: CORAL }, { at: 0.55, dir: 1, text: '70 m a minute', kind: 'sacks', color: '#8a4b22' }], spans: [{ from: 0.07, to: 0.55, text: '? m' }], label: 'A pony with no load at 90 m a minute is behind a pony carrying coffee sacks at 70 m a minute' }),
      template: '{0} m', blanks: [{ answer: 120 }],
      hint: 'The pony with no load gains 20 m each minute.', solution: ['Gain: 90 − 70 = 20 m a minute.', '20 × 6 = <b>120 m</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Edio leaves home for the spring with an empty jerrycan, walking 50 m each minute. His sister Bui leaves <b>4 minutes</b> later and follows on the same path at 70 m each minute. How long does Bui take to catch up?',
      template: '{0} minutes', blanks: [{ answer: 10 }],
      hint: 'First find Edio\'s head start in metres.', solution: ['Head start: 50 × 4 = 200 m.', 'Gain: 70 − 50 = 20 m a minute. 200 ÷ 20 = <b>10 minutes</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Zito\'s ball rolls along the beach, and his dog runs after it. The ball is <b>30 m</b> ahead. The dog runs 11 m and the ball rolls 1 m each second. How many seconds does the dog take to reach the ball?',
      art: path({ walkers: [{ at: 0.05, dir: 1, text: '11 m a second', kind: 'dog', color: '#8a4b22' }, { at: 0.7, dir: 1, text: '1 m a second', kind: 'ball' }], spans: [{ from: 0.05, to: 0.7, text: '30 m' }], label: 'A dog running at 11 m a second is 30 m behind a ball rolling the same way at 1 m a second' }),
      template: '{0} seconds', blanks: [{ answer: 3 }],
      hint: 'How much does the dog gain each second?', solution: ['Gain: 11 − 1 = 10 m a second.', '30 ÷ 10 = <b>3 seconds</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Celeste and her grandmother are both walking to the market in Baucau. Celeste starts <b>450 m</b> behind her grandmother and catches up with her after <b>15 minutes</b>. Her grandmother walks 40 m each minute. How far does Celeste walk each minute?',
      template: '{0} m', blanks: [{ answer: 70 }],
      hint: 'Celeste gains 450 ÷ 15 m each minute.', solution: ['Gain: 450 ÷ 15 = 30 m a minute.', 'Celeste: 40 + 30 = <b>70 m</b> a minute.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'It is sports afternoon. One lap of the track is <b>400 m</b>. Rosa runs 250 m and Nino runs 200 m each minute. They start together, in the same direction. After how many minutes does Rosa pass Nino for the first time?',
      template: '{0} minutes', blanks: [{ answer: 8 }],
      hint: 'To come up behind him again, she must gain one whole lap: 400 m.', solution: ['Gain: 50 m a minute.', '400 ÷ 50 = <b>8 minutes</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Tomás leaves home at <b>7:00</b>, walking 60 m each minute. His father leaves home at <b>7:10</b> by motorbike. The hill road is full of stones, so he rides only 260 m each minute, along the same road. At what time does his father catch up?',
      template: '7:{0}', blanks: [{ answer: 13 }],
      hint: 'Head start: 10 minutes of walking.', solution: ['Head start: 60 × 10 = 600 m.', 'Gain: 260 − 60 = 200 m a minute. 600 ÷ 200 = 3 minutes.', '7:10 + 3 minutes = <b>7:13</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'In question g, how far from home is Tomás when his father catches him?',
      template: '{0} m', blanks: [{ answer: 780 }],
      hint: 'His father rides for 3 minutes.', solution: ['Father: 260 × 3 = <b>780 m</b>', 'Check: Tomás walks for 13 minutes: 60 × 13 = 780 m ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'One lap round the village football field is <b>300 m</b>. Zélia runs 160 m and Mariano 100 m each minute. They start together in the same direction. How many times does Zélia catch up with Mariano in the first <b>20 minutes</b>? (Do not count the start.)',
      template: '{0} times', blanks: [{ answer: 4 }],
      hint: 'She catches him every time she gains another 300 m.', solution: ['Gain: 60 m a minute, so she gains 300 m every 5 minutes.', 'In 20 minutes: 20 ÷ 5 = <b>4 times</b>'] },
  ],
  adult: '<b>Curriculum link:</b> multiplying and dividing with metres and minutes; it builds the logical reasoning the national curriculum asks for. As with meeting problems, only "metres each minute" is needed. The same idea comes back in Grade 5.<br><b>Common mistakes:</b> adding the two distances instead of taking away; forgetting to turn a head start in minutes into metres; counting the start as a pass on a track.<br><b>Tip:</b> compare with meeting problems: towards each other, add; same direction, take away. Two stones moved along a line on the ground show both.',
};

// ---------- t16 · Overlapping lengths ----------
const t16 = {
  id: 'p3t16',
  title: 'Overlapping Lengths',
  intro: 'When strips, ropes or poles are joined with an <b>overlap</b> (one end lies on top of the next), the total length is less than all the pieces added up. In a straight line, the number of overlaps is <b>one less</b> than the number of pieces.',
  skills: ['Overlaps = pieces − 1', 'Total = all pieces − all overlaps', 'Rings are different'],
  explore: {
    setup: 'The class is making a long banner for 28 November. Tomás glues <b>6</b> paper strips in a line. Each strip is <b>50 cm</b> long, and at each join <b>5 cm</b> of one strip lies on top of the next. How long is the banner?',
    art: () => strips([50, 50, 50, 50, 50, 50], 5, { unit: 1.4, text: '6 strips of 50 cm, with 5 cm overlaps', label: 'Six 50 cm paper strips in a line, each overlapping the next by 5 cm' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '6 × 50 = 300 cm. Is the banner 300 cm long?' },
      { who: 'leo', mood: 'teach', text: 'Not quite! At every join, 5 cm is <b>counted twice</b>. How many joins are there?' },
      { who: 'aisyah', mood: 'think', text: '6 strips… 6 joins?' },
      { who: 'leo', mood: 'teach', text: 'Count them: strips 1–2, 2–3, 3–4, 4–5, 5–6. That\'s <b>5 joins</b>: one less than the strips.' },
      { who: 'arjun', mood: 'happy', text: 'So the banner is 300 − 5 × 5 = <b>275 cm</b>.' },
      { who: 'chloe', mood: 'think', text: 'And if the strips made a ring?' },
      { who: 'leo', mood: 'teach', text: 'In a ring, the last strip joins back to the first, so there are as many joins as strips.' },
    ],
  },
  keys: [
    { title: 'Count the joins', text: 'Pieces in a line: joins = pieces − 1.' },
    { title: 'Total length', text: 'Total = (all pieces added) − (all overlaps added).' },
    { title: 'Find the overlap', text: 'All the overlaps = (all pieces added) − total length.' },
    { title: 'Rings', text: 'Pieces joined in a ring: joins = pieces.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A fisher ties <b>5</b> short ropes together to make one long rope for his beiro. How many knots does he make?',
      art: ropes(5, 'Five ropes tied in a line'),
      template: '{0} knots', blanks: [{ answer: 4 }],
      hint: 'Count the joins between the ropes.', solution: ['Knots = ropes − 1 = <b>4</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Joaninha wants a longer pole to pick mangoes. She ties together two bamboo poles, each <b>100 cm</b> long, with an overlap of <b>20 cm</b>. How long is the new pole?',
      art: strips([100, 100], 20, { unit: 1.8, bamboo: true, text: 'overlap 20 cm', label: 'Two 100 cm bamboo poles overlapping by 20 cm' }),
      template: '{0} cm', blanks: [{ answer: 180 }],
      hint: '100 + 100 − 20', solution: ['200 − 20 = <b>180 cm</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Agostinha sews <b>4</b> strips of cloth in a line to make a belt for a dance costume. Each strip is <b>30 cm</b> long, and each overlap is <b>3 cm</b>. How long is the belt?',
      template: '{0} cm', blanks: [{ answer: 111 }],
      hint: 'How many overlaps?', solution: ['Strips: 4 × 30 = 120 cm. Overlaps: 3 × 3 = 9 cm.', '120 − 9 = <b>111 cm</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Avó Lurdes is weaving a mat. She lays a <b>40 cm</b> leaf strip and a <b>45 cm</b> leaf strip in a line so that they overlap. Together they are <b>70 cm</b> long. How long is the overlap?',
      template: '{0} cm', blanks: [{ answer: 15 }],
      hint: '40 + 45 is more than 70. By how much?', solution: ['85 − 70 = <b>15 cm</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The class makes a paper border for the Christmas nativity scene. They glue <b>10</b> paper strips, each <b>20 cm</b> long, in a line. Each join overlaps by <b>2 cm</b>. How long is the line?',
      template: '{0} cm', blanks: [{ answer: 182 }],
      hint: 'Joins = 10 − 1.', solution: ['Strips: 200 cm. Overlaps: 9 × 2 = 18 cm.', '200 − 18 = <b>182 cm</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mariano makes a small water channel for the school garden from <b>6</b> pieces of split bamboo, each <b>30 cm</b> long. The channel is <b>150 cm</b> long, and all the overlaps are the same. How long is each overlap?',
      art: strips([30, 30, 30, 30, 30, 30], 6, { unit: 2.6, bamboo: true, text: '150 cm altogether', label: 'Six 30 cm pieces of bamboo in a line with equal overlaps, 150 cm altogether' }),
      template: '{0} cm', blanks: [{ answer: 6 }],
      hint: 'All the overlaps together = 180 − 150. How many overlaps are there?', solution: ['All overlaps: 6 × 30 − 150 = 30 cm.', 'There are 5 overlaps: 30 ÷ 5 = <b>6 cm</b> each.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Zélia is making a tail for her kite. She joins strips of cloth, each <b>25 cm</b> long, with <b>5 cm</b> overlaps. The tail is exactly <b>185 cm</b> long. How many strips did she use?',
      template: '{0} strips', blanks: [{ answer: 9 }],
      hint: 'The first strip gives 25 cm. Each strip after that adds 25 − 5 = 20 cm.', solution: ['After the first strip: 185 − 25 = 160 cm more.', 'Each extra strip adds 20 cm: 160 ÷ 20 = 8 more strips.', '1 + 8 = <b>9 strips</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Tia Manuela joins <b>8</b> palm strips, each <b>20 cm</b> long, into a <b>ring</b> for the rim of a big basket. Each overlap is <b>2 cm</b>. How long is the ring all the way round?',
      template: '{0} cm', blanks: [{ answer: 144 }],
      hint: 'In a ring, how many joins are there?', solution: ['A ring of 8 strips has 8 joins.', '8 × 20 − 8 × 2 = 160 − 16 = <b>144 cm</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Nino ties three bamboo sticks in a line to make a fishing rod. The sticks are <b>60 cm</b>, <b>50 cm</b> and <b>40 cm</b> long, and the rod is <b>130 cm</b> long. Both overlaps are the same. How long is each overlap?',
      template: '{0} cm', blanks: [{ answer: 10 }],
      hint: 'All the overlaps: 150 − 130.', solution: ['All overlaps: 60 + 50 + 40 − 130 = 20 cm.', 'Two overlaps: 20 ÷ 2 = <b>10 cm</b> each.'] },
  ],
  adult: '<b>Curriculum link:</b> measuring, adding and subtracting lengths; counting the overlaps builds the reasoning the national curriculum asks for in siklu 1. Counting joins (pieces − 1 in a line, pieces in a ring) is the same idea as the "gaps and intervals" problems in Unit 7.<br><b>Common mistakes:</b> using as many overlaps as pieces in a straight line; forgetting the overlap altogether.<br><b>Tip:</b> try it with real strips of paper or palm leaf. Lay them down, measure, then slide them to change the overlap.',
};

// ---------- L3 · Maths in Life: the counting-off game ----------
const L3 = {
  id: 'p3L3',
  title: 'The Counting-Off Game',
  intro: 'Children sit in a ring and count off "1, 2, 1, 2, …" round and round. Whoever says <b>2</b> leaves the ring. The last one left wins. Where should you sit to win? Try small rings first and look for a pattern.',
  skills: ['Try small cases', 'Spot the pattern', 'Use the pattern for a big ring'],
  explore: {
    setup: 'It is Zélia\'s birthday. <b>10</b> children sit in a ring on the mats in her yard, with number cards <b>1 to 10</b>. Starting from child 1, they count "1, 2, 1, 2, …" round and round. Everyone who says "2" leaves. Which card wins?',
    art: () => ring(10, { out: [2, 4, 6, 8, 10, 3, 7, 1, 9], win: 5, label: '10 children in a ring numbered 1 to 10. Children 1, 2, 3, 4, 6, 7, 8, 9 and 10 are crossed out and child 5 is the winner' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Round 1: 2, 4, 6, 8, 10 leave. Then 1 says "1", 3 says "2" and leaves…' },
      { who: 'leo', mood: 'teach', text: 'Keep going: 3, 7, 1, 9 leave in turn. <b>5</b> wins! But what about 40 children? Let\'s try small rings first.' },
      { who: 'weiming', text: 'With 1 child, 1 wins. With 2 children, 1 wins. With 3 children, 3 wins. With 4: 1. With 5: 3. With 6: 5. With 7: 7. With 8: 1!' },
      { who: 'aisyah', mood: 'think', text: 'Whenever the ring has 1, 2, 4 or 8 children, number <b>1</b> wins. After that, the winner goes up by 2 each time.' },
      { who: 'leo', mood: 'teach', text: 'So find the biggest of 1, 2, 4, 8, 16, 32, … that fits. For 10: 10 = 8 + 2, so the winner is 1 + 2 × 2 = <b>5</b> ✓' },
      { who: 'chloe', mood: 'happy', text: 'For 40 children: 40 = 32 + 8, so sit at 1 + 2 × 8 = <b>17</b>!' },
    ],
  },
  keys: [
    { title: 'Start small', text: 'Work out the winner for 1, 2, 3, 4, … children.' },
    { title: 'Doubling numbers', text: 'With 1, 2, 4, 8, 16, 32, … children, child 1 wins.' },
    { title: 'Count the extra', text: 'Children = doubling number + extra. Winner = 1 + 2 × extra.' },
    { title: 'Check', text: 'Act it out with a small ring to check the rule.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>5</b> cousins play the counting-off game under a mango tree ("2" leaves). Which number wins?',
      art: ring(5),
      template: '{0}', blanks: [{ answer: 3 }],
      hint: 'Act it out: 2 leaves, then 4, then …', solution: ['2 and 4 leave. Then 5 says "1", 1 says "2" and leaves. 3 says "1", 5 says "2" and leaves.', 'Winner: <b>3</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '<b>6</b> children play. Which number wins?',
      art: ring(6),
      template: '{0}', blanks: [{ answer: 5 }],
      hint: '6 = 4 + 2', solution: ['6 = 4 + 2, so the winner is 1 + 2 × 2 = <b>5</b>', 'Act it out: 2, 4, 6, 3, 1 leave.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>8</b> children play. Which number wins?',
      template: '{0}', blanks: [{ answer: 1 }],
      hint: '8 is a doubling number.', solution: ['8 = 8 + 0. Winner: 1 + 2 × 0 = <b>1</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The <b>12</b> players of a volleyball club use this game to choose their captain: the winner is captain. Bui wants to be captain. Which number should she take?',
      template: '{0}', blanks: [{ answer: 9 }],
      hint: '12 = 8 + 4', solution: ['Winner: 1 + 2 × 4 = <b>9</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>16</b> children play. Which number wins?',
      template: '{0}', blanks: [{ answer: 1 }],
      hint: 'Is 16 a doubling number?', solution: ['16 = 16 + 0. Winner: <b>1</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>25</b> children play on the beach. Which number wins?',
      template: '{0}', blanks: [{ answer: 19 }],
      hint: 'The biggest doubling number up to 25 is 16.', solution: ['25 = 16 + 9', 'Winner: 1 + 2 × 9 = <b>19</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A whole class of <b>50</b> pupils plays in the school yard. Which number wins?',
      template: '{0}', blanks: [{ answer: 37 }],
      hint: '50 = 32 + ?', solution: ['50 = 32 + 18', 'Winner: 1 + 2 × 18 = <b>37</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'In a counting-off game, the winner was number <b>11</b>. Fewer than 16 children played. How many children played?',
      template: '{0}', blanks: [{ answer: 13 }],
      hint: 'Winner = 1 + 2 × extra, so extra = 5.', solution: ['11 = 1 + 2 × 5, so the extra is 5.', 'Under 16, the doubling number is 8: 8 + 5 = <b>13</b> children.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A new rule: <b>6</b> children count "1, 2, 3, 1, 2, 3, …" and whoever says <b>3</b> leaves. Which number wins?',
      art: ring(6),
      template: '{0}', blanks: [{ answer: 1 }],
      hint: 'The doubling rule doesn\'t work here. Act it out carefully.', solution: ['3 and 6 leave first. Then 1 and 2 say "1, 2" and 4 says "3": 4 leaves.', 'Then 5 and 1 say "1, 2" and 2 says "3": 2 leaves. Then 5 says "1", 1 says "2" and 5 says "3": 5 leaves.', 'Winner: <b>1</b>'] },
  ],
  adult: '<b>Curriculum link:</b> an extra challenge. It needs only doubling and adding, and it builds the reasoning the national curriculum asks for: solve a simpler problem first, look for a pattern, then test the rule.<br><b>Where the idea comes from:</b> mathematicians call this the "Josephus problem", after the first-century historian Flavius Josephus, who described a version of it. Computer scientists still use it as a classic puzzle about circles and counting.<br><b>Common mistakes:</b> starting the count again at 1 after each person leaves; forgetting that the counting carries on round the ring.<br><b>Tip:</b> play it with stones in a circle on the ground: take away every second stone, then test the rule.',
};

export default { p3t14: t14, p3t15: t15, p3t16: t16, p3L3: L3 };
