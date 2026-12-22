// Unit 6 · Draw a Model (t16 Average, t17 Excess and Shortage) — original content, set in Timor-Leste.
import * as A from '../art.js';
const { svg, kid, leo } = A;
const INK = A.ink, S = A.stroke;
const HEAD = 'font-family="Lilita One, sans-serif" font-weight="800"';
const BODY = 'font-family="Lexend, sans-serif" font-weight="800"';
const TEAL = '#0b8f8c', CORAL = '#f0523d', SUN = '#ffb81c', GRAPE = '#b54ac4', LEAF = '#5ab14a', SKY = '#3fa7d6';
const GOLD = '#b9780b';

let hid = 0;
const pid = p => `${p}u6x${++hid}`;
// diagonal hatch: used for the "extra" part above an average line
const hatch = id => `<defs><pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#ffe1dc"/><line x1="0" y1="0" x2="0" y2="8" stroke="${CORAL}" stroke-width="3"/></pattern></defs>`;
const arrowDef = (id, c = CORAL) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="${c}"/></marker></defs>`;

/* ---------- unit helpers (same flat style as art.js) ---------- */

// Column graph for levelling. vals: numbers. blocks: draw unit blocks (small values) or solid columns.
// level: show the part above `avg` hatched and the gaps below `avg` dashed. moves: [[from, to, n]] curved arrows.
function cols(vals, o = {}) {
  const { names = [], avg = null, unit = 14, w = 44, gap = 20, colors = [SKY, SUN, LEAF, CORAL, GRAPE], level = false, blocks = true,
    label = 'Column graph', max = 420, avgText = null, moves = [], valText = v => String(v) } = o;
  const below = level || moves.length;              // value labels under the names when levelling
  const top = moves.length ? 62 : 34;
  const maxV = Math.max(...vals, avg || 0);
  const base = top + maxV * unit;
  const x0 = 16;
  const hp = pid('h'), ap = pid('a');
  let g = hatch(hp) + arrowDef(ap);
  const cx = i => x0 + i * (w + gap) + w / 2;
  vals.forEach((v, i) => {
    const x = x0 + i * (w + gap), c = colors[i % colors.length];
    const lv = level && avg != null;
    if (blocks) {
      for (let k = 0; k < v; k++) g += `<rect x="${x}" y="${base - (k + 1) * unit}" width="${w}" height="${unit}" fill="${lv && k >= avg ? `url(#${hp})` : c}" ${S} stroke-width="2"/>`;
      if (lv) for (let k = v; k < avg; k++) g += `<rect x="${x + 2}" y="${base - (k + 1) * unit + 2}" width="${w - 4}" height="${unit - 4}" rx="2" fill="#fff6d6" stroke="#e0a400" stroke-width="2" stroke-dasharray="5 3"/>`;
    } else {
      const keep = lv ? Math.min(v, avg) : v;
      g += `<rect x="${x}" y="${base - keep * unit}" width="${w}" height="${keep * unit}" fill="${c}" ${S} stroke-width="2.5"/>`;
      if (lv && v > avg) g += `<rect x="${x}" y="${base - v * unit}" width="${w}" height="${(v - avg) * unit}" fill="url(#${hp})" stroke="${CORAL}" stroke-width="2.5"/>`;
      if (lv && v < avg) g += `<rect x="${x}" y="${base - avg * unit}" width="${w}" height="${(avg - v) * unit}" fill="#fff6d6" stroke="#e0a400" stroke-width="2.5" stroke-dasharray="6 4"/>`;
    }
    if (names[i]) g += `<text x="${x + w / 2}" y="${base + 20}" text-anchor="middle" ${BODY} font-size="15" fill="${INK}">${names[i]}</text>`;
    if (below) g += `<text x="${x + w / 2}" y="${base + (names.length ? 40 : 20)}" text-anchor="middle" ${HEAD} font-size="16" fill="${INK}">${valText(v)}</text>`;
    else g += `<text x="${x + w / 2}" y="${base - v * unit - 8}" text-anchor="middle" ${HEAD} font-size="16" fill="${INK}">${valText(v)}</text>`;
  });
  g += `<path d="M${x0 - 8} ${base} H${x0 + vals.length * (w + gap) - gap + 8}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  const xEnd = x0 + vals.length * (w + gap) - gap;
  if (avg != null) {
    const ya = base - avg * unit;
    g += `<path d="M${x0 - 8} ${ya} H${xEnd + 10}" stroke="${TEAL}" stroke-width="3" stroke-dasharray="9 6"/>
      <text x="${xEnd + 16}" y="${ya + 6}" ${HEAD} font-size="16" fill="#0f7a73">${avgText || 'average ' + avg}</text>`;
  }
  moves.forEach(([f, t, n], j) => {
    const x1 = cx(f) + (t > f ? 6 : -6), y1 = base - vals[f] * unit - 4, x2 = cx(t), y2 = base - avg * unit - 4;
    const cyy = Math.max(10, Math.min(y1, y2) - 36 - j * 16);
    g += `<path d="M${x1} ${y1} Q${(x1 + x2) / 2} ${cyy} ${x2} ${y2}" fill="none" stroke="${CORAL}" stroke-width="3" stroke-dasharray="7 4" marker-end="url(#${ap})"/>`;
    const mx = (x1 + 2 * ((x1 + x2) / 2) + x2) / 4, my = (y1 + 2 * cyy + y2) / 4;
    g += `<circle cx="${mx}" cy="${my}" r="12" fill="#fff" stroke="${CORAL}" stroke-width="2.5"/><text x="${mx}" y="${my + 5}" text-anchor="middle" ${HEAD} font-size="15" fill="#d6453a">${n}</text>`;
  });
  const W = xEnd + (avg != null ? 112 : 20), H = base + (below && names.length ? 50 : 30);
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${max}px"`);
}

