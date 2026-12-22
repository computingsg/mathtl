// Unit 7 · Work Backwards — original content, Timor-Leste context.
import * as A from '../art.js';
const { svg, kid, leo } = A;
const INK = A.ink, S = A.stroke;
const F = 'font-family="Lexend, sans-serif" font-weight="800"';
const FB = 'font-family="Lilita One, sans-serif" font-weight="800"';
const tx = (x, y, t, { size = 14, fill = INK, anchor = 'middle', b = false } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" ${b ? FB : F} font-size="${size}" fill="${fill}">${t}</text>`;
const r1 = v => Math.round(v * 10) / 10;
let uid = 0;
const nid = p => `u7${p}${++uid}`;

const TEAL = '#0b8f8c', TEAL_D = '#0f7a73', TEAL_L = '#dff6f3';
const CORAL = '#f0523d', CORAL_D = '#d6453a', CORAL_L = '#ffe4e0';

// rounded panel with clipped contents
function panel(W, H, inner, bg = '#f3faff') {
  const c = nid('pc');
  return `<defs><clipPath id="${c}"><rect width="${W}" height="${H}" rx="16"/></clipPath></defs><g clip-path="url(#${c})"><rect width="${W}" height="${H}" fill="${bg}"/>${inner}</g>`;
}
// straight horizontal arrow, head at x2
function arrowH(x1, x2, y, c, w = 5) {
  const d = Math.sign(x2 - x1) || 1, hl = 11, hw = w / 2 + 5, xe = r1(x2 - d * hl);
  return `<path d="M${r1(x1)} ${y} H${xe}" stroke="${INK}" stroke-width="${w + 4}" stroke-linecap="round"/><path d="M${r1(x1)} ${y} H${xe}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${xe} ${y - hw} L${r1(x2)} ${y} L${xe} ${y + hw}Z" fill="${c}" ${S} stroke-width="2.2"/>`;
}
// a pill-shaped label centred at (x, y)
function pill(x, y, text, { fill = '#fff', color = INK, size = 14, stroke = INK } = {}) {
  const w = r1(text.replace(/<[^>]+>/g, '').length * size * .56 + 16), h = size + 10;
  return `<rect x="${r1(x - w / 2)}" y="${r1(y - h / 2)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` + tx(x, r1(y + size * .36), text, { size, fill: color });
}

/* ---------- flowchart of operations ----------
   One row of value boxes joined by arrows with an operation bubble above each arrow.
   back = true: arrows point left (undoing). */
const BW = 62, AW = 68;
function flowRow(x0, y, nodes, ops, { back = false, hi = [] } = {}) {
  const col = back ? CORAL : TEAL, colD = back ? CORAL_D : TEAL_D, colL = back ? CORAL_L : TEAL_L;
  let g = '';
  nodes.forEach((v, i) => {
    const bx = x0 + i * (BW + AW), q = v === '?';
    g += `<rect x="${bx}" y="${y}" width="${BW}" height="42" rx="10" fill="${hi.includes(i) ? '#fff4d1' : q ? '#fff0ee' : '#fff'}" ${S}/>` +
      tx(bx + BW / 2, y + 29, v === '' ? '…' : v, { size: v.length > 4 ? 17 : 20, b: true, fill: q ? CORAL_D : v === '' ? '#9aa6bd' : INK });
  });
  ops.forEach((o, i) => {
    const xa = x0 + i * (BW + AW) + BW + 5, xb = xa + AW - 10;
    g += back ? arrowH(xb, xa, y + 21, col) : arrowH(xa, xb, y + 21, col);
    g += pill(r1((xa + xb) / 2), y - 14, o, { fill: colL, color: colD, stroke: col });
  });
  return g;
}
const rowW = n => n * BW + (n - 1) * AW;
// forward row, plus an optional backward row under it
function flowDiag({ fwd, back, caps = ['Forwards: what happened', 'Backwards: undo each step'], label = 'Flowchart of the steps' }) {
  const n = fwd.nodes.length, W = rowW(n) + 16, x0 = 8;
  let g = tx(x0, 18, caps[0], { anchor: 'start', size: 14, fill: TEAL_D, b: true }) + flowRow(x0, 52, fwd.nodes, fwd.ops, { hi: fwd.hi });
  let H = 104;
  if (back) {
    g += tx(x0, 124, caps[1], { anchor: 'start', size: 14, fill: CORAL_D, b: true }) + flowRow(x0, 158, back.nodes, back.ops, { back: true, hi: back.hi });
    H = 210;
  }
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#f7fbff'), label, `style="max-width:${Math.round(W * 1.2)}px"`);
}
// two forward rows (e.g. Monday then Tuesday)
function flowTwoRows(r1n, r2n, caps, label) {
  const W = rowW(3) + 16, x0 = 8;
  const g = tx(x0, 18, caps[0], { anchor: 'start', size: 14, fill: TEAL_D, b: true }) + flowRow(x0, 52, r1n.nodes, r1n.ops) +
    tx(x0, 124, caps[1], { anchor: 'start', size: 14, fill: TEAL_D, b: true }) + flowRow(x0, 158, r2n.nodes, r2n.ops);
  return svg(`0 0 ${W} 210`, panel(W, 210, g, '#f7fbff'), label, `style="max-width:${Math.round(W * 1.2)}px"`);
}

/* ---------- transfer pictures ---------- */
// a person: a cast kid (key) or a coloured circle with an initial
function person(x, y, { key, name, color = '#b54ac4', above = false }) {
  if (key) return kid(key, { x, y: y - 6, s: .42 }) + tx(x, above ? y - 32 : y + 60, name, { size: 15, b: true });
  return `<circle cx="${x}" cy="${y}" r="25" fill="${color}" ${S}/>` + tx(x, y + 8, name[0], { size: 22, fill: '#fff', b: true }) + tx(x, above ? y - 34 : y + 46, name, { size: 15, b: true });
}
// curved arrow from P to Q; bend > 0 bows to the left of the direction of travel
function curveArrow(P, Q, bend, { col = CORAL, label = '', r = 34, lsize = 13, lout = 0 } = {}) {
  const mx = (P.x + Q.x) / 2, my = (P.y + Q.y) / 2, dx = Q.x - P.x, dy = Q.y - P.y, L = Math.hypot(dx, dy);
  const nx = dy / L, ny = -dx / L; // left of travel (screen coordinates)
  const C = { x: mx + nx * bend, y: my + ny * bend };
  const unit = (a, b) => { const l = Math.hypot(b.x - a.x, b.y - a.y); return { x: (b.x - a.x) / l, y: (b.y - a.y) / l }; };
  const u1 = unit(P, C), u2 = unit(Q, C);
  const s = { x: P.x + u1.x * r, y: P.y + u1.y * r }, e = { x: Q.x + u2.x * (r + 2), y: Q.y + u2.y * (r + 2) };
  const ue = unit(C, e), base = { x: e.x - ue.x * 13, y: e.y - ue.y * 13 };
  const d = `M${r1(s.x)} ${r1(s.y)} Q${r1(C.x)} ${r1(C.y)} ${r1(base.x)} ${r1(base.y)}`;
  const head = `M${r1(e.x)} ${r1(e.y)} L${r1(base.x - ue.y * 7)} ${r1(base.y + ue.x * 7)} L${r1(base.x + ue.y * 7)} ${r1(base.y - ue.x * 7)}Z`;
  const sg = Math.sign(bend) || 1, lx = .25 * s.x + .5 * C.x + .25 * e.x + nx * sg * lout, ly = .25 * s.y + .5 * C.y + .25 * e.y + ny * sg * lout;
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round"/><path d="${head}" fill="${col}" ${S} stroke-width="2"/>` +
    (label ? pill(r1(lx), r1(ly), label, { size: lsize, fill: '#fff', color: col === CORAL ? CORAL_D : col === TEAL ? TEAL_D : '#8f2f9e', stroke: col }) : '');
}

/* ---------- reverse table (HTML) ----------
   rows: {label, cells:[...]} for amounts (null = not known yet), or {step:'text'} for what happened in between */
function revTable(names, rows, { hi = -1 } = {}) {
  const td = 'style="padding:4px 7px;line-height:1.2"';
  const body = rows.map((r, i) => r.step
    ? `<tr><td colspan="${names.length + 1}" style="padding:2px 8px;text-align:left;font-size:13px;color:#5a5266;background:#fafcff">↓ ${r.step}</td></tr>`
    : `<tr><th ${td}>${r.label}</th>${r.cells.map(c => `<td ${td} class="${i === hi ? 'hl' : ''}">${c == null ? '<span style="color:#9aa6bd">?</span>' : c}</td>`).join('')}</tr>`).join('');
  return `<table class="tbl" style="font-size:15px"><thead><tr><th ${td}></th>${names.map(n => `<th ${td}>${n}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`;
}
const cv = (v, how) => `<b>${v}</b>${how ? `<br><small style="white-space:nowrap">${how}</small>` : ''}`;

/* ---------- props ---------- */
function purse(x, y, s = 1, color = CORAL) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -8 q0 -14 14 -14 h32 q14 0 14 14 v26 q0 10 -10 10 h-40 q-10 0 -10 -10z" fill="${color}" ${S}/>
    <path d="M-30 -2 h60" stroke="#fff" stroke-width="2.5" opacity=".6"/><circle cx="-5" cy="-23" r="4" fill="#ffb81c" ${S} stroke-width="2"/><circle cx="5" cy="-23" r="4" fill="#ffb81c" ${S} stroke-width="2"/></g>`;
}
// a folded dollar note
function note(x, y, t, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-17" y="-9" width="34" height="18" rx="3" fill="#cfe8c4" ${S} stroke-width="2.2"/><circle r="6.5" fill="#fff"/>${tx(0, 4, t, { size: 10, fill: '#2c7a3e', b: true })}</g>`;
}
// a palm-leaf market basket with greens, maize and a red pepper
function basket(x, y) {
  return `<g transform="translate(${x} ${y})">
    <path d="M-20 -14 q-4 -22 8 -28 M-6 -14 q2 -26 12 -26 M8 -14 q8 -20 18 -18" fill="none" stroke="#2c9654" stroke-width="5" stroke-linecap="round"/>
    <path d="M-12 -40 q-10 -4 -6 -10 q8 2 6 10z M6 -40 q-2 -10 6 -10 q4 6 -6 10z" fill="#5ab14a" ${S} stroke-width="2"/>
    <path d="M14 -18 q12 -14 18 -8" fill="none" stroke="#d7263d" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="-14" cy="-16" rx="9" ry="6" fill="#ffb81c" ${S} stroke-width="2"/>
    <path d="M-30 -14 h60 l-8 30 h-44z" fill="#e0a060" ${S}/><path d="M-26 -2 h52 M-24 8 h48" stroke="${INK}" stroke-width="2" opacity=".5"/>
    <path d="M-22 -14 q22 -34 44 0" fill="none" ${S}/></g>`;
}
function hen(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 18 v14 M8 18 v14" stroke="#e08a1e" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M-18 -2 q-16 -16 -10 -30 q8 10 18 16z" fill="#a4552a" ${S}/><ellipse cx="0" cy="4" rx="24" ry="18" fill="#c9702b" ${S}/>
    <path d="M-12 0 q10 16 22 2" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M12 -26 q2 -10 7 -4 q3 -9 7 -2 q6 -5 5 5z" fill="#d7263d" ${S} stroke-width="2"/><circle cx="20" cy="-16" r="11" fill="#c9702b" ${S}/>
    <path d="M30 -19 l10 3 l-10 4z" fill="#ffb81c" ${S} stroke-width="2"/><circle cx="23" cy="-18" r="2.4" fill="${INK}"/></g>`;
}
function marbles(x, y, n) {
  const c = ['#3fa7d6', '#f0523d', '#5ab14a', '#ffb81c', '#b54ac4'];
  return Array.from({ length: n }, (_, i) => `<circle cx="${x + (i % 4) * 14 - 21 + (i > 3 ? 7 : 0)}" cy="${y + (i > 3 ? 11 : 0)}" r="6" fill="${c[i % 5]}" ${S} stroke-width="2"/><circle cx="${x + (i % 4) * 14 - 23 + (i > 3 ? 7 : 0)}" cy="${y - 2 + (i > 3 ? 11 : 0)}" r="1.6" fill="#fff"/>`).join('');
}
// a plastic water can (jerrycan), filled to `level`
function jerrycan(x, y, label, level = .6) {
  const c = nid('jc'), d = 'M-32 -24 q0 -10 10 -12 l14 -14 h28 q12 0 12 12 v66 q0 10 -10 10 h-44 q-10 0 -10 -10z';
  return `<g transform="translate(${x} ${y})"><defs><clipPath id="${c}"><path d="${d}"/></clipPath></defs>
    <path d="${d}" fill="#fff"/><rect x="-34" y="${r1(38 - 84 * level)}" width="68" height="${r1(84 * level + 4)}" fill="#8fd0ee" clip-path="url(#${c})"/>
    <path d="${d}" fill="none" ${S}/><path d="M0 -40 h16 q6 0 6 6 v4 h-22z" fill="#fff" ${S} stroke-width="2.4"/><rect x="-30" y="-48" width="16" height="11" rx="3" fill="${CORAL}" ${S} stroke-width="2.4"/>
    ${tx(0, 14, label, { size: 24, b: true })}</g>`;
}
// a fish pond with a mud bank
function pond(x, y, label, fish = 3) {
  let f = '';
  for (let i = 0; i < fish; i++) {
    const fx = r1(-24 + i * 48 / Math.max(1, fish - 1)), fy = -4 + (i % 2) * 14;
    f += `<g transform="translate(${fx} ${fy})"><path d="M-8 0 q8 -8 16 0 q-8 8 -16 0z" fill="#eef3f6" stroke="${INK}" stroke-width="1.6"/><path d="M8 0 l7 -5 v10z" fill="#c4d2da" stroke="${INK}" stroke-width="1.6"/></g>`;
  }
  return `<g transform="translate(${x} ${y})"><ellipse rx="54" ry="34" fill="#b98a55" ${S}/><ellipse cy="2" rx="45" ry="26" fill="#7cc4dd" ${S} stroke-width="2.2"/>
    <path d="M-48 -18 v-18 M-42 -20 v-12 M46 -18 v-16 M40 -22 v-14" stroke="#4c9444" stroke-width="4" stroke-linecap="round"/>${f}${tx(0, 58, label, { size: 16, b: true })}</g>`;
}

/* ---------- explore pictures ---------- */
const marbleSwap = () => {
  const W = 340, H = 192;
  const g = person(56, 92, { key: 'weiming', name: 'Nino', above: true }) + person(284, 92, { key: 'chloe', name: 'Zélia', above: true }) +
    curveArrow({ x: 100, y: 82 }, { x: 240, y: 82 }, 34, { label: '① doubles Zélia\'s', col: TEAL, r: 4, lout: 13 }) +
    curveArrow({ x: 240, y: 122 }, { x: 100, y: 122 }, 30, { label: '② doubles Nino\'s', col: '#b54ac4', r: 4, lout: 13 }) +
    tx(W / 2, 184, '40 marbles altogether · end: the same number each', { size: 13, fill: '#5a5266' });
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#fffaf0'), 'Nino gives Zélia marbles, then Zélia gives Nino marbles', 'style="max-width:400px"');
};
const swapRows = (s, m) => [
  { label: 'Start', cells: s },
  { step: '① Nino doubles Zélia\'s' },
  { label: 'Middle', cells: m },
  { step: '② Zélia doubles Nino\'s' },
  { label: 'End', cells: [cv(20, '40 ÷ 2'), cv(20, '40 ÷ 2')] },
];

/* ===================== Topic 20 ===================== */
const t20 = {
  id: 't20',
  title: 'Working Backwards with Many Quantities',
  intro: 'You know how the story <i>ends</i>, but not how it began. Rewind it! Start at the end and undo every step, one by one, until you are back at the start.',
  skills: ['Working backwards', 'Inverse operations', 'Reverse tables'],
  art: () => svg('0 0 360 220', panel(360, 220, `
    ${A.cloud(250, 4, .55)}
    ${[[12, 'start'], [134, 'at the market'], [256, 'end']].map(([x, c]) => `<rect x="${x}" y="14" width="92" height="110" rx="14" fill="#fff" ${S}/>` + tx(x + 46, 116, c, { size: 13, fill: '#5a5266' })).join('')}
    ${purse(58, 76, 1)}${tx(58, 44, '?', { size: 34, fill: CORAL_D, b: true })}
    ${basket(180, 82)}
    ${purse(284, 80, .72, '#b54ac4')}${note(326, 68, '$', -8)}${note(326, 88, '$', 6)}${tx(302, 48, '$9', { size: 24, b: true })}
    ${arrowH(108, 130, 69, TEAL, 4)}${arrowH(230, 252, 69, TEAL, 4)}
    ${pill(122, 140, 'spend half', { fill: TEAL_L, color: TEAL_D, stroke: TEAL, size: 13 })}${pill(238, 140, 'spend $5', { fill: TEAL_L, color: TEAL_D, stroke: TEAL, size: 13 })}
    <path d="M302 160 q0 36 -40 36 H98 q-40 0 -40 -36" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
    <path d="M302 160 q0 36 -40 36 H98 q-40 0 -40 -36" fill="none" stroke="${CORAL}" stroke-width="5" stroke-linecap="round"/>
    <path d="M58 146 l-9 15 h18z" fill="${CORAL}" ${S} stroke-width="2.2"/>
    ${pill(180, 196, 'undo: + $5, then × 2 = $28', { fill: '#fff', color: CORAL_D, stroke: CORAL, size: 15 })}`, '#e9f8f1'),
  'A story in three pictures: a purse with an unknown amount, a market basket bought with half the money, and 9 dollars left; a rewind arrow goes back from the end to the start'),
  explore: {
    setup: 'Saturday morning at Zélia\'s family kiosk, near Comoro market in Dili. Tomás has done the shopping for his grandmother and is counting the money that is left. Nino and Zélia are sharing out marbles on a mat.',
    art: () => svg('0 0 340 300', panel(340, 300, `
      ${A.cloud(20, 6, .6)}<path d="M0 132 q60 -40 120 -14 t130 -10 t90 6 v40 h-340z" fill="#8cc79a"/>
      ${A.palm(316, 146, .92)}
      <rect y="140" width="340" height="160" fill="#f3dfb6"/>
      <path d="M28 146 v-78 M176 146 v-78" ${S} stroke-width="6"/>
      <rect x="28" y="70" width="148" height="40" fill="#7a4f2c" ${S}/><path d="M32 92 h140" stroke="#c98b55" stroke-width="4"/>
      ${[42, 60, 78].map((x, i) => `<rect x="${x}" y="76" width="12" height="15" rx="2" fill="${['#ffb81c', '#3fa7d6', '#ffb81c'][i]}" ${S} stroke-width="1.8"/>`).join('')}
      ${[104, 120, 136, 152].map((x, i) => `<path d="M${x} 91 v-11 q0 -3 3 -3 v-4 h4 v4 q3 0 3 3 v11z" fill="${i % 2 ? '#dff1ff' : '#ffd2cc'}" ${S} stroke-width="1.6"/>`).join('')}
      <rect x="22" y="108" width="160" height="38" fill="#c98b55" ${S}/><path d="M60 110 v34 M100 110 v34 M142 110 v34" stroke="#a86f3f" stroke-width="2.4"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${16 + i * 29} 44 h29 v24 q-14 12 -29 0z" fill="${i % 2 ? '#fff' : '#0b8f8c'}" ${S} stroke-width="2.4"/>`).join('')}
      <path d="M22 44 l8 -16 h144 l10 16z" fill="#b8622b" ${S}/>
      <g transform="translate(0 0)"><rect x="196" y="52" width="66" height="28" rx="6" fill="#fff" ${S} stroke-width="2.4"/>${tx(229, 71, 'KIOSK', { size: 16, fill: CORAL_D, b: true })}<path d="M229 80 v62" ${S} stroke-width="4"/></g>
      ${kid('arjun', { x: 66, y: 158, s: .74, pose: 'think', mood: 'think' })}
      ${basket(130, 250)}${hen(36, 272, .72)}${purse(104, 278, .5)}${note(134, 282, '$', -6)}
      <path d="M176 258 h140 l18 34 h-172z" fill="#e8c98a" ${S}/><path d="M172 266 h150 M168 276 h160 M164 285 h168" stroke="#c49a4e" stroke-width="1.8"/>
      ${kid('weiming', { x: 200, y: 168, s: .68, pose: 'wave' })}
      ${kid('chloe', { x: 288, y: 168, s: .68, flip: true })}
      ${marbles(222, 268, 7)}${marbles(280, 270, 5)}`, '#dff3fb'),
      'Tomás beside a kiosk with a market basket, a hen and a purse; Nino and Zélia share out marbles on a woven mat'),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Avó gave me some money for the shopping. I spent <b>half</b> of it on a chicken, then <b>$2</b> on vegetables. Now I have <b>$4</b> left. How much did Avó give me? I forgot to count it!',
        art: () => flowDiag({ fwd: { nodes: ['?', '', '$4'], ops: ['spend half', '− $2'] }, caps: ['What happened to Avó\'s money'], label: 'Start unknown, spend half, then take away 2 dollars, leaves 4 dollars' }) },
      { who: 'leo', mood: 'teach', text: 'Zélia tried guessing $10: half is $5, and $5 − $2 = $3. Not $4! Guessing could take a long time. Instead, <b>work backwards</b>. Start from the <b>end</b>, $4, and undo each step in <b>reverse order</b>. The last thing Tomás did was pay $2, so undo that <b>first</b> by adding $2 back. Spending half is undone by <b>doubling</b>.',
        art: () => flowDiag({ fwd: { nodes: ['?', '', '$4'], ops: ['spend half', '− $2'] }, back: { nodes: ['$12', '$6', '$4'], ops: ['× 2', '+ $2'], hi: [0] }, label: 'Forwards: spend half then take away 2 dollars. Backwards: add 2 dollars then multiply by 2, giving 12 dollars' }) },
      { who: 'arjun', text: '$4 + $2 = $6, and $6 × 2 = <b>$12</b>. Check forwards: half of $12 is $6, and $6 − $2 = $4 ✓. Avó gave me $12!' },
      { who: 'weiming', mood: 'think', text: 'Now our puzzle! Zélia and I have <b>40</b> marbles altogether. ① I gave Zélia as many marbles as she had, so hers <b>doubled</b>. ② Then she gave me as many as I had, so mine doubled. Now we have the <b>same</b> number. How many did each of us have at the start?',
        art: marbleSwap },
      { who: 'leo', mood: 'teach', text: 'With two or more people, use a <b>reverse table</b>. Marbles only move between you, so the total is always <b>40</b>: whatever one person gains, the other loses. Fill the table from the <b>bottom</b>. At the end you have the same number, so each has 40 ÷ 2 = <b>20</b>.',
        art: () => revTable(['Nino', 'Zélia'], swapRows([null, null], [null, null]), { hi: 4 }) },
      { who: 'aisyah', text: 'Now go up one row and undo ②. Nino\'s marbles were <b>doubled</b> to 20, so before that he had 20 ÷ 2 = <b>10</b>. Zélia gave him those 10 marbles, so she had 20 + 10 = <b>30</b>.',
        art: () => revTable(['Nino', 'Zélia'], swapRows([null, null], [cv(10, '20 ÷ 2'), cv(30, '20 + 10')]), { hi: 2 }) },
      { who: 'chloe', text: 'Last, undo ①. My marbles were doubled to 30, so I started with 30 ÷ 2 = <b>15</b>. Nino gave me those 15, so he started with 10 + 15 = <b>25</b>. Check forwards: Nino gives me 15, so we have 10 and 30. I give him 10, so we have 20 and 20 ✓ It works!',
        art: () => revTable(['Nino', 'Zélia'], swapRows([cv(25, '10 + 15'), cv(15, '30 ÷ 2')], [cv(10, '20 ÷ 2'), cv(30, '20 + 10')]), { hi: 0 }) },
    ],
  },
  keys: [
    { title: 'Start at the end', text: 'Begin with the number you <b>do</b> know: the final result. List the steps that happened, in order.' },
    { title: 'Undo with the opposite', text: '+ is undone by −, and × is undone by ÷. "Spent half" is undone by <b>doubling</b>. "Gave away 5" is undone by getting the 5 back.' },
    { title: 'Last step first', text: 'Undo the steps in <b>reverse order</b>: the last thing that happened is the first thing you undo. It is like walking home along the same path: the last bridge you crossed is the first one you meet.' },
    { title: 'Many people? Reverse table', text: 'When things are passed around, the <b>total stays the same</b>: whatever one gains, another loses. Fill a table from the bottom row up, then <b>check forwards</b>.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'On the day before All Souls\' Day, Tia Lurdes went to Taibesi market. She spent <b>half</b> of her money on fish and vegetables. Then she spent <b>$6</b> on flowers and candles for the family graves. She had <b>$15</b> left. How much money did she have at first?',
      art: flowDiag({ fwd: { nodes: ['?', '', '$15'], ops: ['spend half', '− $6'] }, caps: ['What happened to Tia Lurdes\'s money'], label: 'Start unknown, spend half, take away 6 dollars, leaves 15 dollars' }),
      template: 'She had ${0} at first.', blanks: [{ answer: 42 }],
      hint: 'Start from the $15 at the end. Undo the <b>last</b> step first: she spent $6 on flowers and candles, so add it back.',
      solution: ['Undo the flowers and candles: $15 + $6 = $21. This is what she had after the fish and vegetables.', 'Undo "spent half": $21 is the half that was left, so double it: $21 × 2 = $42.', 'Check forwards: half of $42 is $21, and $21 − $6 = $15 ✓', 'She had <b>$42</b> at first.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Amaro\'s class turns a big cardboard box into a "number machine". Amaro sits inside and does the sums. Bui puts in a number. The machine <b>multiplies it by 3</b>, then <b>subtracts 7</b>, then <b>divides by 4</b>. The number that comes out is <b>5</b>. What number did Bui put in?',
      art: flowDiag({ fwd: { nodes: ['?', '', '', '5'], ops: ['× 3', '− 7', '÷ 4'] }, caps: ['The number machine'], label: 'Number machine: times 3, minus 7, divide by 4, gives 5' }),
      template: 'Bui put in {0}.', blanks: [{ answer: 9 }],
      hint: 'Start with 5 and undo the steps from last to first. The last step was ÷ 4, so undo it with × 4.',
      solution: ['Undo ÷ 4: 5 × 4 = 20', 'Undo − 7: 20 + 7 = 27', 'Undo × 3: 27 ÷ 3 = 9', 'Check forwards: 9 × 3 = 27, 27 − 7 = 20, 20 ÷ 4 = 5 ✓', 'Bui put in <b>9</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'For the end-of-year class party, Mestra Celeste put some banana fritters on a tray. Then she added <b>8 more</b>. The class ate <b>half</b> of the fritters on the tray, and <b>14</b> were left. Which working finds how many fritters were on the tray at first?',
      art: flowDiag({ fwd: { nodes: ['?', '', '14'], ops: ['+ 8', 'eat half'] }, caps: ['What happened to the fritters'], label: 'Start unknown, add 8, half eaten, leaves 14' }),
      options: ['14 × 2 − 8 = 20', '14 ÷ 2 + 8 = 15', '(14 − 8) × 2 = 12', '14 × 2 + 8 = 36'], answer: 0,
      hint: 'The last step was "eat half". Undo that first. Then undo "added 8".',
      solution: ['Undo the last step first. Half were eaten and 14 were left, so before eating there were 14 × 2 = 28.', 'Then undo "added 8": 28 − 8 = 20.', 'So the working is <b>14 × 2 − 8 = 20</b>. Check: 20 + 8 = 28, half of 28 is 14 ✓', '14 ÷ 2 + 8 repeats the steps instead of undoing them. (14 − 8) × 2 undoes them in the wrong order. 14 × 2 + 8 forgets that "added 8" is undone by taking away 8.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Delfina borrows a storybook from the reading corner at her school in Same. On Monday she reads <b>half</b> of the pages, and then <b>10 more</b> pages. On Tuesday she reads <b>half</b> of the pages that are left, and then <b>5 more</b> pages. Now she has <b>20</b> pages left to read. How many pages does the book have?',
      art: flowTwoRows({ nodes: ['?', '', ''], ops: ['read half', 'read 10'] }, { nodes: ['', '', '20'], ops: ['read half', 'read 5'] }, ['Monday: pages not read yet', 'Tuesday: pages not read yet'], 'Monday: read half then 10 more. Tuesday: read half of the rest then 5 more, leaving 20 pages'),
      template: '{0} pages', blanks: [{ answer: 120 }],
      hint: 'Undo Tuesday first. Before she read the extra 5 pages, she had 20 + 5 pages left. That was the half she had <b>not</b> read on Tuesday.',
      solution: ['Undo "read 5 more": 20 + 5 = 25 pages.', 'Undo "read half": 25 is half of what was left on Tuesday morning, so 25 × 2 = 50 pages.', 'Undo Monday\'s "10 more": 50 + 10 = 60 pages.', 'Undo Monday\'s "half": 60 × 2 = 120 pages.', 'Check forwards: Monday she reads 60 + 10 = 70, leaving 50. Tuesday she reads 25 + 5 = 30, leaving 20 ✓', 'The book has <b>120</b> pages.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Under the big tamarind tree in their village near Manatuto, Juvinal, Olinda and Zito have collected <b>75</b> tamarind seeds altogether for a game. First, Juvinal gives Olinda <b>6</b> seeds. Next, Olinda gives Zito <b>9</b> seeds. Then Zito gives Juvinal <b>4</b> seeds. Now all three have the <b>same</b> number of seeds. How many did each of them have at first?',
      art: svg('0 0 340 240', panel(340, 240,
        person(170, 44, { name: 'Juvinal', color: '#3fa7d6' }) + person(276, 168, { name: 'Olinda', color: '#f0523d' }) + person(64, 168, { name: 'Zito', color: '#5ab14a' }) +
        curveArrow({ x: 170, y: 44 }, { x: 276, y: 168 }, 22, { label: '① 6', lsize: 14 }) +
        curveArrow({ x: 276, y: 168 }, { x: 64, y: 168 }, -18, { label: '② 9', lsize: 14, col: '#b54ac4' }) +
        curveArrow({ x: 64, y: 168 }, { x: 170, y: 44 }, 22, { label: '③ 4', lsize: 14, col: TEAL }), '#fffaf0'),
        'Juvinal gives Olinda 6, Olinda gives Zito 9, Zito gives Juvinal 4', 'style="max-width:380px"'),
      template: 'Juvinal: {0} &nbsp;&nbsp; Olinda: {1} &nbsp;&nbsp; Zito: {2}', blanks: [{ answer: 27 }, { answer: 28 }, { answer: 20 }],
      hint: 'At the end, each has 75 ÷ 3 = 25. Undo the <b>last</b> move first: Zito gave Juvinal 4, so take 4 back from Juvinal and give it back to Zito.',
      solution: ['At the end each has 75 ÷ 3 = 25.', 'Undo ③ (Zito → Juvinal 4): Juvinal 25 − 4 = 21, Zito 25 + 4 = 29.', 'Undo ② (Olinda → Zito 9): Olinda 25 + 9 = 34, Zito 29 − 9 = 20.', 'Undo ① (Juvinal → Olinda 6): Juvinal 21 + 6 = 27, Olinda 34 − 6 = 28.',
        revTable(['Juvinal', 'Olinda', 'Zito'], [{ label: 'Start', cells: [27, 28, 20].map(v => cv(v)) }, { step: '① Juvinal gives Olinda 6' }, { label: 'After ①', cells: [21, 34, 20].map(v => cv(v)) }, { step: '② Olinda gives Zito 9' }, { label: 'After ②', cells: [21, 25, 29].map(v => cv(v)) }, { step: '③ Zito gives Juvinal 4' }, { label: 'End', cells: [25, 25, 25].map(v => cv(v)) }], { hi: 0 }),
        'Check: 27 + 28 + 20 = 75 ✓', 'At first: Juvinal <b>27</b>, Olinda <b>28</b>, Zito <b>20</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In the hills above Aileu, Mana Anita\'s pony carries water home in two cans, A and B, one on each side. The cans hold <b>30 L</b> altogether, but one side is too heavy. She pours <b>half</b> of the water in A into B. Then she pours <b>4 L</b> from B back into A. Now both cans hold the same amount, and the pony can walk well. How much water was in each can at first?',
      art: svg('0 0 340 214', panel(340, 214,
        jerrycan(84, 140, 'A', .5) + jerrycan(256, 140, 'B', .5) +
        curveArrow({ x: 100, y: 74 }, { x: 240, y: 74 }, 30, { label: '① half of A', r: 2, col: '#b54ac4', lout: 13 }) +
        curveArrow({ x: 220, y: 130 }, { x: 122, y: 130 }, -0.01, { label: '② 4 L', r: 2, col: TEAL }) +
        tx(170, 204, '30 L altogether · end: the same amount in each', { size: 13, fill: '#5a5266' }), '#f6fbff'),
        'Two water cans: half of A is poured into B, then 4 litres from B back into A', 'style="max-width:380px"'),
      template: 'A: {0} L &nbsp;&nbsp; B: {1} L', blanks: [{ answer: 22 }, { answer: 8 }],
      hint: 'At the end each can has 15 L. Undo the 4 L pour first. Then remember: after pouring out half, A kept the <b>other half</b>.',
      solution: ['At the end each has 30 ÷ 2 = 15 L.', 'Undo ② (4 L from B to A): A had 15 − 4 = 11 L, B had 15 + 4 = 19 L.', 'Undo ①: after pouring out half, A kept the other half, 11 L. So A had 11 × 2 = 22 L, and Mana Anita poured 11 L into B.', 'B had 19 − 11 = 8 L before that.',
        revTable(['A', 'B'], [{ label: 'Start', cells: [cv('22 L', '11 × 2'), cv('8 L', '19 − 11')] }, { step: '① half of A into B' }, { label: 'After ①', cells: [cv('11 L', '15 − 4'), cv('19 L', '15 + 4')] }, { step: '② 4 L from B into A' }, { label: 'End', cells: [cv('15 L'), cv('15 L')] }], { hi: 0 }),
        'Check forwards: half of 22 L is 11 L, so A has 11 L and B has 8 + 11 = 19 L. Then A has 11 + 4 = 15 L and B has 19 − 4 = 15 L ✓', 'At first: A had <b>22 L</b> and B had <b>8 L</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'For the school show on 28 November, Filomena and Mariano have <b>48</b> thin bamboo sticks altogether to build a model stilt house. First, Filomena gives Mariano as many sticks as Mariano has. Then Mariano gives Filomena as many sticks as Filomena has. Now Mariano has <b>8 more</b> sticks than Filomena. How many sticks did each of them have at first?',
      art: svg('0 0 340 176', panel(340, 176,
        person(56, 84, { name: 'Filomena', color: '#f0523d', above: true }) + person(284, 84, { name: 'Mariano', color: '#3fa7d6', above: true }) +
        curveArrow({ x: 90, y: 72 }, { x: 250, y: 72 }, 30, { label: '① doubles Mariano\'s', col: TEAL, r: 4, lout: 13 }) +
        curveArrow({ x: 250, y: 98 }, { x: 90, y: 98 }, 30, { label: '② doubles Filomena\'s', col: '#b54ac4', r: 4, lout: 13 }) +
        tx(170, 166, '48 sticks · end: Mariano has 8 more', { size: 13, fill: '#5a5266' }), '#fffaf0'),
        'Filomena doubles Mariano\'s sticks, then Mariano doubles Filomena\'s sticks', 'style="max-width:380px"'),
      template: 'Filomena: {0} &nbsp;&nbsp; Mariano: {1}', blanks: [{ answer: 29 }, { answer: 19 }],
      hint: 'First find the end amounts: two numbers that add up to 48 and differ by 8. Then undo ② first. A number that was doubled was half as big before.',
      solution: ['The total stays 48. At the end, Filomena has (48 − 8) ÷ 2 = 20 and Mariano has 20 + 8 = 28.', 'Undo ②: Filomena\'s sticks were doubled to 20, so she had 10. Mariano gave her 10, so he had 28 + 10 = 38.', 'Undo ①: Mariano\'s sticks were doubled to 38, so he had 19. Filomena gave him 19, so she had 10 + 19 = 29.',
        revTable(['Filomena', 'Mariano'], [{ label: 'Start', cells: [cv(29, '10 + 19'), cv(19, '38 ÷ 2')] }, { step: '① Filomena doubles Mariano\'s' }, { label: 'Middle', cells: [cv(10, '20 ÷ 2'), cv(38, '28 + 10')] }, { step: '② Mariano doubles Filomena\'s' }, { label: 'End', cells: [cv(20, '40 ÷ 2'), cv(28, '20 + 8')] }], { hi: 0 }),
        'Check forwards: Filomena gives 19, leaving 10, and Mariano has 38. Mariano gives 10, leaving 28, and Filomena has 20. 28 − 20 = 8 ✓', 'At first: Filomena <b>29</b>, Mariano <b>19</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On a rainy afternoon in Lospalos, Edio, Agostinha and Natalino share <b>72</b> maize grains and play "The Giver", a game their teacher made up. In each round, one player is the giver. The giver must give each of the other two players <b>as many grains as that player already has</b>. Edio is the giver in Round 1, Agostinha in Round 2 and Natalino in Round 3. After the three rounds, all three have the <b>same</b> number of grains. How many grains did each of them have at the start?',
      art: svg('0 0 340 226', panel(340, 226,
        person(170, 40, { name: 'Edio', color: '#b54ac4' }) + person(56, 146, { name: 'Agostinha', color: '#ffb81c' }) + person(284, 146, { name: 'Natalino', color: '#5ab14a' }) +
        curveArrow({ x: 170, y: 40 }, { x: 56, y: 146 }, -18, { label: 'doubles', lsize: 13, col: CORAL, lout: 16 }) +
        curveArrow({ x: 170, y: 40 }, { x: 284, y: 146 }, 18, { label: 'doubles', lsize: 13, col: CORAL, lout: 16 }) +
        tx(170, 216, 'Round 1: Edio gives. Then Agostinha, then Natalino.', { size: 13, fill: '#5a5266' }), '#fffaf0'),
        'In Round 1 Edio gives, and doubles the grains of Agostinha and Natalino', 'style="max-width:380px"'),
      template: 'Edio: {0} &nbsp;&nbsp; Agostinha: {1} &nbsp;&nbsp; Natalino: {2}', blanks: [{ answer: 39 }, { answer: 21 }, { answer: 12 }],
      hint: 'At the end each has 72 ÷ 3 = 24. In Round 3, Natalino doubled Edio\'s and Agostinha\'s grains, so before Round 3 they had half as many. Natalino had all the rest.',
      solution: ['At the end each has 72 ÷ 3 = 24.', 'Undo Round 3 (Natalino doubled the other two): Edio 24 ÷ 2 = 12, Agostinha 24 ÷ 2 = 12, Natalino 24 + 12 + 12 = 48.', 'Undo Round 2 (Agostinha doubled the other two): Edio 12 ÷ 2 = 6, Natalino 48 ÷ 2 = 24, Agostinha 12 + 6 + 24 = 42.', 'Undo Round 1 (Edio doubled the other two): Agostinha 42 ÷ 2 = 21, Natalino 24 ÷ 2 = 12, Edio 6 + 21 + 12 = 39.',
        revTable(['Edio', 'Agostinha', 'Natalino'], [{ label: 'Start', cells: [cv(39, '6 + 21 + 12'), cv(21, '42 ÷ 2'), cv(12, '24 ÷ 2')] }, { step: 'Round 1: Edio gives' }, { label: 'After R1', cells: [cv(6, '12 ÷ 2'), cv(42, '12 + 6 + 24'), cv(24, '48 ÷ 2')] }, { step: 'Round 2: Agostinha gives' }, { label: 'After R2', cells: [cv(12, '24 ÷ 2'), cv(12, '24 ÷ 2'), cv(48, '24 + 12 + 12')] }, { step: 'Round 3: Natalino gives' }, { label: 'End', cells: [cv(24), cv(24), cv(24)] }], { hi: 0 }),
        'Check: 39 + 21 + 12 = 72 ✓. In Round 1 Edio gives 21 and 12, leaving 39 − 33 = 6 ✓', 'At the start: Edio <b>39</b>, Agostinha <b>21</b>, Natalino <b>12</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Tiu Abílio keeps <b>180</b> young fish in three ponds, A, B and C, near Maliana. First, he moves <b>12</b> fish from Pond A to Pond B. Next, he moves <b>half</b> of the fish in Pond B to Pond C. Then he moves <b>a third</b> of the fish in Pond C to Pond A. Now Pond A has <b>twice</b> as many fish as Pond B, and Pond C has <b>three times</b> as many as Pond B. How many fish were in each pond at first?',
      art: svg('0 0 420 256', panel(420, 256,
        pond(70, 106, 'Pond A', 2) + pond(210, 106, 'Pond B', 3) + pond(350, 106, 'Pond C', 4) +
        curveArrow({ x: 96, y: 64 }, { x: 184, y: 64 }, 26, { label: '① 12', r: 2, lout: 14, lsize: 15 }) +
        curveArrow({ x: 236, y: 64 }, { x: 324, y: 64 }, 26, { label: '② half of B', r: 2, col: '#b54ac4', lout: 14, lsize: 15 }) +
        curveArrow({ x: 336, y: 178 }, { x: 84, y: 178 }, 34, { label: '③ a third of C', r: 2, col: TEAL, lsize: 15 }) +
        tx(210, 246, '180 fish · end: A = 2 × B, C = 3 × B', { size: 15, fill: '#5a5266' }), '#eef8e6'),
        'Three fish ponds: 12 fish from A to B, half of B to C, a third of C to A', 'style="max-width:460px"'),
      template: 'Pond A: {0} &nbsp;&nbsp; Pond B: {1} &nbsp;&nbsp; Pond C: {2}', blanks: [{ answer: 27 }, { answer: 48 }, { answer: 105 }],
      hint: 'At the end, let Pond B be 1 unit. Then A is 2 units and C is 3 units, so 6 units = 180. Then undo the <b>last</b> move first: after giving away a third, Pond C kept two thirds.',
      solution: ['End: B = 1 unit, A = 2 units, C = 3 units. 6 units = 180, so 1 unit = 30.', 'So at the end A = 60, B = 30, C = 90.', 'Undo ③: Pond C kept [[f:2/3]] of its fish, and that was 90. So [[f:1/3]] was 45, and C had 90 + 45 = 135. Those 45 went to A, so A had 60 − 45 = 15.', 'Undo ②: Pond B kept half, which was 30. So B had 60, and 30 went to C. C had 135 − 30 = 105.', 'Undo ①: A gave away 12, so A had 15 + 12 = 27. B had 60 − 12 = 48.',
        revTable(['A', 'B', 'C'], [{ label: 'Start', cells: [cv(27, '15 + 12'), cv(48, '60 − 12'), cv(105)] }, { step: '① 12 from A to B' }, { label: 'After ①', cells: [cv(15), cv(60, '30 × 2'), cv(105, '135 − 30')] }, { step: '② half of B to C' }, { label: 'After ②', cells: [cv(15, '60 − 45'), cv(30), cv(135, '90 + 45')] }, { step: '③ a third of C to A' }, { label: 'End', cells: [cv(60), cv(30), cv(90)] }], { hi: 0 }),
        'Check: 27 + 48 + 105 = 180 ✓', 'At first: Pond A <b>27</b>, Pond B <b>48</b>, Pond C <b>105</b>.'] },
  ],
  adult: 'Curriculum link: number and calculation; builds the logical reasoning and problem-solving that the national basic curriculum asks for. Questions 1 to 4 need only the four operations and the idea that each operation has an opposite; most Grade 4 pupils can manage them with a flowchart. <b>Extra challenge:</b> questions 5 to 9, where several people pass amounts to each other, go beyond what most Grade 4 classes do. The hardest are those that say "give as many as the other already has" (doubling). Common mistakes: undoing the steps in the original order instead of the reverse order; repeating an operation instead of using its opposite (halving again instead of doubling); and changing only one person\'s amount, forgetting that whatever one person gains another person loses. Tip: play it with maize grains or beans. Put 40 grains on the table, share them as 25 and 15, do the two "doubling" gifts, and then do the moves in reverse. On paper, check that every row of the reverse table adds up to the same total, and always finish by checking forwards.',
};

export default { t20 };
