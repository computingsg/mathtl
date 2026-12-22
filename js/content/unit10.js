// Unit 10 · Multiplication Principle (t24 Lining Up with Special Conditions) — original content, set in Timor-Leste.
import * as A from '../art.js';
const { svg, kid, leo } = A;
const INK = A.ink, S = A.stroke;
const HEAD = 'font-family="Lilita One, sans-serif" font-weight="800"';
const BODY = 'font-family="Lexend, sans-serif" font-weight="800"';
const TEAL = '#0b8f8c', CORAL = '#f0523d', SUN = '#ffb81c', GRAPE = '#b54ac4', LEAF = '#5ab14a', SKY = '#3fa7d6';
const SOFT = '#5a5266';

/* ---------- people (extra Timorese children, drawn with art.js's kid()) ---------- */
const P = {
  amaro: { name: 'Amaro', skin: '#8f5a3a', hair: 'short', hairC: '#17110f' },
  loi: { name: 'Loi', skin: '#a86f48', hair: 'curly', hairC: '#1c1512' },
  zito: { name: 'Zito', skin: '#b87d54', hair: 'short', hairC: '#231813' },
  maria: { name: 'Maria', skin: '#9c6644', hair: 'ponytail', hairC: '#17110f' },
  anita: { name: 'Anita', skin: '#c48a5f', hair: 'bob', hairC: '#1c1512' },
  olinda: { name: 'Olinda', skin: '#a86f48', hair: 'ponytail', hairC: '#1c1512' },
  celeste: { name: 'Celeste', skin: '#a86f48', hair: 'bob', hairC: '#1c1512' },
  bui: { name: 'Bui', skin: '#8f5a3a', hair: 'curly', hairC: '#17110f' },
  joaninha: { name: 'Joaninha', skin: '#c48a5f', hair: 'ponytail', hairC: '#231813' },
  manuela: { name: 'Manuela', skin: '#b87d54', hair: 'bob', hairC: '#1c1512' },
  edio: { name: 'Edio', skin: '#8f5a3a', hair: 'curly', hairC: '#17110f' },
  juvinal: { name: 'Juvinal', skin: '#b87d54', hair: 'short', hairC: '#1c1512' },
  delfina: { name: 'Delfina', skin: '#a86f48', hair: 'ponytail', hairC: '#1c1512' },
  amina: { name: 'Amina', skin: '#c48a5f', hair: 'bob', hairC: '#231813' },
  mau: { name: 'Mau', skin: '#9c6644', hair: 'short', hairC: '#17110f' },
};
const who = (key, shirt, bottom) => ({ k: { ...P[key], shirt, bottom }, name: P[key].name });
const cast = key => ({ k: key, name: A.KIDS[key].name });

/* ---------- unit helpers (same flat style as art.js) ---------- */

// A row of children standing for a photo. glue: [i, i+1] draws a "block" round two neighbours;
// ends: true highlights the two end places.
function lineUp(list, { glue = null, ends = false, gap = 64, label = 'Children standing in a row', max = 360, blockText = 'one block' } = {}) {
  const s = .5, hy = 58, x0 = 42, feet = hy + 115 * s, W = x0 * 2 + (list.length - 1) * gap;
  const X = i => x0 + i * gap;
  let g = '';
  if (ends) [0, list.length - 1].forEach(i => {
    g += `<rect x="${X(i) - 29}" y="${hy - 34}" width="58" height="${feet - hy + 42}" rx="12" fill="#fff1c7" stroke="${SUN}" stroke-width="3"/>
      <text x="${X(i)}" y="${hy - 40}" text-anchor="middle" ${BODY} font-size="13" fill="#b07a00">end</text>`;
  });
  if (glue) {
    const [a, b] = glue, x1 = X(a) - 30, x2 = X(b) + 30;
    g += `<rect x="${x1}" y="${hy - 36}" width="${x2 - x1}" height="${feet - hy + 46}" rx="14" fill="${CORAL}" fill-opacity=".13" stroke="${CORAL}" stroke-width="3" stroke-dasharray="7 5"/>
      <rect x="${(x1 + x2) / 2 - 42}" y="${hy - 52}" width="84" height="22" rx="11" fill="${CORAL}" stroke="${INK}" stroke-width="2"/>
      <text x="${(x1 + x2) / 2}" y="${hy - 36}" text-anchor="middle" ${BODY} font-size="13" fill="#fff">${blockText}</text>`;
  }
  list.forEach((p, i) => {
    g += kid(p.k, { x: X(i), y: hy, s, mood: p.mood || 'happy', pose: p.pose || 'stand' });
    g += `<text x="${X(i)}" y="${feet + 22}" text-anchor="middle" ${BODY} font-size="13" fill="${INK}">${p.name}</text>`;
  });
  return svg(`0 0 ${W} ${feet + 32}`, g, label, `style="max-width:${max}px"`);
}

