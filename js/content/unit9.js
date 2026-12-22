// Unit 9 · Addition Principle (t23 Page Number Problems) — original content, set in Timor-Leste.
import * as A from '../art.js';
const { svg, kid, leo } = A;
const INK = A.ink, S = A.stroke;
const HEAD = 'font-family="Lilita One, sans-serif" font-weight="800"';
const BODY = 'font-family="Lexend, sans-serif" font-weight="800"';
const TEAL = '#0b8f8c', CORAL = '#f0523d', SUN = '#ffb81c', GRAPE = '#b54ac4', LEAF = '#5ab14a', SKY = '#3fa7d6';
const GROUP_C = [SUN, SKY, GRAPE];          // 1-digit, 2-digit, 3-digit groups
const GROUP_L = ['#fff1c7', '#d9ecff', '#e6e0ff'];

/* ---------- unit helpers (same flat style as art.js) ---------- */

// one digit sticker (rounded square)
function sticker(x, y, d, { c = SUN, s = 26, rot = 0, fg = INK } = {}) {
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s * 1.15}" rx="${s * .22}" fill="${c}" stroke="${INK}" stroke-width="2.2"/>
    <text x="0" y="${s * .36}" text-anchor="middle" ${HEAD} font-size="${s * .78}" fill="${fg}">${d}</text></g>`;
}
// a number made of stickers, centred on x
function stickNum(x, y, n, o = {}) {
  const s = o.s || 22, ds = String(n).split(''), w = s + 2;
  return ds.map((d, i) => sticker(x - (ds.length - 1) * w / 2 + i * w, y, d, o)).join('');
}
// a page of the class story book pegged to a string, with its number made of paper digits
function hungPage(x, y, n, w = 44, h = 38, hi = false) {
  const len = String(n).length, c = [CORAL, LEAF, SKY, GRAPE][n % 4];
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${hi ? '#fff1c7' : '#fff'}" ${S} stroke-width="2.4"/>
    <path d="M${x + 8} ${y + 14} l7 -7 l6 5 l5 -4 l10 6" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="${x + w / 2 - 3}" y="${y - 7}" width="6" height="12" rx="2" fill="#d9a05b" ${S} stroke-width="1.8"/>
    ${stickNum(x + w / 2, y + h - 13, n, { s: 13, c: GROUP_C[len - 1] })}`;
}
// sheet of digit stickers 0–9
function stickerSheet(x, y, s = 1) {
  let g = `<rect x="0" y="0" width="96" height="74" rx="8" fill="#fff" ${S} stroke-width="2.5"/>`;
  for (let i = 0; i < 10; i++) g += sticker(14 + (i % 5) * 17, 16 + Math.floor(i / 5) * 24, i, { s: 14, c: [CORAL, SUN, LEAF, SKY, GRAPE][i % 5], fg: '#fff' });
  g += `<text x="48" y="68" text-anchor="middle" ${BODY} font-size="10" fill="#6b7591">PAPER DIGITS</text>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
}
// two pages of a hand-made book, side by side on a string
function twoPages(cx, y, a, b, { w = 92, h = 112, ac = CORAL, bc = TEAL } = {}) {
  const pg = (x, n, c, pic) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#fff" ${S}/>${pic(x + 12, y + 14)}
    <path d="M${x + 14} ${y + 62} H${x + w - 14} M${x + 14} ${y + 74} H${x + w - 30}" stroke="#cfd7e4" stroke-width="4" stroke-linecap="round"/>
    <text x="${x + w / 2}" y="${y + h - 9}" text-anchor="middle" ${HEAD} font-size="24" fill="${c}">${n}</text>
    ${[18, w - 18].map(d => `<rect x="${x + d - 4}" y="${y - 9}" width="8" height="17" rx="3" fill="#d9a05b" ${S} stroke-width="2"/>`).join('')}`;
  const hills = (x, yy) => `<rect x="${x}" y="${yy}" width="68" height="38" rx="3" fill="#bfe6f7"/><path d="M${x} ${yy + 38} v-12 l18 -16 l14 12 l14 -18 l22 22 v12z" fill="${LEAF}"/>`;
  const sea = (x, yy) => `<rect x="${x}" y="${yy}" width="68" height="38" rx="3" fill="#ffe7a8"/><circle cx="${x + 52}" cy="${yy + 12}" r="7" fill="${CORAL}"/><path d="M${x} ${yy + 24} q9 -6 17 0 t17 0 t17 0 t17 0 v14 h-68z" fill="${SKY}"/>`;
  return `<path d="M${cx - 134} ${y - 6} Q${cx} ${y + 4} ${cx + 134} ${y - 6}" fill="none" stroke="#8a5a3c" stroke-width="3"/>${pg(cx - w - 12, a, ac, hills)}${pg(cx + 12, b, bc, sea)}`;
}
// strip that splits a run of numbers into non-overlapping groups. groups: [{from, to, w, label}]
function groupStrip(groups, { label = 'Numbers split into groups', max = 420, note = true } = {}) {
  let x = 10, g = '';
  const y = 30, h = 40;
  groups.forEach((gr, i) => {
    const c = GROUP_C[gr.k ?? i], l = GROUP_L[gr.k ?? i];
    g += `<rect x="${x}" y="${y}" width="${gr.w}" height="${h}" rx="8" fill="${l}" stroke="${c}" stroke-width="3"/>
      <text x="${x + gr.w / 2}" y="${y + 27}" text-anchor="middle" ${HEAD} font-size="18" fill="${INK}">${gr.from}–${gr.to}</text>
      <text x="${x + gr.w / 2}" y="${y - 9}" text-anchor="middle" ${BODY} font-size="14" fill="${INK}">${gr.top || ''}</text>`;
    if (note) g += `<text x="${x + gr.w / 2}" y="${y + h + 22}" text-anchor="middle" ${BODY} font-size="14" fill="#55607a">${gr.label}</text>`;
    x += gr.w + 8;
  });
  return svg(`0 0 ${x + 2} ${y + h + (note ? 32 : 10)}`, g, label, `style="max-width:${max}px"`);
}
// a case table: rows [[group, count, each, digits]] + total row
const nw = t => `<span style="white-space:nowrap">${t}</span>`;
function digitTable(rows, total) {
  return `<table class="tbl" style="font-size:15px"><thead><tr><th style="padding:5px 8px">Group</th><th style="padding:5px 8px">How many</th><th style="padding:5px 8px">Digits each</th><th style="padding:5px 8px">Digits</th></tr></thead><tbody>
    ${rows.map(([gp, n, e, d]) => `<tr><td style="padding:5px 8px">${nw(gp)}</td><td style="padding:5px 8px">${n}</td><td style="padding:5px 8px">${e}</td><td style="padding:5px 8px">${d}</td></tr>`).join('')}
    <tr><th colspan="3" style="padding:5px 8px">Total</th><td class="hl" style="padding:5px 8px"><b>${total}</b></td></tr></tbody></table>`;
}
// ferry ticket
function ticket(x, y, n, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0 h110 v150 l-9 -7 l-9 7 l-9 -7 l-9 7 l-9 -7 l-9 7 l-9 -7 l-9 7 l-9 -7 l-9 7 l-9 -7 l-11 7z" fill="#fff" ${S}/>
    <rect x="10" y="12" width="90" height="22" rx="6" fill="${TEAL}"/>
    <text x="55" y="28" text-anchor="middle" ${BODY} font-size="11" fill="#fff">FERRY TICKET</text>
    <text x="55" y="52" text-anchor="middle" ${BODY} font-size="11" fill="#55607a">Dili → Atauro</text>
    <text x="55" y="86" text-anchor="middle" ${HEAD} font-size="36" fill="${INK}">${n}</text>
    <path d="M26 104 h58 l-8 14 h-40z" fill="${CORAL}" ${S} stroke-width="2.4"/><rect x="42" y="95" width="26" height="9" fill="#fff" ${S} stroke-width="2.2"/>
    <path d="M16 125 q10 -5 20 0 t20 0 t20 0 t18 0" fill="none" stroke="${SKY}" stroke-width="3" stroke-linecap="round"/></g>`;
}
// plastic chair with a number
function seat(x, y, n, hi = false) {
  return `<rect x="${x}" y="${y}" width="34" height="30" rx="6" fill="${hi ? '#ffd8d3' : '#ffb3a8'}" ${S} stroke-width="2.5"/>
    <rect x="${x - 2}" y="${y + 28}" width="38" height="12" rx="4" fill="${CORAL}" ${S} stroke-width="2.5"/>
    <path d="M${x + 4} ${y + 40} v12 M${x + 30} ${y + 40} v12" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    ${stickNum(x + 17, y + 13, n, { s: 14, c: '#fff' })}`;
}
// a single page (for rows of pages)
function page(x, y, n, { w = 34, h = 44, stain = false, missing = false } = {}) {
  if (missing) return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="${CORAL}" stroke-width="2.5" stroke-dasharray="5 4"/><text x="${x + w / 2}" y="${y + h - 10}" text-anchor="middle" ${HEAD} font-size="16" fill="#d6453a">?</text>`;
  let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff" ${S} stroke-width="2.2"/>
    <path d="M${x + 6} ${y + 10} h${w - 12} M${x + 6} ${y + 18} h${w - 12}" stroke="#cfd7e4" stroke-width="3" stroke-linecap="round"/>
    <text x="${x + w / 2}" y="${y + h - 8}" text-anchor="middle" ${HEAD} font-size="14" fill="${INK}">${n}</text>`;
  if (stain) g += `<path d="M${x + 3} ${y + 20} q2 -14 14 -12 q12 -6 15 8 q5 10 0 18 q-2 14 -15 10 q-14 4 -14 -10 q-5 -6 0 -14z" fill="#8b5a2b"/><circle cx="${x + w - 4}" cy="${y + 8}" r="3" fill="#8b5a2b"/>`;
  return g;
}

/* ===================== Topic 23: Page Number Problems ===================== */
const t23art = () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#eaf6ff"/>
  <text x="180" y="30" text-anchor="middle" ${HEAD} font-size="20" fill="${INK}">How many digits on the pages?</text>
  ${twoPages(180, 60, 99, 100)}
  <text x="122" y="198" text-anchor="middle" ${BODY} font-size="15" fill="#d6453a">2 digits</text>
  <text x="238" y="198" text-anchor="middle" ${BODY} font-size="15" fill="#0f7a73">3 digits</text>
  ${sticker(26, 66, 1, { c: SUN, s: 24, rot: -14 })}${sticker(30, 124, 0, { c: SKY, s: 24, rot: 10 })}
  ${sticker(334, 70, 9, { c: CORAL, s: 24, rot: 12, fg: '#fff' })}${sticker(330, 128, 7, { c: LEAF, s: 24, rot: -8, fg: '#fff' })}`,
'Pages 99 and 100 of a hand-made book hang side by side: page 99 uses 2 digits and page 100 uses 3 digits, with loose paper digits around it');

