// Unit 6 (Part B) · Draw a Model: t18, t19, S2 — original content, set in Timor-Leste.
import * as A from '../art.js';
const { svg, kid, leo } = A;
const INK = A.ink, S = A.stroke;
const F = 'font-family="Lexend, sans-serif" font-weight="800"';
const FB = 'font-family="Lilita One, sans-serif" font-weight="800"';
const tx = (x, y, t, { size = 14, fill = INK, anchor = 'middle', b = false } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" ${b ? FB : F} font-size="${size}" fill="${fill}">${t}</text>`;
let uid = 0;
const nid = p => `u6b${p}${++uid}`;
const r1 = v => Math.round(v * 10) / 10;
const TEAL = '#0b8f8c', CORAL = '#f0523d', SUN = '#ffb81c', GRAPE = '#b54ac4', LEAF = '#5ab14a', SKY = '#3fa7d6';

// rounded panel with clipped contents
function panel(W, H, inner, bg = '#f3faff') {
  const c = nid('pc');
  return `<defs><clipPath id="${c}"><rect width="${W}" height="${H}" rx="16"/></clipPath></defs><g clip-path="url(#${c})"><rect width="${W}" height="${H}" fill="${bg}"/>${inner}</g>`;
}
// square bracket with label. up=false: label below; up=true: label above
function bracket(x1, x2, y, label, { up = false, color = INK, size = 14 } = {}) {
  const d = up ? 6 : -6;
  return `<path d="M${r1(x1)} ${y + d} V${y} H${r1(x2)} V${y + d}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>` +
    (label ? tx(r1((x1 + x2) / 2), up ? y - 7 : y + 18, label, { size, fill: color }) : '');
}
const tri = c => `<span style="color:${c}">▲</span>`;
const dot = c => `<span style="color:${c}">●</span>`;

/* ===================== Item icons (drawn in a ~30 × 30 box around 0,0) ===================== */
const ICON = {
  fritter: `<path d="M-14 4 q-2 -13 13 -13 q17 0 15 11 q-2 9 -14 8 q-13 1 -14 -6z" fill="#d98a2b" ${S} stroke-width="2.4"/><path d="M-8 -1 q8 -5 16 0 M-5 4 h8" fill="none" stroke="#ffd98a" stroke-width="2.4" stroke-linecap="round"/>`,
  juice: `<path d="M-8 -9 h16 l-2.5 22 h-11z" fill="#fff" ${S} stroke-width="2"/><path d="M-6.6 -2 h13.2 l-1.7 14 h-9.8z" fill="#c9702b"/><path d="M-8 -9 h16 l-2.5 22 h-11z" fill="none" ${S} stroke-width="2"/><path d="M2 -9 l4 -9" stroke="${CORAL}" stroke-width="3" stroke-linecap="round"/>`,
  pen: `<g transform="rotate(-35)"><rect x="-3.5" y="-15" width="7" height="23" rx="2" fill="${SKY}" ${S} stroke-width="2"/><path d="M-3.5 8 L0 15 L3.5 8Z" fill="#ffe3b3" ${S} stroke-width="2"/><rect x="-3.5" y="-15" width="7" height="6" rx="2" fill="${INK}"/></g>`,
  file: `<path d="M-12 -11 h8 l3 3 h13 v19 h-24z" fill="#f2a516" ${S} stroke-width="2"/><rect x="-12" y="-5" width="24" height="16" rx="1.5" fill="${SUN}" ${S} stroke-width="2"/>`,
  book: `<rect x="-9" y="-13" width="19" height="26" rx="2" fill="${CORAL}" ${S} stroke-width="2"/><rect x="-4" y="-7" width="11" height="7" rx="1.5" fill="#fff"/><path d="M-12 -8 h5 M-12 -2 h5 M-12 4 h5 M-12 10 h5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`,
  rice: `<ellipse cx="0" cy="7" rx="15" ry="5.5" fill="#fff" ${S} stroke-width="2"/><path d="M-12 5 q0 -13 9 -13 q9 0 9 13z" fill="#fffaf0" ${S} stroke-width="2"/><path d="M-3 4 q7 -8 14 -1 l4 -4 v9 l-4 -3 q-7 5 -14 -1z" fill="#8fb4c9" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="1" cy="3" r="1" fill="${INK}"/>`,
  lime: `<path d="M-8 -11 h16 l-2.5 23 h-11z" fill="#c8f0b0" ${S} stroke-width="2"/><path d="M-6 -4 h12" stroke="#fff" stroke-width="2" opacity=".8"/><circle cx="7" cy="-11" r="4.5" fill="#7ac74f" ${S} stroke-width="1.6"/>`,
};
const icon = (k, x, y, s = 1) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})">${ICON[k]}</g>`;

/* Purchases lined up row by row.
   rows: [{who, items:[[iconKey, count], …], price, boxes:[[from, to, 'same'|'extra'], …]}] */
function orderRows(rows, { W = 340, iw = 33, note = '', noteColor = '#d6453a', label = 'Two purchases lined up' } = {}) {
  const rh = 76, top = 4;
  let g = '';
  rows.forEach((r, i) => {
    const y = top + i * rh;
    g += tx(12, y + 18, r.who, { anchor: 'start', size: 15, fill: '#0f7a73' }) + tx(W - 12, y + 19, r.price, { anchor: 'end', size: 18, b: true });
    const icons = r.items.flatMap(([k, n]) => Array(n).fill(k));
    (r.boxes || []).forEach(([a, b, kind]) => {
      const c = kind === 'same' ? ['#d9f3ef', TEAL] : ['#ffe1dd', CORAL];
      g += `<rect x="${10 + a * iw}" y="${y + 26}" width="${(b - a) * iw + 4}" height="44" rx="10" fill="${c[0]}" stroke="${c[1]}" stroke-width="2.4" stroke-dasharray="6 4"/>`;
    });
    icons.forEach((k, j) => { g += icon(k, 12 + j * iw + iw / 2, y + 48, iw / 28); });
  });
  let H = top + rows.length * rh + 4;
  if (note) { g += tx(W / 2, H + 16, note, { size: 17, fill: noteColor, b: true }); H += 30; }
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#fffaf0'), label, `style="max-width:${W + 40}px"`);
}

