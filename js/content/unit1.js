// Unit 1 · Number Sense — original content, set in Timor-Leste.
import * as A from '../art.js';
import { frac, fmt } from '../format.js';
const { svg, kid, leo } = A;

const rd = d => `<span class="rd">${d}</span>`;           // a single dotted digit (raw HTML)
const v = s => `<i>${s}</i>`;                             // italic letter for algebra
const HD = 'font-family="Lilita One, sans-serif" font-weight="800"', TX = 'font-family="Lexend, sans-serif" font-weight="800"';
const WATER = '#bfe3d4';                                  // coconut water

/* ---------- drawings used only in this unit ---------- */
// young coconut with the top cut off; x, y = middle of the base
const coconut = (x, y, s = 1, straw = false) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-24 -30 q-6 30 24 30 q30 0 24 -30z" fill="#5ab14a" ${A.stroke}/><ellipse cx="0" cy="-31" rx="24" ry="9" fill="#fffdf2" ${A.stroke}/><ellipse cx="0" cy="-31" rx="13" ry="4.5" fill="${WATER}"/>
  ${straw ? `<path d="M2 -31 l12 -30" stroke="#d7263d" stroke-width="5" stroke-linecap="round"/>` : ''}</g>`;
// small round cake on a plate, cut into `parts`; the first `gone` pieces are missing
function cake(x, y, parts, gone = 0, r = 46) {
  const wedge = (i, dy, fill, line) => {
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / parts, a1 = a0 + 2 * Math.PI / parts;
    const pt = a => `${(x + r * Math.cos(a)).toFixed(1)} ${(y + dy + r * .55 * Math.sin(a)).toFixed(1)}`;
    return `<path d="M${x} ${y + dy} L${pt(a0)} A${r} ${r * .55} 0 0 1 ${pt(a1)} Z" fill="${fill}" stroke="${line}" stroke-width="2.4" stroke-linejoin="round"/>`;
  };
  const ids = [...Array(parts).keys()].filter(i => i >= gone);
  return `<ellipse cx="${x}" cy="${y + 12}" rx="${r + 14}" ry="${r * .55 + 9}" fill="#fff" ${A.stroke}/>${ids.map(i => wedge(i, 9, '#b9742c', '#7a4718')).join('')}${ids.map(i => wedge(i, 0, '#f6cf7d', '#7a4718')).join('')}`;
}
// one meal: rice and a grilled fish on a stick, with a young coconut beside the plate
const meal = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="46" cy="0" rx="52" ry="14" fill="#fff" ${A.stroke}/><path d="M8 -4 q4 -26 24 -26 q20 0 22 26z" fill="#fffdf2" ${A.stroke} stroke-width="2.4"/>
  <path d="M34 -2 L104 -34" stroke="#b98a4a" stroke-width="5" stroke-linecap="round"/><g transform="translate(66 -17) rotate(-25)"><path d="M-26 0 q22 -20 44 0 l14 -10 v20 l-14 -10 q-22 20 -44 0z" fill="#c9702b" ${A.stroke} stroke-width="2.4"/><circle cx="-14" cy="-2" r="2.4" fill="${A.ink}"/></g>
  ${coconut(136, 10, .95, true)}</g>`;