const exploreArt = () => {
  let boxes = '';
  for (let r = 0; r < 3; r++) {
    boxes += `<path d="M106 ${48 + r * 50} Q220 ${54 + r * 50} 334 ${48 + r * 50}" fill="none" stroke="#8a5a3c" stroke-width="2.5"/>`;
    for (let c = 0; c < 4; c++) {
      const n = 97 + r * 4 + c;
      boxes += hungPage(116 + c * 54, 55 + r * 50, n, 46, 38, n === 99 || n === 100);
    }
  }
  return svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff4e0"/>
    <path d="M0 236 h340 v44 q0 20 -20 20 h-300 q-20 0 -20 -20z" fill="#d9b98c"/><path d="M0 236 h340" stroke="${INK}" stroke-width="3"/>
    <rect x="130" y="8" width="180" height="26" rx="8" fill="${TEAL}" ${S} stroke-width="2.5"/><text x="220" y="27" text-anchor="middle" ${HEAD} font-size="15" fill="#fff">OUR STORY BOOK</text>
    ${boxes}
    <rect x="16" y="26" width="68" height="62" rx="4" fill="#bfe6f7" ${S}/><path d="M18 74 l18 -22 l14 14 l12 -18 l20 26 v12 h-64z" fill="${LEAF}"/><path d="M50 26 v62 M16 57 h68" stroke="${INK}" stroke-width="2.4"/>
    ${kid('arjun', { x: 54, y: 152, s: .78, pose: 'think', mood: 'think' })}
    ${stickerSheet(128, 212, .95)}
    ${kid('aisyah', { x: 284, y: 226, s: .52, pose: 'wave', flip: true })}`,
  'Tomás and Rosa in the classroom. The pages of the class story book hang on strings, numbered 97 to 108. In front of them is a sheet of paper digits');
};

const t23 = {
  id: 't23',
  title: 'Page Number Problems',
  intro: 'How many digits does it take to number every page of a book? Instead of counting one by one, split the pages into groups, count each group, and <b>add</b>. That is the <b>addition principle</b>!',
  skills: ['Splitting into cases', 'Place value', 'Working backwards'],
  art: t23art,
  explore: {
    setup: 'All term, Rosa and Tomás\'s class asked their grandparents for old stories. They wrote and drew them, and now there is one thick class story book with <b>128</b> pages, numbered 1 to 128. Mestre Abílio wants every page number made from cut-out paper digits, one paper digit for each digit. So page 7 needs 1 paper digit, and page 25 needs 2.',
    art: exploreArt,
    steps: [
      { who: 'arjun', mood: 'think', text: 'How many paper digits must we cut out? Do we have to write 1, 2, 3, … all the way to 128 and count every digit?' },
      { who: 'leo', mood: 'teach', text: 'No need! Use the <b>addition principle</b>: split the numbers into groups that <b>do not overlap</b> and <b>leave nothing out</b>. Count each group, then add. Here the natural groups are the 1-digit, 2-digit and 3-digit numbers.',
        art: () => groupStrip([{ from: 1, to: 9, w: 60, label: '1 digit each' }, { from: 10, to: 99, w: 140, label: '2 digits each' }, { from: 100, to: 128, w: 100, label: '3 digits each' }], { label: 'Numbers 1 to 128 split into three groups: 1 to 9, 10 to 99 and 100 to 128', max: 330 }) },
      { who: 'aisyah', text: 'How many numbers are in each group? From 10 to 99 there are <b>not</b> 99 − 10 = 89 numbers. Both 10 and 99 count, so there are 99 − 10 + 1 = <b>90</b>. In the same way, 100 to 128 has 128 − 100 + 1 = <b>29</b> numbers.' },
      { who: 'weiming', text: 'Now multiply by the number of digits each one needs, and add the three groups: 9 + 180 + 87 = <b>276</b>.',
        art: () => digitTable([['1–9', 9, 1, 9], ['10–99', 90, 2, 180], ['100–128', 29, 3, 87]], 276) },
      { who: 'chloe', mood: 'think', text: 'So we need <b>276</b> paper digits. But each sheet has the same number of every digit, and I think the <b>1</b>s will run out first! How many 1s do we need?' },
      { who: 'leo', mood: 'teach', text: 'Split again, this time <b>by place</b>: count the 1s in the ones place, then the tens place, then the hundreds place, and add.',
        art: () => `<table class="tbl" style="font-size:15px"><thead><tr><th style="padding:5px 8px">Place</th><th style="padding:5px 8px">Pages</th><th style="padding:5px 8px">How many 1s</th></tr></thead><tbody>
          <tr><td style="padding:5px 8px">ones</td><td style="padding:5px 8px">1, 11, 21, …, 121</td><td style="padding:5px 8px">13</td></tr>
          <tr><td style="padding:5px 8px">tens</td><td style="padding:5px 8px">10–19, 110–119</td><td style="padding:5px 8px">20</td></tr>
          <tr><td style="padding:5px 8px">hundreds</td><td style="padding:5px 8px">100–128</td><td style="padding:5px 8px">29</td></tr>
          <tr><th colspan="2" style="padding:5px 8px">Total</th><td class="hl" style="padding:5px 8px"><b>62</b></td></tr></tbody></table><small>Page 111 appears in all three rows. That is right: it needs three paper 1s!</small>` },
      { who: 'arjun', text: 'Now backwards! The Grade 5 class made a story book too, and they used <b>252</b> paper digits. Pages 1 to 99 use 9 + 180 = 189 of them. That leaves 252 − 189 = 63 digits for 3-digit pages, and 63 ÷ 3 = 21 pages: 100 to 120. So their book has <b>120</b> pages!' },
    ],
  },
  keys: [
    { title: 'The addition principle', text: 'Split the job into groups that <b>do not overlap</b> and <b>leave nothing out</b>. Count each group, then add the counts.' },
    { title: 'How many from a to b?', text: 'Last − first + 1. Pages 10 to 99: 99 − 10 + 1 = <b>90</b> pages, not 89.' },
    { title: 'Handy totals', text: 'Pages 1 to 9 use 9 digits. Pages 10 to 99 use 90 × 2 = 180 digits. So pages 1 to 99 use <b>189</b> digits. Every page from 100 to 999 uses 3 digits.' },
    { title: 'Counting one digit', text: 'Count place by place: ones, tens, hundreds. Then add. A number such as 77 has two 7s, so it is counted once in each place.' },
    { title: 'Count the opposite', text: 'When the numbers you want are hard to count (pages <b>without</b> a 4), count the ones you do not want and take them away from the total.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Olinda\'s class collects recipes from home, such as batar da\'an and katupa, in a booklet with <b>75</b> pages. The pages are numbered 1, 2, 3, …, 75. How many digits are used to number all the pages?',
      art: groupStrip([{ from: 1, to: 9, w: 70, label: '1 digit each' }, { from: 10, to: 75, w: 160, label: '2 digits each' }], { label: 'Pages 1 to 75 split into 1 to 9 and 10 to 75', max: 300 }),
      template: 'Pages 1 to 9 use {0} digits.<br>Pages 10 to 75: there are {1} pages, using {2} digits.<br>Total = {3} digits', blanks: [{ answer: 9 }, { answer: 66 }, { answer: 132 }, { answer: 141 }],
      hint: 'Pages 10 to 75: count them with last − first + 1. Each of these pages needs 2 digits.',
      solution: ['Pages 1 to 9: 9 pages × 1 digit = 9 digits', 'Pages 10 to 75: 75 − 10 + 1 = 66 pages, and 66 × 2 = 132 digits', 'Total = 9 + 132 = <b>141</b> digits'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Zito draws an <b>80</b>-page comic book about a cuscus that is awake all night. When he numbers the pages 1 to 80, how many times does he write the digit <b>7</b>?',
      template: '7s in the ones place: {0}<br>7s in the tens place: {1}<br>Total: {2} times', blanks: [{ answer: 8 }, { answer: 10 }, { answer: 18 }],
      hint: 'Ones place: 7, 17, 27, … Tens place: the seventies. Remember that 77 has a 7 in <b>both</b> places.',
      solution: ['7 in the ones place: 7, 17, 27, 37, 47, 57, 67, 77 → 8 times', '7 in the tens place: 70, 71, …, 79 → 10 times', 'Page 77 is counted in both rows, which is correct because it has two 7s.', 'Total: 8 + 10 = <b>18</b> times'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'On 20 May, families come to the school yard for the flag-raising. Mestra Celeste numbers the chairs 1, 2, 3, … with paper digits, one for each digit. She uses <b>105</b> paper digits altogether. How many chairs are there?',
      art: svg('0 0 300 62', `${[1, 2, 3].map((n, i) => seat(8 + i * 40, 6, n)).join('')}<text x="128" y="32" ${HEAD} font-size="20" fill="${INK}">…</text>${[9, 10, 11].map((n, i) => seat(148 + i * 40, 6, n, n === 10)).join('')}<text x="268" y="32" ${HEAD} font-size="20" fill="${INK}">…</text><text x="288" y="32" ${HEAD} font-size="20" fill="${CORAL}">?</text>`, 'Chairs labelled 1, 2, 3, then 9, 10, 11 and so on; the last number is unknown', 'style="max-width:420px"'),
      template: 'There are {0} chairs.', blanks: [{ answer: 57 }],
      hint: 'Chairs 1 to 9 use 9 paper digits. Every chair after that uses 2. How many paper digits are left after the first 9 chairs?',
      solution: ['Chairs 1 to 9 use 9 paper digits.', '105 − 9 = 96 paper digits are left for the 2-digit chairs.', '96 ÷ 2 = 48 two-digit chairs: chairs 10, 11, …, 57.', 'There are 9 + 48 = <b>57</b> chairs. Check: 9 + 48 × 2 = 105 ✓'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'The tickets for the ferry from Dili to Atauro are numbered 1, 2, 3, … by hand. On Saturday, the last ticket sold was number <b>215</b>. How many digits did the clerk write on all of Saturday\'s tickets altogether?',
      art: svg('0 0 150 180', ticket(20, 14, 215), 'A ferry ticket from Dili to Atauro with the number 215', 'style="max-width:130px"'),
      options: ['537', '534', '645', '447'], answer: 0,
      hint: 'Split the tickets into 1-digit, 2-digit and 3-digit numbers. How many tickets are there from 100 to 215?',
      solution: ['Tickets 1 to 9: 9 × 1 = 9 digits', 'Tickets 10 to 99: 90 × 2 = 180 digits', 'Tickets 100 to 215: 215 − 100 + 1 = 116 tickets, and 116 × 3 = 348 digits',
        digitTable([['1–9', 9, 1, 9], ['10–99', 90, 2, 180], ['100–215', 116, 3, 348]], 537),
        '534 forgets the "+ 1" (115 tickets). 645 treats every ticket as 3 digits. 447 counts only 1 digit for each 2-digit ticket.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The page numbers of a book about the reef animals of Atauro use <b>402</b> digits altogether. The pages are numbered from 1. How many pages does the book have?',
      template: 'Number of 3-digit pages: {0}<br>The book has {1} pages.', blanks: [{ answer: 71 }, { answer: 170 }],
      hint: 'Work backwards. Pages 1 to 99 use 189 digits. How many digits are left for the 3-digit pages?',
      solution: ['Pages 1 to 99 use 9 + 180 = 189 digits.', 'Digits left: 402 − 189 = 213. Each 3-digit page uses 3 digits.', '213 ÷ 3 = 71 three-digit pages: pages 100 to 170.', 'The book has 99 + 71 = <b>170</b> pages (not 171: the 3-digit pages start at 100, so the 71st one is page 170).', 'Check: 9 + 180 + 71 × 3 = 9 + 180 + 213 = 402 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Juvinal\'s new exercise book has <b>120</b> pages. He numbers them 1 to 120. How many page numbers contain <b>at least one</b> digit 8? How many page numbers have <b>no</b> 8 at all?',
      template: 'Pages with an 8: {0}<br>Pages with no 8: {1}', blanks: [{ answer: 21 }, { answer: 99 }],
      hint: 'Here we count <b>pages</b>, not digits, so page 88 must be counted only once. Split into groups that do not overlap: an 8 only in the ones place, an 8 only in the tens place, 8s in both places, and pages from 100 to 120.',
      solution: ['8 only in the ones place: 8, 18, 28, 38, 48, 58, 68, 78, 98 → 9 pages', '8 only in the tens place: 80, 81, …, 89 but not 88 → 9 pages', '8 in both places: 88 → 1 page', 'Pages 100 to 120: 108 and 118 → 2 pages',
        '<table class="tbl" style="font-size:15px"><thead><tr><th style="padding:5px 8px">Group</th><th style="padding:5px 8px">Pages</th></tr></thead><tbody><tr><td style="padding:5px 8px">8 only in ones place (1–99)</td><td style="padding:5px 8px">9</td></tr><tr><td style="padding:5px 8px">8 only in tens place (1–99)</td><td style="padding:5px 8px">9</td></tr><tr><td style="padding:5px 8px">8 in both places</td><td style="padding:5px 8px">1</td></tr><tr><td style="padding:5px 8px">100 to 120</td><td style="padding:5px 8px">2</td></tr><tr><th style="padding:5px 8px">Total</th><td class="hl" style="padding:5px 8px"><b>21</b></td></tr></tbody></table>',
        'Pages with an 8: 9 + 9 + 1 + 2 = <b>21</b>', 'Pages with no 8: 120 − 21 = <b>99</b>'] },
    { id: 'j', level: 2, type: 'blanks', prompt: 'The books in a class library have labels numbered from <b>1</b> to <b>99</b>. Rain blew in through the window, and every digit <b>4</b> was washed away, because it was written with a different pen. A label with a 4 must be written again. How many labels do <b>not</b> contain a 4?',
      template: '{0} labels', blanks: [{ answer: 80 }],
      hint: 'It is easier to count the labels that <b>do</b> contain a 4, then take them away from 99.',
      solution: ['Labels with a 4 in the ones place: 4, 14, 24, …, 94: <b>10</b>.', 'Labels with a 4 in the tens place: 40 to 49: <b>10</b>. But 44 is in both lists, so 10 + 10 − 1 = <b>19</b> labels contain a 4.', 'Labels without a 4: 99 − 19 = <b>80</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Tia Lurdes puts together a song book for the church choir in Same. The page numbers, starting from page 1, use exactly <b>25</b> zeros. What is the <b>smallest</b> possible number of pages? What is the <b>largest</b> possible number of pages?',
      template: 'Smallest: {0} pages<br>Largest: {1} pages', blanks: [{ answer: 150 }, { answer: 159 }],
      hint: 'Count the zeros group by group: pages 1 to 99, then page 100, then 101 to 109, then 110, 120, 130, … Keep a running total until it reaches 25.',
      solution: ['Pages 1 to 99: the zeros are in 10, 20, …, 90 → 9 zeros', 'Page 100 has 2 zeros → running total 11', 'Pages 101 to 109 have 1 zero each → 9 more, running total 20',
        '<table class="tbl" style="font-size:15px"><thead><tr><th style="padding:5px 8px">Page</th><th style="padding:5px 8px">110</th><th style="padding:5px 8px">120</th><th style="padding:5px 8px">130</th><th style="padding:5px 8px">140</th><th style="padding:5px 8px">150</th></tr></thead><tbody><tr><th style="padding:5px 8px">Zeros so far</th><td style="padding:5px 8px">21</td><td style="padding:5px 8px">22</td><td style="padding:5px 8px">23</td><td style="padding:5px 8px">24</td><td class="hl" style="padding:5px 8px">25</td></tr></tbody></table>',
        'The 25th zero is on page 150, so the smallest number of pages is <b>150</b>.', 'Pages 151 to 159 have no zeros, so the total stays at 25. Page 160 would make it 26. The largest number of pages is <b>159</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Edio borrows a <b>60</b>-page storybook from a library in Baucau. Somewhere in the middle, <b>one sheet</b> has come out (one piece of paper, with a page number on each side). The page numbers left in the book add up to <b>1783</b>. Which two pages were on the missing sheet?',
      art: svg('0 0 400 92', `${[1, 2, 3].map((n, i) => page(8 + i * 42, 14, n, { w: 36, h: 48 })).join('')}<text x="137" y="46" ${HEAD} font-size="22" fill="${INK}">…</text>
        ${page(170, 14, 0, { missing: true, w: 36, h: 48 })}${page(210, 14, 0, { missing: true, w: 36, h: 48 })}<text x="255" y="46" ${HEAD} font-size="22" fill="${INK}">…</text>
        ${[58, 59, 60].map((n, i) => page(286 + i * 36, 14, n, { w: 32, h: 48 })).join('')}
        <path d="M170 72 h76" stroke="${CORAL}" stroke-width="2.5"/><text x="208" y="88" text-anchor="middle" ${BODY} font-size="13" fill="#d6453a">one sheet missing</text>`, 'Pages 1 to 60 of a book with one sheet, two neighbouring pages, missing somewhere in the middle', 'style="max-width:400px"'),
      template: 'Smaller page: {0} &nbsp; Bigger page: {1}', blanks: [{ answer: 23, size: 'sm' }, { answer: 24, size: 'sm' }],
      hint: 'First add up all the page numbers from 1 to 60. Pair them: 1 + 60, 2 + 59, … What is missing from that total?',
      solution: ['Pair the pages: 1 + 60 = 61, 2 + 59 = 61, … There are 60 ÷ 2 = 30 pairs, so 1 + 2 + … + 60 = 30 × 61 = 1830.', 'The two missing pages add up to 1830 − 1783 = 47.', 'The two pages on one sheet are next to each other, so they are two numbers that differ by 1: (47 − 1) ÷ 2 = 23, and 23 + 1 = 24.', 'The sheet had pages <b>23 and 24</b>. (In a book the front of a sheet has an odd page and the back has the next even page, so 23 and 24 fit.)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In Letefoho, a cup of coffee tips over on Amina\'s Grade 4 science notebook. Pages <b>21 to 25</b> are stained and their numbers cannot be read. The page numbers she <b>can</b> read add up to <b>1160</b>. The pages are numbered from 1. How many pages does the notebook have?',
      art: svg('0 0 400 74', `${[19, 20].map((n, i) => page(8 + i * 40, 12, n, { w: 34, h: 48 })).join('')}${[21, 22, 23, 24, 25].map((n, i) => page(88 + i * 40, 12, n, { w: 34, h: 48, stain: true })).join('')}${page(288, 12, 26, { w: 34, h: 48 })}<text x="332" y="44" ${HEAD} font-size="22" fill="${INK}">…</text>${page(358, 12, 0, { missing: true, w: 34, h: 48 })}`, 'Pages 21 to 25 are covered by brown coffee stains; the last page number is unknown', 'style="max-width:400px"'),
      template: 'The notebook has {0} pages.', blanks: [{ answer: 50 }],
      hint: 'First find the sum of the stained pages. Then the sum of <b>all</b> the pages is 1160 + that. Which last page gives that total? (1 + 2 + … + n = n × (n + 1) ÷ 2.)',
      solution: ['Stained pages: 21 + 22 + 23 + 24 + 25 = 115 (5 pages, middle page 23, so 5 × 23 = 115).', 'Sum of all the page numbers: 1160 + 115 = 1275.', 'Pairing as in the last question, 1 + 2 + … + n = n × (n + 1) ÷ 2. So n × (n + 1) = 1275 × 2 = 2550.', 'Try numbers near 50: 50 × 51 = 2550 ✓', 'The notebook has <b>50</b> pages. Check: 1 + 2 + … + 50 = 25 × 51 = 1275, and 1275 − 115 = 1160 ✓'] },
  ],
  adult: '<b>Curriculum link:</b> extra challenge, beyond what most Grade 4 classes do. It needs only place value (ones, tens, hundreds), adding, multiplying and dividing. It builds the logical reasoning and problem-solving that the national curriculum asks for in siklu 1. The addition principle ("split into cases that do not overlap, count each case, then add") is the first step towards the counting work of secondary school.<br><b>Common mistakes:</b> counting the pages from 10 to 99 as 89 instead of 90 (forgetting "last − first + 1"); forgetting pages 1 to 9; in backwards problems, forgetting to add the 99 pages before page 100; counting a page such as 88 twice when the question asks for <b>pages</b>, not digits; and forgetting that one sheet of a book carries two pages, the odd one on the front.<br><b>Tip:</b> take an old exercise book and let your child number the first 20 pages, making one small stroke for each digit. There are 9 + 22 = 31 digits. Checking a small case by hand builds trust before using the method on big numbers.',
};

export default { t23 };