// Rectangle model for groups: width = how many, height = average, so area = total.
// groups: [{name, sub, n, v, vText, color, note}]
function rects(groups, o = {}) {
  const { avg = null, floor = 0, k = 10, per = 9, baseH = 0, label = 'Rectangle model', max = 420, avgText = null } = o;
  const x0 = 20, top = groups.some(gr => gr.note) ? 46 : 16;
  const hOf = v => baseH + (v - floor) * k;
  const maxH = Math.max(...groups.map(gr => hOf(gr.v)), avg != null ? hOf(avg) : 0);
  const base = top + maxH;
  const hp = pid('h');
  let g = hatch(hp), x = x0;
  const ya = avg != null ? base - hOf(avg) : null;
  groups.forEach(gr => {
    const w = gr.n * per, hh = hOf(gr.v), y = base - hh;
    g += `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${gr.color}" ${S}/>`;
    if (floor > 0) g += `<path d="M${x - 3} ${base - 14} l${w + 6} -5" stroke="#fff" stroke-width="7"/><path d="M${x - 3} ${base - 17.5} l${w + 6} -5 M${x - 3} ${base - 10.5} l${w + 6} -5" stroke="${INK}" stroke-width="1.8"/>`;
    if (avg != null && gr.v > avg) g += `<rect x="${x}" y="${y}" width="${w}" height="${ya - y}" fill="url(#${hp})" stroke="${CORAL}" stroke-width="2.5"/>`;
    if (avg != null && gr.v < avg) g += `<rect x="${x}" y="${ya}" width="${w}" height="${y - ya}" fill="#fff6d6" stroke="#e0a400" stroke-width="2.5" stroke-dasharray="6 4"/>`;
    const inside = Math.max(y, ya ?? y) + 24;
    g += `<text x="${x + w / 2}" y="${inside}" text-anchor="middle" ${HEAD} font-size="18" fill="${INK}">${gr.vText || gr.v}</text>`;
    g += `<text x="${x + w / 2}" y="${base + 21}" text-anchor="middle" ${HEAD} font-size="17" fill="${INK}">${gr.name}</text>`;
    if (gr.sub) g += `<text x="${x + w / 2}" y="${base + 40}" text-anchor="middle" ${BODY} font-size="15" fill="${INK}">${gr.sub}</text>`;
    if (gr.note) g += `<text x="${x + w / 2}" y="${Math.min(y, ya ?? y) - 9}" text-anchor="middle" ${BODY} font-size="15" fill="${gr.v > avg ? '#d6453a' : GOLD}">${gr.note}</text>`;
    x += w;
  });
  if (avg != null) g += `<path d="M${x0 - 8} ${ya} H${x + 8}" stroke="${TEAL}" stroke-width="3" stroke-dasharray="9 6"/><text x="${x + 14}" y="${ya + 6}" ${HEAD} font-size="17" fill="#0f7a73">${avgText || 'average ' + avg}</text>`;
  const W = x + (avg != null ? 124 : 20), H = base + 50;
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${max}px"`);
}