// Slot diagram: a box for each place, the number of choices underneath, multiplied.
// cells: [{t: label in box, n: choices, hi: highlight}]
function slotArt(cells, { total = null, label = 'Slots with the number of choices under each', max = 380, bw = 50 } = {}) {
  const gap = 26, W = 10 + cells.length * (bw + gap) - gap + (total != null ? 20 + String(total).length * 15 + 26 : 10);
  let g = '';
  cells.forEach((c, i) => {
    const x = 10 + i * (bw + gap);
    g += `<rect x="${x}" y="8" width="${bw}" height="46" rx="10" fill="${c.hi ? '#fff1c7' : '#e3f6f4'}" stroke="${c.hi ? '#e0a51c' : TEAL}" stroke-width="3"/>
      <text x="${x + bw / 2}" y="37" text-anchor="middle" ${BODY} font-size="${c.t.length > 5 ? 13 : 15}" fill="${INK}">${c.t}</text>
      <text x="${x + bw / 2}" y="90" text-anchor="middle" ${HEAD} font-size="28" fill="${c.hi ? '#d6453a' : INK}">${c.n}</text>`;
    if (i) g += `<text x="${x - gap / 2}" y="88" text-anchor="middle" ${HEAD} font-size="22" fill="${SOFT}">×</text>`;
  });
  if (total != null) g += `<text x="${10 + cells.length * (bw + gap) - gap + 10}" y="90" ${HEAD} font-size="28" fill="${TEAL}">= ${total}</text>`;
  return svg(`0 0 ${W} 102`, g, label, `style="max-width:${max}px"`);
}