/* ===================== Topic 18 ===================== */
const t18 = {
  id: 't18',
  title: 'Matching Quantities',
  intro: 'Two shopping trips, two totals, but no price list! Line the purchases up, match what is the same, and the difference tells you the price of one item.',
  skills: ['Comparing', 'Money', 'Bar models'],
  art: () => svg('0 0 360 220', panel(360, 220, `
    <rect x="0" y="0" width="360" height="44" fill="${TEAL}"/>${A.tais(0, 38, 360, 10)}
    ${tx(180, 28, 'KIOSK', { size: 21, fill: '#fff', b: true })}
    <rect x="18" y="60" width="250" height="52" rx="10" fill="#fff" ${S}/>
    ${[0, 1].map(j => icon('pen', 42 + j * 32, 86, 1.05)).join('')}${icon('book', 120, 86, 1.05)}
    <rect x="18" y="124" width="250" height="52" rx="10" fill="#fff" ${S}/>
    ${[0, 1].map(j => icon('pen', 42 + j * 32, 150, 1.05)).join('')}${icon('book', 120, 150, 1.05)}
    <rect x="144" y="129" width="114" height="42" rx="9" fill="#ffe1dd" stroke="${CORAL}" stroke-width="2.2" stroke-dasharray="5 4"/>
    ${[0, 1, 2].map(j => icon('pen', 164 + j * 36, 150, 1.05)).join('')}
    <g transform="translate(286 68)"><path d="M0 0 h60 v30 h-60 l-10 -15z" fill="${SUN}" ${S}/><circle cx="2" cy="15" r="3" fill="#fff" ${S} stroke-width="1.6"/>${tx(32, 21, '$1.10', { size: 15 })}</g>
    <g transform="translate(286 132)"><path d="M0 0 h60 v30 h-60 l-10 -15z" fill="${SUN}" ${S}/><circle cx="2" cy="15" r="3" fill="#fff" ${S} stroke-width="1.6"/>${tx(32, 21, '$2.00', { size: 15 })}</g>
    ${tx(180, 205, '3 more pens cost $0.90 more!', { size: 17, fill: '#d6453a', b: true })}`, '#fff8e6'), 'Two sets of pens and exercise books from a kiosk: 3 extra pens cost $0.90 more'),
  explore: {
    setup: 'Zélia\'s family keeps a kiosk near Comoro market. Rain has washed the price list, and nobody can read it! But four friends remember what they bought and how much they paid. Can they work out the price of <b>one banana fritter</b> and <b>one cup of tamarind juice</b>?',
    art: () => svg('0 0 340 300', panel(340, 300, `
      <rect x="0" y="0" width="340" height="300" fill="#dff3ff"/>
      <path d="M10 46 L40 8 H300 L330 46z" fill="#b8b2a5" ${S}/><path d="M60 10 L36 44 M100 10 L84 44 M140 10 L132 44 M180 10 L180 44 M220 10 L228 44 M260 10 L276 44" stroke="#8d8678" stroke-width="2.4"/>
      <rect x="22" y="46" width="296" height="196" fill="#ffe7b8" ${S}/>
      <rect x="66" y="58" width="208" height="70" rx="10" fill="#fff" ${S}/>
      ${icon('fritter', 90, 78, .9)}${tx(110, 84, 'Banana fritter', { anchor: 'start', size: 14 })}${tx(262, 84, '$?.??', { anchor: 'end', size: 15, fill: '#6b7690' })}
      ${icon('juice', 90, 108, .85)}${tx(110, 114, 'Tamarind juice', { anchor: 'start', size: 14 })}${tx(262, 114, '$?.??', { anchor: 'end', size: 15, fill: '#6b7690' })}
      <ellipse cx="240" cy="80" rx="30" ry="12" fill="#8fc8ff" opacity=".55"/><ellipse cx="244" cy="110" rx="28" ry="11" fill="#8fc8ff" opacity=".55"/>
      <rect x="0" y="242" width="340" height="58" fill="#d9b98a"/>
      ${kid('aisyah', { x: 74, y: 176, s: .76, pose: 'wave' })}
      ${kid('weiming', { x: 270, y: 176, s: .76, pose: 'think', mood: 'think' })}
      ${A.table(116, 226, 108)}${A.tais(122, 228, 96, 10)}
      ${icon('fritter', 134, 217, .9)}${icon('fritter', 160, 217, .9)}${icon('juice', 186, 213, .95)}${icon('juice', 208, 213, .95)}`, '#fff4ec'), 'A kiosk with a price list washed out by the rain; Rosa waves and Nino is thinking, with fritters and juice on the table'),
    steps: [
      { who: 'aisyah', text: 'I paid <b>$0.90</b> for <b>2 fritters and 1 juice</b>. Tomás paid <b>$1.70</b> for <b>2 fritters and 3 juices</b>. Let\'s line them up, one under the other.',
        art: () => orderRows([
          { who: 'Rosa', items: [['fritter', 2], ['juice', 1]], price: '= $0.90', boxes: [[0, 3, 'same']] },
          { who: 'Tomás', items: [['fritter', 2], ['juice', 3]], price: '= $1.70', boxes: [[0, 3, 'same'], [3, 5, 'extra']] },
        ], { note: '2 more juices ↔ $0.80 more', label: 'Rosa: 2 fritters and 1 juice cost 0.90. Tomás: 2 fritters and 3 juices cost 1.70' }) },
      { who: 'arjun', text: 'The green parts are exactly the same. I only bought <b>2 more juices</b>, and paid <b>$0.80 more</b>. So the extra juices must cost the extra money!' },
      { who: 'leo', mood: 'teach', text: 'That\'s <b>matching quantities</b>: a difference in <b>quantity</b> matches a difference in <b>money</b>. 2 juices cost $0.80, so 1 juice costs $0.80 ÷ 2 = <b>$0.40</b>. Then 2 fritters cost $0.90 − $0.40 = $0.50, so 1 fritter costs <b>$0.25</b>.' },
      { who: 'weiming', mood: 'think', text: 'Mine is trickier. I bought <b>1 fritter and 2 juices for $1.05</b>. Zélia sold her aunt <b>3 fritters and 4 juices for $2.35</b>. Nothing matches!',
        art: () => orderRows([
          { who: 'Nino', items: [['fritter', 1], ['juice', 2]], price: '= $1.05' },
          { who: 'Zélia\'s aunt', items: [['fritter', 3], ['juice', 4]], price: '= $2.35' },
        ], { note: 'Nothing lines up!', noteColor: '#8f2f9e', label: 'Nino: 1 fritter and 2 juices cost 1.05. Zélia\'s aunt: 3 fritters and 4 juices cost 2.35' }) },
      { who: 'chloe', text: 'Then <b>make</b> them match! Imagine Nino buying the same things <b>3 times</b>: 3 fritters and 6 juices. Remember to triple the money too: 3 × $1.05 = $3.15.',
        art: () => orderRows([
          { who: 'Nino × 3', items: [['fritter', 3], ['juice', 6]], price: '= $3.15', boxes: [[0, 7, 'same'], [7, 9, 'extra']] },
          { who: 'Zélia\'s aunt', items: [['fritter', 3], ['juice', 4]], price: '= $2.35', boxes: [[0, 7, 'same']] },
        ], { note: '2 more juices ↔ $0.80 more', label: 'Nino\'s purchase times 3, lined up with the purchase of Zélia\'s aunt' }) },
      { who: 'leo', mood: 'teach', text: 'Now the fritters match. 2 more juices cost $0.80 more, so 1 juice is <b>$0.40</b>, the same as before! Nino\'s 2 juices cost $0.80, so his fritter cost $1.05 − $0.80 = <b>$0.25</b>.',
        art: () => `<table class="tbl" style="font-size:15px"><thead><tr><th></th><th>Fritters</th><th>Juices</th><th>Cost</th></tr></thead><tbody>
          <tr><th>Nino × 3</th><td>3</td><td>6</td><td>$3.15</td></tr>
          <tr><th>Zélia's aunt</th><td>3</td><td>4</td><td>$2.35</td></tr>
          <tr><th>Extra</th><td>0</td><td class="hl">2</td><td class="hl">$0.80</td></tr></tbody></table>` },
      { who: 'weiming', text: 'Let me check what Zélia\'s aunt paid: 3 × $0.25 + 4 × $0.40 = $0.75 + $1.60 = $2.35 ✓. The prices work for everybody! Now Zélia can write a new price list.' },
    ],
  },
  keys: [
    { title: 'Line them up', text: 'Write the two purchases one under the other, so the same kind of item sits in the same place. A table or a row of pictures helps.' },
    { title: 'Match the difference', text: 'Cross out what is the same. The <b>extra items</b> cost the <b>extra money</b>. 4 more pencils cost $1.00 more, so 1 pencil costs $1.00 ÷ 4 = $0.25.' },
    { title: 'Make it match', text: 'If nothing matches, multiply a <b>whole</b> purchase so that one item has the same quantity. Multiply the money too!' },
    { title: 'Check every line', text: 'Put your prices back into <b>every</b> purchase. If they all work, you have found the answer.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: `The same shapes stand for the same number. Find the numbers.<br>${tri(CORAL)} + ${tri(CORAL)} + ${tri(CORAL)} + ${dot(SKY)} = 31<br>${tri(CORAL)} + ${dot(SKY)} = 15`,
      template: `${tri(CORAL)} = {0} &nbsp;&nbsp; ${dot(SKY)} = {1}`, blanks: [{ answer: 8, size: 'sm' }, { answer: 7, size: 'sm' }],
      hint: `Both lines have one ${dot(SKY)}. How many more ${tri(CORAL)} does the first line have? How much bigger is its total?`,
      solution: [`Both lines have one ${dot(SKY)}. The first line has 2 more ${tri(CORAL)}.`, 'Its total is 31 − 15 = 16 more.', `So 2 ${tri(CORAL)} = 16, and ${tri(CORAL)} = 16 ÷ 2 = <b>8</b>.`, `${dot(SKY)} = 15 − 8 = <b>7</b>.`, 'Check: 8 + 8 + 8 + 7 = 31 ✓'] },

    { id: 'b', level: 1, type: 'blanks', prompt: 'At a kiosk in Same, Celeste pays <b>$1.70</b> for 3 pens and 1 folder. Zito pays <b>$2.30</b> for 5 pens and 1 folder of the same kinds. Find the cost of 1 pen and 1 folder.',
      art: orderRows([
        { who: 'Celeste', items: [['pen', 3], ['file', 1]], price: '= $1.70' },
        { who: 'Zito', items: [['pen', 5], ['file', 1]], price: '= $2.30' },
      ], { label: 'Celeste: 3 pens and 1 folder for 1.70. Zito: 5 pens and 1 folder for 2.30' }),
      template: '1 pen: ${0} &nbsp;&nbsp; 1 folder: ${1}', blanks: [{ answer: 0.3 }, { answer: 0.8 }],
      hint: 'Both bought 1 folder. What is different about Zito\'s purchase, and how much more did he pay?',
      solution: ['Both bought 1 folder. Zito bought 5 − 3 = 2 more pens.', 'He paid $2.30 − $1.70 = $0.60 more.', 'So 2 pens cost $0.60, and 1 pen costs $0.60 ÷ 2 = <b>$0.30</b>.', 'Celeste\'s 3 pens cost 3 × $0.30 = $0.90, so 1 folder costs $1.70 − $0.90 = <b>$0.80</b>.', 'Check Zito: 5 × $0.30 + $0.80 = $1.50 + $0.80 = $2.30 ✓'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'By the sea in Dili, Anita and Bui buy the same kind of grilled fish on sticks for their families. Bui buys <b>4 more sticks</b> than Anita and pays <b>$3.00 more</b>. Anita buys 7 sticks. How much does 1 stick cost? How much does Anita pay?',
      art: svg('0 0 340 124', panel(340, 124, `
        ${tx(64, 34, 'Anita', { anchor: 'end', size: 15 })}
        ${[...Array(7)].map((_, i) => `<rect x="${72 + i * 22}" y="14" width="22" height="30" fill="#cfe9f2" ${S} stroke-width="2.2"/>`).join('')}
        ${tx(240, 35, '$?', { anchor: 'start', size: 16, b: true })}
        ${tx(64, 82, 'Bui', { anchor: 'end', size: 15 })}
        ${[...Array(11)].map((_, i) => `<rect x="${72 + i * 22}" y="62" width="22" height="30" fill="${i < 7 ? '#cfe9f2' : '#ffb3ab'}" ${S} stroke-width="2.2"/>`).join('')}
        ${bracket(226, 314, 100, '4 more: $3.00', { color: '#d6453a', size: 14 })}`, '#fffaf0'), 'Bar model: Anita 7 units; Bui 11 units, the extra 4 units cost 3.00', 'style="max-width:380px"'),
      template: '1 stick: ${0} &nbsp;&nbsp; Anita pays: ${1}', blanks: [{ answer: 0.75 }, { answer: 5.25 }],
      hint: 'Look at the bar model. The extra 4 sticks match the extra $3.00.',
      solution: ['The extra 4 sticks cost the extra $3.00.', '1 stick costs $3.00 ÷ 4 = <b>$0.75</b>.', 'Anita pays 7 × $0.75 = <b>$5.25</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mestre Natalino packs storybooks to send by ferry to a school in Oecusse. A box with <b>8</b> identical storybooks in it weighs <b>3.9 kg</b>. The same box with only <b>5</b> of the storybooks weighs <b>2.7 kg</b>. Find the mass of 1 storybook and the mass of the empty box.',
      template: '1 storybook: {0} kg &nbsp;&nbsp; Empty box: {1} kg', blanks: [{ answer: 0.4 }, { answer: 0.7 }],
      hint: 'The box is the same both times. How many storybooks were taken out, and how much lighter did it get?',
      solution: ['The box is the same, so the difference is 8 − 5 = 3 storybooks.', '3 storybooks weigh 3.9 − 2.7 = 1.2 kg.', '1 storybook weighs 1.2 ÷ 3 = <b>0.4 kg</b>.', '8 storybooks weigh 8 × 0.4 = 3.2 kg, so the empty box weighs 3.9 − 3.2 = <b>0.7 kg</b>.', 'Check: 0.7 + 5 × 0.4 = 0.7 + 2 = 2.7 kg ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'At a food stall near the port, Mr Lay pays <b>$3.50</b> for 1 plate of rice and fish and 2 cups of lime juice. Tia Olinda pays <b>$8.00</b> for 3 plates of rice and fish and 1 cup of lime juice. Find the price of 1 plate of rice and fish and 1 cup of lime juice.',
      art: orderRows([
        { who: 'Mr Lay', items: [['rice', 1], ['lime', 2]], price: '= $3.50' },
        { who: 'Tia Olinda', items: [['rice', 3], ['lime', 1]], price: '= $8.00' },
      ], { label: 'Mr Lay: 1 plate of rice and fish and 2 lime juices for 3.50. Tia Olinda: 3 plates and 1 lime juice for 8.00' }),
      template: 'Rice and fish: ${0} &nbsp;&nbsp; Lime juice: ${1}', blanks: [{ answer: 2.5 }, { answer: 0.5 }],
      hint: 'Nothing matches yet. What if Mr Lay bought the same things 3 times? Remember to multiply the money too.',
      solution: ['Make the plates match: Mr Lay\'s order × 3 is 3 plates and 6 lime juices, costing 3 × $3.50 = $10.50.', 'Compare with Tia Olinda: the same 3 plates, but 6 − 1 = 5 more lime juices, and $10.50 − $8.00 = $2.50 more.', '5 lime juices cost $2.50, so 1 lime juice costs $2.50 ÷ 5 = <b>$0.50</b>.', 'Mr Lay\'s 2 lime juices cost $1.00, so 1 plate of rice and fish costs $3.50 − $1.00 = <b>$2.50</b>.', 'Check Tia Olinda: 3 × $2.50 + $0.50 = $7.50 + $0.50 = $8.00 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'At a craft stall in Baucau:<br>• a palm-leaf hat and a small tais purse cost <b>$15</b> together,<br>• a small tais purse and a basket cost <b>$17</b> together,<br>• a palm-leaf hat and a basket cost <b>$22</b> together.<br>Find the price of each item.',
      template: 'Hat: ${0} &nbsp;&nbsp; Purse: ${1} &nbsp;&nbsp; Basket: ${2}', blanks: [{ answer: 10 }, { answer: 5 }, { answer: 12 }],
      hint: 'Add all three totals. How many hats, purses and baskets is that?',
      solution: ['Add all three: 2 hats + 2 purses + 2 baskets = $15 + $17 + $22 = $54.', 'So 1 hat + 1 purse + 1 basket = $54 ÷ 2 = $27.', 'Hat: $27 − (purse + basket) = $27 − $17 = <b>$10</b>.', 'Purse: $27 − (hat + basket) = $27 − $22 = <b>$5</b>.', 'Basket: $27 − (hat + purse) = $27 − $15 = <b>$12</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'At a small café in Letefoho, 2 bowls of batar da\'an (maize with mung beans and pumpkin) and 3 coffees cost <b>$6.25</b>. 3 bowls of batar da\'an and 2 coffees cost <b>$7.50</b>. Find the price of 1 bowl of batar da\'an and 1 coffee.',
      template: 'Batar da\'an: ${0} &nbsp;&nbsp; Coffee: ${1}', blanks: [{ answer: 2 }, { answer: 0.75 }],
      hint: 'Put both orders together. How many bowls and how many coffees is that? What does 1 bowl + 1 coffee cost?',
      solution: ['Both orders together: 5 bowls + 5 coffees = $6.25 + $7.50 = $13.75.', 'So 1 bowl + 1 coffee = $13.75 ÷ 5 = $2.75.', 'The second order is 2 sets of (bowl + coffee) plus 1 more bowl.', '2 sets cost 2 × $2.75 = $5.50, so 1 bowl = $7.50 − $5.50 = <b>$2.00</b>.', '1 coffee = $2.75 − $2.00 = <b>$0.75</b>.', 'Check the first order: 2 × $2.00 + 3 × $0.75 = $4.00 + $2.25 = $6.25 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Filomena has 5 big marbles. Juvinal has 8 small marbles. Altogether their marbles are worth <b>90 centavos</b>. If Filomena gives Juvinal 1 big marble and he gives her 1 small marble, their marbles will be worth the <b>same</b> amount. How much is 1 big marble worth? How much is 1 small marble worth?',
      template: 'Big marble: {0} centavos &nbsp;&nbsp; Small marble: {1} centavos', blanks: [{ answer: 10 }, { answer: 5 }],
      hint: 'After the swap, Filomena has 4 big + 1 small, and Juvinal has 7 small + 1 big. These are worth the same. Take away what matches on both sides.',
      solution: ['After the swap: Filomena has 4 big + 1 small. Juvinal has 1 big + 7 small. Both are worth the same.', 'Take away 1 big and 1 small from both: 3 big marbles are worth the same as 6 small marbles.', 'So 1 big marble is worth the same as 2 small marbles.', 'At the start: 5 big + 8 small = 10 small + 8 small = 18 small marbles\' worth = 90 centavos.', '1 small marble = 90 ÷ 18 = <b>5 centavos</b>. 1 big marble = 2 × 5 = <b>10 centavos</b>.', 'Check: after the swap each has 45 centavos (4 × 10 + 5 = 45 and 7 × 5 + 10 = 45) ✓'] },
  ],
  adult: 'Curriculum link: number, money and mass; builds the logical reasoning and problem-solving the national curriculum asks for. Your child needs decimals in money, dividing by small numbers, and the comparison bar model first. <b>Extra challenge:</b> questions 5 to 8 (multiplying a whole purchase to make the quantities match, adding several purchases, and the marble swap) go beyond what most Grade 4 classes do. They are the beginnings of simultaneous equations. Common mistakes: multiplying the items but forgetting to multiply the money; dividing the money difference by the total number of items instead of the <i>extra</i> items; stopping after one price without checking the other purchase. Tip: let your child draw the items as little pictures in two rows and circle what is the same, or lay out beans and maize grains for the items. The prices are made up, but close to what a kiosk may ask.',
};

/* ===================== Topic 19 ===================== */
function nut(x, y, w = 24, h = 24, c = '#8a5a2b') {
  const r = Math.min(w, h) / 2 - .6, cx = x + w / 2, cy = y + h / 2;
  return `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="${c}" ${S} stroke-width="2"/><path d="M${r1(cx - r * .5)} ${r1(cy - r * .35)} q${r1(r * .4)} ${r1(-r * .4)} ${r1(r * .8)} ${r1(-r * .2)}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`;
}
// Row 1 → Row 2 → Row 3 → … → Row n with jumps of +d
function jumpLine({ first, d, n, word = 'Row', W = 336, H = 156 }) {
  const xs = [36, 108, 180, 300], bw = 52, y = 58;
  const vals = [first, first + d, first + 2 * d, '?'];
  const labs = [`${word} 1`, `${word} 2`, `${word} 3`, `${word} ${n}`];
  let g = '';
  xs.forEach((x, i) => {
    g += `<rect x="${x - bw / 2}" y="${y}" width="${bw}" height="36" rx="9" fill="${i === 3 ? '#fff3c4' : '#d9f3ef'}" ${S} stroke-width="2.4"/>` +
      tx(x, y + 26, vals[i], { size: 19, b: true, fill: i === 3 ? '#c77d00' : INK }) + tx(x, y + 56, labs[i], { size: 15 });
  });
  for (let i = 0; i < 2; i++) {
    const a = xs[i] + 8, b = xs[i + 1] - 8;
    g += `<path d="M${a} ${y - 4} Q${(a + b) / 2} ${y - 34} ${b} ${y - 4}" fill="none" stroke="${CORAL}" stroke-width="2.6"/><path d="M${b - 7} ${y - 11} L${b} ${y - 4} L${b - 9} ${y - 2}" fill="none" stroke="${CORAL}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` +
      tx((a + b) / 2, y - 24, `+${d}`, { size: 15, fill: '#d6453a' });
  }
  g += `<path d="M196 ${y - 4} Q240 ${y - 34} 284 ${y - 4}" fill="none" stroke="${CORAL}" stroke-width="2.6" stroke-dasharray="5 5"/>` + tx(240, y - 24, `+${d} …`, { size: 15, fill: '#d6453a' }) + tx(240, y + 24, '…', { size: 22, b: true });
  g += bracket(xs[0], xs[3], 130, `${n - 1} jumps of ${d}`, { color: GRAPE, size: 17 });
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#f6fbff'), `${word} 1 has ${first}; each ${word.toLowerCase()} adds ${d}; ${word} ${n} is ${n - 1} jumps after ${word} 1`, `style="max-width:${W + 40}px"`);
}
// staircase of n rows plus a turned-round copy, making a rectangle
function pairRect({ first, d, n, u = 5, W = 336 }) {
  const last = first + (n - 1) * d, rh = 9, x0 = 14, y0 = 34;
  let g = tx(x0, 21, 'hall', { anchor: 'start', size: 15, fill: '#0f7a73' }) + `<rect x="${x0 + 48}" y="10" width="14" height="12" fill="#9fe3dc" ${S} stroke-width="1.6"/>` +
    tx(x0 + 76, 21, 'copy turned round', { anchor: 'start', size: 15, fill: '#d6453a' }) + `<rect x="${x0 + 218}" y="10" width="14" height="12" fill="#ffc2bb" ${S} stroke-width="1.6"/>`;
  for (let i = 0; i < n; i++) {
    const a = first + i * d, y = y0 + i * rh;
    g += `<rect x="${x0}" y="${y}" width="${a * u}" height="${rh}" fill="#9fe3dc" stroke="${INK}" stroke-width="1.2"/><rect x="${x0 + a * u}" y="${y}" width="${(first + last - a) * u}" height="${rh}" fill="#ffc2bb" stroke="${INK}" stroke-width="1.2"/>`;
  }
  const R = x0 + (first + last) * u;
  g += `<rect x="${x0}" y="${y0}" width="${(first + last) * u}" height="${n * rh}" fill="none" ${S} stroke-width="2.6"/>`;
  g += tx(R + 5, y0 + 10, `${first}+${last}`, { anchor: 'start', size: 15 }) + tx(R + 5, y0 + n * rh, `${last}+${first}`, { anchor: 'start', size: 15 });
  g += bracket(x0, R, y0 + n * rh + 10, `${first} + ${last} = ${first + last} in every row`, { color: GRAPE, size: 17 });
  const H = y0 + n * rh + 44;
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#fffdf6'), `Each row as a bar, plus a copy turned round: every row makes ${first + last}, ${n} rows`, `style="max-width:${W + 40}px"`);
}
// weekly savings bars: weeks 1..k then … then week n with '?'
function saveBars({ first, d, k = 4, n = 12, unit = 3.2, W = 370, H = 200 }) {
  const base = 168, bw = 40, gap = 20, x0 = 20;
  let g = `<path d="M10 ${base} H${W - 10}" ${S}/>`;
  for (let i = 0; i < k; i++) {
    const v = first + i * d, h = v * unit, x = x0 + i * (bw + gap);
    g += `<rect x="${x}" y="${base - h}" width="${bw}" height="${h}" rx="4" fill="${i % 2 ? '#9fe3dc' : '#c9f0eb'}" ${S} stroke-width="2.2"/>` + tx(x + bw / 2, base - h - 8, `$${v}`, { size: 15, b: true }) + tx(x + bw / 2, base + 20, `Wk ${i + 1}`, { size: 13 });
    if (i) g += tx(x - gap / 2, base - h - 30, `+${d}`, { size: 14, fill: '#d6453a', b: true });
  }
  const xd = x0 + k * (bw + gap);
  g += tx(xd + 10, base - 30, '…', { size: 24, b: true });
  const xl = xd + 44, last = first + (n - 1) * d, hl = last * unit;
  g += `<rect x="${xl}" y="${base - hl}" width="${bw}" height="${hl}" rx="4" fill="#fff3c4" stroke="${INK}" stroke-width="2.2" stroke-dasharray="6 4"/>` + tx(xl + bw / 2, base - hl / 2 + 8, '?', { size: 24, b: true, fill: '#c77d00' }) + tx(xl + bw / 2, base + 20, `Wk ${n}`, { size: 13 });
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#f6fbff'), `Savings: week 1 $${first}, each week $${d} more; week ${n} unknown`, `style="max-width:${W + 40}px"`);
}
// flat pile of coconuts against a wall: rows listed top to bottom; null = gap row
function nutPile(rows, { W = 340, cw = 18, ch = 18 } = {}) {
  let g = '', y = 14;
  rows.forEach(r => {
    if (r === null) { g += tx(W / 2, y + 16, '⋮', { size: 24, b: true }); y += 30; return; }
    const x0 = W / 2 - r * cw / 2;
    for (let i = 0; i < r; i++) g += nut(x0 + i * cw, y, cw, ch, (i + r) % 3 ? '#8a5a2b' : '#6fae3e');
    y += ch - 1;
  });
  g += `<rect x="10" y="${y}" width="${W - 20}" height="8" rx="3" fill="#c98b55" ${S} stroke-width="2"/>`;
  return { g, y };
}
function ringsArt() {
  const cx = 112, cy = 118, W = 360, H = 236;
  let g = '';
  const rs = [[100, false], [80, true], [60, true], [38, false]];
  rs.forEach(([r, dash]) => {
    g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${dash ? '#9aa6bd' : TEAL}" stroke-width="${dash ? 2.4 : 3.2}" ${dash ? 'stroke-dasharray="6 6"' : ''}/>`;
    const k = Math.round(r / 6.5);
    if (!dash) for (let i = 0; i < k; i++) { const a = i * 2 * Math.PI / k; g += `<circle cx="${r1(cx + r * Math.cos(a))}" cy="${r1(cy + r * Math.sin(a))}" r="4.5" fill="${r < 50 ? SUN : CORAL}" stroke="${INK}" stroke-width="1.6"/>`; }
  });
  g += `<path d="M${cx} ${cy + 14} V${cy - 28}" stroke="${INK}" stroke-width="3"/>` + tlFlag(cx, cy - 28, 30);
  g += `<path d="M${cx + 30} ${cy + 24} L236 ${cy + 60}" stroke="${INK}" stroke-width="1.6"/>` + tx(240, cy + 58, 'inner ring:', { anchor: 'start', size: 14 }) + tx(240, cy + 76, '20 pupils', { anchor: 'start', size: 15, b: true, fill: '#c77d00' });
  g += `<path d="M${cx + 86} ${cy - 50} L236 ${cy - 62}" stroke="${INK}" stroke-width="1.6"/>` + tx(240, cy - 70, 'outer ring:', { anchor: 'start', size: 14 }) + tx(240, cy - 52, '56 pupils', { anchor: 'start', size: 15, b: true, fill: '#d6453a' });
  g += tx(240, cy + 14, 'in between: ?', { anchor: 'start', size: 14, fill: '#4a5570' });
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#f2fbf4'), 'Rings of pupils around a flagpole: inner ring 20, outer ring 56, rings in between unknown', 'style="max-width:400px"');
}
const t19 = {
  id: 't19',
  title: 'Number Patterns with a Common Difference',
  intro: 'Seats in a hall, coconuts in a pile, money saved each week: when the same amount is added every time, a few clever rules tell you any number in the pattern, and even the total, without listing them all!',
  skills: ['Number patterns', 'Counting jumps', 'Adding in pairs'],
  art: () => {
    const st = nutPile([3, 4, 5, 6, 7], { W: 230, cw: 27, ch: 27 });
    return svg('0 0 360 220', panel(360, 220, `
      ${A.cloud(10, 14, .5)}${A.palm(26, 172, .85)}
      <rect x="0" y="168" width="360" height="52" fill="#f0d9a8"/>
      <g transform="translate(22 28)">${st.g}</g>
      ${[3, 4, 5, 6, 7].map((v, i) => tx(272, 61 + i * 26, `${v}`, { size: 20, b: true, fill: i % 2 ? '#d6453a' : '#0f7a73' })).join('')}
      ${[0, 1, 2, 3].map(i => tx(306, 74 + i * 26, '+1', { size: 14, fill: '#8f2f9e' })).join('')}
      ${tx(290, 30, 'coconuts', { size: 15 })}
      ${tx(180, 208, 'Each row has 1 more coconut', { size: 17, b: true, fill: '#0b5f5d' })}`, '#e3f4ff'), 'A pile of coconuts with 3, 4, 5, 6 and 7 coconuts in its rows');
  },
  explore: {
    setup: 'The community hall in Suai is being set up for the end-of-year school concert. Row 1 has <b>12</b> seats, and each row has <b>2 more</b> seats than the row in front of it. There are <b>15</b> rows.',
    art: () => {
      let chairs = '';
      for (let r = 0; r < 5; r++) {
        const n = 12 + 2 * r, y = 92 + r * 30, w = 10, x0 = 170 - n * w / 2;
        for (let i = 0; i < n; i++) chairs += `<rect x="${x0 + i * w + 2}" y="${y}" width="${w - 4}" height="16" rx="4" fill="${r % 2 ? '#3fa7d6' : '#8fd0ee'}" ${S} stroke-width="2"/><rect x="${x0 + i * w + 2}" y="${y + 13}" width="${w - 4}" height="5" rx="2" fill="#1f6f96"/>`;
      }
      return svg('0 0 340 300', panel(340, 300, `
        <rect x="0" y="0" width="340" height="300" fill="#fdf2e2"/>
        <rect x="40" y="10" width="260" height="58" fill="#ffe7b0" ${S}/>
        ${A.tais(40, 10, 260, 16)}<rect x="40" y="10" width="260" height="58" fill="none" ${S}/>
        ${tx(170, 53, 'School concert', { size: 19, b: true, fill: '#a3271c' })}
        <rect x="30" y="66" width="280" height="10" fill="#c98b55" ${S} stroke-width="2"/>
        ${chairs}
        ${tx(104, 106, 'Row 1', { anchor: 'end', size: 13, fill: '#5d6b88' })}
        ${kid('chloe', { x: 34, y: 222, s: .58, pose: 'wave' })}${kid('arjun', { x: 306, y: 222, s: .58, pose: 'think', mood: 'think' })}`, '#fdf2e2'), 'A community hall with rows of seats; each row has more seats than the one in front');
    },
    steps: [
      { who: 'chloe', text: 'Row 1 has 12 seats, Row 2 has 14, Row 3 has 16, Row 4 has 18… The same number, 2, is added every time. We call 2 the <b>common difference</b>.' },
      { who: 'arjun', mood: 'think', text: 'How many seats are in <b>Row 15</b>? Do I have to list all 15 rows?' },
      { who: 'leo', mood: 'teach', text: 'No need! Count the <b>jumps</b>. From Row 1 to Row 15 there are only <b>14 jumps</b>, because there is always one jump fewer than rows. Row 15 = 12 + 14 × 2 = <b>40</b> seats.',
        art: () => jumpLine({ first: 12, d: 2, n: 15 }) },
      { who: 'aisyah', text: 'How many seats are there <b>altogether</b>? Here\'s a trick: draw each row as a bar, then add a copy of the hall turned round. Row 1 + Row 15 = 12 + 40 = 52, Row 2 + Row 14 = 14 + 38 = 52… every row makes <b>52</b>!',
        art: () => pairRect({ first: 12, d: 2, n: 15 }) },
      { who: 'leo', mood: 'teach', text: 'Together they make a rectangle: 15 rows of 52 = 780 seats. That is <b>two halls\' worth</b>, so the hall has 780 ÷ 2 = <b>390</b> seats.<br><b>Sum = (first + last) × number of rows ÷ 2</b>' },
      { who: 'weiming', text: 'It works the other way too. If the last row had <b>50</b> seats, that is 50 − 12 = 38 more than Row 1, which is 38 ÷ 2 = 19 jumps. So there would be 19 + 1 = <b>20</b> rows.',
        art: () => `<table class="tbl"><thead><tr><th>To find…</th><th>Do this</th></tr></thead><tbody>
          <tr><td>number in place <i>n</i></td><td>first + (<i>n</i> − 1) × difference</td></tr>
          <tr><td>how many numbers</td><td>(last − first) ÷ difference + 1</td></tr>
          <tr><td>the total</td><td>(first + last) × how many ÷ 2</td></tr></tbody></table>` },
    ],
  },
  keys: [
    { title: 'Common difference', text: 'The same amount is added (or taken away) each time. In 5, 8, 11, 14, … the common difference is 3.' },
    { title: 'Any number in the pattern', text: '<i>n</i>th number = first + (<i>n</i> − 1) × difference. There is always <b>one jump fewer</b> than numbers.' },
    { title: 'How many numbers?', text: 'Count the jumps, then add 1: (last − first) ÷ difference + 1.' },
    { title: 'Add them all', text: 'Pair the first with the last: total = (first + last) × how many ÷ 2.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which of these number patterns have a <b>common difference</b>?',
      options: ['5, 9, 13, 17, 21', '2, 4, 8, 16, 32', '30, 26, 22, 18, 14', '1, 3, 6, 10, 15'], answer: [0, 2],
      hint: 'Work out the difference between each number and the next. Is it the same every time?',
      solution: ['5, 9, 13, 17, 21: add 4 every time ✓', '2, 4, 8, 16, 32: the gaps are 2, 4, 8, 16. They change (each number doubles) ✗', '30, 26, 22, 18, 14: take away 4 every time ✓ (a pattern can go down too)', '1, 3, 6, 10, 15: the gaps are 2, 3, 4, 5. They grow ✗'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Look at this number pattern: <b>7, 11, 15, 19, …</b><br>What is the common difference? What is the <b>20th</b> number?',
      template: 'Common difference = {0} &nbsp;&nbsp; 20th number = {1}', blanks: [{ answer: 4, size: 'sm' }, { answer: 83 }],
      hint: 'From the 1st number to the 20th number, how many jumps are there?',
      solution: ['Each number is 4 more than the one before, so the common difference is <b>4</b>.', 'From the 1st to the 20th number there are 20 − 1 = 19 jumps.', '20th number = 7 + 19 × 4 = 7 + 76 = <b>83</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A women\'s savings group in Viqueque saves <b>$5</b> in the first week. Each week after that, the group saves <b>$3 more</b> than the week before. How much does it save in week 12?',
      art: saveBars({ first: 5, d: 3 }),
      template: '${0}', blanks: [{ answer: 38 }],
      hint: 'From week 1 to week 12, how many times does the group add $3?',
      solution: ['From week 1 to week 12 there are 12 − 1 = 11 jumps of $3.', 'Week 12: $5 + 11 × $3 = $5 + $33 = <b>$38</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Schools in Maliana hold a walk through the rice fields. The first water table is <b>1.8 km</b> from the start. After that, there is a water table every <b>1.2 km</b>. How far from the start is the <b>9th</b> water table?',
      template: '{0} km', blanks: [{ answer: 11.4 }],
      hint: 'The 1st water table is at 1.8 km. How many 1.2 km gaps are there between the 1st and the 9th water table?',
      solution: ['Between the 1st and the 9th water table there are 9 − 1 = 8 gaps.', '8 × 1.2 km = 9.6 km', '9th water table: 1.8 + 9.6 = <b>11.4 km</b> from the start.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tiu Amaro numbers the posts of a long fence around his fields: 1, 2, 3, … He ties a red ribbon on posts number <b>4, 10, 16, 22, …, 154</b> (every 6th post). How many ribbons does he tie? Post 100 has a ribbon. Which ribbon is it (1st, 2nd, 3rd, …)?',
      template: '{0} ribbons &nbsp;&nbsp; Post 100 has ribbon number {1}', blanks: [{ answer: 26 }, { answer: 17 }],
      hint: 'How many jumps of 6 take you from 4 to 154? Remember: there is one more number than jumps.',
      solution: ['The common difference is 6.', 'From 4 to 154: (154 − 4) ÷ 6 = 150 ÷ 6 = 25 jumps, so there are 25 + 1 = <b>26</b> ribbons.', 'From 4 to 100: (100 − 4) ÷ 6 = 96 ÷ 6 = 16 jumps, so post 100 has ribbon number 16 + 1 = <b>17</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Find the total: <b>1 + 3 + 5 + 7 + … + 59</b> (all the odd numbers from 1 to 59).',
      template: '{0} numbers are added. &nbsp; Total = {1}', blanks: [{ answer: 30 }, { answer: 900 }],
      hint: 'First count the numbers: (last − first) ÷ 2 + 1. Then pair the first with the last.',
      solution: ['How many numbers: (59 − 1) ÷ 2 + 1 = 29 + 1 = <b>30</b>.', 'First + last = 1 + 59 = 60, and every pair adds up to 60.', 'Total = 60 × 30 ÷ 2 = <b>900</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'At a roadside stall, Tia Manuela stacks coconuts in rows against a wall. The top row has <b>4</b> coconuts. Each row has 1 more coconut than the row above it. The bottom row has <b>15</b> coconuts. How many rows are there? How many coconuts are there altogether?',
      art: (() => { const st = nutPile([4, 5, 6, null, 15]); return svg(`0 0 340 ${st.y + 30}`, panel(340, st.y + 30, st.g + tx(226, 28, '← 4 coconuts', { anchor: 'start', size: 14 }) + tx(226, 45, '← 5 coconuts', { anchor: 'start', size: 14 }) + tx(230, 62, '← 6 coconuts', { anchor: 'start', size: 14 }) + tx(170, st.y + 25, 'bottom row: 15 coconuts', { size: 14 }), '#fff8ec'), 'A pile of coconuts: rows of 4, 5, 6 coconuts and so on down to 15 coconuts', 'style="max-width:380px"'); })(),
      template: '{0} rows &nbsp;&nbsp; {1} coconuts', blanks: [{ answer: 12 }, { answer: 114 }],
      hint: 'Rows: (15 − 4) ÷ 1 + 1. Then add the rows in pairs: top row + bottom row.',
      solution: ['Number of rows: (15 − 4) ÷ 1 + 1 = 11 + 1 = <b>12</b>.', 'Top + bottom = 4 + 15 = 19. The 2nd row + the 2nd-last row = 5 + 14 = 19, and so on.', 'Total = 19 × 12 ÷ 2 = <b>114</b> coconuts.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On 20 May, <b>380</b> pupils stand in rings around the flagpole, one ring inside another. The inner ring has <b>20</b> pupils and the outer ring has <b>56</b> pupils. Each ring has the same number of pupils more than the ring inside it. How many rings are there? How many more pupils does each ring have than the ring inside it?',
      art: ringsArt(),
      template: '{0} rings &nbsp;&nbsp; {1} more pupils in each ring', blanks: [{ answer: 10 }, { answer: 4 }],
      hint: 'Use total = (first + last) × number of rings ÷ 2. What is first + last here?',
      solution: ['Inner + outer = 20 + 56 = 76.', 'Total = 76 × number of rings ÷ 2 = 380, so 76 × number of rings = 760.', 'Number of rings = 760 ÷ 76 = <b>10</b>.', 'From the inner ring to the outer ring there are 10 − 1 = 9 jumps, and 56 − 20 = 36 pupils are added.', 'Each ring has 36 ÷ 9 = <b>4</b> more pupils than the ring inside it.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Abílio\'s family dries coffee beans in Ermera for 9 weeks. In week 1 they dry <b>6 kg</b>. Each week they dry the same amount more than the week before. They dry <b>198 kg</b> altogether. How much more do they dry each week? How much do they dry in week 9?',
      template: '{0} kg more each week &nbsp;&nbsp; Week 9: {1} kg', blanks: [{ answer: 4 }, { answer: 38 }],
      hint: 'Total = (week 1 + week 9) × 9 ÷ 2. Use the total to find week 1 + week 9 first.',
      solution: ['(Week 1 + week 9) × 9 ÷ 2 = 198 kg, so (week 1 + week 9) × 9 = 396 kg.', 'Week 1 + week 9 = 396 ÷ 9 = 44 kg, so week 9 = 44 − 6 = <b>38 kg</b>.', 'From week 1 to week 9 there are 8 jumps: 38 − 6 = 32 kg.', 'Each jump: 32 ÷ 8 = <b>4 kg</b> more each week.', 'Check: 6 + 10 + 14 + 18 + 22 + 26 + 30 + 34 + 38 = 198 ✓'] },
  ],
  adult: 'Curriculum link: number and patterns; builds the logical and abstract thinking the national curriculum asks for. Your child needs adding on in equal steps, and multiplying and dividing whole numbers first. <b>Extra challenge:</b> writing a general rule for the <i>n</i>th number, counting how many numbers are in a list, and adding a whole pattern by pairing (a trick told in stories about the young mathematician Carl Friedrich Gauss) go beyond what most Grade 4 classes do. Common mistakes: using <i>n</i> × difference instead of (<i>n</i> − 1) × difference (the "fence-post" mistake: there is one gap fewer than posts); forgetting the +1 when counting numbers; forgetting to halve when pairing. Tip: build a pattern in rows with stones or maize grains (3, 5, 7, 9, …), then make a second copy, turn it round and push the two together into a rectangle.',
};

/* ===================== Maths Story: Counting the Independence Day Parade ===================== */
// four schools in the parade, told apart by the colour of their shirts and scarves
const SCH = {
  red: { shirt: '#f0523d', scarf: '#ffb81c', bottom: '#1d1a2b' },
  teal: { shirt: '#0b8f8c', scarf: '#fff', bottom: '#1d1a2b' },
  white: { shirt: '#ffffff', scarf: '#d7263d', bottom: '#8f2f9e' },
  gold: { shirt: '#ffb81c', scarf: '#0b8f8c', bottom: '#5a3a22' },
};
const SKIN = ['#b87d54', '#a86f48', '#8f5a3a', '#c48a5f', '#7a4a2f'];
const HAIR = '#1c1512';
// a pupil in the parade, about 50 units tall at s = 1 (head centre at y = -5, shoes at y = 32)
function marcher(x, y, s = 1, { g = 'red', skin = SKIN[0], girl = false } = {}) {
  const u = SCH[g];
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})">
    <rect x="-6" y="22" width="4.6" height="9" rx="1" fill="${skin}" stroke="${INK}" stroke-width="1.5"/><rect x="1.4" y="22" width="4.6" height="9" rx="1" fill="${skin}" stroke="${INK}" stroke-width="1.5"/>
    <ellipse cx="-3.8" cy="32" rx="4.4" ry="2.3" fill="#fff" stroke="${INK}" stroke-width="1.4"/><ellipse cx="3.8" cy="32" rx="4.4" ry="2.3" fill="#fff" stroke="${INK}" stroke-width="1.4"/>
    <path d="M-9 17 h18 l1.5 8 h-21z" fill="${u.bottom}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M-9.5 4 q9.5 -3.5 19 0 l.6 14 h-20.2z" fill="${u.shirt}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M-5.5 3 l5.5 8 l5.5 -8z" fill="${u.scarf}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
    ${girl ? `<path d="M-9.5 4 q-3 -21 9.5 -21 q12.500 0 9.5 21z" fill="${HAIR}" stroke="${INK}" stroke-width="1.6"/>` : ''}
    <circle cx="0" cy="-5" r="7" fill="${skin}" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="-2.5" cy="-4" r="1.1" fill="${INK}"/><circle cx="2.5" cy="-4" r="1.1" fill="${INK}"/><path d="M-2.4 -1 q2.4 2.4 4.800 0" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M-7.6 -5 q-1 -9 7.6 -9 q8.600 0 7.6 9 q-3 -5 -7.6 -5 q-4.600 0 -7.6 5z" fill="${HAIR}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
  </g>`;
}
// small head with a coloured headband (for counting diagrams)
const pupilHead = (x, y, g, hi = false) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(.78)">${hi ? `<circle r="10.5" fill="${CORAL}" opacity=".55"/>` : ''}<circle cy="1" r="6.8" fill="${SKIN[(Math.round(x) >> 4) % 5]}" stroke="${INK}" stroke-width="1.8"/><path d="M-7.5 0 q-1 -9 7.5 -9 q8.500 0 7.5 9 q-3 -4 -7.500 -4 q-4.500 0 -7.5 4z" fill="${HAIR}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><path d="M-6.500 -2.600 q6.500 -4.400 13 0" fill="none" stroke="${SCH[g].shirt}" stroke-width="2.600"/></g>`;
// Ermelinda, who leads the group
const leader = (x, y, s) => kid({ skin: '#a86f48', hair: 'ponytail', hairC: '#1c1512', shirt: '#d7263d', bottom: '#1d1a2b' }, { x, y, s, pose: 'wave' });
// flag of Timor-Leste: red, a yellow arrowhead to the middle, a black triangle with a white star
function tlFlag(x, y, w = 54) {
  const h = w / 2, cx = w * .115, cy = h / 2, R = w * .085;
  const star = [...Array(10)].map((_, i) => { const t = -Math.PI * .72 + i * Math.PI / 5, rr = i % 2 ? R * .4 : R; return `${i ? 'L' : 'M'}${(cx + rr * Math.cos(t)).toFixed(2)} ${(cy + rr * Math.sin(t)).toFixed(2)}`; }).join('');
  return `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="#dc241f"/><path d="M0 0 L${w / 2} ${h / 2} L0 ${h}z" fill="#ffc726"/><path d="M0 0 L${r1(w / 3)} ${h / 2} L0 ${h}z" fill="#000"/><path d="${star}z" fill="#fff"/>
    <rect width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></g>`;
}
// clue panels: rows of k with r left over (unknown total, so only a few rows are shown)
function lineUps(clues, { W = 340, unitWord = 'rows', label = 'Lining up in rows, with some left over', pupils = false } = {}) {
  const sp = 16, pads = 16, gs = ['red', 'teal', 'white', 'gold'];
  const widths = clues.map(([k]) => Math.max(k * sp + pads, 92));
  const gap = (W - widths.reduce((a, b) => a + b, 0)) / (clues.length + 1);
  const item = (cx, cy, j, hi) => pupils ? pupilHead(cx, cy, gs[j % 4], hi) : `<circle cx="${r1(cx)}" cy="${cy}" r="6" fill="${hi ? CORAL : '#9fe3dc'}" stroke="${INK}" stroke-width="1.8"/>`;
  let g = '', x = gap;
  clues.forEach(([k, r, title], i) => {
    const w = widths[i], cx = x + w / 2, x0 = cx - (k - 1) * sp / 2;
    g += `<rect x="${r1(x)}" y="8" width="${r1(w)}" height="150" rx="12" fill="#fff" stroke="#c9d3e6" stroke-width="2"/>`;
    g += tx(r1(cx), 30, title || `${unitWord} of ${k}`, { size: 15, b: true, fill: '#0f7a73' });
    for (let row = 0; row < 2; row++) for (let j = 0; j < k; j++) g += item(x0 + j * sp, 48 + row * 20, j + row, false);
    g += tx(r1(cx), 104, '⋮', { size: 20, b: true });
    for (let j = 0; j < r; j++) g += item(x0 + j * sp, 120, j + 1, true);
    g += tx(r1(cx), 148, r === 0 ? 'none left over' : `${r} left over`, { size: 14, fill: '#d6453a' });
    x += w + gap;
  });
  return svg(`0 0 ${W} 166`, panel(W, 166, g, '#f3f6fb'), label, `style="max-width:${W + 40}px"`);
}
// number line from 0 to max: hops of d from start; the range lo..hi is shaded
function hopLine({ start, d, max = 200, lo = 150, hi = 200, good = [], faded = [], W = 340 }) {
  const x0 = 22, x1 = 318, ay = 84, H = 146, X = v => r1(x0 + (x1 - x0) * v / max);
  const vals = []; for (let v = start; v <= max; v += d) vals.push(v);
  let g = `<rect x="${X(lo)}" y="${ay - 50}" width="${r1(X(hi) - X(lo))}" height="84" rx="8" fill="#fff3c4" stroke="#f2a516" stroke-width="2" stroke-dasharray="5 4"/>`;
  g += tx(X((lo + hi) / 2), ay + 54, `${lo} to ${hi}`, { size: 14, fill: '#c77d00', b: true });
  g += `<path d="M${x0} ${ay} H${x1 + 8}" ${S} stroke-width="2.6"/><path d="M${x1 + 2} ${ay - 6} l7 6 l-7 6" fill="none" ${S} stroke-width="2.6"/><path d="M${x0} ${ay - 7} v14" ${S} stroke-width="2.6"/>` + tx(x0, ay + 26, '0', { size: 14, fill: '#5d6b88' });
  const arc = (a, b, dash) => { const m = r1((a + b) / 2), c = dash ? '#9aa6bd' : CORAL; return `<path d="M${a + 6} ${ay - 9} Q${m} ${ay - 44} ${b - 6} ${ay - 9}" fill="none" stroke="${c}" stroke-width="2.6" ${dash ? 'stroke-dasharray="5 5"' : ''}/><path d="M${r1(b - 13)} ${ay - 15} L${r1(b - 6)} ${ay - 9} L${r1(b - 15)} ${ay - 7}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`; };
  for (let i = 0; i + 1 < vals.length; i++) { const fd = faded.includes(vals[i + 1]); g += arc(X(vals[i]), X(vals[i + 1]), fd) + tx(r1((X(vals[i]) + X(vals[i + 1])) / 2), ay - 32, `+${d}`, { size: 14, fill: fd ? '#7d8aa6' : '#d6453a' }); }
  vals.forEach(v => { const ok = good.includes(v), fd = faded.includes(v); g += `<circle cx="${X(v)}" cy="${ay}" r="7" fill="${ok ? LEAF : fd ? '#dfe4ee' : '#9fe3dc'}" stroke="${fd ? '#7d8aa6' : INK}" stroke-width="2"/>` + tx(X(v), ay + 26, v, { size: 15, b: true, fill: ok ? '#1f8a4c' : fd ? '#7d8aa6' : INK }); });
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#f6fbff'), `Number line from 0 to ${max}: ${vals.join(', ')}, jumps of ${d}; the range ${lo} to ${hi} is shaded`, `style="max-width:${W + 40}px"`);
}
const remTable = (rows, heads) => `<table class="tbl" style="font-size:15px"><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td class="${r.ok && i === r.length - 1 ? 'hl' : ''}" style="white-space:nowrap">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const mk = (arr, ok) => Object.assign(arr, { ok });
const remRow = (n, d, want) => { const q = Math.floor(n / d), r = n % d; return mk([`${n}`, `${n} ÷ ${d} = ${q} r ${r}`, r === want ? '✓' : '✗'], r === want); };

const S2 = {
  id: 'S2',
  title: 'Counting the Independence Day Parade',
  intro: 'How many pupils have come to practise for the Independence Day parade? Nobody has time to count them one by one! Line them up a few times and look at who is left over: those are all the clues you need.',
  skills: ['Remainders', 'Common multiples', 'List and test'],
  art: () => {
    const mix = [['red', 0], ['teal', 2], ['white', 3], ['gold', 1], ['red', 4], ['white', 0], ['teal', 1], ['gold', 3], ['red', 2], ['teal', 4], ['white', 1], ['gold', 0]];
    let troops = '', k = 0;
    [66, 93, 120, 147].forEach(y => [214, 246, 278].forEach(x => { const [g, sk] = mix[k]; troops += marcher(x, y, .6, { g, skin: SKIN[sk], girl: k % 2 === 1 }); k++; }));
    troops += marcher(214, 183, .6, { g: 'teal', skin: SKIN[3] }) + marcher(246, 183, .6, { g: 'red', skin: SKIN[1], girl: true });
    return svg('0 0 360 220', panel(360, 220, `
      <rect x="0" y="0" width="360" height="220" fill="#dff1ff"/>
      ${A.cloud(262, 54, .5)}
      <path d="M0 112 L40 78 L84 98 L132 66 L190 100 L250 74 L310 100 L360 82 V120 H0z" fill="#7fbf9a" stroke="#4c8f6b" stroke-width="2"/>
      <rect x="0" y="110" width="360" height="110" fill="#b5dd9a"/>
      ${A.palm(340, 128, .5)}
      <path d="M30 206 V18" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M30 206 V18" stroke="#c9cfdc" stroke-width="2"/><circle cx="30" cy="16" r="4" fill="${SUN}" ${S} stroke-width="2"/>
      ${tlFlag(32, 22, 60)}
      ${leader(130, 118, .56)}
      ${troops}
      <rect x="194" y="170" width="72" height="40" rx="10" fill="none" stroke="${CORAL}" stroke-width="2.6" stroke-dasharray="6 4"/>
      ${tx(312, 196, '2 left over', { size: 15, b: true, fill: '#a3271c' })}
      <path d="M172 46 L152 88 L192 46z" fill="#fff" ${S}/>
      <rect x="146" y="10" width="200" height="38" rx="19" fill="#fff" ${S}/><path d="M172 46 h20" stroke="#fff" stroke-width="5"/>
      ${tx(246, 36, 'Rows of 3, please!', { size: 18, b: true, fill: '#a3271c' })}`, '#dff1ff'), 'On a field beside the flag of Timor-Leste, Ermelinda asks the pupils to stand in rows of 3; 2 pupils are left over');
  },
  explore: {
    title: 'The Story',
    setup: 'The 28th of November is the day of the Proclamation of Independence, and schools in Baucau are practising for the parade. Tomás\'s cousin <b>Ermelinda</b> leads one group, with pupils from four schools. Each school has its own colours. Suddenly a shower of rain soaks the list of names that belongs to the teacher, <b>Mestre Mariano</b>. He must say how many pupils are in the group, so that there is lunch for everyone. All he knows is that there are <b>between 150 and 200</b>.',
    art: () => svg('0 0 340 300', panel(340, 300, `
      <rect x="0" y="0" width="340" height="300" fill="#eaf6ff"/>
      <path d="M0 6 Q170 30 340 6" fill="none" stroke="${INK}" stroke-width="1.6"/>
      ${[...Array(11)].map((_, i) => { const x = 14 + i * 30, y = r1(6 + 24 * (1 - Math.pow((x - 170) / 170, 2)) * .75); return `<path d="M${x - 8} ${y} h16 l-8 13z" fill="${['#d7263d', '#ffb81c', '#1d1a2b', '#fff'][i % 4]}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`; }).join('')}
      <circle cx="300" cy="48" r="17" fill="#ffd45c"/>
      <path d="M18 54 q-2 -16 16 -14 q5 -13 21 -8 q13 -8 22 5 q14 0 13 17z" fill="#b9c3d6" stroke="#8a96ad" stroke-width="2"/>
      <path d="M32 62 l-4 9 M48 62 l-4 9 M64 62 l-4 9" stroke="#3fa7d6" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="0" y="252" width="340" height="48" fill="#b5dd9a"/>
      <g transform="translate(26 82) rotate(-4)">
        <rect width="134" height="122" rx="10" fill="#c98b55" ${S}/>
        <rect x="10" y="14" width="114" height="100" rx="3" fill="#fff" stroke="${INK}" stroke-width="2"/>
        <rect x="47" y="-6" width="40" height="16" rx="4" fill="#c9cfdc" ${S} stroke-width="2.4"/>
        ${tx(67, 34, 'Names', { size: 15, b: true })}
        ${[0, 1, 2].map(i => `<path d="M20 ${48 + i * 16} h40 M70 ${48 + i * 16} h40" stroke="#c9d3e6" stroke-width="3" stroke-linecap="round"/>`).join('')}
        <ellipse cx="52" cy="58" rx="28" ry="12" fill="#3fa7d6" opacity=".35"/><ellipse cx="92" cy="72" rx="22" ry="10" fill="#3fa7d6" opacity=".3"/>
        ${tx(67, 104, 'Total: ???', { size: 15, b: true, fill: '#d6453a' })}
      </g>
      <g transform="translate(182 76) rotate(3)">
        <rect width="142" height="126" rx="8" fill="#fff8d6" ${S}/>
        ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${22 + i * 20}" cy="2" r="4" fill="#fff" stroke="${INK}" stroke-width="2"/>`).join('')}
        ${tx(71, 28, 'Clues', { size: 16, b: true, fill: '#0f7a73' })}
        ${tx(71, 52, 'rows of 3 → 2 left', { size: 13 })}
        ${tx(71, 74, 'rows of 5 → 3 left', { size: 13 })}
        ${tx(71, 96, 'rows of 7 → 4 left', { size: 13 })}
        ${tx(71, 116, '150 to 200 pupils', { size: 12, fill: '#4a5570' })}
      </g>
      ${kid('chloe', { x: 62, y: 230, s: .52, pose: 'wave' })}
      ${leo({ x: 168, y: 230, s: .47, pose: 'point' })}
      ${kid('weiming', { x: 282, y: 230, s: .52, pose: 'think', mood: 'think' })}`, '#eaf6ff'), 'A rain-soaked list of names with the total washed out, next to a notepad of three clues; Zélia, Lenu and Nino are ready to help'),
    steps: [
      { who: 'arjun', text: 'Ermelinda has a plan. "Stand in rows of 3, please!" <b>2</b> pupils are left over. "Now rows of 5!" <b>3</b> are left over. "Rows of 7!" <b>4</b> are left over. Mestre Mariano is still counting heads one by one. Can we find the number first?',
        art: () => lineUps([[3, 2], [5, 3], [7, 4]], { pupils: true, label: 'Rows of 3: 2 pupils left over. Rows of 5: 3 left over. Rows of 7: 4 left over' }) },
      { who: 'leo', mood: 'teach', text: 'The pupils left over are a <b>remainder</b> clue each time: the number ÷ 3 leaves 2, ÷ 5 leaves 3 and ÷ 7 leaves 4. Start with the <b>biggest</b> divisor, 7, because its list has the fewest numbers to test. Start at 4, then add 7 each time: 4, 11, 18, 25, 32, …' },
      { who: 'chloe', text: 'Now test them with the rows-of-5 clue. Which one leaves <b>3</b> when divided by 5?',
        art: () => remTable([remRow(4, 5, 3), remRow(11, 5, 3), remRow(18, 5, 3)], ['Number', '÷ 5', 'r 3?']) },
      { who: 'weiming', text: '<b>18</b> fits both clues! To find the next one, jump by <b>35</b>. 35 is a multiple of both 5 and 7, so adding 35 pupils just adds full rows of 5 and full rows of 7. The left-overs stay the same: 18, 53, 88, 123, 158, 193.',
        art: () => hopLine({ start: 18, d: 35 }) },
      { who: 'aisyah', text: 'Last clue: which of these leave <b>2</b> when divided by 3?',
        art: () => remTable([18, 53, 88, 123, 158, 193].map(n => remRow(n, 3, 2)), ['Number', '÷ 3', 'r 2?']) },
      { who: 'leo', mood: 'teach', text: '<b>53</b> is the smallest number that fits all three clues, and <b>158</b> is the next. They are 105 apart, because 3 × 5 × 7 = <b>105</b> is a common multiple of 3, 5 and 7. So the numbers that fit go 53, 158, 263, … Only <b>158</b> is between 150 and 200. The range picks the one answer!',
        art: () => hopLine({ start: 53, d: 105, max: 300, good: [53, 158], faded: [263] }) },
      { who: 'weiming', text: 'Let me check: 158 ÷ 3 = 52 r <b>2</b> ✓, 158 ÷ 5 = 31 r <b>3</b> ✓, 158 ÷ 7 = 22 r <b>4</b> ✓. Mestre Mariano asks for <b>158 lunches</b>, and when he finishes counting heads a few minutes later, he gets 158 too. We did it!' },
    ],
  },
  keys: [
    { title: 'Remainders are clues', text: '"In rows of 5, 3 are left over" means: the number ÷ 5 leaves a <b>remainder</b> of 3.' },
    { title: 'List, then test', text: 'List the numbers that fit one clue (the <b>biggest</b> divisor gives the shortest list). Test each one against the next clue.' },
    { title: 'Jump, then use the range', text: 'Once a number fits two clues, add a <b>common multiple</b> to find the next one (for 5 and 7, jump by 35). The range then tells you which one is the answer.' },
    { title: 'All short by the same?', text: 'If every grouping is short by the same amount, the number is a common multiple minus that amount. ÷ 3 r 2 and ÷ 4 r 3: both are 1 short, so try 12 − 1 = 11.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Tia Agostinha packs her banana fritters into bags of 4. She has <b>1</b> fritter left over. How many could she have made?',
      options: ['18', '21', '24', '26'], answer: 1,
      hint: 'Divide each number by 4. Which one leaves a remainder of 1?',
      solution: ['18 ÷ 4 = 4 r 2 ✗', '21 ÷ 4 = 5 r <b>1</b> ✓', '24 ÷ 4 = 6 r 0 ✗', '26 ÷ 4 = 6 r 2 ✗', 'So she could have made <b>21</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tomás has fewer than 12 marbles. When he puts them in groups of 3, <b>2</b> are left over. When he puts them in groups of 4, <b>1</b> is left over. How many marbles does he have?',
      template: '{0} marbles', blanks: [{ answer: 5, size: 'sm' }],
      hint: 'List the numbers under 12 that leave 1 when divided by 4: 1, 5, 9. Which one leaves 2 when divided by 3?',
      solution: ['Numbers under 12 that leave 1 when divided by 4: 1, 5, 9.', '1 ÷ 3 = 0 r 1 ✗ &nbsp; 5 ÷ 3 = 1 r 2 ✓ &nbsp; 9 ÷ 3 = 3 r 0 ✗', 'Tomás has <b>5</b> marbles.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Between 30 and 40 pupils come to practise the tebe-tebe dance. When they line up in rows of 5, <b>4</b> are left over. When they get into pairs, <b>1</b> pupil has no partner. How many pupils are there?',
      art: lineUps([[5, 4], [2, 1, 'pairs']], { unitWord: 'rows', label: 'Rows of 5: 4 left over. Pairs: 1 left over' }),
      template: '{0} pupils', blanks: [{ answer: 39 }],
      hint: 'Which numbers between 30 and 40 leave 4 when divided by 5? Which of them is odd?',
      solution: ['Between 30 and 40, the numbers that leave 4 when divided by 5 are 34 and 39.', '1 left over in pairs means the number is <b>odd</b>. 34 is even, 39 is odd.', 'There are <b>39</b> pupils. Check: 39 ÷ 5 = 7 r 4 ✓, 39 ÷ 2 = 19 r 1 ✓'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Bui is making a necklace to wear at the dance. When she sorts her beads into groups of 3, <b>2</b> are left over. In groups of 5, <b>4</b> are left over. What is the <b>smallest</b> number of beads she could have?',
      template: '{0} beads', blanks: [{ answer: 14 }],
      hint: 'List numbers that leave 4 when divided by 5: 4, 9, 14, … Test each one with ÷ 3.',
      solution: ['Numbers that leave 4 when divided by 5: 4, 9, 14, 19, …', '4 ÷ 3 = 1 r 1 ✗ &nbsp; 9 ÷ 3 = 3 r 0 ✗ &nbsp; 14 ÷ 3 = 4 r 2 ✓', 'The smallest number is <b>14</b> beads.', 'Another way: both clues are 1 short of a full group, so the number is 1 less than a multiple of 15: 15 − 1 = 14.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'For her nephew\'s wedding, Avó Olinda bakes between 30 and 50 small coconut cakes. When she packs them in boxes of 6, <b>4</b> are left over. In boxes of 8, <b>6</b> are left over. How many cakes did she bake?',
      art: lineUps([[6, 4], [8, 6]], { unitWord: 'boxes', label: 'Boxes of 6: 4 left over. Boxes of 8: 6 left over' }),
      template: '{0} cakes', blanks: [{ answer: 46 }],
      hint: 'How many more cakes would fill the last box each time? Is it the same for both?',
      solution: ['Boxes of 6 with 4 left over: 2 more cakes would fill another box.', 'Boxes of 8 with 6 left over: 2 more would fill another box too.', 'So the number + 2 is a common multiple of 6 and 8: 24, 48, 72, …', 'The number is 22, 46, 70, … Only <b>46</b> is between 30 and 50.', 'Check: 46 ÷ 6 = 7 r 4 ✓, 46 ÷ 8 = 5 r 6 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Between 100 and 150 Grade 4 pupils line up for the flag-raising on Monday morning. In rows of 8, <b>5</b> are left over. In rows of 10, <b>7</b> are left over. How many Grade 4 pupils are there?',
      template: '{0} pupils', blanks: [{ answer: 117 }],
      hint: 'Rows of 10 with 7 left over: the number ends in 7. Which of 107, 117, 127, 137, 147 leaves 5 when divided by 8?',
      solution: ['7 left over in rows of 10 means the number ends in 7: 107, 117, 127, 137 or 147.', '107 ÷ 8 = 13 r 3 ✗ &nbsp; 117 ÷ 8 = 14 r 5 ✓ &nbsp; 127 ÷ 8 = 15 r 7 ✗ &nbsp; 137 ÷ 8 = 17 r 1 ✗ &nbsp; 147 ÷ 8 = 18 r 3 ✗', 'There are <b>117</b> pupils.', 'Shortcut: both rows are 3 short of full, so the number is 3 less than a multiple of 40: 120 − 3 = 117.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Tiu Loi sells limes in small heaps at Taibesi market. In heaps of 3, <b>1</b> lime is left over. In heaps of 4, <b>2</b> are left over. In heaps of 5, <b>3</b> are left over. What is the <b>smallest</b> number of limes he could have?',
      template: '{0} limes', blanks: [{ answer: 58 }],
      hint: 'In each case, how many more would make a full heap? Is it the same every time?',
      solution: ['÷ 3 r 1: 2 short of a full heap. ÷ 4 r 2: 2 short. ÷ 5 r 3: 2 short.', 'So the number + 2 is a common multiple of 3, 4 and 5.', 'The smallest common multiple of 3, 4 and 5 is 60.', 'The number is 60 − 2 = <b>58</b> limes.', 'Check: 58 ÷ 3 = 19 r 1 ✓, 58 ÷ 4 = 14 r 2 ✓, 58 ÷ 5 = 11 r 3 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Before Christmas, a neighbourhood in Liquiçá makes paper stars to hang around its nativity scene. Counted in 3s, <b>2</b> are left over. Counted in 5s, <b>4</b> are left over. Counted in 7s, <b>5</b> are left over. What is the <b>smallest</b> possible number of stars?',
      template: '{0} stars', blanks: [{ answer: 89 }],
      hint: 'First find the numbers that fit the 3s and 5s clues (they go up in 15s). Then test them with ÷ 7.',
      solution: ['3s clue and 5s clue: both are 1 short, so the numbers are 15 − 1 = 14, then 29, 44, 59, 74, 89, … (jumps of 15).', 'Test with ÷ 7: 14 r 0, 29 r 1, 44 r 2, 59 r 3, 74 r 4, 89 r <b>5</b> ✓', 'The smallest number is <b>89</b> stars.', 'Check: 89 ÷ 3 = 29 r 2 ✓, 89 ÷ 5 = 17 r 4 ✓, 89 ÷ 7 = 12 r 5 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The school garden group in Ainaro has grown between 100 and 200 young cabbage plants. In rows of 3, <b>1</b> plant is left over. In rows of 4, <b>1</b> is left over. In rows of 7, <b>none</b> are left over. How many plants are there?',
      art: lineUps([[3, 1], [4, 1], [7, 0]], { label: 'Rows of 3: 1 left over. Rows of 4: 1 left over. Rows of 7: none left over' }),
      template: '{0} plants', blanks: [{ answer: 133 }],
      hint: 'If 1 is left over in rows of 3 and in rows of 4, then the number is 1 more than a multiple of 12. List those numbers and test them with ÷ 7.',
      solution: ['1 left over in rows of 3 and of 4 means the number is 1 more than a common multiple of 3 and 4 (a multiple of 12): 13, 25, 37, 49, …', 'Test with ÷ 7: 13 ✗, 25 ✗, 37 ✗, 49 = 7 × 7 ✓', '49 is the smallest that fits. Now jump by 12 × 7 = 84 to keep all the clues: 49, 133, 217, …', 'Only <b>133</b> is between 100 and 200.', 'Check: 133 ÷ 3 = 44 r 1 ✓, 133 ÷ 4 = 33 r 1 ✓, 133 ÷ 7 = 19 r 0 ✓'] },
  ],
  adult: 'About the story: Ermelinda, Mestre Mariano and their group are made up, but the puzzle behind them is very old. "Find the number from its remainders" puzzles have been told for well over a thousand years, and mathematicians call the idea the <b>Chinese Remainder Theorem</b>. Curriculum link: number and calculation; builds the logical reasoning and problem-solving the national curriculum asks for. Your child needs <b>division with remainder</b> and listing multiples first; question 1 needs nothing more. <b>Extra challenge:</b> combining two or three remainder clues at once (questions 2 to 9 and the story) goes beyond what most Grade 4 classes do, though the short lists in questions 2 and 3 are a gentle first step. Why the jumps work: adding a common multiple of 5 and 7 adds whole rows of 5 and whole rows of 7, so the numbers left over do not change. Because no two of 3, 5 and 7 share a factor bigger than 1, the numbers that fit all three clues are exactly 105 apart, so a range narrower than 105 can hold only one answer. Common mistakes: stopping after checking only one or two clues; jumping by the product of the divisors when a smaller common multiple works (for groups of 6 and 8, jump by 24, not 48); forgetting to use the given range to pick the answer. Tip: put a handful of beans on the table and let your child group them in 3s, then in 5s, and say what is left each time.',
};

export default { t18, t19, S2 };