// Sharing model: one box per person (with "…" because we don't know how many), then what is left over or short.
// rows: [{name, each, left?, short?, exact?}]
function shareRows(rows, { label = 'Sharing model', max = 430, item = '' } = {}) {
  const x0 = 88, bw = 44, bh = 40, gp = 8, rh = 62;
  let g = '';
  rows.forEach((r, j) => {
    const y = 12 + j * rh;
    g += `<text x="${x0 - 12}" y="${y + 27}" text-anchor="end" ${HEAD} font-size="18" fill="${INK}">${r.name}</text>`;
    const xs = [0, 1, 2].map(i => x0 + i * (bw + gp));
    xs.push(x0 + 3 * (bw + gp) + 26);
    g += `<text x="${x0 + 3 * (bw + gp) + 9}" y="${y + 27}" text-anchor="middle" ${HEAD} font-size="20" fill="${INK}">…</text>`;
    xs.forEach(x => {
      g += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="7" fill="${j ? '#d9ecff' : '#fff1c7'}" ${S} stroke-width="2.5"/>
        <text x="${x + bw / 2}" y="${y + 27}" text-anchor="middle" ${HEAD} font-size="19" fill="${INK}">${r.each}</text>`;
    });
    const tx = xs[3] + bw + 14;
    if (r.left != null || r.exact) {
      const t = r.exact ? 'none left' : `${r.left} left over`;
      g += `<rect x="${tx}" y="${y + 4}" width="112" height="${bh - 8}" rx="16" fill="#d9f5e3" stroke="${LEAF}" stroke-width="2.5"/><text x="${tx + 56}" y="${y + 26}" text-anchor="middle" ${BODY} font-size="15" fill="#23794a">${r.exact ? '' : '+ '}${t}</text>`;
    } else {
      g += `<rect x="${tx}" y="${y + 4}" width="112" height="${bh - 8}" rx="16" fill="#fff" stroke="${CORAL}" stroke-width="2.5" stroke-dasharray="6 4"/><text x="${tx + 56}" y="${y + 26}" text-anchor="middle" ${BODY} font-size="15" fill="#d6453a">${r.short} short</text>`;
    }
  });
  const W = x0 + 4 * (bw + gp) + 26 + 14 + 120, H = 12 + rows.length * rh;
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${max}px"`);
}

// horizontal curly brace from x1 to x2 at height y (opening downwards)
const brace = (x1, x2, y) => { const m = (x1 + x2) / 2; return `<path d="M${x1} ${y + 8} q0 -8 8 -8 H${m - 8} q8 0 8 -8 q0 8 8 8 H${x2 - 8} q8 0 8 8" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`; };

// Honest bar model of both plans: n people, a or b each, E left over in plan 1, Sh short in plan 2.
function planBars(n, a, b, E, Sh, { names = [], label = 'Bar model of both plans', max = 460, s = 8, topText = 'all the fritters', extraText = '' } = {}) {
  const x0 = 82, h = 32, y1 = 50, y2 = 118, T = n * a + E;
  let g = '';
  g += brace(x0, x0 + T * s, y1 - 22) + `<text x="${x0 + T * s / 2}" y="${y1 - 37}" text-anchor="middle" ${BODY} font-size="15" fill="${INK}">${topText}</text>`;
  for (let i = 0; i < n; i++) g += `<rect x="${x0 + i * a * s}" y="${y1}" width="${a * s}" height="${h}" fill="${SUN}" ${S} stroke-width="2"/><text x="${x0 + i * a * s + a * s / 2}" y="${y1 + 22}" text-anchor="middle" ${BODY} font-size="13" fill="${INK}">${a}</text>`;
  g += `<rect x="${x0 + n * a * s}" y="${y1}" width="${E * s}" height="${h}" fill="#bdeccb" stroke="${LEAF}" stroke-width="2.5"/><text x="${x0 + n * a * s + E * s / 2}" y="${y1 + 22}" text-anchor="middle" ${BODY} font-size="14" fill="#23794a">${E} left</text>`;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * b * s;
    g += `<rect x="${x}" y="${y2}" width="${a * s}" height="${h}" fill="#ffe9a8" ${S} stroke-width="2"/><rect x="${x + a * s}" y="${y2}" width="${(b - a) * s}" height="${h}" fill="#cfc4ff" ${S} stroke-width="2"/>`;
  }
  const xt = x0 + T * s, xe = x0 + n * b * s;
  g += `<rect x="${xt}" y="${y2 - 2}" width="${xe - xt + 2}" height="${h + 4}" fill="#fff" opacity=".8"/><rect x="${xt}" y="${y2}" width="${xe - xt}" height="${h}" fill="none" stroke="${CORAL}" stroke-width="2.5" stroke-dasharray="6 4"/>
    <text x="${(xt + xe) / 2}" y="${y2 + h + 20}" text-anchor="middle" ${BODY} font-size="14" fill="#d6453a">${Sh} short</text>
    <path d="M${xt} ${y1 - 6} V${y2 + h + 6}" stroke="${TEAL}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
  names.forEach((nm, i) => { g += `<text x="${x0 - 10}" y="${(i ? y2 : y1) + 22}" text-anchor="end" ${HEAD} font-size="17" fill="${INK}">${nm}</text>`; });
  if (extraText) g += `<rect x="${x0}" y="${y2 + h + 34}" width="${(b - a) * s}" height="16" fill="#cfc4ff" ${S} stroke-width="2"/><text x="${x0 + (b - a) * s + 8}" y="${y2 + h + 47}" ${BODY} font-size="14" fill="${INK}">${extraText}</text>`;
  const W = Math.max(xe, x0 + T * s) + 20, H = y2 + h + (extraText ? 58 : 30);
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${max}px"`);
}

// small props
function pencil(x, y, len = 34, c = SKY, ghost = false) {
  if (ghost) return `<path d="M${x} ${y} v-${len - 8} l3 -8 l3 8 v${len - 8}z" fill="#fff" stroke="${CORAL}" stroke-width="2" stroke-dasharray="4 3"/>`;
  return `<path d="M${x} ${y} v-${len - 8} l3 -8 l3 8 v${len - 8}z" fill="${c}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M${x + 1.5} ${y - len + 4} l1.5 -4 l1.5 4z" fill="#f6c779"/>`;
}
const pencilCup = (x, y, n, ghost = 0) => {
  const cs = [SKY, CORAL, LEAF, GRAPE, SUN];
  let g = '';
  const tot = n + ghost, sp = 6.5, sx = x + 17 - (tot * sp) / 2 + 0.5;
  for (let i = 0; i < tot; i++) g += pencil(sx + i * sp, y + 6, 36 + (i % 2) * 6, cs[i % 5], i >= n);
  return g + `<path d="M${x} ${y} h34 l-4 32 h-26z" fill="#ffe9a8" ${S} stroke-width="2.5"/>`;
};
// a banana fritter: golden, with a crisp edge
const fritter = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-13 3 q-2 -10 12 -10 q15 0 14 9 q-2 7 -13 6 q-12 1 -13 -5z" fill="#d98a2b" ${S} stroke-width="2"/><path d="M-7 -1 q7 -4 14 0" fill="none" stroke="#ffd98a" stroke-width="2.2" stroke-linecap="round"/></g>`;
// a palm-leaf basket heaped with fritters, bottom middle at x, y
function fritterBasket(x, y) {
  return `<g transform="translate(${x} ${y})">${[[-24, -40, -10], [0, -42, 6], [24, -40, 12], [-13, -52, 8], [12, -53, -8], [0, -63, 0]].map(([a, b, r]) => fritter(a, b, r)).join('')}
    <path d="M-42 -36 h84 l-9 36 h-66z" fill="#d9a05b" ${S}/><path d="M-39 -24 h78 M-36 -12 h72 M-24 -35 l4 34 M-8 -35 l2 34 M8 -35 l-2 34 M24 -35 l-4 34" stroke="#8a5a2b" stroke-width="2"/></g>`;
}
// a plastic bottle standing up, bottom middle at x, y
const petBottle = (x, y, c = '#8fd0ee') => `<g transform="translate(${x} ${y})"><path d="M-3 -24 h6 v5 q5 2 5 8 v9 q0 2 -2 2 h-12 q-2 0 -2 -2 v-9 q0 -6 5 -8z" fill="${c}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><rect x="-3.5" y="-28" width="7" height="5" rx="1" fill="${CORAL}" stroke="${INK}" stroke-width="1.6"/><path d="M-7 -10 h14" stroke="#fff" stroke-width="3"/></g>`;
const COUSIN1 = { skin: '#a86f48', hair: 'curly', hairC: '#1c1512', shirt: '#3fa7d6', bottom: '#1d1a2b' };
const COUSIN2 = { skin: '#c48a5f', hair: 'bob', hairC: '#1c1512', shirt: '#b54ac4', bottom: '#1d1a2b' };

/* ===================== Topic 16: Average ===================== */
const t16art = () => {
  const stacks = [6, 2, 5, 3], base = 186, pw = 22, xs = [44, 112, 180, 248];
  const ap = pid('a');
  let g = '';
  stacks.forEach((n, i) => {
    const cs = [CORAL, SKY, LEAF, SUN];
    for (let k = 0; k < n; k++) {
      const op = k >= 4 ? ' opacity=".55"' : '';
      g += `<g${op}><rect x="${xs[i] - 10}" y="${base - (k + 1) * pw}" width="42" height="${pw}" rx="3" fill="${cs[(i + k) % 4]}" ${S} stroke-width="2"/><path d="M${xs[i] - 4} ${base - (k + .5) * pw} h36" stroke="#fff" stroke-width="6"/></g>`;
    }
    for (let k = n; k < 4; k++) g += `<rect x="${xs[i] - 9}" y="${base - 22 - k * pw}" width="40" height="22" rx="3" fill="#fff" stroke="#e0a400" stroke-width="2" stroke-dasharray="4 3"/>`;
  });
  const ya = base - 4 * pw;
  g += `<rect x="20" y="${base}" width="268" height="10" rx="4" fill="#c98b55" ${S} stroke-width="2.5"/>`;
  g += `<path d="M26 ${ya} H290" stroke="${TEAL}" stroke-width="3" stroke-dasharray="9 6"/>`;
  g += `<path d="M58 ${base - 6 * pw - 6} Q90 ${base - 6 * pw - 22} 123 ${ya - 34}" fill="none" stroke="${CORAL}" stroke-width="3" stroke-dasharray="7 4" marker-end="url(#${ap})"/>`;
  g += `<path d="M194 ${base - 5 * pw - 6} Q228 ${base - 5 * pw - 30} 259 ${ya - 8}" fill="none" stroke="${CORAL}" stroke-width="3" stroke-dasharray="7 4" marker-end="url(#${ap})"/>`;
  return svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#e9f8f4"/>${arrowDef(ap)}
    <text x="20" y="34" ${HEAD} font-size="21" fill="${INK}">Level it out!</text>
    ${g}
    <rect x="292" y="${ya - 14}" width="58" height="28" rx="14" fill="#fff" stroke="${TEAL}" stroke-width="2.5"/><text x="321" y="${ya + 6}" text-anchor="middle" ${HEAD} font-size="15" fill="#0f7a73">avg 4</text>
    ${leo({ x: 318, y: 132, s: .42, pose: 'point' })}`, 'Four piles of books with 6, 2, 5 and 3 books being levelled out to 4 books each');
};

const t16 = {
  id: 't16',
  title: 'Average',
  intro: 'Some stacks are tall and some are short. What if we shared everything out so that they were all the <b>same</b>? That fair-share level is called the <b>average</b>.',
  skills: ['Levelling out', 'Total = average × number', 'Rectangle models'],
  art: t16art,
  explore: {
    setup: 'It is clean-up day at Areia Branca beach in Dili. After ten minutes, four friends stop and count the plastic bottles each of them has picked up: Rosa <b>12</b>, Tomás <b>7</b>, Zélia <b>9</b> and Celeste <b>8</b>.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#dff3ff"/>
      ${A.cloud(20, 14, .6)}<circle cx="300" cy="42" r="18" fill="#ffd45c"/>
      <path d="M0 116 L60 84 L120 108 L190 78 L262 112 L340 92 V130 H0z" fill="#7fbf9a" stroke="#4c8f6b" stroke-width="2"/>
      <rect y="116" width="340" height="60" fill="#5cc3d6"/><path d="M0 134 q12 -5 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#fff" stroke-width="2.4" opacity=".8"/>
      <path d="M0 166 q85 -14 170 0 t170 0 V280 q0 20 -20 20 H20 q-20 0 -20 -20z" fill="#ffe7b8"/>
      ${A.palm(318, 186, .8)}
      <path d="M260 262 q-10 -50 8 -66 q16 8 32 0 q18 18 8 66 q-24 10 -48 0z" fill="#e8dcc4" ${S}/><path d="M266 198 q18 8 36 0" fill="none" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>
      ${kid('aisyah', { x: 58, y: 138, s: .74, pose: 'cheer' })}${kid('arjun', { x: 138, y: 144, s: .72, pose: 'think', mood: 'think' })}${kid('chloe', { x: 212, y: 140, s: .72, pose: 'wave', flip: true })}
      ${[...Array(12)].map((_, i) => petBottle(26 + (i % 6) * 13, i < 6 ? 262 : 292)).join('')}
      ${[...Array(7)].map((_, i) => petBottle(118 + (i % 4) * 13, i < 4 ? 262 : 292)).join('')}
      ${[...Array(9)].map((_, i) => petBottle(188 + (i % 5) * 13, i < 5 ? 262 : 292)).join('')}`, 'Rosa, Tomás and Zélia on a beach with the plastic bottles they picked up: 12, 7 and 9, and a sack to put them in'),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Rosa picked up the most and I picked up the fewest. If we had all picked up the <b>same</b> number of bottles, how many would each of us have?',
        art: () => cols([12, 7, 9, 8], { names: ['Rosa', 'Tomás', 'Zélia', 'Celeste'], unit: 13, w: 46, gap: 22, label: 'Columns of bottles: Rosa 12, Tomás 7, Zélia 9, Celeste 8', max: 330 }) },
      { who: 'leo', mood: 'teach', text: 'Let\'s <b>level out</b> the columns. Rosa passes <b>2</b> bottles to Tomás and <b>1</b> bottle to Celeste. Now every column is the same height!',
        art: () => cols([12, 7, 9, 8], { names: ['Rosa', 'Tomás', 'Zélia', 'Celeste'], unit: 13, w: 46, gap: 22, avg: 9, level: true, moves: [[0, 1, 2], [0, 3, 1]], label: 'Levelling: the 3 bottles above the line at 9 move into the gaps of Tomás and Celeste', max: 440 }) },
      { who: 'aisyah', text: 'Every column is now <b>9</b> bottles high. That level is the <b>average</b>. There is a quicker way too: put all the bottles together, then share them equally. Total = 12 + 7 + 9 + 8 = 36, and 36 ÷ 4 = <b>9</b>.' },
      { who: 'chloe', text: 'I notice something! The part <b>above</b> the line (3 bottles) is exactly enough to fill the gaps <b>below</b> it (2 + 1 = 3 bottles). Above the average = below the average, every time.' },
      { who: 'weiming', mood: 'think', text: 'Wait for me! I picked up <b>14</b> bottles. Does the average change now that there are 5 of us?' },
      { who: 'leo', mood: 'teach', text: 'Total = 36 + 14 = 50, and 50 ÷ 5 = <b>10</b>. Here is another way to see it: Nino has 5 bottles more than the old average of 9. Share those 5 extra bottles among all 5 children, and the average goes up by 1.',
        art: () => cols([12, 7, 9, 8, 14], { names: ['Rosa', 'Tomás', 'Zélia', 'Celeste', 'Nino'], unit: 11, w: 42, gap: 28, avg: 10, level: true, label: 'Five columns 12, 7, 9, 8, 14 levelled to an average of 10', max: 440 }) },
      { who: 'arjun', text: 'Then two classes counted too. For whole classes we can draw <b>rectangles</b>: width = number of pupils, height = average, so the area is the total. Class 4A (10 pupils) averaged 12 bottles and Class 4B (20 pupils) averaged 9 bottles. The extra on top of 4A, 10 × 2 = 20 bottles, fills 4B\'s gap, 20 × 1 = 20 bottles. So the overall average is <b>10</b>, not 10.5 halfway! Check: (120 + 180) ÷ 30 = 10 ✓',
        art: () => rects([{ name: '4A', sub: '10 pupils', n: 10, v: 12, vText: '12 bottles', color: '#bfe9e6', note: '10 × 2 = 20' }, { name: '4B', sub: '20 pupils', n: 20, v: 9, vText: '9 bottles', color: '#d9ecff', note: '20 × 1 = 20' }], { avg: 10, k: 13, per: 10, label: 'Rectangle model: 4A is 10 wide and 12 tall, 4B is 20 wide and 9 tall, the average line is at 10', max: 420 }) },
    ],
  },
  keys: [
    { title: 'Average = level it out', text: 'The average is the height every column would have if we moved the extra from the tall columns into the short ones.' },
    { title: 'Total ÷ number', text: 'Average = total ÷ number of items. Turn it round: <b>total = average × number of items</b>. This finds a missing value.' },
    { title: 'Above = below', text: 'The amounts above the average add up to exactly the same as the gaps below it. Example: 6, 2, 5, 3 has average 4: above 2 + 1 = 3, below 2 + 1 = 3.' },
    { title: 'Two groups? Draw rectangles', text: 'Width = how many, height = average. The extra on top of one rectangle fills the gap in the other. Only use the halfway value if the groups are the <b>same size</b>.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Olinda is learning songs on the guitar for the Christmas concert. The graph shows how many minutes she practised from Monday to Thursday. What is the <b>average</b> time she practised each day?',
      art: cols([35, 50, 40, 55], { names: ['Mon', 'Tue', 'Wed', 'Thu'], blocks: false, unit: 2.6, w: 50, gap: 22, label: 'Minutes of guitar practice: Monday 35, Tuesday 50, Wednesday 40, Thursday 55', max: 300 }),
      template: 'Average = {0} minutes', blanks: [{ answer: 45 }],
      hint: 'Add up all four times, then share the total equally among the 4 days.',
      solution: ['Total = 35 + 50 + 40 + 55 = 180 minutes', 'Average = 180 ÷ 4 = <b>45 minutes</b>', 'Check by levelling: 50 and 55 are 5 and 10 above 45 (15 altogether). 35 and 40 are 10 and 5 below 45 (15 altogether). Above = below ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Domingos took 5 spelling tests this term. His <b>average</b> mark was <b>16</b>. His marks for the first four tests were 15, 18, 13 and 17. What did he score in the 5th test?',
      template: 'Total of all 5 tests = {0} marks<br>5th test = {1} marks', blanks: [{ answer: 80 }, { answer: 17 }],
      hint: 'If the average of 5 tests is 16, the total of all 5 marks is 16 × 5.',
      solution: ['Total of 5 tests = 16 × 5 = 80 marks', 'First four tests: 15 + 18 + 13 + 17 = 63 marks', '5th test = 80 − 63 = <b>17</b> marks'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Avó Agostinha has three baskets of katupa (rice cooked in palm-leaf parcels): <b>11</b> in Basket A, <b>5</b> in Basket B and <b>8</b> in Basket C. She wants every basket to have the same number of katupa. She only moves katupa from Basket A to Basket B.',
      art: cols([11, 5, 8], { names: ['Basket A', 'Basket B', 'Basket C'], unit: 12, w: 46, gap: 32, colors: ['#a9cf6a', '#a9cf6a', '#a9cf6a'], label: 'Columns of katupa: Basket A 11, Basket B 5, Basket C 8', max: 270 }),
      template: 'Each basket will have {0} katupa.<br>She moves {1} katupa from Basket A to Basket B.', blanks: [{ answer: 8 }, { answer: 3 }],
      hint: 'Find the total number of katupa, then share it equally among the 3 baskets.',
      solution: ['Total = 11 + 5 + 8 = 24 katupa', 'Each basket: 24 ÷ 3 = <b>8</b> katupa. This is the average.', 'Basket A has 11 − 8 = 3 too many. Basket B has 8 − 5 = 3 too few. Basket C already has 8.', 'She moves <b>3</b> katupa from Basket A to Basket B.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Four players in a youth volleyball team in Suai have an average height of <b>150 cm</b>. When Edio joins the team, the average height of the 5 players becomes <b>152 cm</b>. How tall is Edio?',
      template: 'Edio is {0} cm tall.', blanks: [{ answer: 160 }],
      hint: 'Find the total height of the team before and after Edio joins.',
      solution: ['Before: 150 × 4 = 600 cm', 'After: 152 × 5 = 760 cm', 'Edio: 760 − 600 = <b>160 cm</b>', 'Levelling check: Edio reaches the new average of 152 cm <b>and</b> has enough extra to lift the other 4 players by 2 cm each: 152 + 4 × 2 = 160 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Manuela did 5 science tests this term. Her average mark was <b>40</b>. Her teacher leaves out her <b>lowest</b> mark, and the average of the other 4 tests becomes <b>42</b>. What was Manuela\'s lowest mark?',
      template: 'Her lowest mark was {0}.', blanks: [{ answer: 32 }],
      hint: 'Total of all 5 tests − total of the other 4 tests = the mark that was left out.',
      solution: ['Total of 5 tests = 40 × 5 = 200', 'Total of the other 4 = 42 × 4 = 168', 'Lowest mark = 200 − 168 = <b>32</b>', 'Another way: the other 4 marks are, on average, 2 above 40, so together they are 4 × 2 = 8 above 40. Above = below, so the lowest mark is 8 below 40: 40 − 8 = 32 ✓'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Two school groups take the same quiz. The <b>12</b> pupils of the garden group score an average of <b>85</b> marks. The <b>18</b> pupils of the dance group score an average of <b>75</b> marks. What is the average mark of all 30 pupils?',
      art: rects([{ name: 'Garden', sub: '12 pupils', n: 12, v: 85, vText: '85', color: '#bfe9b6' }, { name: 'Dance', sub: '18 pupils', n: 18, v: 75, vText: '75', color: '#ffe9a8' }], { floor: 60, baseH: 30, k: 4, per: 9, label: 'Rectangle model: garden group 12 wide and 85 tall, dance group 18 wide and 75 tall', max: 300 }),
      options: ['80', '79', '81', '77'], answer: 1,
      hint: 'The groups are not the same size, so the answer is not simply halfway between 85 and 75. Find the total marks of each group first.',
      solution: ['Garden group total: 85 × 12 = 1020', 'Dance group total: 75 × 18 = 1350', 'Average = (1020 + 1350) ÷ 30 = 2370 ÷ 30 = <b>79</b>', '80 is halfway between 85 and 75. But there are more pupils in the dance group, so the average is pulled closer to 75.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A Grade 4 class in Aileu has a reading corner. This year the <b>18 girls</b> read an average of <b>14</b> books each. The boys read an average of <b>9</b> books each. The average for the whole class was <b>12</b> books. How many boys are in the class?',
      art: rects([{ name: 'Girls', sub: '18 pupils', n: 18, v: 14, vText: '14 books', color: '#ffd8c4' }, { name: 'Boys', sub: '? pupils', n: 12, v: 9, vText: '9 books', color: '#d9ecff' }], { avg: 12, avgText: 'class 12', k: 9, per: 9, label: 'Rectangle model: girls 14 tall, boys 9 tall, class average line at 12', max: 400 }),
      template: 'There are {0} boys.', blanks: [{ answer: 12 }],
      hint: 'The girls\' extra above the line at 12 must fill the boys\' gap below the line.',
      solution: ['Each girl read, on average, 14 − 12 = 2 books above the class average. Extra on top: 18 × 2 = 36 books.', 'Each boy read, on average, 12 − 9 = 3 books below the class average. The gap must also be 36 books.', 'Number of boys = 36 ÷ 3 = <b>12</b>', 'Check: (18 × 14 + 12 × 9) ÷ 30 = (252 + 108) ÷ 30 = 360 ÷ 30 = 12 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A swimming club trains at the pool in Baucau. The boys swam an average of <b>32</b> laps and the girls swam an average of <b>26</b> laps. The average for everyone was <b>28</b> laps. There are <b>6 more girls than boys</b>. How many boys and how many girls are there?',
      template: 'Boys: {0} &nbsp;&nbsp; Girls: {1}', blanks: [{ answer: 6 }, { answer: 12 }],
      hint: 'Each boy is, on average, 4 laps above 28 and each girl is 2 laps below 28. Extra on top = gap below. What does that tell you about the number of girls compared with the number of boys?',
      solution: ['Each boy: 32 − 28 = 4 laps above. Each girl: 28 − 26 = 2 laps below.', 'Above = below: number of boys × 4 = number of girls × 2. So there are <b>2 times</b> as many girls as boys.', 'Boys = 1 unit, girls = 2 units. The difference is 1 unit = 6.', 'Boys = <b>6</b>, girls = 2 × 6 = <b>12</b>.', 'Check: (6 × 32 + 12 × 26) ÷ 18 = (192 + 312) ÷ 18 = 504 ÷ 18 = 28 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '<b>24</b> pupils from schools in Lospalos took part in a mental maths contest. The top <b>8</b> pupils had an average score that was <b>6 marks higher</b> than the average of all 24 pupils. The average score of the other 16 pupils was lower than the average of all 24 pupils. By how many marks was it lower?',
      template: '{0} marks lower', blanks: [{ answer: 3 }],
      hint: 'You don\'t need the actual scores! Draw the average line for all 24 pupils. The top 8 pupils\' extra above the line must fill the gap of the other 16 pupils.',
      solution: ['Extra above the line: 8 pupils × 6 marks = 48 marks.', 'Above = below, so these 48 marks fill the gap below the line for the other 16 pupils.', 'Each of them is, on average, 48 ÷ 16 = <b>3</b> marks below.', 'Check with a made-up average of 50: top 8 average 56, other 16 average 47. (8 × 56 + 16 × 47) ÷ 24 = (448 + 752) ÷ 24 = 1200 ÷ 24 = 50 ✓'] },
  ],
  adult: 'Curriculum link: data and calculation; builds the logical reasoning and problem-solving the national curriculum asks for. Your child needs adding, and multiplying and dividing by small numbers first. <b>Extra challenge:</b> questions on combining two groups (6 to 9) go beyond what most Grade 4 classes do. The key picture is "levelling out": the part above the average exactly fills the gaps below it. For two groups, draw each as a rectangle, a kind of bar model: width = number of people, height = average. Common mistakes: taking the halfway value of two averages when the groups are different sizes (80 instead of 79 in question 6), and forgetting to multiply the average by the number of items before adding or subtracting. Tip: let your child level out piles of stones or beans by hand before using the rule.',
};

/* ===================== Topic 17: Excess and Shortage ===================== */
const t17art = () => {
  let g = '';
  for (let i = 0; i < 4; i++) g += pencilCup(80 + i * 54, 74, 4);
  for (let i = 0; i < 4; i++) g += pencilCup(80 + i * 54, 172, i === 3 ? 4 : 5, i === 3 ? 1 : 0);
  const loose = [SKY, CORAL, LEAF].map((c, i) => `<g transform="translate(${306 + i * 9} ${112}) rotate(${-74 + i * 6})">${pencil(-3, 18, 36, c)}</g>`).join('');
  return svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#fff6e4"/>
    <text x="18" y="96" ${HEAD} font-size="17" fill="${INK}">4 each</text><text x="18" y="194" ${HEAD} font-size="17" fill="${INK}">5 each</text>
    <path d="M14 128 h332" stroke="#ecd9b4" stroke-width="3" stroke-dasharray="8 8"/>
    ${g}${loose}
    <rect x="290" y="70" width="62" height="24" rx="12" fill="#d9f5e3" stroke="${LEAF}" stroke-width="2.5"/><text x="321" y="87" text-anchor="middle" ${BODY} font-size="13" fill="#23794a">3 left</text>
    <rect x="290" y="176" width="62" height="24" rx="12" fill="#fff" stroke="${CORAL}" stroke-width="2.5" stroke-dasharray="5 3"/><text x="321" y="193" text-anchor="middle" ${BODY} font-size="13" fill="#d6453a">1 short</text>
    <text x="180" y="24" text-anchor="middle" ${HEAD} font-size="17" fill="${INK}">Same pencils, two ways to share</text>`, 'Pencils shared into 4 cups: with 4 in each cup, 3 pencils are left over; with 5 in each cup, 1 pencil is missing');
};

const ruleTable = () => `<table class="tbl"><thead><tr><th>What happens</th><th>Number of people</th></tr></thead><tbody>
  <tr><td>left over once, short once</td><td>(left over + short) ÷ difference in share</td></tr>
  <tr><td>left over both times</td><td>(bigger − smaller left over) ÷ difference</td></tr>
  <tr><td>short both times</td><td>(bigger − smaller shortage) ÷ difference</td></tr></tbody></table>`;

const t17 = {
  id: 't17',
  title: 'Excess and Shortage',
  intro: 'Share things one way and some are left over. Share another way and there aren\'t enough! From just these two clues, a model lets you find how many people <i>and</i> how many things there are.',
  skills: ['Sharing', 'Bar models', 'Checking both plans'],
  art: t17art,
  explore: {
    setup: 'Zélia\'s cousin has had her First Communion, and the family is having a party. Zélia brings a basket of banana fritters to share among the children. "If each child gets <b>3</b> fritters, there are <b>10</b> left over. If each child gets <b>5</b> fritters, I am <b>6</b> fritters short!"',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff3dc"/>
      <path d="M0 14 Q85 48 170 14 T340 14" fill="none" stroke="${INK}" stroke-width="2"/>
      ${[[22, 22], [52, 31], [86, 33], [120, 28], [150, 20]].map(([x, y], i) => `<path d="M${x - 9} ${y} h18 l-9 17z" fill="${[CORAL, SUN, TEAL][i % 3]}" ${S} stroke-width="2"/>`).join('')}
      ${[[192, 8], [222, 1], [288, -2], [318, 6]].map(([x, y], i) => `<path d="M${x - 9} ${y} h18 l-9 17z" fill="${[TEAL, SUN, CORAL][i % 3]}" ${S} stroke-width="2"/>`).join('')}
      <path d="M8 300 V150 q-4 -60 26 -86 M332 300 V150 q4 -60 -26 -86" fill="none" stroke="#3f8f3a" stroke-width="7" stroke-linecap="round"/>
      ${[90, 120, 150, 180, 210].map(y => `<path d="M9 ${y} q16 -4 22 -16 M331 ${y} q-16 -4 -22 -16" fill="none" stroke="#5ab14a" stroke-width="5" stroke-linecap="round"/>`).join('')}
      ${kid('chloe', { x: 84, y: 118, s: .86, pose: 'wave' })}
      ${kid(COUSIN1, { x: 226, y: 132, s: .74, pose: 'cheer' })}${kid(COUSIN2, { x: 284, y: 138, s: .68, mood: 'think', pose: 'think', flip: true })}
      ${A.table(20, 232, 300)}${A.tais(30, 234, 280, 11)}
      ${fritterBasket(158, 232)}
      <ellipse cx="256" cy="229" rx="40" ry="7" fill="#fff" ${S} stroke-width="2.5"/>${[[236, 219], [258, 220], [276, 218]].map(([x, y]) => `<path d="M${x - 11} ${y} q-2 -15 12 -15 q14 1 10 14 q-10 11 -22 1z" fill="#a5cf4c" ${S} stroke-width="2"/>`).join('')}`, 'Zélia and two younger cousins at a party table with a basket of banana fritters and a plate of mangoes'),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Oops, I didn\'t count the children <i>or</i> the fritters. Can we still work out both numbers from my two clues?' },
      { who: 'leo', mood: 'teach', text: 'Yes! Draw one box for each child. We don\'t know how many boxes yet, so put "…" in the middle. Then show what happens at the end of each plan.',
        art: () => shareRows([{ name: '3 each', each: 3, left: 10 }, { name: '5 each', each: 5, short: 6 }], { label: 'Sharing model: 3 each leaves 10 over; 5 each is 6 short', max: 430 }) },
      { who: 'arjun', text: 'Going from 3 each to 5 each, every child gets <b>2 more</b> fritters. Where do they come from? First the 10 left-over fritters get used up, and then we still need 6 more. So the extra 2 per child adds up to 10 + 6 = <b>16</b> fritters.' },
      { who: 'leo', mood: 'teach', text: '2 more fritters for each child makes 16 fritters, so there are 16 ÷ 2 = <b>8</b> children. Here is the whole bar model. The purple bits are the extra 2 fritters for each child:',
        art: () => planBars(8, 3, 5, 10, 6, { names: ['3 each', '5 each'], extraText: '= 2 more for each child', label: 'Bar model: 8 children with 3 fritters each and 10 left over, compared with 5 fritters each and 6 short', max: 460 }) },
      { who: 'aisyah', text: 'Number of fritters = 3 × 8 + 10 = <b>34</b>. Check with the other plan: 5 × 8 − 6 = 34 ✓. Both plans must give the <b>same</b> total.' },
      { who: 'weiming', mood: 'think', text: 'What if there are fritters left over <b>both</b> times? With 3 each, 10 are left. With 4 each, 2 are left.' },
      { who: 'leo', mood: 'teach', text: 'Then giving 1 more each used up 10 − 2 = 8 fritters, so there are 8 ÷ 1 = 8 children. (Check: 4 × 8 + 2 = 34 ✓) When both plans are on the same side, <b>subtract</b>. When one has extra and the other is short, <b>add</b>.', art: ruleTable },
    ],
  },
  keys: [
    { title: 'Excess and shortage', text: 'Left over = <b>excess</b>. Not enough = <b>shortage</b>. "Exactly enough" means 0 left over.' },
    { title: 'One left over, one short', text: 'Number of people = (left over + shortage) ÷ difference in each share.' },
    { title: 'Both left over, or both short', text: 'Subtract: (bigger − smaller) ÷ difference in each share.' },
    { title: 'Always check', text: 'Work out the total with <b>both</b> plans: share × people + left over = share × people − shortage. The two totals must match!' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mestre Abílio gives out colour pencils to his art group. If each pupil gets <b>4</b> pencils, <b>9</b> pencils are left over. If each pupil gets <b>6</b> pencils, he is <b>5</b> pencils short. Fill in the blanks.',
      art: shareRows([{ name: '4 each', each: 4, left: 9 }, { name: '6 each', each: 6, short: 5 }], { label: 'Sharing model: 4 each leaves 9 over; 6 each is 5 short', max: 420 }),
      template: 'Number of pupils = (9 + 5) ÷ (6 − 4) = {0}<br>Number of pencils = 4 × {1} + 9 = {2}', blanks: [{ answer: 7 }, { answer: 7 }, { answer: 37 }],
      hint: 'In the second plan every pupil gets 2 more pencils. Those extra pencils use up the 9 left over and still need 5 more.',
      solution: ['From 4 each to 6 each, every pupil needs 6 − 4 = 2 more pencils.', 'Those extra pencils are the 9 left over plus the 5 he doesn\'t have: 9 + 5 = 14 pencils.', 'Pupils = 14 ÷ 2 = <b>7</b>', 'Pencils = 4 × 7 + 9 = <b>37</b>. Check: 6 × 7 − 5 = 37 ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Neighbours in Maubisse plant young trees on a hillside to hold the soil. If each person plants <b>6</b> trees, <b>20</b> trees are left. If each person plants <b>8</b> trees, <b>4</b> trees are left. How many people and how many young trees are there?',
      art: shareRows([{ name: '6 each', each: 6, left: 20 }, { name: '8 each', each: 8, left: 4 }], { label: 'Sharing model: 6 each leaves 20; 8 each leaves 4', max: 420 }),
      template: 'People: {0}<br>Young trees: {1}', blanks: [{ answer: 8 }, { answer: 68 }],
      hint: 'Trees are left over both times. When each person plants 2 more, the number of trees left over shrinks from 20 to 4.',
      solution: ['From 6 each to 8 each, every person plants 2 more.', 'The trees left over drop from 20 to 4, so the extra planting used 20 − 4 = 16 trees.', 'People = 16 ÷ 2 = <b>8</b>', 'Trees = 6 × 8 + 20 = <b>68</b>. Check: 8 × 8 + 4 = 68 ✓'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The whole village is cleaning the water channel together, and Tia Lurdes packs bread rolls into bags for the workers. If she puts <b>8</b> rolls in each bag, she is <b>18</b> rolls short. If she puts <b>6</b> in each bag, she is still <b>4</b> short. How many bags and how many bread rolls does she have?',
      art: shareRows([{ name: '8 each', each: 8, short: 18 }, { name: '6 each', each: 6, short: 4 }], { label: 'Sharing model: 8 per bag is 18 short; 6 per bag is 4 short', max: 420 }),
      template: 'Bags: {0}<br>Bread rolls: {1}', blanks: [{ answer: 7 }, { answer: 38 }],
      hint: 'She is short both times. Putting 2 fewer rolls in each bag makes the shortage drop from 18 to 4.',
      solution: ['From 8 per bag to 6 per bag, each bag needs 2 fewer.', 'The shortage drops by 18 − 4 = 14 rolls.', 'Bags = 14 ÷ 2 = <b>7</b>', 'Bread rolls = 8 × 7 − 18 = <b>38</b>. Check: 6 × 7 − 4 = 38 ✓'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Joanico shares his marbles among his friends. If each friend gets <b>7</b> marbles, <b>11</b> are left over. If each friend gets <b>9</b> marbles, he needs <b>5</b> more marbles. Which calculation gives the number of friends?',
      options: ['(11 + 5) ÷ (9 − 7)', '(11 − 5) ÷ (9 − 7)', '(11 + 5) ÷ (9 + 7)', '(9 − 7) ÷ (11 + 5)'], answer: 0,
      hint: 'One plan has marbles left over and the other plan is short. Do you add or subtract 11 and 5?',
      solution: ['One plan has extra and the other is short, so <b>add</b>: 11 + 5 = 16 marbles.', 'Each friend gets 9 − 7 = 2 more marbles in the second plan.', 'Friends = <b>(11 + 5) ÷ (9 − 7)</b> = 16 ÷ 2 = 8.', 'Check: 7 × 8 + 11 = 67 and 9 × 8 − 5 = 67 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tiu Mariano sets out chairs in rows for a village meeting in Viqueque. If he puts <b>10</b> chairs in each row, <b>24</b> chairs are left over. If he puts <b>13</b> chairs in each row, the chairs are <b>exactly enough</b>. How many rows are there, and how many chairs?',
      template: 'Rows: {0}<br>Chairs: {1}', blanks: [{ answer: 8 }, { answer: 104 }],
      hint: '"Exactly enough" means 0 left over. When each row gets 3 more chairs, all 24 extra chairs are used up.',
      solution: ['"Exactly enough" means 0 chairs left over.', 'From 10 to 13 chairs per row, each row takes 3 more chairs. The left-over chairs go from 24 to 0, so 24 chairs are used.', 'Rows = 24 ÷ 3 = <b>8</b>', 'Chairs = 13 × 8 = <b>104</b>. Check: 10 × 8 + 24 = 104 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Joaninha plans to fold paper stars to decorate the school for Christmas, finishing on a certain day. If she folds <b>20</b> stars a day, she will need <b>2 more days</b> than she planned. If she folds <b>30</b> stars a day, she will finish <b>2 days early</b>. How many days did she plan, and how many stars will she fold?',
      template: 'Planned days: {0}<br>Stars: {1}', blanks: [{ answer: 10 }, { answer: 240 }],
      hint: 'Look at the planned last day. At 20 a day, how many stars are still not done (2 more days of 20)? At 30 a day, how many more could she have folded (2 more days of 30)?',
      solution: ['At 20 a day, when the planned days are over she is still 2 × 20 = 40 stars short.', 'At 30 a day she finishes 2 days early, so in the planned days she could fold 2 × 30 = 60 stars <b>more</b> than needed.', 'One plan is short and one has extra: (40 + 60) ÷ (30 − 20) = 100 ÷ 10 = <b>10</b> planned days.', 'Stars = 20 × 10 + 40 = <b>240</b>.', 'Check: 240 ÷ 20 = 12 days (2 more than 10) and 240 ÷ 30 = 8 days (2 fewer than 10) ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'In a craft lesson, Mestra Filomena hands out beads for making bracelets. If every pupil gets <b>5</b> beads, <b>28</b> are left over. If <b>4</b> of the pupils get <b>6</b> beads each and all the other pupils get <b>9</b> each, the beads are used up exactly. How many pupils and how many beads are there?',
      template: 'Pupils: {0}<br>Beads: {1}', blanks: [{ answer: 10 }, { answer: 78 }],
      hint: 'Make the second plan "fair" first: if those 4 pupils also got 9 beads each, how many beads short would Mestra Filomena be?',
      solution: ['Pretend every pupil gets 9. The 4 pupils would each need 9 − 6 = 3 more, so she would be 4 × 3 = 12 beads short.', 'Now: 5 each → 28 left over; 9 each → 12 short.', 'Pupils = (28 + 12) ÷ (9 − 5) = 40 ÷ 4 = <b>10</b>', 'Beads = 5 × 10 + 28 = <b>78</b>.', 'Check: 4 × 6 + 6 × 9 = 24 + 54 = 78 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mestra Delfina buys pencils and erasers from a kiosk in Taibesi for the drawing group. She has <b>3 times</b> as many pencils as erasers. She gives each member <b>4 pencils</b> and <b>1 eraser</b>. Then <b>14 pencils</b> and <b>10 erasers</b> are left. How many members are there, and how many pencils did she buy?',
      template: 'Members: {0}<br>Pencils: {1}', blanks: [{ answer: 16 }, { answer: 78 }],
      hint: 'Imagine there were 3 times as many erasers. Then there would be exactly as many erasers as pencils. Each member would get 3 erasers, and how many would be left?',
      solution: ['Imagine 3 times as many erasers. Then there are as many erasers as pencils. Each member would get 3 × 1 = 3, and 3 × 10 = 30 would be left.', 'So the same number of things can be shared in two ways: 3 each → 30 left over; 4 each → 14 left over.', 'Members = (30 − 14) ÷ (4 − 3) = <b>16</b>', 'Pencils = 4 × 16 + 14 = <b>78</b>.', 'Check: erasers = 16 + 10 = 26, and 3 × 26 = 78 ✓'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Pupils go on a camping trip to the beach in Lautém and share tents. If <b>6</b> pupils sleep in each tent, <b>4</b> pupils have no tent. If <b>8</b> pupils sleep in each tent, <b>2 tents are left empty</b> and every other tent is full. How many tents and how many pupils are there?',
      options: ['10 tents, 64 pupils', '3 tents, 22 pupils', '8 tents, 64 pupils', '6 tents, 40 pupils'], answer: 0,
      hint: '2 empty tents does <b>not</b> mean "2 short". How many more pupils would be needed to fill those 2 tents?',
      solution: ['6 per tent: 4 pupils are left over (excess 4).', '8 per tent: the 2 empty tents would need 2 × 8 = 16 more pupils (shortage 16).', 'Tents = (4 + 16) ÷ (8 − 6) = 20 ÷ 2 = <b>10</b>', 'Pupils = 6 × 10 + 4 = <b>64</b>. Check: 64 ÷ 8 = 8 full tents, so 10 − 8 = 2 tents are empty ✓', '"8 tents" counts only the tents in use. "3 tents" wrongly treats the 2 empty tents as 2 pupils short.'] },
  ],
  adult: 'Curriculum link: number and calculation; builds the logical reasoning and problem-solving the national curriculum asks for. <b>Extra challenge:</b> these are contest-style problems that go beyond what most Grade 4 classes do. Your child needs only multiplication and division first, plus careful reasoning with a bar model. The key idea: the change in each share × the number of people = the change in what is left over or short. Common mistakes: adding when both plans have leftovers (or both are short), forgetting that "exactly enough" means 0, and treating "2 empty tents" as "2 short" when it really means 2 × 8 = 16 places. Questions 7 and 8 first turn an awkward plan into a "fair" one, a step that links to the supposition method in Unit 8. Tip: always find the total from <b>both</b> plans to check, and act a problem out by sharing maize grains or beans onto plates.',
};

export default { t16, t17 };