// Tree diagram drawn sideways: first choice, then second choice, then numbered ends.
function treeArt(firsts, seconds, { heads = ['Dish', 'Drink', 'Lunch'], label = 'Tree diagram', max = 360 } = {}) {
  const top = 34, lh = 34, n = firsts.length * seconds.length, H = top + n * lh + 8;
  const fx = 40, fw = 116, sx = 196, sw = 86, lx = 314;
  const C = [CORAL, SUN, GRAPE, SKY, LEAF];
  let g = `<text x="${fx + fw / 2}" y="20" text-anchor="middle" ${HEAD} font-size="16" fill="${SOFT}">${heads[0]}</text>
    <text x="${sx + sw / 2}" y="20" text-anchor="middle" ${HEAD} font-size="16" fill="${SOFT}">${heads[1]}</text>
    <text x="${lx}" y="20" text-anchor="middle" ${HEAD} font-size="16" fill="${SOFT}">${heads[2]}</text>`;
  const rootY = top + n * lh / 2;
  firsts.forEach((f, i) => {
    const ys = seconds.map((_, j) => top + (i * seconds.length + j + .5) * lh);
    const my = (ys[0] + ys[ys.length - 1]) / 2;
    g += `<path d="M16 ${rootY} C28 ${rootY} 28 ${my} ${fx} ${my}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
    ys.forEach((y, j) => {
      g += `<path d="M${fx + fw} ${my} C${fx + fw + 22} ${my} ${sx - 22} ${y} ${sx} ${y}" fill="none" stroke="${INK}" stroke-width="2.5"/>
        <rect x="${sx}" y="${y - 13}" width="${sw}" height="26" rx="13" fill="#fff" stroke="${TEAL}" stroke-width="2.5"/>
        <text x="${sx + sw / 2}" y="${y + 5}" text-anchor="middle" ${BODY} font-size="14" fill="${INK}">${seconds[j]}</text>
        <path d="M${sx + sw} ${y} H${lx - 13}" stroke="#b9c3d6" stroke-width="2" stroke-dasharray="3 4"/>
        <circle cx="${lx}" cy="${y}" r="12" fill="${SUN}" stroke="${INK}" stroke-width="2"/>
        <text x="${lx}" y="${y + 5}" text-anchor="middle" ${BODY} font-size="13" fill="${INK}">${i * seconds.length + j + 1}</text>`;
    });
    g += `<rect x="${fx}" y="${my - 15}" width="${fw}" height="30" rx="15" fill="${C[i % 5]}" stroke="${INK}" stroke-width="2.5"/>
      <text x="${fx + fw / 2}" y="${my + 5}" text-anchor="middle" ${BODY} font-size="${f.length > 14 ? 13 : 14}" fill="${i === 1 ? INK : '#fff'}">${f}</text>`;
  });
  g += `<circle cx="12" cy="${rootY}" r="7" fill="${INK}"/>`;
  return svg(`0 0 340 ${H}`, g, label, `style="max-width:${max}px"`);
}

// Digit cards
function cardsArt(digits, label) {
  const g = digits.map((d, i) => `<g transform="translate(${8 + i * 66} 6) rotate(${[-4, 3, -2, 4, -3][i % 5]} 26 36)"><rect width="52" height="70" rx="9" fill="#fff" stroke="${INK}" stroke-width="3"/>
    <rect x="6" y="6" width="40" height="58" rx="6" fill="${[CORAL, TEAL, GRAPE, SKY, LEAF][i % 5]}" opacity=".15"/>
    <text x="26" y="48" text-anchor="middle" ${HEAD} font-size="32" fill="${[CORAL, TEAL, GRAPE, SKY, LEAF][i % 5]}">${d}</text></g>`).join('');
  const W = 16 + digits.length * 66 - 14;
  return svg(`0 0 ${W} 86`, g, label, `style="max-width:${W}px"`);
}

// Bar showing all orders split into "together" and "apart"
function splitBar(total, together, { label = 'All orders split into together and apart', max = 360 } = {}) {
  const w = 300, x0 = 20, tw = w * together / total;
  return svg('0 0 340 104', `
    <text x="${x0 + w / 2}" y="18" text-anchor="middle" ${BODY} font-size="15" fill="${INK}">all ${total} orders</text>
    <path d="M${x0} 26 v-4 h${w} v4" fill="none" stroke="${INK}" stroke-width="2"/>
    <rect x="${x0}" y="32" width="${tw}" height="36" rx="6" fill="${CORAL}" stroke="${INK}" stroke-width="2.5"/>
    <rect x="${x0 + tw}" y="32" width="${w - tw}" height="36" rx="6" fill="${TEAL}" stroke="${INK}" stroke-width="2.5"/>
    <text x="${x0 + tw / 2}" y="56" text-anchor="middle" ${HEAD} font-size="18" fill="#fff">${together}</text>
    <text x="${x0 + tw + (w - tw) / 2}" y="56" text-anchor="middle" ${HEAD} font-size="18" fill="#fff">${total - together}</text>
    <text x="${x0 + tw / 2}" y="90" text-anchor="middle" ${BODY} font-size="14" fill="#d6453a">together</text>
    <text x="${x0 + tw + (w - tw) / 2}" y="90" text-anchor="middle" ${BODY} font-size="14" fill="#08696b">NOT together</text>`, label, `style="max-width:${max}px"`);
}

// Gaps method: people in a row with numbered gaps around them
function gapsArt(names, { label = 'People in a row with numbered gaps between and around them', max = 360 } = {}) {
  let g = '', x = 10;
  const gw = 34, pw = 50;
  for (let i = 0; i <= names.length; i++) {
    g += `<rect x="${x}" y="14" width="${gw}" height="44" rx="8" fill="#fff1c7" stroke="#e0a51c" stroke-width="2.5" stroke-dasharray="5 3"/>
      <text x="${x + gw / 2}" y="78" text-anchor="middle" ${BODY} font-size="13" fill="#b07a00">gap ${i + 1}</text>`;
    x += gw + 6;
    if (i < names.length) {
      g += `<circle cx="${x + pw / 2}" cy="36" r="22" fill="${[SKY, GRAPE, LEAF][i % 3]}" stroke="${INK}" stroke-width="2.5"/>
        <text x="${x + pw / 2}" y="42" text-anchor="middle" ${HEAD} font-size="16" fill="#fff">${names[i]}</text>`;
      x += pw + 6;
    }
  }
  return svg(`0 0 ${x + 4} 88`, g, label, `style="max-width:${max}px"`);
}

/* ---------- scenery ---------- */
// a low chain of green hills with a small sun
const hills = (w, y) => `<path d="M0 ${y} L${w * .14} ${y - 44} L${w * .27} ${y - 14} L${w * .43} ${y - 62} L${w * .6} ${y - 18} L${w * .77} ${y - 50} L${w} ${y - 10} V${y}z" fill="#5ab14a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M${w * .43} ${y - 62} l-12 26 l10 -6 l8 12 l6 -10z M${w * .14} ${y - 44} l-9 20 l8 -4 l8 8z" fill="#3f8f3a"/>`;
function camera(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 20 l-16 46 M0 20 l16 46 M0 20 v46" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="-22" y="-8" width="44" height="30" rx="6" fill="#3b3f58" ${S}/><rect x="-10" y="-14" width="16" height="8" rx="2" fill="#3b3f58" ${S}/>
    <circle cx="2" cy="7" r="9" fill="#8fc8ff" ${S}/><circle cx="2" cy="7" r="3.5" fill="#fff"/><circle cx="16" cy="-2" r="2.5" fill="${SUN}"/></g>`;
}

/* ===================== Topic 24 ===================== */
const EX_MAINS = ['Rice and fish', 'Rice and chicken', 'Batar da\'an'], EX_DRINKS = ['Tea', 'Lime juice'];
const t24 = {
  id: 't24',
  title: 'Lining Up with Special Conditions',
  intro: 'How many ways can you choose a lunch, or line up for a tebe-tebe? When a job is done in steps, <b>multiply</b> the choices at each step. Then learn the tricks for friends who must (or must not!) stand together.',
  skills: ['Multiplication principle', 'Slots and tree diagrams', 'Arrangements with conditions'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#d9f1fb"/><circle cx="60" cy="40" r="18" fill="#ffb81c"/>
    ${A.cloud(140, 10, .7)}${A.cloud(270, 22, .5)}
    ${hills(360, 118)}
    <rect x="0" y="116" width="360" height="36" fill="#3fa7d6"/><path d="M0 116 h360" stroke="${INK}" stroke-width="3"/><path d="M20 132 q10 -4 20 0 M88 142 q10 -4 20 0 M214 128 q10 -4 20 0 M310 142 q10 -4 20 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M0 150 h360 v50 q0 20 -20 20 h-320 q-20 0 -20 -20z" fill="#ffe7b8"/><path d="M0 150 h360" stroke="${INK}" stroke-width="3"/>
    ${A.palm(342, 176, .85)}
    ${camera(36, 150, .9)}
    <rect x="147" y="86" width="112" height="118" rx="14" fill="${CORAL}" fill-opacity=".14" stroke="${CORAL}" stroke-width="3" stroke-dasharray="7 5"/>
    <rect x="164" y="74" width="78" height="22" rx="11" fill="${CORAL}" stroke="${INK}" stroke-width="2"/>
    <text x="203" y="90" text-anchor="middle" ${BODY} font-size="13" fill="#fff">together!</text>
    ${kid('weiming', { x: 116, y: 128, s: .55, pose: 'wave' })}
    ${kid('aisyah', { x: 176, y: 128, s: .55 })}
    ${kid('arjun', { x: 230, y: 128, s: .55, pose: 'cheer' })}
    ${kid('chloe', { x: 288, y: 128, s: .55, pose: 'wave', flip: true })}`, 'Four friends lining up for a photo on Areia Branca beach, with the sea, hills and a coconut palm behind them; Rosa and Tomás are glued together in one block'),
  explore: {
    setup: 'After a swim at <b>Areia Branca</b> beach near Dili, Nino, Rosa, Tomás and Zélia are hungry. A food stall under the trees sells a <b>$2 lunch</b>: choose 1 dish (rice and fish, rice and chicken, or batar da\'an) and 1 drink (tea or lime juice).',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#d9f1fb"/>
      <rect x="0" y="150" width="340" height="40" fill="#3fa7d6"/><path d="M14 166 q10 -4 20 0 M150 172 q10 -4 20 0 M300 164 q10 -4 20 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M0 184 h340 v96 q0 20 -20 20 h-300 q-20 0 -20 -20z" fill="#ffe7b8"/>
      <path d="M18 34 v170 M322 34 v170" stroke="#8a4b22" stroke-width="9" stroke-linecap="round"/>
      <path d="M4 52 L40 8 H300 L336 52z" fill="#b98a4a" ${S}/><path d="M60 10 l-22 40 M100 10 l-14 40 M140 10 l-6 40 M200 10 l6 40 M240 10 l14 40 M280 10 l22 40" stroke="#8f6530" stroke-width="2.6"/>
      <rect x="27" y="62" width="286" height="82" rx="10" fill="#fff" ${S}/>
      <text x="170" y="86" text-anchor="middle" ${HEAD} font-size="18" fill="#d6453a">LUNCH $2</text>
      <text x="170" y="108" text-anchor="middle" ${BODY} font-size="12" fill="${INK}">Rice and fish · Rice and chicken · Batar da'an</text>
      <text x="170" y="130" text-anchor="middle" ${BODY} font-size="13.5" fill="${TEAL}">+ 1 drink: Tea or Lime juice</text>
      ${kid('weiming', { x: 62, y: 186, s: .72, mood: 'think', pose: 'think' })}
      ${leo({ x: 170, y: 192, s: .56, pose: 'point' })}
      ${kid('chloe', { x: 284, y: 186, s: .72, pose: 'wave', flip: true })}
      ${A.table(24, 248, 292)}
      <ellipse cx="96" cy="244" rx="30" ry="8" fill="#fff" ${S} stroke-width="2.5"/><path d="M76 242 q14 -20 30 0z" fill="#fff8e6" ${S} stroke-width="2"/><path d="M98 240 q12 -10 22 0 l7 -5 v10 l-7 -5 q-10 8 -22 0z" fill="#d98a3a" ${S} stroke-width="2"/>
      <path d="M222 218 h26 l-4 28 h-18z" fill="#c9702b" ${S} stroke-width="2.5"/><path d="M230 210 q4 -6 0 -12 M240 210 q4 -6 0 -12" fill="none" stroke="#9aa6bd" stroke-width="2.5" stroke-linecap="round"/>`, 'Nino, Lenu and Zélia at a beach food stall with a palm-leaf roof and a lunch menu'),
    steps: [
      { who: 'weiming', mood: 'think', text: 'There are 3 dishes and 2 drinks. How many <b>different</b> lunches can I choose? Rice and fish with tea, rice and fish with lime juice, rice and chicken with…' },
      { who: 'leo', text: 'Let\'s draw a <b>tree diagram</b> so we don\'t miss any. First a dish: 3 branches. From <b>each</b> dish, a drink: 2 more branches. Then count the ends.',
        art: () => treeArt(EX_MAINS, EX_DRINKS, { label: 'Tree diagram: 3 dishes, each branching into 2 drinks, making 6 lunches' }) },
      { who: 'aisyah', text: 'Every dish has the <b>same</b> 2 drinks, so there are 3 lots of 2: <b>3 × 2 = 6</b> lunches. This is the <b>multiplication principle</b>: when a job is done in steps, multiply the number of choices at each step.' },
      { who: 'chloe', text: 'That was good! Now let\'s dance a tebe-tebe on the sand, all in <b>one line</b>, hand in hand. In how many different orders can the <b>4</b> of us stand? Draw a <b>slot</b> for each place and write the choices under it:',
        art: () => slotArt([{ t: '1st', n: 4 }, { t: '2nd', n: 3 }, { t: '3rd', n: 2 }, { t: '4th', n: 1 }], { total: 24, label: 'Four slots with 4, 3, 2 and 1 choices: 4 × 3 × 2 × 1 = 24' }) + '<small>Any of the 4 can stand first. Then 3 are left, then 2, then 1.</small>' },
      { who: 'arjun', mood: 'think', text: 'But Rosa is teaching me the steps, so she and I must stand <b>next to each other</b>. How many orders now?' },
      { who: 'leo', text: '<b>Glue</b> Rosa and Tomás into one block! Now there are only <b>3</b> "things" to line up: the block, Nino and Zélia. That is 3 × 2 × 1 = 6 ways. Inside the block they can stand Rosa–Tomás or Tomás–Rosa: <b>2</b> ways. So 6 × 2 = <b>12</b> orders.',
        art: () => lineUp([cast('weiming'), cast('aisyah'), cast('arjun'), cast('chloe')], { glue: [1, 2], label: 'Nino, then Rosa and Tomás glued into one block, then Zélia', max: 340 })
          + slotArt([{ t: 'thing', n: 3 }, { t: 'thing', n: 2 }, { t: 'thing', n: 1 }, { t: 'inside', n: 2, hi: true }], { total: 12, label: '3 × 2 × 1 for the three things, times 2 orders inside the block, equals 12', max: 360 }) },
      { who: 'weiming', text: 'Forget the glue now. Zélia and I keep making each other laugh, so we must <b>NOT</b> stand together. Easy: count <b>all</b> the orders, then take away the ones where we <b>are</b> together. Together is 12 (glue us, just like before), so apart is 24 − 12 = <b>12</b>.',
        art: () => splitBar(24, 12, { label: 'All 24 orders: 12 with Nino and Zélia together, 12 with them apart' }) },
    ],
  },
  keys: [
    { title: 'Multiply the steps', text: 'If a job is done in steps, multiply the choices at each step. 3 shirts and 2 pairs of shorts make 3 × 2 = <b>6</b> ways to dress.' },
    { title: 'Fill the slots', text: 'Draw a box for each place and write the number of choices under it. 4 people in a row: 4 × 3 × 2 × 1 = <b>24</b>. Fill the <b>fussy</b> places first (an end, or a first digit that cannot be 0).' },
    { title: 'Must be together', text: '<b>Glue</b> them into one block. Line up the block with everyone else, then multiply by the number of orders <b>inside</b> the block.' },
    { title: 'Must NOT be together', text: 'Count all the orders, then take away the orders where they <b>are</b> together. All − together = apart.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'At the market in Maubisse, Tia Agostinha\'s stall sells a <b>$2 meal</b>: any 1 dish and any 1 drink from the board. How many different meals can Natalino choose from?',
      art: svg('0 0 340 182', `<rect x="4" y="4" width="332" height="174" rx="12" fill="#c98b55" ${S}/><rect x="14" y="14" width="312" height="154" rx="6" fill="#2f6f5e"/>
        <text x="170" y="40" text-anchor="middle" ${HEAD} font-size="16" fill="#ffe27a">TIA AGOSTINHA · $2 MEAL</text>
        <text x="30" y="66" ${HEAD} font-size="15" fill="#9fe6c7">DISHES</text><text x="206" y="66" ${HEAD} font-size="15" fill="#9fe6c7">DRINKS</text>
        ${['Rice and fish', 'Rice and egg', 'Batar da\'an', 'Katupa and beans', 'Noodle soup'].map((t, i) => `<text x="30" y="${88 + i * 18}" ${BODY} font-size="14" fill="#fff">• ${t}</text>`).join('')}
        ${['Tea', 'Lime juice', 'Coconut water'].map((t, i) => `<text x="206" y="${88 + i * 18}" ${BODY} font-size="13.5" fill="#fff">• ${t}</text>`).join('')}`, 'Market stall menu board: 5 dishes and 3 drinks', 'style="max-width:360px"'),
      template: '{0} different meals', blanks: [{ answer: 15 }],
      hint: 'Pick a dish first. How many drinks can go with <b>each</b> dish?',
      solution: ['Step 1: choose a dish. There are 5 choices.', 'Step 2: choose a drink. Each dish can go with any of the 3 drinks.', 'So there are 5 lots of 3: 5 × 3 = <b>15</b> meals.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'In the hills of Aileu, Manuela walks from her home to her Avó\'s house to say good morning, and then on to school. From her home to Avó\'s house there are <b>3</b> paths (A, B and C). From Avó\'s house to the school there are <b>2</b> paths (1 and 2). How many different ways can she make the whole walk?',
      art: svg('0 0 400 170', `<path d="M20 126 v-42 h42 v42z" fill="#ffe7b8" ${S}/><path d="M10 86 l31 -30 l31 30z" fill="#b98a4a" ${S}/><rect x="34" y="102" width="14" height="24" fill="#8a4b22" ${S} stroke-width="2.4"/>
        <path d="M68 88 Q119 30 170 88" fill="none" stroke="${CORAL}" stroke-width="5" stroke-linecap="round"/><path d="M68 88 H170" fill="none" stroke="${SUN}" stroke-width="5" stroke-linecap="round"/><path d="M68 88 Q119 146 170 88" fill="none" stroke="${GRAPE}" stroke-width="5" stroke-linecap="round"/>
        ${[['A', 59, CORAL], ['B', 88, SUN], ['C', 117, GRAPE]].map(([t, y, c]) => `<circle cx="119" cy="${y}" r="12" fill="#fff" stroke="${c}" stroke-width="3"/><text x="119" y="${y + 5}" text-anchor="middle" ${BODY} font-size="14" fill="${INK}">${t}</text>`).join('')}
        <path d="M178 112 v-36 h46 v36z" fill="#ffd9c9" ${S}/><path d="M168 78 l33 -28 l33 28z" fill="#d7263d" ${S}/><rect x="194" y="90" width="14" height="22" fill="#8a4b22" ${S} stroke-width="2.4"/>
        <path d="M232 88 Q278 44 324 88" fill="none" stroke="${TEAL}" stroke-width="5" stroke-linecap="round"/><path d="M232 88 Q278 132 324 88" fill="none" stroke="${SKY}" stroke-width="5" stroke-linecap="round"/>
        ${[['1', 66, TEAL], ['2', 110, SKY]].map(([t, y, c]) => `<circle cx="278" cy="${y}" r="12" fill="#fff" stroke="${c}" stroke-width="3"/><text x="278" y="${y + 5}" text-anchor="middle" ${BODY} font-size="14" fill="${INK}">${t}</text>`).join('')}
        <path d="M326 126 v-50 h66 v50z" fill="#fff" ${S}/><path d="M320 78 l39 -24 l39 24z" fill="${TEAL}" ${S}/><rect x="352" y="100" width="14" height="26" fill="#8a4b22" ${S} stroke-width="2.4"/><rect x="333" y="86" width="12" height="12" fill="#bfe6f7" ${S} stroke-width="2"/><rect x="373" y="86" width="12" height="12" fill="#bfe6f7" ${S} stroke-width="2"/>
        <text x="41" y="148" text-anchor="middle" ${BODY} font-size="15" fill="${INK}">Home</text>
        <text x="201" y="136" text-anchor="middle" ${BODY} font-size="15" fill="${INK}">Avó's house</text>
        <text x="359" y="148" text-anchor="middle" ${BODY} font-size="15" fill="${INK}">School</text>`, 'Map: 3 paths from home to Avó\'s house, then 2 paths from Avó\'s house to the school', 'style="max-width:440px"'),
      options: ['5 ways', '6 ways', '8 ways', '9 ways'], answer: 1,
      hint: 'Suppose she takes path A to Avó\'s house. How many ways can she then go on to school? What about B, and C?',
      solution: ['Each path to Avó\'s house can be followed by either of the 2 paths to school.', 'A1, A2, B1, B2, C1, C2', 'That is 3 × 2 = <b>6 ways</b>. (3 + 2 = 5 is a common mistake: the walk has two <b>steps</b>, so we multiply.)'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Joanico has four digit cards. He uses <b>3</b> different cards to make a 3-digit number. How many different 3-digit numbers can he make?',
      art: cardsArt([2, 4, 7, 9], 'Digit cards 2, 4, 7 and 9'),
      template: '{0} numbers', blanks: [{ answer: 24 }],
      hint: 'Draw three slots: hundreds, tens and ones. How many cards can go in the hundreds slot? How many are left for the tens?',
      solution: ['Hundreds: any of the 4 cards. Tens: 3 cards are left. Ones: 2 cards are left.',
        slotArt([{ t: 'hundreds', n: 4 }, { t: 'tens', n: 3 }, { t: 'ones', n: 2 }], { total: 24, label: 'Hundreds 4, tens 3, ones 2: 24 numbers', max: 330, bw: 68 }),
        '4 × 3 × 2 = <b>24</b> different numbers (from 247 up to 974).'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Delfina has cut these four digit cards out of an old box. She uses <b>3</b> different cards to make a 3-digit number. (A 3-digit number cannot start with 0.) How many different 3-digit numbers can she make?',
      art: cardsArt([0, 3, 6, 8], 'Digit cards 0, 3, 6 and 8'),
      template: '{0} numbers', blanks: [{ answer: 18 }],
      hint: 'Fill the fussy slot first. Which cards can go in the <b>hundreds</b> place? After that, can the 0 be used?',
      solution: ['Hundreds (the fussy slot): 3, 6 or 8, but not 0. So <b>3</b> choices.', 'Tens: the 0 is now allowed, and 3 cards are left. So <b>3</b> choices.', 'Ones: 2 cards are left.',
        slotArt([{ t: 'hundreds', n: 3, hi: true }, { t: 'tens', n: 3 }, { t: 'ones', n: 2 }], { total: 18, label: 'Hundreds 3 (not 0), tens 3, ones 2: 18 numbers', max: 330, bw: 68 }),
        '3 × 3 × 2 = <b>18</b> numbers. (4 × 3 × 2 = 24 would wrongly count numbers such as 036.)'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Five children of the school choir stand in a row to sing at Christmas. Mestre Mariano wants the two who play the guitar, <b>Amaro</b> and <b>Loi</b>, to stand at the <b>two ends</b> of the row. Anita, Zito and Maria stand in between. How many different ways can the five line up?',
      art: lineUp([who('amaro', '#fff', '#1d1a2b'), who('anita', '#fff', '#1d1a2b'), who('zito', '#fff', '#1d1a2b'), who('maria', '#fff', '#1d1a2b'), who('loi', '#fff', '#1d1a2b')], { ends: true, label: 'Five choir children in a row, with Amaro and Loi at the two ends', max: 360 }) + `<p style="text-align:center;margin:4px 0 0"><small>One possible line</small></p>`,
      template: '{0} ways', blanks: [{ answer: 12 }],
      hint: 'Fill the two end slots first. Who can stand at the left end? Once that is chosen, who stands at the right end?',
      solution: ['Left end: Amaro or Loi, so 2 choices. Right end: the other guitar player, so 1 choice.', 'The 3 middle places: 3 × 2 × 1 = 6 ways for Anita, Zito and Maria.',
        slotArt([{ t: 'end', n: 2, hi: true }, { t: '2nd', n: 3 }, { t: '3rd', n: 2 }, { t: '4th', n: 1 }, { t: 'end', n: 1, hi: true }], { total: 12, label: 'End 2, middle 3, 2, 1, end 1: 12 ways', max: 440 }),
        '2 × 3 × 2 × 1 × 1 = <b>12</b> ways.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'On 28 November, five girls from a school in Viqueque dance a tebe-tebe, hand in hand in one straight line. Olinda and Celeste are sisters and must be <b>next to each other</b>. Bui, Joaninha and Manuela can be anywhere. Fill in the steps.',
      art: lineUp([who('bui', '#ffb81c', '#d7263d'), who('olinda', '#ffb81c', '#d7263d'), who('celeste', '#ffb81c', '#d7263d'), who('joaninha', '#ffb81c', '#d7263d'), who('manuela', '#ffb81c', '#d7263d')], { glue: [1, 2], label: 'Five dancers in a line, with Olinda and Celeste glued together', max: 360 }),
      template: 'Line up the block and the 3 other girls: {0} ways<br>Orders inside the block: {1} ways<br>Total: {2} ways', blanks: [{ answer: 24 }, { answer: 2, size: 'sm' }, { answer: 48 }],
      hint: 'After gluing Olinda and Celeste, how many "things" are there to line up? Don\'t forget that the sisters can swap places inside the block.',
      solution: ['Glue Olinda and Celeste into one block. Now there are 4 things: the block, Bui, Joaninha and Manuela.', 'Line up the 4 things: 4 × 3 × 2 × 1 = <b>24</b> ways.', 'Inside the block: Olinda–Celeste or Celeste–Olinda, so <b>2</b> ways.', 'Total: 24 × 2 = <b>48</b> ways.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'At the bottom of the Cristo Rei steps, Edio, Juvinal, Delfina, Amina and Mau stand in a row for a photo. Edio and Juvinal keep pulling silly faces at each other, so they must <b>NOT</b> stand next to each other. How many different ways can the five line up?',
      art: lineUp([who('edio', SKY, '#2f4a7a'), who('delfina', CORAL, TEAL), who('juvinal', LEAF, '#3b3f58'), who('amina', SUN, GRAPE), who('mau', GRAPE, '#3b3f58')], { label: 'One allowed photo: Edio, Delfina, Juvinal, Amina, Mau', max: 360 }) + `<p style="text-align:center;margin:4px 0 0"><small>One allowed photo: Edio and Juvinal are not side by side</small></p>`,
      options: ['48', '72', '96', '120'], answer: 1,
      hint: 'First find the number of ways with no rule at all. Then find the number of ways where Edio and Juvinal <b>are</b> together (glue them!). What should you do with these two numbers?',
      solution: ['All the ways, with no rule: 5 × 4 × 3 × 2 × 1 = 120.', 'Ways with Edio and Juvinal <b>together</b>: glue them, so 4 things: 4 × 3 × 2 × 1 = 24, times 2 inside the block = 48.', 'NOT together = all − together = 120 − 48 = <b>72</b>.',
        '<b>Another way (gaps):</b> first line up Delfina, Amina and Mau: 3 × 2 × 1 = 6 ways. That leaves 4 gaps. Edio picks a gap (4 choices), then Juvinal picks a different gap (3 choices). Different gaps means they are never side by side.',
        gapsArt(['D', 'A', 'M'], { label: 'Delfina, Amina and Mau in a row with 4 gaps around them', max: 330 }),
        '6 × 4 × 3 = <b>72</b> ✓. (48 counts the "together" photos, and 120 ignores the rule.)'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mestra Ermelinda arranges 6 different books in a row on the class library shelf: <b>2</b> Maths books, <b>3</b> Science books and <b>1</b> dictionary. The Maths books must be together, and the Science books must be together. How many different ways can she arrange the books?',
      art: svg('0 0 330 150', `<rect x="10" y="118" width="310" height="14" rx="4" fill="#c98b55" ${S}/>
        ${[['S1', TEAL, 34, 86], ['S2', TEAL, 34, 96], ['S3', TEAL, 34, 80], ['D', SUN, 46, 100], ['M2', CORAL, 34, 90], ['M1', CORAL, 34, 84]].reduce((acc, [t, c, w, h]) => {
          const x = acc.x;
          acc.g += `<rect x="${x}" y="${118 - h}" width="${w}" height="${h}" rx="4" fill="${c}" ${S} stroke-width="2.5"/><rect x="${x + 5}" y="${118 - h + 10}" width="${w - 10}" height="4" fill="#fff" opacity=".7"/>
            <text x="${x + w / 2}" y="${118 - h / 2 + 6}" text-anchor="middle" ${BODY} font-size="14" fill="${c === SUN ? INK : '#fff'}">${t}</text>`;
          acc.x += w + 6; return acc;
        }, { x: 40, g: '' }).g}
        <text x="165" y="146" text-anchor="middle" ${BODY} font-size="13" fill="${SOFT}">One way: Science books, dictionary, Maths books</text>`, 'A shelf showing one possible arrangement: three Science books, the dictionary, then two Maths books', 'style="max-width:340px"'),
      template: '{0} ways', blanks: [{ answer: 72 }],
      hint: 'Glue the Maths books into one block and the Science books into another block. How many "things" are there now? Then count the orders <b>inside</b> each block.',
      solution: ['Make two blocks: a Maths block and a Science block. With the dictionary, there are 3 things.', 'Line up the 3 things: 3 × 2 × 1 = 6 ways.', 'Inside the Maths block: 2 × 1 = 2 ways. Inside the Science block: 3 × 2 × 1 = 6 ways.', 'Total: 6 × 2 × 6 = <b>72</b> ways.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'At New Year, 5 people of one family sit in a circle on a mat round the food. The places are numbered 1 to 5. Avó João always sits in place 1. Joaninha and her cousin Loi must sit <b>next to each other</b>. Joaninha\'s mother and father sit in the other two places. How many different ways can the four of them sit?',
      art: svg('0 0 300 230', `<circle cx="150" cy="116" r="66" fill="#e2c07a" ${S}/><circle cx="150" cy="116" r="56" fill="none" stroke="#b98a4a" stroke-width="4" stroke-dasharray="9 7"/><circle cx="150" cy="116" r="45" fill="none" stroke="#d7263d" stroke-width="3" stroke-dasharray="7 9"/>
        <ellipse cx="136" cy="106" rx="22" ry="14" fill="#fff" ${S} stroke-width="2.5"/><path d="M122 104 q14 -16 28 0z" fill="#fff8e6" ${S} stroke-width="2"/>
        <ellipse cx="164" cy="132" rx="22" ry="12" fill="#3f8f3a" ${S} stroke-width="2.5"/><path d="M148 132 q14 -10 25 0 l7 -5 v10 l-7 -5 q-11 9 -25 0z" fill="#d98a3a" ${S} stroke-width="2"/>
        ${[1, 2, 3, 4, 5].map(k => {
          const a = (-90 + (k - 1) * 72) * Math.PI / 180, x = 150 + 90 * Math.cos(a), y = 116 + 90 * Math.sin(a);
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="19" fill="${k === 1 ? SUN : '#fff'}" ${S}/><text x="${x.toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="middle" ${HEAD} font-size="18" fill="${INK}">${k}</text>`;
        }).join('')}
        <text x="180" y="22" ${BODY} font-size="14" fill="${INK}">Avó João</text>`, 'A round mat with food in the middle and 5 numbered places; Avó João sits in place 1 at the top, places 2 to 5 go round clockwise', 'style="max-width:300px"'),
      template: '{0} ways', blanks: [{ answer: 12 }],
      hint: 'Which pairs of places from 2 to 5 are <b>next to each other</b>? Look carefully at places 2 and 5: is anyone sitting between them?',
      solution: ['Places next to each other (not using place 1): 2 and 3, 3 and 4, 4 and 5. Places 5 and 2 are <b>not</b> next to each other, because Avó João in place 1 sits between them.',
        '<table class="tbl"><thead><tr><th>Pair of places</th><th>Next to each other?</th></tr></thead><tbody><tr><td>2 and 3</td><td class="hl">✓</td></tr><tr><td>3 and 4</td><td class="hl">✓</td></tr><tr><td>4 and 5</td><td class="hl">✓</td></tr><tr><td>5 and 2</td><td>✗ (place 1 is between)</td></tr></tbody></table>',
        'So the cousins\' block can go in <b>3</b> places, and inside the block they can sit in <b>2</b> orders.', 'Mother and father fill the 2 places left: 2 × 1 = 2 ways.', 'Total: 3 × 2 × 2 = <b>12</b> ways.'] },
  ],
  adult: '<b>Curriculum link:</b> extra challenge, beyond what most Grade 4 classes do. It needs only multiplication and careful, ordered lists. It builds the logical reasoning and problem-solving that the national curriculum asks for in siklu 1; counting arrangements properly comes much later, in secondary school. It pairs with the addition principle in Unit 9: use <b>+</b> when you choose <i>one way or another</i>, and <b>×</b> when a job happens <i>in steps</i>.<br><b>Common mistakes:</b> adding instead of multiplying (3 + 2 instead of 3 × 2); forgetting to multiply by the orders <b>inside</b> a glued block; letting 0 be the first digit of a number; and, in a circle, treating the two places beside a fixed person as neighbours.<br><b>Tip:</b> take three different things from the house (a spoon, a stone, a mango) and let your child line them up in every possible order, writing each order down. There are 3 × 2 × 1 = 6. For bigger problems, draw slots and fill the fussy places first.',
};

export default { t24 };