// a garden with rows of plants: rows = ['m','m','b',…]; each row is one column of dots
const CROP = { m: '#ffb81c', b: '#8fdc6a', p: '#f0713d', '': '#c08a58' };
const plot = (x, y, rows, { w = 98, h = 66 } = {}) => {
  const sx = (w - 8) / rows.length, k = Math.floor((h - 10) / 9);
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#7a4a2a" ${A.stroke}/>${rows.map((c, i) => [...Array(k)].map((_, j) => `<circle cx="${(x + 4 + sx * (i + .5)).toFixed(1)}" cy="${(y + 5 + (h - 10) * (j + .5) / k).toFixed(1)}" r="${(sx * .4).toFixed(1)}" fill="${CROP[c]}"/>`).join('')).join('')}`;
};
const rowsOf = o => Object.entries(o).flatMap(([c, n]) => Array(n).fill(c));
const house = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="6" y="-40" width="68" height="40" fill="#ffe7b8" ${A.stroke}/><path d="M-4 -38 L20 -66 h40 L84 -38z" fill="#b8622b" ${A.stroke}/><rect x="32" y="-26" width="16" height="26" fill="#0b8f8c" ${A.stroke} stroke-width="2.4"/></g>`;

// Long-division "ladder": shows each bring-down step and its remainder
function divSteps(a, b, n, note = '') {
  let r = a % b, rows = '', q = '';
  for (let i = 0; i < n; i++) {
    const t = r * 10, d = Math.floor(t / b), nr = t % b;
    rows += `<tr><td>${t} ÷ ${b}</td><td><b>${d}</b></td><td class="${nr === 0 ? '' : 'hl'}">remainder ${nr}</td></tr>`;
    q += d; r = nr; if (r === 0) break;
  }
  return `<table class="tbl"><thead><tr><th>Divide</th><th>Digit</th><th>Left over</th></tr></thead><tbody>${rows}</tbody></table>${note ? `<small>${note}</small>` : ''}`;
}
function placeTable(rows) {
  // rows: [label, [digits...], index of the digit that decides]
  // The place names stand upright and the cells shrink on narrow screens, so that every column fits on a phone.
  const cols = ['ones', '.', 'tenths', 'hundredths', 'thousandths', '4th place'];
  const pad = 'style="padding:6px clamp(1px, 2vw - 5px, 10px)"';
  const head = cols.map(c => `<th ${pad}><span style="writing-mode:vertical-rl;transform:rotate(180deg);line-height:1.1">${c}</span></th>`).join('');
  const row = ([l, ds, hi]) => `<tr><th ${pad}>${fmt(l)}</th>${ds.map((d, i) => `<td ${pad} class="${hi === i ? 'hl' : ''}">${d}</td>`).join('')}</tr>`;
  return `<table class="tbl" style="font-size:clamp(13px, 4vw, 17px)"><thead><tr><th></th>${head}</tr></thead><tbody>${rows.map(row).join('')}</tbody></table>`;
}

/* ===================== Topic 1 ===================== */
const t01 = {
  id: 't01',
  title: 'Decimals That Stop and Decimals That Go On',
  intro: 'Some divisions finish neatly. Others go on and on forever! Learn to spot the difference and write never-ending decimals the smart way.',
  skills: ['Division', 'Decimals', 'Patterns'],
  art: () => svg('0 0 360 210', `
    <rect width="360" height="210" rx="20" fill="#fff0f5"/>
    ${A.bottle(24, 50, { label: '1 L', color: WATER })}
    <text x="100" y="40" font-family="Lilita One, sans-serif" font-weight="800" font-size="17" fill="${A.ink}">4 friends</text>
    ${[0, 1, 2, 3].map(i => A.cup(98 + i * 50, 52, .5, { color: WATER })).join('')}
    <text x="100" y="135" font-family="Lexend, sans-serif" font-weight="800" font-size="15" fill="#0f7a73">0.25 L each ✓ stops</text>
    <text x="100" y="158" font-family="Lilita One, sans-serif" font-weight="800" font-size="17" fill="${A.ink}">3 friends</text>
    ${[0, 1, 2].map(i => A.cup(98 + i * 50, 165, .66, { h: 34, w: 34, color: WATER })).join('')}
    <text x="262" y="190" font-family="Lexend, sans-serif" font-weight="800" font-size="15" fill="#d6453a">0.333… L ∞</text>`, 'A 1-litre bottle of coconut water shared among 4 cups and among 3 cups'),
  explore: {
    setup: 'On a hot afternoon in Lospalos, Rosa\'s Tia Olinda cuts open young coconuts. She fills a bottle with <b>1 litre</b> of coconut water and shares it equally among the children.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#eef8ff"/><path d="M0 214 q170 -18 340 0 v66 q0 20 -20 20 h-300 q-20 0 -20 -20z" fill="#f2dfb0"/>
      ${A.palm(170, 218, 1.3)}<path d="M62 292 l22 -42 h172 l22 42z" fill="#d9b872" ${A.stroke}/><path d="M76 282 h188 M84 268 h172" stroke="#b98a4a" stroke-width="2"/>
      ${kid('aisyah', { x: 66, y: 130, s: .85, pose: 'wave' })}${kid('weiming', { x: 276, y: 130, s: .85, mood: 'think', pose: 'think' })}
      ${A.bottle(146, 156, { label: '1 L', color: WATER })}${coconut(112, 276, .7)}${coconut(226, 278, .7)}`, 'Rosa and Nino under a palm tree with a 1-litre bottle of coconut water'),
    steps: [
      { who: 'leo', text: 'If <b>4</b> children share 1 L, each gets 1 ÷ 4 litres. Let\'s divide step by step:', art: () => divSteps(1, 4, 6) },
      { who: 'aisyah', text: 'So 1 ÷ 4 = <b>0.25</b>. The remainder became <b>0</b>, so the division <b>stops</b>. This is a <b>terminating decimal</b>.' },
      { who: 'weiming', mood: 'think', text: 'What if only <b>3</b> children share it? Let me try 1 ÷ 3…', art: () => divSteps(1, 3, 4, 'The remainder 1 keeps coming back… it never becomes 0!') },
      { who: 'leo', text: 'Because the remainder 1 keeps coming back, the digit 3 repeats <b>forever</b>: 0.3333… This is a <b>recurring decimal</b>. We write it as [[r:0.(3)]]. The dot means "this digit repeats".' },
      { who: 'chloe', text: 'When a <b>block</b> of digits repeats, put dots on the <b>first and last</b> digits of the block. 0.272727… = [[r:0.(27)]] and 0.142857142857… = [[r:0.(142857)]].' },
      { who: 'arjun', mood: 'think', text: 'Careful! In 1 ÷ 6 = 0.16666…, only the 6 repeats, so we write [[r:0.1(6)]]. Only the repeating part gets the dot.' },
    ],
  },
  keys: [
    { title: 'Terminating decimal', text: 'The division ends because the remainder becomes 0. Example: 3 ÷ 8 = 0.375' },
    { title: 'Recurring decimal', text: 'A digit or block of digits repeats forever. Example: 2 ÷ 3 = 0.666… = [[r:0.(6)]]' },
    { title: 'Where do the dots go?', text: 'One repeating digit gets one dot. A repeating block gets dots on its <b>first</b> and <b>last</b> digits: [[r:0.(36)]] = 0.363636…' },
    { title: 'Finding the 20th digit', text: 'Count how many digits are in the repeating block, then divide the position by that number. The <b>remainder</b> tells you which digit of the block it is.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which of these divisions give a <b>terminating</b> decimal?',
      options: ['3 ÷ 4', '2 ÷ 3', '7 ÷ 8', '5 ÷ 6', '9 ÷ 5'], answer: [0, 2, 4],
      hint: 'Work out each division. Does the remainder ever become 0?',
      solution: ['3 ÷ 4 = 0.75 ✓ stops', '2 ÷ 3 = 0.666… ✗ goes on', '7 ÷ 8 = 0.875 ✓ stops', '5 ÷ 6 = 0.8333… ✗ goes on', '9 ÷ 5 = 1.8 ✓ stops'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tia Celeste cuts <b>5 m</b> of red cloth into <b>8</b> equal strips for the dancers in a tebe-tebe line. How long is each strip?',
      template: '5 ÷ 8 = {0} m', blanks: [{ answer: 0.625 }],
      hint: '5 ÷ 8: start with 50 ÷ 8, then bring down a 0 each time.',
      solution: ['50 ÷ 8 = 6 remainder 2', '20 ÷ 8 = 2 remainder 4', '40 ÷ 8 = 5 remainder 0, so it stops.', 'Each strip is <b>0.625 m</b> long.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work out 5 ÷ 9. Write the first three decimal places.',
      template: '5 ÷ 9 = 0.{0}{1}{2}…', blanks: [{ answer: 5, size: 'sm' }, { answer: 5, size: 'sm' }, { answer: 5, size: 'sm' }],
      hint: '50 ÷ 9 = 5 remainder 5. What happens next?',
      solution: ['50 ÷ 9 = 5 remainder 5', 'The remainder is 5 again, so the next step is 50 ÷ 9 again.', 'So 5 ÷ 9 = 0.555… = [[r:0.(5)]]'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'How do we write 0.272727… using recurring dots?',
      options: ['[[r:0.(27)]]', '[[r:0.2(7)]]', `0.${rd(2)}7`, '[[r:0.(272)]]'], answer: 0,
      hint: 'Which block of digits repeats? Put dots on its first and last digits.',
      solution: 'The block <b>27</b> repeats, so the dots go on the 2 and the 7: [[r:0.(27)]]. ([[r:0.2(7)]] would mean 0.27777…)' },
    { id: 'e', level: 2, type: 'mcq', prompt: '1 ÷ 6 = 0.16666… Which is the correct way to write it?',
      options: ['[[r:0.(16)]]', '[[r:0.1(6)]]', `0.${rd(1)}6`, '0.17'], answer: 1,
      hint: 'Does the 1 repeat, or only the 6?',
      solution: 'Only the 6 repeats, so only the 6 gets a dot: [[r:0.1(6)]]. Note: [[r:0.(16)]] means 0.161616…, which is a different number. 0.17 is only a rounded value.' },
    { id: 'f', level: 2, type: 'blanks', prompt: '4 ÷ 11 = 0.363636… = [[r:0.(36)]]. What is the <b>10th</b> digit after the decimal point?',
      template: 'The 10th digit is {0}.', blanks: [{ answer: 6, size: 'sm' }],
      hint: 'The block "36" has 2 digits. Which digit sits in the odd places, and which in the even places?',
      solution: ['Places 1, 3, 5, … are 3. Places 2, 4, 6, … are 6.', '10 is even (10 ÷ 2 = 5 remainder 0), so it is the <b>last</b> digit of the block.', 'The 10th digit is <b>6</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '1 ÷ 7 = [[r:0.(142857)]]. What is the <b>20th</b> digit after the decimal point?',
      template: 'The 20th digit is {0}.', blanks: [{ answer: 4, size: 'sm' }],
      hint: 'The block 142857 has 6 digits. Work out 20 ÷ 6.',
      solution: ['The repeating block 1 4 2 8 5 7 has 6 digits.', '20 ÷ 6 = 3 remainder 2: three full blocks, then 2 more digits.', 'The 2nd digit of the block is <b>4</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '3 ÷ 7 = [[r:0.(428571)]]. Find the <b>sum</b> of the first 12 digits after the decimal point.',
      template: 'Sum = {0}', blanks: [{ answer: 54 }],
      hint: '12 digits make exactly 2 repeating blocks.',
      solution: ['One block: 4 + 2 + 8 + 5 + 7 + 1 = 27', '12 digits = 2 blocks, so the sum is 27 × 2 = <b>54</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Using 3 ÷ 7 = [[r:0.(428571)]] again: what is the <b>2026th</b> digit after the decimal point?',
      template: 'The 2026th digit is {0}.', blanks: [{ answer: 5, size: 'sm' }],
      hint: 'The block has 6 digits. Find the remainder when 2026 is divided by 6.',
      solution: ['2026 ÷ 6 = 337 remainder 4 (because 6 × 337 = 2022).', 'So the 2026th digit is the 4th digit of the block 4 2 8 <b>5</b> 7 1.', 'The answer is <b>5</b>.'] },
  ],
  adult: 'Curriculum link: number and calculation. This is an <b>extra challenge</b>: it goes beyond what most Grade 4 classes do. Your child first needs to divide with remainders and to read tenths, hundredths and thousandths. The key idea: a decimal stops when the remainder becomes 0, and it repeats once a remainder we have already seen comes back. Common mistakes: putting a dot on a digit that does not repeat (1 ÷ 6 is [[r:0.1(6)]], not [[r:0.(16)]]), and thinking that 0.33 is exactly one third. Tip: share 10 stones among 3 people. Each gets 3 and 1 is left over. Swap that 1 for 10 new stones and share again: 1 is left over every time, and it never ends!',
};

/* ===================== Topic 2 ===================== */
const t02 = {
  id: 't02',
  title: 'Comparing Recurring Decimals',
  intro: 'Which is bigger, [[r:0.(3)]] or 0.33? It\'s a closer race than you think! Learn a sure-fire way to compare decimals that go on forever.',
  skills: ['Place value', 'Comparing', 'Ordering'],
  art: () => svg('-10 0 340 250', `<rect x="-10" width="340" height="250" rx="20" fill="#f1edff"/>${A.balance('0.33', '0.333…', 7)}`, 'A balance scale comparing 0.33 and 0.333…'),
  explore: {
    setup: 'It is raining hard in Dili, so Mestra Filomena\'s class plays a number game indoors. Each pupil picks a number card from a basket. <b>The bigger number wins!</b> Zélia picks [[r:0.(3)]] and Tomás picks 0.33.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff6e4"/>
      <g transform="translate(40 20) rotate(-6)"><rect width="110" height="70" rx="12" fill="#fff" stroke="${A.ink}" stroke-width="3"/><text x="55" y="48" text-anchor="middle" font-family="Lilita One, sans-serif" font-weight="800" font-size="30" fill="#f0523d">0.3̇</text></g>
      <g transform="translate(190 20) rotate(5)"><rect width="110" height="70" rx="12" fill="#fff" stroke="${A.ink}" stroke-width="3"/><text x="55" y="48" text-anchor="middle" font-family="Lilita One, sans-serif" font-weight="800" font-size="30" fill="#0b8f8c">0.33</text></g>
      ${kid('chloe', { x: 95, y: 150, s: .85, pose: 'think', mood: 'think' })}${kid('arjun', { x: 245, y: 150, s: .85, pose: 'wave' })}`, 'Zélia and Tomás holding number cards'),
    steps: [
      { who: 'chloe', mood: 'think', text: 'They look almost the same… Who wins?' },
      { who: 'leo', text: 'Write the recurring decimal out in full, then line up the digits by place value:',
        art: () => placeTable([['[[r:0.(3)]]', ['0', '.', '3', '3', '3', '3…'], 4], ['0.33', ['0', '.', '3', '3', '0', '0'], 4]]) },
      { who: 'arjun', text: 'The ones, tenths and hundredths are the same. In the <b>thousandths</b> place, 3 &gt; 0. So [[r:0.(3)]] &gt; 0.33, and Zélia wins!' },
      { who: 'leo', text: 'Round 2: [[r:0.(15)]] or [[r:0.1(5)]]? Write both out:',
        art: () => placeTable([['[[r:0.(15)]]', ['0', '.', '1', '5', '1', '5…'], 4], ['[[r:0.1(5)]]', ['0', '.', '1', '5', '5', '5…'], 4]]) },
      { who: 'weiming', text: 'The first difference is in the thousandths place: 1 &lt; 5. So [[r:0.(15)]] &lt; [[r:0.1(5)]].' },
      { who: 'aisyah', text: '<b>My tip:</b> write out a few more digits than the longest decimal has, then compare from the left. The first place that is different decides!' },
    ],
  },
  keys: [
    { title: 'Write it out', text: 'Change each recurring decimal into its long form: [[r:0.2(7)]] = 0.27777…' },
    { title: 'Line up the places', text: 'Line up the decimal points. Fill empty places of a terminating decimal with 0s: 0.33 = 0.3300' },
    { title: 'Compare from the left', text: 'Start at the biggest place value. The <b>first</b> digit that is different tells you which number is bigger.' },
    { title: 'Same start, different repeat', text: '[[r:0.(15)]] and [[r:0.1(5)]] both start 0.15…, so look further along to find the difference.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [['[[r:0.(6)]]', '0.66', '>'], ['0.5', '[[r:0.(4)]]', '>'], ['0.12', '[[r:0.(12)]]', '<']],
      hint: 'Write each recurring decimal to 4 decimal places first.',
      solution: ['0.6666… &gt; 0.6600', '0.5000 &gt; 0.4444…', '0.1200 &lt; 0.1212…'] },
    { id: 'b', level: 2, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [['[[r:0.(27)]]', '[[r:0.2(7)]]', '<'], ['[[r:0.(31)]]', '[[r:0.3(1)]]', '>'], ['[[r:1.(08)]]', '[[r:1.0(8)]]', '<']],
      hint: 'Both numbers in each pair start the same. Write out 6 decimal places.',
      solution: ['0.272727… &lt; 0.277777… (thousandths: 2 &lt; 7)', '0.313131… &gt; 0.311111… (thousandths: 3 &gt; 1)', '1.080808… &lt; 1.088888… (thousandths: 0 &lt; 8)'] },
    { id: 'c', level: 2, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [['[[r:0.4(5)]]', '0.455', '>'], ['[[r:2.(3)]]', '[[r:2.(32)]]', '>'], ['0.909', '[[r:0.(90)]]', '<']],
      hint: 'Fill the empty places of a terminating decimal with zeros: 0.455 = 0.455000',
      solution: ['0.45555… &gt; 0.45500 (4th place: 5 &gt; 0)', '2.3333… &gt; 2.3232… (hundredths: 3 &gt; 2)', '0.909000 &lt; 0.909090… (5th place: 0 &lt; 9)'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which number is the <b>greatest</b>?',
      options: ['[[r:0.(45)]]', '[[r:0.4(5)]]', '0.455', '[[r:0.(4)]]'], answer: 1,
      hint: 'Write each one to 5 decimal places and compare.',
      solution: ['[[r:0.(45)]] = 0.45454…', '[[r:0.4(5)]] = 0.45555…', '0.455 = 0.45500', '[[r:0.(4)]] = 0.44444…', 'The greatest is <b>[[r:0.4(5)]]</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which list is in order from <b>smallest to greatest</b>?',
      options: ['0.303, [[r:0.(30)]], 0.33, [[r:0.(3)]]', '[[r:0.(30)]], 0.303, 0.33, [[r:0.(3)]]', '0.303, [[r:0.(30)]], [[r:0.(3)]], 0.33', '0.33, [[r:0.(3)]], 0.303, [[r:0.(30)]]'], answer: 0,
      hint: 'Write all four numbers to 6 decimal places.',
      solution: ['0.303 = 0.303000', '[[r:0.(30)]] = 0.303030…', '0.33 = 0.330000', '[[r:0.(3)]] = 0.333333…', 'So: 0.303 &lt; [[r:0.(30)]] &lt; 0.33 &lt; [[r:0.(3)]]'] },
    { id: 'f', level: 3, type: 'mcq', prompt: 'Add recurring dots to 0.1234 to make the <b>greatest</b> possible number. Which is it?',
      options: ['[[r:0.123(4)]]', '[[r:0.12(34)]]', '[[r:0.1(234)]]', '[[r:0.(1234)]]'], answer: 0,
      hint: 'All four start with 0.1234. Look at the 5th decimal place of each.',
      solution: ['[[r:0.123(4)]] = 0.12344…', '[[r:0.12(34)]] = 0.12343…', '[[r:0.1(234)]] = 0.12342…', '[[r:0.(1234)]] = 0.12341…', 'Compare the 5th place: 4 &gt; 3 &gt; 2 &gt; 1, so <b>[[r:0.123(4)]]</b> is greatest.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Now add dots to 0.1234 to make the <b>smallest</b> possible number.',
      options: ['[[r:0.123(4)]]', '[[r:0.12(34)]]', '[[r:0.1(234)]]', '[[r:0.(1234)]]'], answer: 3,
      hint: 'Use what you found in the last question.',
      solution: 'The 5th decimal places are 4, 3, 2 and 1. The smallest is <b>[[r:0.(1234)]]</b> = 0.12341234…' },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A digit is missing from 0.6☐7. How many different digits (0 to 9) can go in the box so that 0.6☐7 is <b>smaller</b> than [[r:0.(6)]]?',
      template: '{0} digits', blanks: [{ answer: 6, size: 'sm' }],
      hint: '[[r:0.(6)]] = 0.6666… Try the box as 5, then 6, then 7.',
      solution: ['[[r:0.(6)]] = 0.6666…', 'If the box is 0 to 5, then 0.6☐7 &lt; 0.66, so it is smaller. ✓', 'If the box is 6: 0.667 &gt; 0.6666…, so it is <b>not</b> smaller.', 'If the box is 7, 8 or 9, it is bigger.', 'So <b>6</b> digits work: 0, 1, 2, 3, 4, 5.'] },
  ],
  adult: 'Curriculum link: number and calculation. Comparing decimals place by place is the base; recurring decimals are an <b>extra challenge</b> that goes beyond what most Grade 4 classes do. The new step is to make the "hidden" digits visible by writing the decimal out in full. Common mistakes: thinking [[r:0.(15)]] and [[r:0.1(5)]] are equal because they start the same way, and thinking a decimal with more digits is always bigger. Tip: write the digits 0 to 9 on slips of paper and take turns to build decimals such as 0.☐☐☐. Compare from the left, one place at a time.',
};

/* ===================== Topic 3 ===================== */
const cakeArt = () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#fff4dd"/>
  <path d="M0 26 q90 26 180 0 t180 0" fill="none" stroke="${A.ink}" stroke-width="2.5"/>${[20, 64, 108, 152, 196, 240, 284, 328].map((x, i) => `<path d="M${x} ${[34, 39, 36, 29, 22, 13, 14, 20][i]} h22 l-11 24z" fill="${['#f0523d', '#0b8f8c', '#ffb81c', '#5ab14a'][i % 4]}" ${A.stroke} stroke-width="2"/>`).join('')}
  ${cake(100, 116, 4, 0, 56)}${cake(258, 116, 4, 1, 56)}
  <text x="180" y="202" text-anchor="middle" ${HD} font-size="21" fill="${A.ink}">7 quarters = 1¾ cakes</text>`, 'Two round cakes cut into quarters, with 7 pieces left');
const t03 = {
  id: 't03',
  title: 'Proper Fractions, Improper Fractions and Mixed Numbers',
  intro: 'At a family party, every small round cake is cut into equal pieces. What do we write when a plate holds <i>more</i> than one whole cake? Meet improper fractions and mixed numbers!',
  skills: ['Fractions', 'Mixed numbers', 'Converting'],
  art: cakeArt,
  explore: {
    setup: 'It is Rosa\'s cousin\'s First Communion in Lospalos, and her friends have come too. Tia Lurdes cuts every small round cake into <b>4 equal pieces</b>. Each piece is [[f:1/4]] of a cake. The children carry the cake to the mats where people are sitting.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff4dd"/>
      <path d="M0 22 q85 24 170 0 t170 0" fill="none" stroke="${A.ink}" stroke-width="2.5"/>${[16, 62, 108, 154, 200, 246, 292].map((x, i) => `<path d="M${x} ${[29, 34, 31, 24, 15, 10, 13][i]} h22 l-11 24z" fill="${['#f0523d', '#0b8f8c', '#ffb81c', '#5ab14a'][i % 4]}" ${A.stroke} stroke-width="2"/>`).join('')}
      ${kid('aisyah', { x: 74, y: 112, s: .9, pose: 'wave' })}${kid('weiming', { x: 236, y: 112, s: .9, pose: 'cheer' })}
      ${A.table(14, 226, 312)}${cake(74, 200, 4, 1, 28)}${cake(190, 200, 4, 0, 28)}${cake(280, 200, 4, 1, 28)}`, 'Rosa with 3 quarter pieces of cake and Nino with 7 quarter pieces'),
    steps: [
      { who: 'aisyah', text: 'I take 3 pieces to Grandmother\'s mat. That\'s [[f:3/4]] of a cake. The numerator (3) is <b>smaller</b> than the denominator (4), so [[f:3/4]] is a <b>proper fraction</b>. It is less than 1 whole.',
        art: () => A.fractionCircles(4, 3, 1, { label: 'three quarters' }) },
      { who: 'weiming', text: 'The cousins\' mat is full, so I take 7 pieces! That\'s [[f:7/4]] of a cake.',
        art: () => A.fractionCircles(4, 7, 2, { label: 'seven quarters' }) },
      { who: 'leo', text: 'In [[f:7/4]], the numerator is <b>bigger than or equal to</b> the denominator. It is an <b>improper fraction</b>, which means 1 whole or more.' },
      { who: 'arjun', text: '7 quarters = 4 quarters + 3 quarters = 1 whole and [[f:3/4]]. We write this as the <b>mixed number</b> [[m:1 3/4]]. Quick way: 7 ÷ 4 = 1 remainder 3.' },
      { who: 'chloe', text: 'Going back the other way: [[m:2 1/3]]. 2 wholes = 6 thirds, plus 1 third = 7 thirds = [[f:7/3]]. Shortcut: 2 × 3 + 1 = 7.' },
    ],
  },
  keys: [
    { title: 'Proper fraction', text: 'Numerator smaller than denominator, so it is less than 1. Examples: [[f:3/4]], [[f:2/5]]' },
    { title: 'Improper fraction', text: 'Numerator bigger than or <b>equal to</b> the denominator, so it is 1 or more. Examples: [[f:7/4]], [[f:5/5]]' },
    { title: 'Improper → mixed', text: 'Divide the numerator by the denominator. [[f:11/4]]: 11 ÷ 4 = 2 remainder 3, so it is [[m:2 3/4]]' },
    { title: 'Mixed → improper', text: 'Whole × denominator + numerator. [[m:3 2/5]]: 3 × 5 + 2 = 17, so it is [[f:17/5]]' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which of these are <b>improper fractions</b>?',
      options: ['[[f:5/3]]', '[[f:3/5]]', '[[f:8/8]]', '[[m:1 1/2]]', '[[f:9/4]]'], answer: [0, 2, 4],
      hint: 'An improper fraction has a numerator that is bigger than <b>or equal to</b> its denominator. A mixed number is not an improper fraction.',
      solution: ['[[f:5/3]]: 5 ≥ 3 ✓', '[[f:3/5]]: proper ✗', '[[f:8/8]]: 8 = 8 ✓ (it equals 1 whole)', '[[m:1 1/2]] is a mixed number ✗', '[[f:9/4]]: 9 ≥ 4 ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Write [[f:11/4]] as a mixed number.',
      template: '[[f:11/4]] = {m:0,1,2}', blanks: [{ answer: 2, label: 'whole number' }, { answer: 3, label: 'numerator' }, { answer: 4, label: 'denominator' }],
      hint: 'How many 4s are in 11? What is left over?',
      solution: ['11 ÷ 4 = 2 remainder 3', 'So [[f:11/4]] = [[m:2 3/4]]'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Write [[m:3 2/5]] as an improper fraction.',
      template: '[[m:3 2/5]] = {f:0,1}', blanks: [{ answer: 17, label: 'numerator' }, { answer: 5, label: 'denominator' }],
      hint: '3 wholes = how many fifths?',
      solution: ['3 wholes = 15 fifths', '15 fifths + 2 fifths = 17 fifths', '[[m:3 2/5]] = [[f:17/5]]'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Each circle is <b>1 whole</b>. Write the shaded part as an improper fraction <b>and</b> as a mixed number.',
      art: A.fractionCircles(6, 17, 3, { color: '#3fa7d6', label: '17 sixths shaded' }),
      template: '{f:0,1} = {m:2,3,4}', blanks: [{ answer: 17 }, { answer: 6 }, { answer: 2 }, { answer: 5 }, { answer: 6 }],
      hint: 'Each circle has 6 equal parts. Count all the shaded parts.',
      solution: ['Each circle is cut into 6 parts, so each part is [[f:1/6]].', 'Shaded parts: 6 + 6 + 5 = 17, so the shaded part is [[f:17/6]].', '17 ÷ 6 = 2 remainder 5, so [[f:17/6]] = [[m:2 5/6]].'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Avó Joaninha makes <b>23</b> katupa (rice cooked in palm-leaf parcels). She ties them in bundles of <b>4</b>. How many bundles is that? Write your answer as a mixed number.',
      template: '{m:0,1,2} bundles', blanks: [{ answer: 5 }, { answer: 3 }, { answer: 4 }],
      hint: '23 ÷ 4 = ? remainder ? The leftover katupa make part of a bundle.',
      solution: ['23 ÷ 4 = 5 remainder 3', 'There are 5 full bundles, and the next bundle has 3 of its 4 katupa.', 'That is [[m:5 3/4]] bundles.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A fraction has denominator 7 and is an <b>improper</b> fraction. What is the <b>smallest</b> possible numerator?',
      template: 'Smallest numerator = {0}', blanks: [{ answer: 7, size: 'sm' }],
      hint: 'An improper fraction can have its numerator <b>equal</b> to its denominator.',
      solution: 'The numerator must be 7 or more. The smallest is <b>7</b>, giving [[f:7/7]] = 1.' },
    { id: 'g', level: 2, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [['[[f:9/4]]', '[[m:2 1/3]]', '<'], ['[[f:10/5]]', '2', '='], ['[[m:1 5/6]]', '[[f:11/6]]', '='], ['[[f:13/3]]', '[[m:4 1/2]]', '<']],
      hint: 'Change the improper fractions into mixed numbers first, then compare the parts.',
      solution: ['[[f:9/4]] = [[m:2 1/4]], and [[f:1/4]] &lt; [[f:1/3]], so [[f:9/4]] &lt; [[m:2 1/3]]', '[[f:10/5]] = 10 ÷ 5 = 2', '[[m:1 5/6]] = (6 + 5) sixths = [[f:11/6]]', '[[f:13/3]] = [[m:4 1/3]], and [[f:1/3]] &lt; [[f:1/2]], so [[f:13/3]] &lt; [[m:4 1/2]]'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Which fraction lies <b>between</b> 3 and [[m:3 1/2]]?',
      options: ['[[f:13/4]]', '[[f:15/4]]', '[[f:7/2]]', '[[f:11/4]]'], answer: 0,
      hint: 'Change each one into a mixed number.',
      solution: ['[[f:13/4]] = [[m:3 1/4]] ✓ (between 3 and [[m:3 1/2]])', '[[f:15/4]] = [[m:3 3/4]] is too big', '[[f:7/2]] = [[m:3 1/2]] exactly, which is not <i>between</i>', '[[f:11/4]] = [[m:2 3/4]] is too small'] },
    { id: 'i', level: 3, type: 'blanks', prompt: `${v('a')} is a whole number. ${frac(v('a'), 5)} is an <b>improper</b> fraction, but ${frac(v('a'), 8)} is a <b>proper</b> fraction. How many possible values of ${v('a')} are there?`,
      template: '{0} values', blanks: [{ answer: 3, size: 'sm' }],
      hint: `For ${frac(v('a'), 5)} to be improper, ${v('a')} must be at least 5. For ${frac(v('a'), 8)} to be proper, ${v('a')} must be less than 8.`,
      solution: [`Improper ${frac(v('a'), 5)} means ${v('a')} ≥ 5.`, `Proper ${frac(v('a'), 8)} means ${v('a')} &lt; 8.`, `So ${v('a')} can be 5, 6 or 7: <b>3</b> values.`] },
  ],
  adult: 'Curriculum link: number and calculation (fractions). Your child first needs to know what the top and bottom numbers of a fraction mean. This page builds the step from "part of one whole" to "more than one whole", and the link between fractions and division. Common mistakes: thinking a fraction is always less than 1, forgetting that [[f:5/5]] counts as improper, and counting all the pieces drawn as the denominator ([[f:7/8]] instead of [[f:7/4]] for two cakes). Tip: cut bananas or bread rolls into equal pieces, count the pieces first ("7 quarters"), then put them back together ("1 whole and 3 quarters").',
};

/* ===================== Topic 4 ===================== */
const mealArt = () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#e6f7f5"/><path d="M0 168 q45 -10 90 0 t90 0 t90 0 t90 0 v32 q0 20 -20 20 h-320 q-20 0 -20 -20z" fill="#bfe9e6"/>
  <text x="100" y="54" text-anchor="middle" ${HD} font-size="22" fill="${A.ink}">1 meal = $4</text>${meal(16, 128, 1.05)}
  ${A.mysteryBox(238, 60, 'n', 1.05)}
  <text x="280" y="186" text-anchor="middle" ${HD} font-size="20" fill="#8f2f9e">n meals = $4n</text>`, 'One meal of rice, grilled fish and a young coconut costs 4 dollars; a mystery box labelled n');
const t04 = {
  id: 't04',
  title: 'Using Letters to Stand for Numbers',
  intro: 'What if you don\'t know a number yet? Give it a letter! Letters let us write rules that work for <i>any</i> number.',
  skills: ['Patterns', 'Expressions', 'Substitution'],
  art: mealArt,
  explore: {
    setup: 'Zélia helps her Tia Manuela at a food stall by Areia Branca beach. One meal (rice, grilled fish and a young coconut to drink) costs <b>$4</b>.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#e6f7f5"/><path d="M0 176 q42 -10 85 0 t85 0 t85 0 t85 0 v60 h-340z" fill="#7fd0cc"/><path d="M0 214 h340 v66 q0 20 -20 20 h-300 q-20 0 -20 -20z" fill="#ffe7b8"/>
      ${A.palm(176, 222, .95)}
      <rect x="30" y="14" width="280" height="58" rx="12" fill="#fff" ${A.stroke}/>
      <text x="170" y="40" text-anchor="middle" ${HD} font-size="18" fill="#0b8f8c">1 meal = $4</text>
      <text x="170" y="61" text-anchor="middle" ${TX} font-size="14" fill="${A.ink}">rice + grilled fish + coconut</text>
      ${kid('chloe', { x: 70, y: 126, s: .85, pose: 'think', mood: 'think' })}
      ${leo({ x: 268, y: 130, s: .72, pose: 'wave' })}
      ${A.table(16, 238, 308)}${meal(34, 228, .8)}${A.mysteryBox(232, 170, 'n', .8)}`, 'Zélia and Lenu at a beach food stall with one meal and a mystery box labelled n'),
    steps: [
      { who: 'weiming', text: '2 meals cost 2 × $4 = $8. 5 meals cost 5 × $4 = $20. Easy!' },
      { who: 'chloe', mood: 'think', text: 'But in the morning, Tia doesn\'t know yet how many meals she will sell. How do we write the money she will get?' },
      { who: 'leo', text: 'Use a letter! Let <b>n</b> stand for the number of meals. The money is n × 4 dollars. In maths we write this as <b>4n</b>, with the number first and no × sign.',
        art: () => `<table class="tbl"><tr><th>Number of meals</th><td>1</td><td>2</td><td>3</td><td>5</td><td><i>n</i></td></tr><tr><th>Money ($)</th><td>4</td><td>8</td><td>12</td><td>20</td><td><b>4<i>n</i></b></td></tr></table>` },
      { who: 'arjun', text: 'If she sells 7 meals, put 7 in place of n: 4 × 7 = <b>$28</b>. This is called <b>substituting</b>.' },
      { who: 'aisyah', text: 'Letters can stand for other things too. If I am <i>a</i> years old and my brother is 3 years older, he is <b><i>a</i> + 3</b> years old.' },
    ],
  },
  keys: [
    { title: 'A letter is a number', text: 'A letter such as <i>n</i> stands for a number we don\'t know yet, or a number that can change.' },
    { title: 'Short ways to write', text: '4 × <i>n</i> is written <b>4<i>n</i></b>. <i>n</i> + <i>n</i> + <i>n</i> = <b>3<i>n</i></b>.' },
    { title: 'Substitute', text: 'To find the value, replace the letter with the number. If <i>n</i> = 7, then 4<i>n</i> = 4 × 7 = 28.' },
    { title: 'Words → letters', text: '"5 more than <i>a</i>" = <i>a</i> + 5 · "<i>m</i> take away 7" = <i>m</i> − 7 · "3 times <i>b</i>" = 3<i>b</i>' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: `A box holds 12 candles. For All Souls' Day, a family buys ${v('b')} boxes. How many candles is that?`,
      options: [`12${v('b')}`, `${v('b')} + 12`, `12 − ${v('b')}`, `${v('b')} ÷ 12`], answer: 0,
      hint: 'How many candles are in 2 boxes? In 3 boxes? What do you do each time?',
      solution: `2 boxes: 12 × 2. 3 boxes: 12 × 3. So ${v('b')} boxes: 12 × ${v('b')} = <b>12${v('b')}</b> candles.` },
    { id: 'b', level: 1, type: 'blanks', prompt: `If ${v('x')} = 5, what is the value of 4${v('x')} + 3?`,
      template: `4${v('x')} + 3 = {0}`, blanks: [{ answer: 23 }],
      hint: `4${v('x')} means 4 × ${v('x')}. Multiply first, then add.`,
      solution: ['4 × 5 = 20', '20 + 3 = <b>23</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: `Tiu Mariano had $${v('m')}. He spent $7 on nails and wire to mend a fence. How much money does he have left?`,
      options: [`$(${v('m')} − 7)`, `$(${v('m')} + 7)`, `$(7 − ${v('m')})`, `$7${v('m')}`], answer: 0,
      hint: 'Spending money means taking away.',
      solution: `He started with $${v('m')} and took away $7, so he has <b>$(${v('m')} − 7)</b> left.` },
    { id: 'd', level: 2, type: 'blanks', prompt: `The school garden is a rectangle ${v('l')} m long and 6 m wide. The fence all the way around it is 2 × (${v('l')} + 6) m long. Find the length of the fence when ${v('l')} = 9.`,
      template: 'Fence = {0} m', blanks: [{ answer: 30 }],
      hint: 'Work out the brackets first: 9 + 6.',
      solution: ['9 + 6 = 15', '2 × 15 = <b>30 m</b>'] },
    { id: 'e', level: 2, type: 'mcq', prompt: `Anita is ${v('y')} years old. Her father is 30 years older than her. How old will her father be in 5 years' time?`,
      options: [`${v('y')} + 35`, `${v('y')} + 30`, `${v('y')} + 5`, `35${v('y')}`], answer: 0,
      hint: `First write her father's age now. Then add 5 years.`,
      solution: [`Father's age now: ${v('y')} + 30`, `In 5 years: ${v('y')} + 30 + 5 = <b>${v('y')} + 35</b>`] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Fill in the missing numbers.',
      template: `${v('m')} + ${v('m')} + ${v('m')} + ${v('m')} = {0}${v('m')} &nbsp;&nbsp;&nbsp; 5${v('k')} − 2${v('k')} = {1}${v('k')}`, blanks: [{ answer: 4, size: 'sm' }, { answer: 3, size: 'sm' }],
      hint: `5${v('k')} means 5 lots of ${v('k')}. Take away 2 lots of ${v('k')}.`,
      solution: [`4 lots of ${v('m')} = 4${v('m')}`, `5 lots of ${v('k')} − 2 lots of ${v('k')} = 3 lots of ${v('k')} = 3${v('k')}`] },
    { id: 'g', level: 3, type: 'mcq', prompt: `On Atauro, Nino's uncle makes a rack for drying fish. He joins bamboo sticks into squares in a row. Squares next to each other share a stick. Which expression gives the number of sticks needed for ${v('n')} squares?`,
      art: A.matchPattern([1, 2, 3]).replaceAll('ice-cream sticks', 'bamboo sticks'),
      options: [`4${v('n')}`, `3${v('n')} + 1`, `${v('n')} + 3`, `3${v('n')} + 4`], answer: 1,
      hint: 'Count the sticks: 1 square needs 4, 2 squares need 7, 3 squares need 10. How many more sticks does each new square need?',
      solution: ['Sticks: 4, 7, 10, … Each new square adds 3 sticks.', 'Think of it as 1 starting stick, plus 3 sticks for every square.', `So ${v('n')} squares need <b>3${v('n')} + 1</b> sticks. Check: when ${v('n')} = 3, 3 × 3 + 1 = 10 ✓`] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Using the same pattern, how many bamboo sticks are needed to make <b>20</b> squares in a row?',
      template: '{0} sticks', blanks: [{ answer: 61 }],
      hint: `Substitute ${v('n')} = 20 into 3${v('n')} + 1.`,
      solution: ['3 × 20 + 1 = 60 + 1 = <b>61</b> sticks'] },
    { id: 'i', level: 3, type: 'blanks', prompt: `${v('a')} + ${v('b')} = 15 and ${v('a')} − ${v('b')} = 3. Find ${v('a')} and ${v('b')}.`,
      template: `${v('a')} = {0} &nbsp;&nbsp; ${v('b')} = {1}`, blanks: [{ answer: 9, size: 'sm' }, { answer: 6, size: 'sm' }],
      hint: `${v('a')} is 3 more than ${v('b')}. Two numbers add up to 15 and differ by 3…`,
      solution: [`If we take away the difference: 15 − 3 = 12 is two lots of ${v('b')}.`, `${v('b')} = 12 ÷ 2 = 6`, `${v('a')} = 6 + 3 = 9. Check: 9 + 6 = 15 ✓, 9 − 6 = 3 ✓`] },
  ],
  adult: 'Curriculum link: number and calculation; this is a first look at algebra, an <b>extra challenge</b> beyond what most Grade 4 classes do. Your child needs the times tables and simple number patterns. The aim is to see a letter as "a number we haven\'t decided yet", and to write short expressions and put numbers into them. Common mistakes: reading 4<i>n</i> as "forty-something" when <i>n</i> is a digit (if <i>n</i> = 7, 4<i>n</i> is 28, not 47), and mixing up "3 more than" with "3 times". Tip: hide some beans under a cup and call them <i>n</i>. Put 3 more beans beside the cup: that is <i>n</i> + 3. Lift the cup, count, and work out the total.',
};

/* ===================== Maths in Life: Spread the Risk ===================== */
const L1art = () => svg('0 0 400 250', `<rect width="400" height="250" rx="20" fill="#e9f7ff"/>
  <text x="38" y="58" text-anchor="middle" ${HD} font-size="20" fill="#d6453a">Plan</text><text x="38" y="82" text-anchor="middle" ${HD} font-size="26" fill="#d6453a">A</text>
  <text x="38" y="154" text-anchor="middle" ${HD} font-size="20" fill="#0f7a73">Plan</text><text x="38" y="178" text-anchor="middle" ${HD} font-size="26" fill="#0f7a73">B</text>
  ${['m', 'b', 'p'].map((c, i) => plot(76 + i * 108, 24, rowsOf({ [c]: 12 }))).join('')}
  <path d="M70 106 h320" stroke="#b9d7ee" stroke-width="3" stroke-dasharray="8 8"/>
  ${[0, 1, 2].map(i => plot(76 + i * 108, 122, rowsOf({ m: 4, b: 4, p: 4 }))).join('')}
  ${[['m', 'maize'], ['b', 'beans'], ['p', 'pumpkin']].map(([c, t], i) => `<circle cx="${92 + i * 104}" cy="220" r="9" fill="${CROP[c]}" ${A.stroke} stroke-width="2.4"/><text x="${108 + i * 104}" y="226" ${TX} font-size="17" fill="${A.ink}">${t}</text>`).join('')}`, 'Three gardens with 12 rows each. Plan A: one crop in each garden. Plan B: every garden has 4 rows of maize, 4 of beans and 4 of pumpkin');
const L1 = {
  id: 'L1',
  title: 'Spread the Risk',
  intro: 'Why do people say "don\'t put all your eggs in one basket"? A family with three gardens, and a river that floods, show us why.',
  skills: ['Reasoning', 'Sharing equally', 'Real life'],
  art: L1art,
  explore: {
    setup: 'Tomás\'s family has <b>3 gardens</b> of the same size: one beside the river, one on the hillside and one next to the house. When the first rains come, they will plant <b>12 rows of maize</b>, <b>12 rows of beans</b> and <b>12 rows of pumpkins</b>. Each garden has space for 12 rows. In the wet season the river can flood, so Tomás and his friends help the family think: what should go where?',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#dff1fb"/>${A.cloud(20, 26, .9)}${A.cloud(110, 34, .6)}
      <path d="M96 168 Q200 10 340 96 V170 H96z" fill="#8fcf7a"/><path d="M0 150 q170 -14 340 0 v130 q0 20 -20 20 h-300 q-20 0 -20 -20z" fill="#b9e39f"/>
      <path d="M0 149 h20 q22 30 6 64 q-14 34 2 87 h-8 q-20 0 -20 -20z" fill="#3fa7d6" ${A.stroke} stroke-width="2.4"/><path d="M8 170 q6 -5 12 0 M6 214 q6 -5 12 0 M8 258 q5 -5 10 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      ${plot(44, 146, Array(12).fill(''), { w: 78, h: 40 })}${plot(150, 86, Array(12).fill(''), { w: 78, h: 40 })}${house(256, 138, .8)}${plot(240, 146, Array(12).fill(''), { w: 78, h: 40 })}
      <text x="83" y="136" text-anchor="middle" ${TX} font-size="13" fill="${A.ink}">by the river</text><text x="189" y="78" text-anchor="middle" ${TX} font-size="13" fill="${A.ink}">on the hillside</text><text x="279" y="202" text-anchor="middle" ${TX} font-size="13" fill="${A.ink}">by the house</text>
      ${kid('weiming', { x: 84, y: 231, s: .56 })}${kid('arjun', { x: 176, y: 231, s: .56, mood: 'think', pose: 'think' })}${kid('aisyah', { x: 268, y: 231, s: .56, pose: 'wave' })}`, 'Nino, Tomás and Rosa in front of three gardens: by the river, on the hillside and by the house'),
    steps: [
      { who: 'weiming', text: '<b>Plan A:</b> one crop in each garden. All the maize goes by the river, all the beans go on the hillside, and all the pumpkins go next to the house. That is easy to remember!' },
      { who: 'arjun', mood: 'think', text: 'Hmm… what if the river floods and washes away the garden beside it? Then we have <b>no maize at all</b> that year!' },
      { who: 'aisyah', text: '<b>Plan B:</b> share every crop among the 3 gardens. 12 ÷ 3 = 4, so each garden gets <b>4 rows of maize, 4 rows of beans and 4 rows of pumpkins</b>.' },
      { who: 'chloe', text: 'If one garden is lost in Plan B, we still lose 12 rows, the same as in Plan A. But the other two gardens still give us <b>every</b> crop.' },
      { who: 'leo', text: 'That\'s called <b>spreading the risk</b>. When something might go wrong, split things up so that one accident can\'t ruin everything. Fishers do it too: they do not wait for just one kind of fish in just one place. In other words: don\'t put all your eggs in one basket!' },
    ],
  },
  keys: [
    { title: 'Spread the risk', text: 'Split important things into different places, so one accident only affects a small part.' },
    { title: 'Same total, smaller damage', text: 'Spreading out does not change how much you have. It changes how much one accident can hurt.' },
    { title: 'Equal shares', text: 'To give every garden the same, divide the rows of each crop by the number of gardens.' },
    { title: 'In real life', text: 'Growing different crops, fishing in different places, or carrying some water in every bag on a long walk: all of these spread the risk.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'The family uses <b>Plan A</b>. The river floods, and the garden beside it is washed away. How many rows of maize are left?',
      options: ['0', '4', '8', '12'], answer: 0,
      hint: 'In Plan A, where is all the maize?',
      solution: 'In Plan A, all 12 rows of maize are beside the river. If that garden is washed away, <b>0</b> rows of maize are left.' },
    { id: 'g', level: 1, type: 'mcq', prompt: 'Which of these is an example of <b>spreading the risk</b>?',
      options: ['Planting only one crop in the whole garden', 'Keeping some maize seed at home <b>and</b> some at your grandmother\'s house', 'Packing all the team\'s water bottles into one bag', 'Bringing only one pencil to a test'], answer: 1,
      hint: 'Which choice still works if one thing gets lost or spoiled?',
      solution: 'If the seed at home gets wet, there is still good seed at Grandmother\'s house. Keeping it in <b>two places</b> spreads the risk. The other choices depend on just one thing.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The family uses <b>Plan B</b>, and one garden is washed away. How many rows of <b>maize</b> are left?',
      template: '{0} rows of maize', blanks: [{ answer: 8 }],
      hint: 'Each garden in Plan B has 4 rows of maize. How many gardens are still safe?',
      solution: ['2 gardens are still safe.', '2 × 4 = <b>8</b> rows of maize are left.'] },
    { id: 'd', level: 1, type: 'mcq', prompt: 'Which plan makes sure that, even if any one garden is lost, the family can still harvest <b>all three</b> crops?',
      options: ['Plan A', 'Plan B', 'Both plans', 'Neither plan'], answer: 1,
      hint: 'In which plan does every garden have every crop?',
      solution: 'In Plan B every garden has all three crops, so the gardens that are still safe give maize, beans and pumpkins. The answer is <b>Plan B</b>.' },
    { id: 'c', level: 2, type: 'blanks', prompt: 'In each plan, exactly <b>one</b> garden is lost. How many rows are lost <b>altogether</b>?',
      template: 'Plan A: {0} rows &nbsp;&nbsp; Plan B: {1} rows', blanks: [{ answer: 12 }, { answer: 12 }],
      hint: 'Count all the rows in one garden for each plan.',
      solution: ['Plan A: one garden has 12 rows of one crop, so 12 are lost.', 'Plan B: one garden has 4 + 4 + 4 = 12 rows, so 12 are lost.', 'Both plans lose the <b>same number</b>. Plan B just spreads the loss out.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'On Atauro, <b>4</b> fishing boats go to 4 different places. The fishers share <b>20 fishing lines</b> and <b>16 fish traps</b> equally among the 4 boats. What does each boat carry?',
      template: '{0} fishing lines and {1} fish traps', blanks: [{ answer: 5 }, { answer: 4 }],
      hint: 'Divide each kind by the number of boats.',
      solution: ['Fishing lines: 20 ÷ 4 = 5', 'Fish traps: 16 ÷ 4 = 4', 'Each boat carries <b>5 fishing lines and 4 fish traps</b>.'] },
    { id: 'f', level: 3, type: 'blanks', prompt: 'Look at the boats in the last question. At <b>2</b> of the 4 places the sea is too rough, so those 2 boats come home early. How many lines and traps are still in use altogether?',
      template: '{0} lines and traps', blanks: [{ answer: 18 }],
      hint: 'How many lines and traps does one boat carry? How many boats are still fishing?',
      solution: ['One boat: 5 + 4 = 9 lines and traps', 'Boats still fishing: 4 − 2 = 2', '2 × 9 = <b>18</b> lines and traps'] },
  ],
  adult: 'Curriculum link: number and calculation (multiplying, dividing and sharing equally); builds the reasoning the national curriculum asks for in siklu 1. The big idea is spreading the risk: a farmer who does not depend on one crop, or a fisher who does not depend on one catch, still has something when one thing goes wrong. A common mistake is thinking that Plan B loses fewer rows. Both plans lose 12; what changes is <b>which</b> rows are lost. Tip: use maize grains, beans and small stones as the three crops and three plates as the gardens. Set out each plan, take one plate away, and look at what is left. Then ask your child: "Where else does our family do this?"',
};

export default { t01, t02, t03, t04, L1 };
