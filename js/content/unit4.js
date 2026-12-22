// Unit 4 · Logical Thinking (part 1: t09–t11) — original content, set in Timor-Leste.
import * as A from '../art.js';
const { svg, kid, leo } = A;
const INK = A.ink, S = A.stroke;
const HF = 'font-family="Lilita One, sans-serif" font-weight="800"';
const NF = 'font-family="Lexend, sans-serif" font-weight="800"';

/* ===================== shared helpers ===================== */
// Simple HTML table. head: [..], rows: [[..],..]; cells may be {v, cls}
function tbl(head, rows, caption = '', compact = false) {
  const pad = compact ? ' style="padding:5px 7px"' : '';
  const cell = (c, tag) => (c && typeof c === 'object') ? `<${tag} class="${c.cls || ''}"${pad}>${c.v}</${tag}>` : `<${tag}${pad}>${c}</${tag}>`;
  return `<table class="tbl"${compact ? ' style="font-size:15px"' : ''}>${head ? `<thead><tr>${head.map(h => cell(h, 'th')).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map((c, i) => cell(c, i === 0 ? 'th' : 'td')).join('')}</tr>`).join('')}</tbody></table>${caption ? `<small>${caption}</small>` : ''}`;
}
const YES = { v: '<b style="color:#0f7a73;font-size:1.2em">✓</b>', cls: 'hl' }, NO = '<b style="color:#d6453a;font-size:1.2em">✗</b>';

// Step pictures must not widen the speech bubble on phones: this wrapper adds no width of its own.
const fit = html => `<div style="width:0;min-width:100%;overflow-x:auto">${html}</div>`;

/* ---------- t09 helpers ---------- */
// Gantt / timeline chart. rows: [{label, bars:[{s,e,t,c}]}], T: total minutes
function gantt(rows, T, { unit = 34, label = 'Timeline', end = true, tick = 1, maxw } = {}) {
  const L = Math.max(60, 18 + 9.5 * Math.max(...rows.map(r => r.label.length))), rh = 36, gap = 10, top = 10;
  const W = L + T * unit + 26, axisY = top + rows.length * (rh + gap) + 2, H = axisY + 34;
  let g = '';
  rows.forEach((r, i) => {
    const y = top + i * (rh + gap);
    g += `<text x="${L - 10}" y="${y + rh / 2 + 6}" text-anchor="end" ${NF} font-size="17" fill="${INK}">${r.label}</text>`;
    g += `<rect x="${L}" y="${y}" width="${T * unit}" height="${rh}" rx="6" fill="#f4f6fb"/>`;
    for (const b of r.bars) {
      const x = L + b.s * unit, w = (b.e - b.s) * unit;
      g += `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${rh - 2}" rx="6" fill="${b.c}" stroke="${INK}" stroke-width="2.2"/>`;
      if (b.t) g += `<text x="${x + w / 2}" y="${y + rh / 2 + 5}" text-anchor="middle" ${NF} font-size="${b.fs || 15}" fill="${b.light ? '#fff' : INK}">${b.t}</text>`;
    }
  });
  g += `<line x1="${L}" y1="${axisY}" x2="${L + T * unit}" y2="${axisY}" stroke="${INK}" stroke-width="2.5"/>`;
  for (let m = 0; m <= T; m += tick) {
    const x = L + m * unit;
    g += `<line x1="${x}" y1="${axisY}" x2="${x}" y2="${axisY + 6}" stroke="${INK}" stroke-width="2"/><text x="${x}" y="${axisY + 22}" text-anchor="middle" ${NF} font-size="15" fill="${INK}">${m}</text>`;
  }
  g += `<text x="${L - 10}" y="${axisY + 22}" text-anchor="end" ${NF} font-size="15" fill="#5d6b88">min</text>`;
  if (end) g += `<line x1="${L + T * unit}" y1="${top - 6}" x2="${L + T * unit}" y2="${axisY}" stroke="#d6453a" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${maxw || Math.round(W * 1.1)}px"`);
}
const C = { hand: '#ffb81c', mach: '#9fd8ff', wait: '#ffd2cc', ok: '#bfe9e6', grape: '#d9d0ff', leaf: '#c8efd5' };

// Cooking fire: two stones, logs and flames. x = centre, y = ground.
function fire(x, y, w = 80, h = 30) {
  const flame = (dx, k) => `<path d="M${x + dx} ${y - 6} q${-13 * k} ${-h * .4 * k} 0 ${-h * .95 * k} q${13 * k} ${h * .5 * k} 0 ${h * .95 * k}z"`;
  return `<path d="M${x - w * .3} ${y - 3} l${w * .6} -7 M${x - w * .3} ${y - 10} l${w * .6} 7" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M${x - w * .3} ${y - 3} l${w * .6} -7 M${x - w * .3} ${y - 10} l${w * .6} 7" stroke="#8a5a3c" stroke-width="5" stroke-linecap="round"/>
    ${[[-w * .2, .8], [0, 1], [w * .2, .8]].map(([d, k]) => `${flame(d, k)} fill="#f0523d"/>${flame(d, k * .6)} fill="#ffb81c"/>`).join('')}
    ${[x - w / 2, x + w / 2].map(c => `<path d="M${c - 12} ${y} q-2 ${-h} 12 ${-h} q14 0 12 ${h}z" fill="#9aa4b5" ${S} stroke-width="2.4"/>`).join('')}`;
}
function kettle(x, y, s = 1, steam = true) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${steam ? `<path d="M58 -18 q-8 -10 0 -20 q8 -10 0 -20 M72 -14 q-8 -10 0 -20" fill="none" stroke="#b9c3d6" stroke-width="4" stroke-linecap="round"/>` : ''}
    <path d="M10 72 q-6 -52 18 -64 h28 q24 12 18 64z" fill="#c9cfdc" ${S}/>
    <path d="M74 34 q20 -6 26 -26 l6 4 q-4 26 -30 34z" fill="#c9cfdc" ${S}/>
    <path d="M24 8 q20 -26 40 0" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <rect x="34" y="0" width="16" height="9" rx="3" fill="#5d6b88" ${S} stroke-width="2.4"/>
    <path d="M9 62 q33 8 66 0 v10 h-66z" fill="#5d6b88" opacity=".6"/><path d="M22 24 q-6 12 -5 26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
}
function pan(x, y, s = 1, n = 2) {
  const k = n === 3 ? .74 : 1;
  const pr = (cx, cy) => `<g transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})"><ellipse cx="${cx}" cy="${cy}" rx="30" ry="15" fill="#f2b65a" stroke="#b77a2a" stroke-width="2.4"/><g fill="#c9812f"><circle cx="${cx - 12}" cy="${cy - 3}" r="2.6"/><circle cx="${cx + 2}" cy="${cy + 5}" r="2.2"/><circle cx="${cx + 13}" cy="${cy - 2}" r="2.6"/><circle cx="${cx - 2}" cy="${cy - 7}" r="1.8"/></g></g>`;
  const spots = n === 3 ? [[-47, 2], [0, 2], [47, 2]] : [[-33, 2], [33, 2]];
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="78" y="-6" width="58" height="14" rx="7" fill="#3b3f58" ${S}/>
    <ellipse cx="0" cy="6" rx="86" ry="38" fill="#3b3f58" ${S}/><ellipse cx="0" cy="2" rx="74" ry="30" fill="#5d6b88"/>
    ${spots.slice(0, n).map(([dx, dy]) => pr(dx, dy)).join('')}</g>`;
}
function breadRolls(x, y, s = 1) {
  const roll = (a, b) => `<path d="M${a} ${b} q0 -16 20 -16 q20 0 20 16 q0 5 -6 5 h-28 q-6 0 -6 -5z" fill="#e3a553" ${S} stroke-width="2.6"/><path d="M${a + 12} ${b - 9} l5 6 M${a + 22} ${b - 10} l5 6" stroke="#b77a2a" stroke-width="2.4" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="42" cy="5" rx="54" ry="9" fill="#fff" ${S}/>${roll(20, -14)}${roll(0, 0)}${roll(42, 0)}</g>`;
}
function bridgeArt() {
  const ppl = [['João', 1, '#3fa7d6'], ['Anita', 2, '#f0523d'], ['Tiu Amaro', 6, '#5ab14a'], ['Avó Maria', 8, '#b54ac4']];
  return svg('0 0 460 170', `<rect width="460" height="170" rx="16" fill="#1f2a48"/>
    <circle cx="420" cy="30" r="16" fill="#fff3b0"/><circle cx="413" cy="25" r="16" fill="#1f2a48"/>
    <path d="M196 122 q80 -10 150 0 v48 h-150z" fill="#2f6fb3"/><path d="M0 110 h204 v60 h-204z M338 110 h122 v60 h-122z" fill="#2f7a4a"/>
    <rect x="194" y="98" width="154" height="12" rx="4" fill="#c98b55" ${S}/>${[0, 1, 2, 3, 4].map(i => `<line x1="${214 + i * 28}" y1="98" x2="${214 + i * 28}" y2="110" stroke="${INK}" stroke-width="2"/>`).join('')}
    <path d="M196 98 v-26 M346 98 v-26 M196 76 q75 14 150 0" fill="none" stroke="#c98b55" stroke-width="4"/>
    ${ppl.map(([n, t, c], i) => `<circle cx="22" cy="${20 + i * 22}" r="7" fill="${c}" stroke="#fff" stroke-width="2"/><text x="36" y="${25 + i * 22}" ${NF} font-size="15" fill="#fff">${n}: ${t} min</text>`).join('')}
    <g transform="translate(140 132) rotate(-15)"><rect x="-6" y="-6" width="34" height="13" rx="4" fill="#ffb81c" ${S} stroke-width="2"/><path d="M28 -8 l22 -10 v28 l-22 -6z" fill="#fff3b0" opacity=".8"/></g>
    <text x="64" y="150" text-anchor="middle" ${NF} font-size="14" fill="#fff">1 torch</text>
    <text x="271" y="158" text-anchor="middle" ${HF} font-size="15" fill="#fff">at most 2 on the bridge</text>`, 'Four people, one torch and a narrow bridge at night', 'style="max-width:470px"');
}
const panArt = (n, label) => svg('0 0 330 100', `${pan(100, 46, .8, n)}<text x="270" y="40" text-anchor="middle" ${HF} font-size="17" fill="${INK}">each side</text><text x="270" y="66" text-anchor="middle" ${HF} font-size="24" fill="#d6453a">2 min</text>`, label, 'style="max-width:340px"');
function clock(x, y, r, mins = 10) {
  const a = mins / 60 * 2 * Math.PI - Math.PI / 2;
  let t = '';
  for (let i = 0; i < 12; i++) { const b = i * Math.PI / 6; t += `<line x1="${x + (r - 6) * Math.cos(b)}" y1="${y + (r - 6) * Math.sin(b)}" x2="${x + (r - 2) * Math.cos(b)}" y2="${y + (r - 2) * Math.sin(b)}" stroke="${INK}" stroke-width="2"/>`; }
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${S}/>${t}
    <line x1="${x}" y1="${y}" x2="${x + (r - 10) * Math.cos(a)}" y2="${y + (r - 10) * Math.sin(a)}" stroke="#f0523d" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="${x}" y1="${y}" x2="${x}" y2="${y - r * .45}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="4" fill="${INK}"/>`;
}

/* ---------- t10 helpers ---------- */
// A house with a tin or palm-leaf roof. x = centre, y = ground.
function house(x, y, c = '#ffe3b3', s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-17" y="-28" width="34" height="28" fill="${c}" ${S} stroke-width="2.4"/>
    <path d="M-25 -26 L-11 -48 H11 L25 -26z" fill="#b8622b" ${S} stroke-width="2.4"/><path d="M-12 -31 l5 -13 M0 -31 v-13 M12 -31 l-5 -13" stroke="#e08a4f" stroke-width="2"/>
    <rect x="-13" y="-19" width="10" height="19" fill="#8a4b22"/><rect x="3" y="-19" width="10" height="9" fill="#8fc8ff" stroke="${INK}" stroke-width="1.6"/></g>`;
}
// Shared water tap on a post, with a water can under it. x = post, y = ground.
function waterTap(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-6" width="52" height="8" rx="3" fill="#c9cfdc" ${S} stroke-width="2.4"/><rect x="-14" y="-56" width="12" height="52" rx="3" fill="#9aa4b5" ${S} stroke-width="2.4"/>
    <path d="M-4 -50 h16 q6 0 6 8 v5" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M-4 -50 h16 q6 0 6 8 v5" fill="none" stroke="#ffb81c" stroke-width="4.5" stroke-linecap="round"/><path d="M6 -54 v-7 M0 -62 h12" ${S}/>
    <path d="M18 -32 v8" stroke="#3fa7d6" stroke-width="4" stroke-linecap="round"/><path d="M8 -20 h20 v14 h-20z" fill="#3fa7d6" ${S} stroke-width="2.2"/></g>`;
}
// Signpost with a short label. x = post, y = ground.
function sign(x, y, s = 1, label = 'BOOKS') {
  return `<g transform="translate(${x} ${y}) scale(${s})"><line x1="0" y1="0" x2="0" y2="-52" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <rect x="-28" y="-74" width="56" height="26" rx="6" fill="#0b8f8c" ${S} stroke-width="2.4"/>
    <text x="0" y="-56" text-anchor="middle" ${HF} font-size="14" fill="#fff">${label}</text></g>`;
}
const BC = ['#ffe3b3', '#cdeee0', '#ffd2cc', '#dcecff', '#efe3ff', '#fff3b0'];
// pts: [{p, name, sub?, n?}] positions in m. len = road length shown.
function road(pts, len, { W = 560, stop = null, range = null, label = 'Points on a straight road', icon = 'house', showM = true, maxw, gapLabel = null } = {}) {
  const x0 = 40, x1 = W - 40, X = p => x0 + p / len * (x1 - x0);
  const ry = 92;
  const hasN = pts.some(q => q.n);
  let g = `<rect x="16" y="${ry}" width="${W - 32}" height="22" rx="11" fill="#c9cfdc" ${S}/>
    <line x1="30" y1="${ry + 11}" x2="${W - 30}" y2="${ry + 11}" stroke="#fff" stroke-width="3" stroke-dasharray="12 10"/>`;
  if (range) g += `<rect x="${X(range[0])}" y="${ry - 4}" width="${X(range[1]) - X(range[0])}" height="30" rx="8" fill="#5ab14a" opacity=".45" stroke="#2c9654" stroke-width="2.5"/>`;
  pts.forEach((q, i) => {
    const x = X(q.p);
    if (icon === 'house') g += house(x, ry - 4, q.c || BC[i % BC.length], .9);
    else if (icon === 'dot') g += `<circle cx="${x}" cy="${ry - 16}" r="10" fill="${q.c || '#f0523d'}" ${S} stroke-width="2.4"/>`;
    if (q.n) g += `<rect x="${x - 22}" y="${ry - 86}" width="44" height="24" rx="12" fill="#b54ac4" ${S} stroke-width="2"/><text x="${x}" y="${ry - 68}" text-anchor="middle" ${NF} font-size="14" fill="#fff">${q.n}</text>`;
    g += `<circle cx="${x}" cy="${ry + 11}" r="5" fill="${INK}"/>`;
    g += `<text x="${x}" y="${ry + 44}" text-anchor="middle" ${NF} font-size="17" fill="${INK}">${q.name}</text>`;
    if (showM) g += `<text x="${x}" y="${ry + 63}" text-anchor="middle" ${NF} font-size="14" fill="#5d6b88">${q.sub ?? q.p + ' m'}</text>`;
  });
  if (stop != null) g += sign(X(stop) + 56, ry + 2, .9);
  if (gapLabel) { const [a, b, t] = gapLabel, ya = ry - 40; g += `<path d="M${X(a)} ${ya + 8} v-8 h${X(b) - X(a)} v8" fill="none" stroke="${INK}" stroke-width="2.5"/><text x="${(X(a) + X(b)) / 2}" y="${ya - 8}" text-anchor="middle" ${NF} font-size="15" fill="${INK}">${t}</text>`; }
  const top = hasN ? 0 : gapLabel ? 34 : icon === 'dot' ? 56 : 34;
  return svg(`0 ${top} ${W} ${ry + 72 - top}`, g, label, `style="max-width:${maxw || W}px"`);
}

/* ---------- t11 helpers ---------- */
function magnifier(x, y, s = 1, rot = -35) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-8" y="34" width="16" height="56" rx="7" fill="#a86f3f" ${S}/>
    <circle cx="0" cy="0" r="38" fill="#dff3ff" opacity=".85"/><circle cx="0" cy="0" r="38" fill="none" stroke="${INK}" stroke-width="11"/><circle cx="0" cy="0" r="38" fill="none" stroke="#ffb81c" stroke-width="6"/>
    <path d="M-20 -14 q8 -14 22 -16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
}
function detHat(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0 q40 -16 80 0 q-6 8 -40 8 q-34 0 -40 -8z" fill="#a8693d" ${S}/>
    <path d="M-28 -4 q2 -30 28 -32 q26 2 28 32 q-28 8 -56 0z" fill="#c98b55" ${S}/><path d="M-27 -10 q27 8 54 0" fill="none" stroke="#7a4a26" stroke-width="5"/></g>`;
}
function speech(x, y, w, text, c = '#fff', fs = 14) {
  return `<rect x="${x}" y="${y}" width="${w}" height="30" rx="12" fill="${c}" ${S} stroke-width="2.4"/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" ${NF} font-size="${fs}" fill="${INK}">${text}</text>`;
}
// Who-said-what table
const says = rows => tbl(null, rows.map(([w, t]) => [w, `<span style="display:block;text-align:left">"${t}"</span>`]));
// Logic grid as an HTML table; marks: {'row|col': '✓' or '✗'}
function lgrid(rows, cols, marks = {}) {
  return fit(tbl(['', ...cols.map(c => c.replace(' ', '<br>'))], rows.map(r => [r.replace(' ', '&nbsp;'), ...cols.map(c => { const m = marks[r + '|' + c]; return m === '✓' ? YES : m === '✗' ? NO : '&nbsp;'; })]), '', true));
}

/* ===================== Topic 9 ===================== */
const t09 = {
  id: 't09',
  title: 'Planning Time Wisely',
  intro: 'Why stand around waiting? Smart planners do two jobs at the same time, keep the pan full and let the quickest person go first. Let\'s save some minutes!',
  skills: ['Timelines', 'Overlapping jobs', 'Best order'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#fff4dd"/>
    <rect x="0" y="0" width="360" height="60" rx="20" fill="#ffe1b0"/>
    ${clock(44, 32, 22, 20)}
    <text x="78" y="42" ${HF} font-size="26" fill="#d6453a">Save time!</text>
    ${fire(104, 182, 120, 42)}${pan(104, 112, .72, 2)}
    ${fire(276, 172, 76, 34)}${kettle(240, 76, .86)}
    <text x="115" y="206" text-anchor="middle" ${NF} font-size="15" fill="${INK}">2 cakes at a time</text>
    <text x="276" y="196" text-anchor="middle" ${NF} font-size="15" fill="${INK}">boils by itself</text>`, 'A frying pan with two cassava cakes over a fire, a boiling kettle over another fire, and a clock'),
  explore: {
    setup: 'It is Saturday morning in Dili. Zélia wants to make coffee and bread with honey for her family <b>as quickly as possible</b>, before they open the kiosk. The cooking fire is already burning, and her mother is close by. Zélia has 6 jobs to do.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#eaf6ff"/>
      <rect x="0" y="0" width="340" height="150" rx="20" fill="#dff0ff"/>
      <rect x="226" y="24" width="90" height="70" rx="8" fill="#fff" ${S}/><path d="M271 24 v70 M226 59 h90" stroke="${INK}" stroke-width="3"/>
      ${clock(150, 48, 30, 45)}
      ${kid('chloe', { x: 78, y: 120, s: .9, pose: 'think', mood: 'think' })}
      <rect x="124" y="204" width="208" height="16" rx="4" fill="#c9cfdc" ${S}/><rect x="134" y="220" width="188" height="72" fill="#e3d3bd" ${S}/>
      ${fire(168, 204, 66, 28)}${kettle(136, 122, .75)}
      ${A.cup(216, 166, 0, { w: 24, h: 36 })}${A.cup(243, 166, 0, { w: 24, h: 36 })}
      ${breadRolls(278, 196, .56)}
      <text x="228" y="264" text-anchor="middle" ${HF} font-size="22" fill="#0f7a73">6 jobs</text>`, 'Zélia in the kitchen with a kettle on the fire, cups and bread rolls'),
    steps: [
      { who: 'chloe', text: 'Here are my jobs. If I do them one at a time, it takes 1 + 8 + 2 + 1 + 3 + 1 = <b>16 minutes</b>. My family is hungry!',
        art: () => tbl(['Job', 'Time'], [
          ['Fill the kettle, put it on the fire', '1&nbsp;min'], ['Water boils <span class="hl">(the fire does it by itself)</span>', '8&nbsp;min'],
          ['Wash the cups', '2&nbsp;min'], ['Spoon coffee into the cups', '1&nbsp;min'], ['Spread honey on the bread', '3&nbsp;min'],
          ['Pour hot water and stir (needs boiled water)', '1&nbsp;min']]) },
      { who: 'leo', mood: 'think', text: 'Look closely. While the kettle is boiling, Zélia\'s hands are <b>free</b>! Ask two questions: Which jobs need <b>me</b>? Which jobs happen <b>by themselves</b>?' },
      { who: 'weiming', text: 'So Zélia fills the kettle first. While it boils, she washes the cups, spoons in the coffee and spreads the honey: 2 + 1 + 3 = 6 minutes of work. That fits inside the 8 minutes of boiling!',
        art: () => gantt([
          { label: 'Zélia', bars: [{ s: 0, e: 1, t: 'Fill', c: C.hand }, { s: 1, e: 3, t: 'Cups', c: C.hand }, { s: 3, e: 4, t: 'Coffee', c: C.hand, fs: 11 }, { s: 4, e: 7, t: 'Bread', c: C.hand }, { s: 9, e: 10, t: 'Pour', c: C.hand, fs: 12 }] },
          { label: 'Kettle', bars: [{ s: 1, e: 9, t: 'Boiling…', c: C.mach }] }], 10, { unit: 40, label: 'Timeline: Zélia and the kettle work at the same time' }) },
      { who: 'arjun', text: 'The water is ready at the 9-minute mark. Pouring and stirring takes 1 more minute. Total: 1 + 8 + 1 = <b>10 minutes</b>. Can it be even shorter?' },
      { who: 'leo', text: 'No! The water can only start to boil after the kettle is filled, and the pouring must wait for the boiled water. That <b>chain</b> takes 1 + 8 + 1 = 10 minutes, so 10 minutes is the <b>least</b> possible time. Zélia saved 6 minutes!' },
      { who: 'aisyah', mood: 'think', text: 'After breakfast, three of us wash our plates at <b>one</b> tap in the yard. Tomás needs 1 min, I need 3 min and Nino needs 5 min. Each person\'s time = waiting + washing. Who should go first?',
        art: () => tbl(['Order', 'Each one finishes at', 'Total'], [
          ['Longest first:<br>5, 3, 1', '5, 8, 9', '22&nbsp;min'],
          [{ v: 'Shortest first:<br>1, 3, 5', cls: 'hl' }, { v: '1, 4, 9', cls: 'hl' }, { v: '<b>14&nbsp;min</b>', cls: 'hl' }]], 'Longest first: Nino, Rosa, Tomás. Shortest first: Tomás, Rosa, Nino.') },
      { who: 'chloe', text: '<b>Shortest job first!</b> The first person makes everyone else wait, so let the quickest one go first. The total time is the least.' },
    ],
  },
  keys: [
    { title: 'Use the waiting time', text: 'Spot the jobs that run by themselves (water boiling, rice cooking, fish drying in the sun). Do other jobs while you wait.' },
    { title: 'Find the chain', text: 'Some jobs must happen in a fixed order. That chain of jobs tells you the least possible total time.' },
    { title: 'Keep the pan full', text: 'If a pan holds 2 cakes, never leave a space empty. Count the <b>sides</b> to fry, then divide by the spaces in the pan.' },
    { title: 'Shortest job first', text: 'When people share one tap, one mechanic or one machine, let the quickest go first. Everyone\'s total time is then the least.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Edio helps his aunt with the dried fish on Atauro. First he turns the fish over on the rack (<b>5 min</b>). Then the sun finishes drying them <b>by itself</b> in <b>40 min</b>. He also has to clean the packing table (<b>10 min</b>), mend the baskets (<b>15 min</b>) and, when the fish are dry, pack them into the baskets (<b>10 min</b>). What is the <b>shortest</b> time Edio needs to finish all the jobs?',
      template: '{0} minutes', blanks: [{ answer: 55 }],
      hint: 'Which job happens by itself? What can Edio do while he waits? Which job has to wait for the sun?',
      solution: ['Turn the fish over first: 0 to 5 min.', 'While the sun dries the fish (5 to 45 min), Edio cleans the table and mends the baskets: 10 + 15 = 25 min. This fits inside the 40 min.', 'Packing must wait until the fish are dry: 45 to 55 min.',
        gantt([{ label: 'Edio', bars: [{ s: 0, e: 5, t: 'Turn', c: C.hand }, { s: 5, e: 15, t: 'Clean', c: C.hand }, { s: 15, e: 30, t: 'Mend', c: C.hand }, { s: 45, e: 55, t: 'Pack', c: C.hand }] }, { label: 'Sunshine', bars: [{ s: 5, e: 45, t: 'Drying by itself', c: C.mach }] }], 55, { unit: 8, tick: 5, label: 'Timeline for Edio' }),
        'Shortest time = 5 + 40 + 10 = <b>55 minutes</b>. (One job at a time would take 80 minutes.)'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tia Olinda is frying cassava cakes for the school celebration. Her pan holds <b>2 cakes</b> at a time. Each side of a cake needs <b>2 min</b> to fry, and both sides must be fried. What is the shortest time needed to fry <b>4 cakes</b>?',
      art: panArt(2, 'A pan holding two cassava cakes'),
      template: '{0} minutes', blanks: [{ answer: 8 }],
      hint: 'Fry 2 cakes on one side, then flip them over. How many rounds of 2 minutes do you need for 4 cakes?',
      solution: ['4 cakes × 2 sides = 8 sides to fry.', 'The pan fries 2 sides at a time, so we need 8 ÷ 2 = 4 rounds.', '4 rounds × 2 min = <b>8 minutes</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Three coffee farmers near Letefoho reach the village\'s pulping machine (it takes the skin off the coffee cherries) at the same time. Tia Delfina\'s coffee needs <b>6 min</b>, Tiu Mariano\'s needs <b>2 min</b> and Mana Bui\'s needs <b>4 min</b>. Each farmer\'s time = waiting time + pulping time. Which order makes the <b>total</b> time of all three farmers the least?',
      options: ['Tia Delfina, Mana Bui, Tiu Mariano', 'Tiu Mariano, Mana Bui, Tia Delfina', 'Mana Bui, Tiu Mariano, Tia Delfina', 'Tia Delfina, Tiu Mariano, Mana Bui'], answer: 1,
      hint: 'Whoever goes first makes <b>everyone else</b> wait. Who should that be?',
      solution: ['Shortest job first: Tiu Mariano (2 min), Mana Bui (4 min), Tia Delfina (6 min).', 'They finish at 2 min, 2 + 4 = 6 min and 6 + 6 = 12 min. Total = 2 + 6 + 12 = 20 min.', 'Longest job first gives 6 + 10 + 12 = 28 min, which is more.', 'The answer is <b>Tiu Mariano, Mana Bui, Tia Delfina</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Four people bring their motorbikes to Maun Zito\'s repair shop in Baucau at the same time. Maun Zito works alone, on one motorbike at a time. The repairs take <b>15 min</b>, <b>10 min</b>, <b>20 min</b> and <b>5 min</b>. Each person\'s time at the shop = waiting time + repair time. What is the <b>least</b> possible total time that the four people spend at the shop altogether?',
      template: '{0} minutes', blanks: [{ answer: 100 }],
      hint: 'Shortest repair first. Then write down the time when each motorbike is ready, and add them up.',
      solution: ['Best order: 5, 10, 15, 20 min.', 'Finishing times: 5 min, 5 + 10 = 15 min, 15 + 15 = 30 min, 30 + 20 = 50 min.', 'Total = 5 + 15 + 30 + 50 = <b>100 minutes</b>.', 'Another way to see it: everyone waits for the 1st repair, so it counts 4 times. 5 × 4 + 10 × 3 + 15 × 2 + 20 × 1 = 100.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tia Olinda\'s pan holds <b>2 cassava cakes</b> at a time, and each side needs <b>2 min</b>. Rosa says, "<b>3 cakes</b> will take 8 minutes, because we need two batches." Can it be done faster? What is the <b>shortest</b> time to fry 3 cakes?',
      template: '{0} minutes', blanks: [{ answer: 6 }],
      hint: 'Count the sides: 3 cakes have 6 sides. Can you keep the pan full every round? You may take a cake out and put it back later.',
      solution: ['Call the cakes A, B and C. They have 3 × 2 = 6 sides to fry.',
        tbl(['Time', 'In the pan'], [['0–2&nbsp;min', 'A1, B1'], ['2–4&nbsp;min', 'A2, C1'], ['4–6&nbsp;min', 'B2, C2']], 'A1 means side 1 of cake A. In the 2nd round, B waits on a plate.', true),
        'The pan is full in every round, so 6 sides ÷ 2 = 3 rounds.', '3 rounds × 2 min = <b>6 minutes</b>. Rosa\'s plan leaves the pan half-empty in the second batch.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: `Agostinha is cooking lunch at her family's house in Maubisse. There are <b>two fires</b>, so the pot of rice can stay on one while she uses the other. These are her jobs:${tbl(['Job', 'Time'], [['Wash the rice', '3&nbsp;min'], ['Cook the rice on the first fire (it cooks by itself)', '25&nbsp;min'], ['Make the budu (tomato relish)', '8&nbsp;min'], ['Fry the small fish', '6&nbsp;min'], ['Fry the eggs', '3&nbsp;min'], ['Slice the cucumber', '2&nbsp;min'], ['Put everything onto the plates', '2&nbsp;min']])}The rice must be washed before it is cooked. Everything must be ready before it goes onto the plates. Agostinha does one job at a time. What is the <b>shortest</b> time she needs?`,
      template: '{0} minutes', blanks: [{ answer: 30 }],
      hint: 'Put the rice on the fire as early as you can. Add up the jobs Agostinha can do while the rice is cooking.',
      solution: ['Wash the rice first (0 to 3 min), then put it on the first fire (3 to 28 min).', 'While the rice cooks, Agostinha makes the budu, fries the fish and the eggs, and slices the cucumber: 8 + 6 + 3 + 2 = 19 min. That fits inside the 25 min.',
        gantt([{ label: 'Agostinha', bars: [{ s: 0, e: 3, t: 'Wash', c: C.hand, fs: 12 }, { s: 3, e: 11, t: 'Budu', c: C.hand }, { s: 11, e: 17, t: 'Fish', c: C.hand }, { s: 17, e: 20, t: 'Eggs', c: C.hand }, { s: 20, e: 22, t: 'Cuc.', c: C.hand, fs: 11 }, { s: 28, e: 30, t: 'Plate', c: C.hand, fs: 11 }] }, { label: 'Rice pot', bars: [{ s: 3, e: 28, t: 'Cooking by itself', c: C.mach }] }], 30, { unit: 16, tick: 5, label: 'Timeline for Agostinha' }),
        'At 28 min the rice is ready. Putting the food onto the plates takes 28 to 30 min.', 'Shortest time = 3 + 25 + 2 = <b>30 minutes</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'To water the school garden, <b>5</b> pupils fill their water cans at <b>2</b> taps. Filling the cans takes <b>1, 2, 3, 4</b> and <b>5 min</b>. Each pupil\'s time = waiting time + filling time. What is the <b>least</b> possible total time of all 5 pupils?',
      template: '{0} minutes', blanks: [{ answer: 22 }],
      hint: 'Shortest job first again, but now there are two taps. Send the two quickest pupils first, one to each tap. Who goes next?',
      solution: ['Put the pupils in order: 1, 2, 3, 4, 5 min. Take turns using the two taps.',
        gantt([{ label: 'Tap A', bars: [{ s: 0, e: 1, t: '1', c: C.ok }, { s: 1, e: 4, t: '3', c: C.ok }, { s: 4, e: 9, t: '5', c: C.ok }] }, { label: 'Tap B', bars: [{ s: 0, e: 2, t: '2', c: C.grape }, { s: 2, e: 6, t: '4', c: C.grape }] }], 9, { unit: 34, label: 'Two water taps', end: false }),
        'Tap A: pupils finish at 1, 4 and 9 min. Tap B: pupils finish at 2 and 6 min.', 'Total = 1 + 4 + 9 + 2 + 6 = <b>22 minutes</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A bigger pan holds <b>3 cassava cakes</b> at a time. Each side still needs <b>2 min</b>, and a cake cannot have both sides fried at the same time. What is the shortest time to fry <b>4 cakes</b>?',
      art: panArt(3, 'A bigger pan holding three cassava cakes'),
      template: '{0} minutes', blanks: [{ answer: 6 }],
      hint: '4 cakes have 8 sides. The pan fries 3 sides per round. How many rounds do you need at least? Can you really do it in that many?',
      solution: ['4 cakes × 2 sides = 8 sides. 8 ÷ 3 = 2 remainder 2, so we need at least <b>3</b> rounds.', 'Call the cakes A, B, C and D.',
        tbl(['Time', 'In the pan'], [['0–2&nbsp;min', 'A1, B1, C1'], ['2–4&nbsp;min', 'A2, B2, D1'], ['4–6&nbsp;min', 'C2, D2']], 'A1 means side 1 of cake A.', true),
        'So 3 rounds × 2 min = <b>6 minutes</b>. (Frying 3 first and then 1 more would take 8 min.)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Walking home at night after a cousin\'s wedding in Ainaro, four people reach a narrow bamboo footbridge. At most <b>2</b> people can be on the bridge at a time, and they have only <b>1 torch</b>. Anyone on the bridge must have the torch, so someone has to bring it back each time. Crossing takes João <b>1 min</b>, Anita <b>2 min</b>, Tiu Amaro <b>6 min</b> and Avó Maria <b>8 min</b>. Two people crossing together walk at the speed of the slower one. What is the <b>shortest</b> time for all four to cross?',
      art: bridgeArt(),
      template: '{0} minutes', blanks: [{ answer: 15 }],
      hint: 'The two slowest walkers should cross <b>together</b>, so their slow times overlap. Make sure a fast walker is waiting on the far side to bring the torch back.',
      solution: ['João and Anita cross: 2 min.', 'João brings the torch back: 1 min.', 'Tiu Amaro and Avó Maria cross together: 8 min.', 'Anita brings the torch back: 2 min.', 'João and Anita cross again: 2 min.',
        'Total = 2 + 1 + 8 + 2 + 2 = <b>15 minutes</b>. (If João walks with each person and brings the torch back each time, it takes 2 + 1 + 6 + 1 + 8 = 18 min.)'] },
  ],
  adult: 'Curriculum link: time and whole numbers. Your child needs to add minutes and compare totals; the page builds the logical reasoning and problem-solving that the national curriculum asks for. Planning the order of jobs is an <b>extra challenge</b> for most Grade 4 classes. The ideas come from real-life planning: the "chain" is what planners call the critical path, and "shortest job first" is used to plan queues. Common mistakes: adding up all the times without noticing that some jobs can overlap; in pan problems, insisting that each batch finishes both sides before the next cake goes in. Tip: draw a timeline with one row for each person or machine, so overlaps are easy to see. At home, let your child plan a real meal: write each job on a scrap of paper, and lay the papers in rows on the mat.',
};

/* ===================== Topic 10 ===================== */
const t10 = {
  id: 't10',
  title: 'Choosing the Best Meeting Point',
  intro: 'A road has many houses and one water tap to share. Where should the tap go so that everyone walks the least? Not always in the middle of the road! Discover the surprising "middle person" rule.',
  skills: ['Number lines', 'Distance', 'Reasoning'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#e9f7ff"/>
    ${A.cloud(20, 18, .8)}${A.cloud(250, 12, .65)}
    <path d="M0 130 h360 v70 q0 20 -20 20 h-320 q-20 0 -20 -20z" fill="#9edcaa"/>
    ${A.palm(104, 146, .72)}${house(55, 146, '#ffe3b3', 1.7)}${house(160, 146, '#cdeee0', 1.7)}${house(308, 146, '#ffd2cc', 1.7)}
    <rect x="10" y="150" width="340" height="28" rx="14" fill="#c9cfdc" ${S}/><line x1="24" y1="164" x2="336" y2="164" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>
    ${waterTap(234, 150, 1)}
    <circle cx="55" cy="164" r="6" fill="${INK}"/><circle cx="160" cy="164" r="6" fill="${INK}"/><circle cx="308" cy="164" r="6" fill="${INK}"/>
    <text x="226" y="78" ${HF} font-size="30" fill="#f0523d">?</text>
    <text x="180" y="206" text-anchor="middle" ${HF} font-size="18" fill="${INK}">Where is the best spot?</text>`, 'Three houses along a road and a shared water tap with a question mark'),
  explore: {
    setup: 'It is the school holiday. Tomás, Zélia and Nino are staying with relatives along the same straight road in a village near Maliana. They want to meet at one spot to fly their kites. Where should they meet so that their <b>total</b> walking distance is the least?',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff6e4"/>
      <path d="M0 214 q170 -24 340 0 v66 q0 20 -20 20 h-300 q-20 0 -20 -20z" fill="#9edcaa"/>
      <rect x="10" y="226" width="320" height="24" rx="12" fill="#e9d8b8" ${S}/>
      ${kid('arjun', { x: 46, y: 104, s: .72, pose: 'wave' })}${kid('chloe', { x: 126, y: 104, s: .72, pose: 'think', mood: 'think' })}${kid('weiming', { x: 292, y: 104, s: .72, pose: 'wave', flip: true })}
      <rect x="150" y="36" width="128" height="40" rx="10" fill="#fff" ${S}/><text x="214" y="62" text-anchor="middle" ${HF} font-size="18" fill="#d6453a">Meet here?</text>
      <line x1="214" y1="76" x2="214" y2="226" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"/>
      <g ${NF} font-size="13" fill="${INK}" text-anchor="middle"><text x="46" y="270">0 m</text><text x="126" y="270">200 m</text><text x="292" y="270">700 m</text><text x="214" y="270">?</text></g>`, 'Tomás, Zélia and Nino standing along a road wondering where to meet'),
    steps: [
      { who: 'weiming', text: 'Let\'s draw a number line. Tomás is at the 0 m mark, Zélia is at 200 m and I am at 700 m.',
        art: () => road([{ p: 0, name: 'Tomás' }, { p: 200, name: 'Zélia' }, { p: 700, name: 'Nino' }], 800, { W: 430, label: 'Tomás at 0 m, Zélia at 200 m, Nino at 700 m' }) },
      { who: 'chloe', mood: 'think', text: 'How about halfway between the two ends, at the 350 m mark? Tomás walks 350 m, I walk 150 m and Nino walks 350 m. Total: <b>850 m</b>.' },
      { who: 'arjun', text: 'Let\'s try other spots and compare. Meeting at Zélia\'s house is the best so far!',
        art: () => tbl(['Meet at', 'Tomás + Zélia + Nino', 'Total'], [
          ['0&nbsp;m', '0 + 200 + 700', '900&nbsp;m'], ['100&nbsp;m', '100 + 100 + 600', '800&nbsp;m'],
          [{ v: '200&nbsp;m', cls: 'hl' }, { v: '200 + 0 + 500', cls: 'hl' }, { v: '<b>700&nbsp;m</b>', cls: 'hl' }],
          ['350&nbsp;m', '350 + 150 + 350', '850&nbsp;m'], ['700&nbsp;m', '700 + 500 + 0', '1200&nbsp;m']]) },
      { who: 'leo', text: 'Here\'s why. Tomás and Nino are 700 m apart. Anywhere <b>between</b> them, those two walk 700 m altogether. The only walk we can change is Zélia\'s, and it is 0 when we meet <b>at the middle person</b>.' },
      { who: 'aisyah', text: 'Now I join them! I am staying at the 900 m mark. With 4 people there are <b>two</b> middle people: Zélia and Nino.',
        art: () => road([{ p: 0, name: 'Tomás' }, { p: 200, name: 'Zélia' }, { p: 700, name: 'Nino' }, { p: 900, name: 'Rosa' }], 900, { W: 430, range: [200, 700], label: 'Four friends; the best meeting spots are between Zélia and Nino' }) },
      { who: 'leo', text: 'Pair up from the outside. Tomás and Rosa always walk 900 m together; Zélia and Nino always walk 500 m together. So <b>any</b> spot in the green part gives the least total: 900 + 500 = <b>1400 m</b>.' },
      { who: 'arjun', mood: 'think', text: 'And if 3 people live in the same house, I count it as 3 points. Find the <b>middle person</b>, not the middle of the road!' },
    ],
  },
  keys: [
    { title: 'Odd number of points', text: 'Meet <b>at the middle point</b>. With 5 houses in a row, meet at the 3rd one.' },
    { title: 'Even number of points', text: 'Any spot <b>between the two middle points</b> (including them) gives the same least total.' },
    { title: 'Pair up from the outside', text: 'The two end people always walk the distance between them, as long as the meeting point is between them. Then pair the next two, and so on.' },
    { title: 'Count people, not places', text: 'A house with 9 people, or a village with 20, counts as 9 points or 20 points. Find the middle <b>person</b>, so the meeting point moves towards the bigger crowd.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Three houses stand along a straight road in Viqueque. The numbers show how far each house is from the start of the road. The three families will share one new water tap. Where should the tap go so that the <b>total</b> distance from the three houses to the tap is the least?',
      art: road([{ p: 0, name: 'House A' }, { p: 300, name: 'House B' }, { p: 800, name: 'House C' }], 800, { label: 'House A at 0 m, House B at 300 m, House C at 800 m', maxw: 520 }),
      options: ['At House A', 'At House B', 'At the 400 m mark (halfway between House A and House C)', 'At House C'], answer: 1,
      hint: 'There are 3 houses. Which one is in the middle?',
      solution: ['With 3 points, the best place is the middle point.', 'Check: at House B the total is 300 + 0 + 500 = 800 m. At the 400 m mark it is 400 + 100 + 400 = 900 m.', 'The tap should be at <b>House B</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Using the same three houses (0 m, 300 m and 800 m), the tap is built at the best place. What is the least total distance from the three houses to the tap?',
      template: '{0} m', blanks: [{ answer: 800 }],
      hint: 'Put the tap at House B and add the three distances.',
      solution: ['House A to House B: 300 m.', 'House B to the tap: 0 m.', 'House C to House B: 800 − 300 = 500 m.', 'Total = 300 + 0 + 500 = <b>800 m</b>. It is the same as the distance between the two end houses!'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Five friends live along a straight beach path on Atauro. They want to meet at one place so that their <b>total</b> walking distance is the least. Where should they meet?',
      art: road([{ p: 0, name: 'João' }, { p: 100, name: 'Bui' }, { p: 250, name: 'Zito' }, { p: 600, name: 'Filomena' }, { p: 900, name: 'Natalino' }], 900, { icon: 'dot', label: 'João 0 m, Bui 100 m, Zito 250 m, Filomena 600 m, Natalino 900 m', maxw: 560 }),
      options: ['At Bui\'s house', 'At Zito\'s house', 'At the 370 m mark (the average of their positions)', 'At the 450 m mark (halfway between João and Natalino)'], answer: 1,
      hint: '5 is an odd number. Line the friends up in order. Who is in the middle?',
      solution: ['In order: João, Bui, <b>Zito</b>, Filomena, Natalino. Zito is 3rd of 5, the middle person.', 'If they meet anywhere else, say a little to the right of Zito, then 3 friends (João, Bui, Zito) walk more and only 2 friends walk less. The total goes up.', 'The best place is <b>Zito\'s house</b>. (Neither the average nor the halfway point is best!)'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The five friends from the last question (at 0 m, 100 m, 250 m, 600 m and 900 m) meet at Zito\'s house. What is their total walking distance?',
      template: '{0} m', blanks: [{ answer: 1400 }],
      hint: 'Pair up from the outside: João with Natalino, Bui with Filomena.',
      solution: ['João and Natalino walk 900 − 0 = 900 m altogether.', 'Bui and Filomena walk 600 − 100 = 500 m altogether.', 'Zito walks 0 m.', 'Total = 900 + 500 + 0 = <b>1400 m</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Four coffee farms lie along a straight road in Ermera. The farmers will put one weighing station on the road, for all their coffee sacks, so that the total distance from the four farms is the least. Which of these places are <b>best</b>?',
      art: road([{ p: 0, name: 'Farm A' }, { p: 200, name: 'Farm B' }, { p: 500, name: 'Farm C' }, { p: 1000, name: 'Farm D' }], 1000, { label: 'Farm A at 0 m, Farm B at 200 m, Farm C at 500 m, Farm D at 1000 m', maxw: 560 }),
      options: ['At Farm B (200 m)', 'At the 350 m mark', 'At Farm C (500 m)', 'At the 100 m mark', 'At the 750 m mark'], answer: [0, 1, 2],
      hint: 'With 4 farms there are two middle farms. What happens to the total anywhere between them?',
      solution: ['The two middle farms are Farm B (200 m) and Farm C (500 m).', 'Anywhere from 200 m to 500 m: the two end farms are 1000 m away altogether and the two middle farms are 300 m away altogether. Total = 1300 m.', 'At the 100 m mark: 100 + 100 + 400 + 900 = 1500 m. At the 750 m mark: 750 + 550 + 250 + 250 = 1800 m. Both are more.', 'Best: <b>Farm B, the 350 m mark and Farm C</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'A truck with library books will visit a straight road in Covalima and stop once. Pupils from four aldeias (small villages) will walk to it. The purple labels show how many pupils live in each aldeia. Where should the truck stop so that the total walking distance of <b>all the pupils</b> is the least?',
      art: road([{ p: 0, name: 'Aldeia A', n: '15' }, { p: 300, name: 'Aldeia B', n: '10' }, { p: 600, name: 'Aldeia C', n: '12' }, { p: 1000, name: 'Aldeia D', n: '20' }], 1000, { label: 'Aldeia A 15 pupils at 0 m, Aldeia B 10 at 300 m, Aldeia C 12 at 600 m, Aldeia D 20 at 1000 m', maxw: 560 }),
      options: ['Aldeia A', 'Aldeia B', 'Aldeia C', 'Aldeia D'], answer: 2,
      hint: 'There are 57 pupils. Line them all up along the road. Where does the middle pupil (the 29th) live?',
      solution: ['Total pupils = 15 + 10 + 12 + 20 = 57. The middle pupil is the 29th (28 on each side).', 'Counting from the left: Aldeia A has pupils 1–15, Aldeia B has 16–25, Aldeia C has 26–37, Aldeia D has 38–57.', 'The 29th pupil lives in Aldeia C, so the truck should stop at <b>Aldeia C</b>.', 'Aldeia D has the most pupils, but it is not the best choice. Count people, not places!'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'In the last question, the truck stops at Aldeia C. Every pupil walks along the road to the truck. What is the total walking distance of all 57 pupils? Give your answer in <b>kilometres</b>.',
      art: road([{ p: 0, name: 'Aldeia A', n: '15' }, { p: 300, name: 'Aldeia B', n: '10' }, { p: 600, name: 'Aldeia C', n: '12' }, { p: 1000, name: 'Aldeia D', n: '20' }], 1000, { stop: 600, label: 'The book truck stops at Aldeia C', maxw: 560 }),
      template: '{0} km', blanks: [{ answer: 20 }],
      hint: 'Each pupil in Aldeia A walks 600 m. Multiply by the number of pupils in each aldeia, add, then change metres to kilometres.',
      solution: ['Aldeia A: 15 pupils × 600 m = 9000 m', 'Aldeia B: 10 pupils × 300 m = 3000 m', 'Aldeia C: 12 pupils × 0 m = 0 m', 'Aldeia D: 20 pupils × 400 m = 8000 m', 'Total = 9000 + 3000 + 8000 = 20 000 m = <b>20 km</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'For a beach clean-up day at Areia Branca, 12 volunteers stand at Posts 1 to 12 along a straight path. Neighbouring posts are <b>100 m</b> apart. Afterwards, they all walk along the path to one meeting point. What is the <b>least</b> total distance they walk altogether?',
      art: road(Array.from({ length: 12 }, (_, i) => ({ p: i * 100, name: String(i + 1), sub: '' })), 1100, { icon: 'dot', showM: false, gapLabel: [0, 100, '100 m'], label: 'Posts 1 to 12, each 100 m apart', maxw: 600 }),
      template: '{0} m', blanks: [{ answer: 3600 }],
      hint: '12 is even, so meet between the two middle posts. Pair up Post 1 with Post 12, Post 2 with Post 11, and so on.',
      solution: ['The two middle posts are Post 6 and Post 7. Meet anywhere from Post 6 to Post 7.', 'Pairs: Posts 1 and 12 are 1100 m apart; 2 and 11: 900 m; 3 and 10: 700 m; 4 and 9: 500 m; 5 and 8: 300 m; 6 and 7: 100 m.', 'Total = 1100 + 900 + 700 + 500 + 300 + 100 = <b>3600 m</b>.'] },
  ],
  adult: 'Curriculum link: number, and measuring length. Your child needs to add and subtract distances and change metres to kilometres; the page builds the logical reasoning that the national curriculum asks for. The best meeting point on a line is the <b>median</b>, the middle value of a list in order. Using it to find the least total distance is an <b>extra challenge</b>. Common mistakes: choosing the halfway point between the two ends or the average position; in "weighted" problems, choosing the place with the most people instead of the middle person. Tip: list everyone in order along the road and count in to the middle from both ends. At home, lay a string on the floor, put stones on it for the houses, and try different places for the tap.',
};

/* ===================== Topic 11 ===================== */
// Explore puzzle: exactly one person lies. Statements are functions of who ate the cake.
const SUS = ['João', 'Olinda', 'Amaro', 'Celeste'];
const SAY = [
  ['João', '"Celeste ate it."', c => c === 'Celeste'],
  ['Olinda', '"I didn\'t eat it."', c => c !== 'Olinda'],
  ['Amaro', '"João is telling the truth."', c => c === 'Celeste'],   // true exactly when João\'s sentence is true
  ['Celeste', '"I didn\'t eat it."', c => c !== 'Celeste'],
];
function suppose() {
  const rows = SUS.map(c => {
    const liars = SAY.filter(([, , f]) => !f(c)).map(([w]) => w);
    const one = liars.length === 1;
    const cell = v => one ? { v, cls: 'hl' } : v;
    return [`If ${c.replace(' ', '&nbsp;')} ate it`, cell(liars.join(', ')), cell(one ? '<b>1</b> ✓' : `${liars.length} ✗`)];
  });
  return tbl(['Suppose…', 'Who would be lying?', 'Lies'], rows, 'Only one case gives exactly 1 liar.', true);
}
const queueArt = () => svg('0 0 470 120', `<rect x="6" y="14" width="86" height="96" rx="10" fill="#ffe1b0" ${S}/><rect x="6" y="14" width="86" height="26" rx="10" fill="#f0523d" ${S}/>
  <text x="49" y="33" text-anchor="middle" ${HF} font-size="14" fill="#fff">MEALS</text>${[[28, 62], [70, 62], [49, 88]].map(([a, b]) => `<path d="M${a - 15} ${b} q2 13 15 13 q13 0 15 -13" fill="#3fa7d6" ${S} stroke-width="2.2"/><ellipse cx="${a}" cy="${b}" rx="15" ry="5" fill="#fff" ${S} stroke-width="2.2"/><path d="M${a - 10} ${b} q2 -10 10 -10 q8 0 10 10 q-10 4 -20 0z" fill="#ffe7a8" stroke="${INK}" stroke-width="1.6"/>`).join('')}
  ${['1st', '2nd', '3rd', '4th', '5th'].map((t, i) => `<rect x="${108 + i * 72}" y="44" width="62" height="50" rx="10" fill="${i === 2 ? '#fff3b0' : '#fff'}" ${S} ${i === 2 ? '' : 'stroke-dasharray="7 6"'}/><text x="${139 + i * 72}" y="112" text-anchor="middle" ${NF} font-size="15" fill="${INK}">${t}</text><text x="${139 + i * 72}" y="76" text-anchor="middle" ${HF} font-size="22" fill="#b54ac4">?</text>`).join('')}`, 'A queue of five places for the school meal', 'style="max-width:480px"');
const g11a = ['Zito', 'Joaninha', 'Lurdes'], f11a = ["batar da'an", 'katupa', 'grilled fish'];
const g11d = ['Ermelinda', 'Joanico', 'Mariano', 'Mau'], f11d = ['banana fritters', 'papaya', 'grilled fish', 'salted peanuts'];
const answerTbl = sol => tbl(null, Object.entries(sol).map(([k, v]) => [k, v]), '', true);

const t11 = {
  id: 't11',
  title: 'Detective Logic Games',
  intro: 'Someone ate the last piece of cake, and somebody is not telling the truth! Put on your detective hat and use clues, tables and clever "suppose" thinking to crack each case.',
  skills: ['Logic', 'Truth and lies', 'Logic grids'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#f1edff"/>
    <g transform="translate(150 30)"><rect width="180" height="150" rx="12" fill="#fff" ${S}/>
      ${[1, 2, 3].map(i => `<line x1="${i * 45}" y1="0" x2="${i * 45}" y2="150" stroke="${INK}" stroke-width="2.4"/>`).join('')}
      ${[1, 2].map(i => `<line x1="0" y1="${i * 50}" x2="180" y2="${i * 50}" stroke="${INK}" stroke-width="2.4"/>`).join('')}
      <g ${HF} font-size="26" text-anchor="middle">
        <text x="22" y="34" fill="#d6453a">✗</text><text x="67" y="34" fill="#0b8f8c">✓</text><text x="112" y="34" fill="#d6453a">✗</text><text x="157" y="34" fill="#d6453a">✗</text>
        <text x="22" y="84" fill="#d6453a">✗</text><text x="67" y="84" fill="#d6453a">✗</text><text x="157" y="84" fill="#0b8f8c">✓</text>
        <text x="112" y="134" fill="#0b8f8c">✓</text><text x="157" y="134" fill="#d6453a">✗</text></g></g>
    ${magnifier(92, 92, 1.05)}
    <text x="78" y="108" ${HF} font-size="44" fill="#b54ac4">?</text>
    ${detHat(70, 200, .9)}
    <text x="250" y="206" text-anchor="middle" ${HF} font-size="18" fill="${INK}">Who did it?</text>`, 'A magnifying glass and a logic grid with ticks and crosses'),
  explore: {
    setup: 'After the class party, the last piece of banana cake has disappeared! One of four classmates ate it. Each of them says one sentence. Mestre Abílio knows that <b>exactly one</b> of the four is lying. He hopes the one who ate it will simply own up. Meanwhile, Zélia and Tomás put on their detective hats.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff0f5"/>
      <rect x="0" y="0" width="340" height="70" rx="20" fill="#ffd8e6"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${20 + i * 54} 30 l12 18 l12 -18" fill="none" stroke="${['#f0523d', '#ffb81c', '#5ab14a', '#3fa7d6', '#b54ac4', '#0b8f8c'][i]}" stroke-width="5" stroke-linecap="round"/>`).join('')}
      ${kid('chloe', { x: 70, y: 110, s: .82, pose: 'stand' })}${detHat(70, 82, .72)}
      ${kid('arjun', { x: 274, y: 110, s: .82, pose: 'think', mood: 'think' })}
      ${A.table(110, 214, 130)}
      <ellipse cx="175" cy="203" rx="52" ry="12" fill="#fff" ${S}/><ellipse cx="175" cy="201" rx="34" ry="6.5" fill="#eaf6ff"/>
      <g fill="#c9812f"><circle cx="158" cy="201" r="3"/><circle cx="172" cy="204" r="2.4"/><circle cx="192" cy="200" r="3"/><circle cx="181" cy="198" r="2.2"/></g>
      ${magnifier(110, 150, .5, -20)}
      <text x="175" y="160" text-anchor="middle" ${HF} font-size="30" fill="#b54ac4">?</text>`, 'Zélia in a detective hat and Tomás looking at an empty cake plate'),
    steps: [
      { who: 'chloe', text: 'Here is what the four classmates said:',
        art: () => says(SAY.map(([w, s]) => [w, s.slice(1, -1)])) },
      { who: 'arjun', mood: 'think', text: 'Look at João and Celeste. João says Celeste ate it; Celeste says she didn\'t. They say <b>opposite</b> things, so exactly one of them is true and the other is a lie!' },
      { who: 'chloe', text: 'There is only <b>one</b> liar, and it must be João or Celeste. So Olinda and Amaro are both telling the truth.' },
      { who: 'weiming', text: 'Amaro tells the truth, and he says João is telling the truth. So João is honest… which means <b>Celeste</b> ate the banana cake, and Celeste is the liar!' },
      { who: 'leo', text: 'Good detectives always <b>check</b>. Suppose each person ate it in turn, and count the liars. Only one case gives exactly one liar:', art: suppose },
      { who: 'aisyah', text: 'For "who is who" puzzles, I use a <b>logic grid</b>. I put ✗ for "no" and ✓ for "yes". Each row and each column ends up with exactly one ✓.' },
    ],
  },
  keys: [
    { title: 'Look for a clash', text: 'Two sentences that say opposite things cannot both be true or both be false: <b>exactly one</b> of them is true.' },
    { title: 'Suppose and check', text: 'Try each possibility in turn. Throw out any that break a rule, for example by giving too many liars.' },
    { title: 'Logic grids', text: 'Draw a grid for who-is-who puzzles. When you put in a ✓, put ✗ in the rest of its row and column.' },
    { title: 'Check every clue', text: 'When you think you have cracked the case, test your answer against <b>all</b> the clues.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: `Zito, Joaninha and Lurdes each have a different favourite food: batar da\'an (maize with beans and pumpkin), katupa (rice cooked in palm leaves) or grilled fish.<br><b>Clue 1:</b> Zito\'s favourite is not grilled fish.<br><b>Clue 2:</b> Lurdes\'s favourite is katupa.<br>What is Joaninha\'s favourite food?${lgrid(g11a, f11a)}`,
      options: ['Batar da\'an', 'Katupa', 'Grilled fish'], answer: 2,
      hint: 'Put a ✓ for Lurdes and katupa first, and ✗ for everything else in that row and column. Then use Clue 1.',
      solution: ['Clue 2: Lurdes likes katupa, so nobody else likes katupa, and Lurdes does not like the others.', 'Zito does not like katupa (Lurdes does) or grilled fish (Clue 1), so Zito likes batar da\'an.', answerTbl({ Zito: 'batar da\'an', 'Joaninha': 'grilled fish', Lurdes: 'katupa' }), 'The only food left for Joaninha is <b>grilled fish</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: `A ball knocked over Tia Manuela\'s flower pot in front of her house. One of Domingos, Anita and Juvinal kicked it.${says([['Domingos', 'Anita kicked it.'], ['Anita', 'Domingos is lying.'], ['Juvinal', 'I didn\'t kick it.']])}Only <b>one</b> of them is telling the truth. Who kicked the ball?`,
      options: ['Domingos', 'Anita', 'Juvinal'], answer: 2,
      hint: 'Domingos and Anita say opposite things, so exactly one of them tells the truth. What does that tell you about Juvinal?',
      solution: ['Domingos and Anita clash, so one of them tells the truth and the other lies.', 'Only one person tells the truth, so Juvinal must be lying.', 'Juvinal\'s "I didn\'t kick it" is false, so <b>Juvinal</b> kicked the ball.', 'Check: Domingos\'s sentence is false, Anita\'s is true, Juvinal\'s is false. Exactly one is true ✓'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Five pupils queue for the school meal: Maria, Edio, Natalino, Loi and Bui.<br>• Nobody is in front of Maria.<br>• Natalino is right behind Edio.<br>• Bui is right behind Loi.<br>• Loi is not 2nd in the queue.<br>Who is <b>3rd</b> in the queue?',
      art: queueArt(),
      options: ['Edio', 'Natalino', 'Loi', 'Bui'], answer: 1,
      hint: 'Maria is 1st. The other four make two pairs that stand together. Which pair can start at 2nd place?',
      solution: ['Maria is 1st, so places 2 to 5 are for the pairs "Edio, Natalino" and "Loi, Bui".', 'Loi is not 2nd, so the Loi–Bui pair must be 4th and 5th.', 'Then Edio is 2nd and Natalino is 3rd.', 'The queue is Maria, Edio, <b>Natalino</b>, Loi, Bui.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: `For the class party on 28 November, Ermelinda, Joanico, Mariano and Mau each brought a different food. Banana fritters and papaya are <b>sweet</b>; grilled fish and salted peanuts are <b>salty</b>.<br><b>Clue 1:</b> Ermelinda brought something sweet.<br><b>Clue 2:</b> Mau brought something salty, but not grilled fish.<br><b>Clue 3:</b> Joanico did not bring papaya or grilled fish.<br>Who brought the <b>grilled fish</b>?${lgrid(g11d, f11d)}`,
      options: ['Ermelinda', 'Joanico', 'Mariano', 'Mau'], answer: 2,
      hint: 'Start with Mau: which salty food is left for him? Then look at Joanico.',
      solution: ['Clue 2: Mau\'s food is salty but not grilled fish, so Mau brought <b>salted peanuts</b>.', 'Clue 3: Joanico did not bring papaya or grilled fish, and the salted peanuts are taken, so Joanico brought <b>banana fritters</b>.', 'Clue 1: Ermelinda brought something sweet. The banana fritters are taken, so Ermelinda brought <b>papaya</b>.',
        answerTbl({ Ermelinda: 'papaya', 'Joanico': 'banana fritters', Mariano: 'grilled fish', Mau: 'salted peanuts' }), '<b>Mariano</b> brought the grilled fish.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: `The cupboard for the school\'s footballs has a padlock with a 3-digit code. The three digits are all <b>different</b>. Here are some guesses and what they tell you:${tbl(['Guess', 'What we know'], [['9 5 6', 'One digit is correct and in the right place.'], ['6 8 7', 'One digit is correct but in the wrong place.'], ['7 4 3', 'Two digits are correct, but both are in the wrong place.'], ['3 2 8', 'Nothing is correct.']])}What is the code?`,
      template: 'The code is {0}', blanks: [{ answer: '974', kind: 'text' }],
      hint: 'Start with the guess where <b>nothing</b> is correct. Cross those digits out of the other guesses.',
      solution: ['3 2 8: nothing is correct, so 3, 2 and 8 are not in the code.', '7 4 3: two digits are correct. 3 is out, so <b>7 and 4</b> are in the code. Both are in the wrong place: 7 is not 1st and 4 is not 2nd.',
        '6 8 7: 8 is out and 7 is in, so 7 is the one correct digit and 6 is not in the code. 7 is in the wrong place, so 7 is not 3rd. So <b>7 is 2nd</b>.',
        '9 5 6: one digit is correct and in the right place. 6 is out, and 5 would have to be 2nd, but 7 is 2nd. So <b>9 is 1st</b> (and 5 is not in the code).', '4 is not 2nd, so 4 is 3rd. The code is <b>974</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: `On a rainy afternoon in the school library, five friends play a truth game. Each one says one sentence.${says([['Amina', 'Exactly 1 of us is lying.'], ['Bui', 'Exactly 2 of us are lying.'], ['Celeste', 'Exactly 3 of us are lying.'], ['Domingos', 'Exactly 4 of us are lying.'], ['Ermelinda', 'All 5 of us are lying.']])}How many of them are lying?`,
      template: '{0} of them are lying.', blanks: [{ answer: 4, size: 'sm' }],
      hint: 'Can two of these sentences be true at the same time? Could all five sentences be false?',
      solution: ['The sentences give different numbers, so <b>at most one</b> of them can be true.', 'Could all five be false? Then all 5 are lying, which makes Ermelinda\'s sentence true. That is a clash, so no.', 'So exactly one sentence is true and the other four are lies: 4 people are lying.', 'That is what Domingos said, so Domingos is the one telling the truth. <b>4</b> of them are lying.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: `On the sports afternoon, four teams (Red, Blue, Green and Yellow) ran a relay and came 1st, 2nd, 3rd and 4th, with no ties. Before the results, three pupils made guesses. Each pupil got <b>exactly one half</b> of their guess right.${says([['Juvinal', 'Yellow came 3rd, and Red came 2nd.'], ['Delfina', 'Yellow came 2nd, and Green came 3rd.'], ['Amaro', 'Yellow came 4th, and Green came 1st.']])}Which team came <b>1st</b>?`,
      options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 1,
      hint: 'Suppose the first half of Juvinal\'s guess ("Yellow came 3rd") is true. What must then be true for Delfina? Is there a clash?',
      solution: ['Suppose "Yellow came 3rd" is true. Then Delfina\'s "Yellow came 2nd" is false, so her other half "Green came 3rd" must be true. But Yellow is 3rd. Clash! ✗',
        'So "Yellow came 3rd" is false, and Juvinal\'s other half is true: <b>Red came 2nd</b>.', 'Delfina: "Yellow came 2nd" is false (Red is 2nd), so <b>Green came 3rd</b>.', 'Amaro: "Green came 1st" is false, so <b>Yellow came 4th</b>.',
        'The only place left is 1st, for <b>Blue</b>. Order: Blue, Red, Green, Yellow.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: `Sitting on the mat for a game, Anita, Zito and João each secretly get a card. A <b>Truth</b> card means you must always tell the truth. A <b>Fib</b> card means you must always lie.${says([['Anita', 'Zito has a Fib card.'], ['Zito', 'João has a Fib card.'], ['João', 'Anita and Zito both have Fib cards.']])}Who has a <b>Truth</b> card?`,
      options: ['Only Anita', 'Only Zito', 'Only João', 'Anita and João', 'All three'], answer: 1,
      hint: 'Suppose Anita has a Truth card. Follow what happens to Zito, then João. Do you reach a clash?',
      solution: ['Suppose Anita has a Truth card. Then Zito has Fib, so his sentence is false and João has Truth. But João says Anita has a Fib card, which would be false. Clash! ✗',
        'So Anita has a Fib card. Her sentence is false, so Zito has a <b>Truth</b> card.', 'Zito tells the truth, so João has a Fib card.', 'Check João: "Anita and Zito both have Fib cards" is false (Zito has Truth). That suits a Fib card ✓',
        'Only <b>Zito</b> has a Truth card.'] },
  ],
  adult: 'Curriculum link: logical reasoning, which the national curriculum asks for in every siklu. No calculation is needed, only careful reading. The page builds habits used everywhere in maths: listing cases, the "suppose" idea and checking answers. The harder cases are an <b>extra challenge</b>. Common mistakes: stopping as soon as one answer fits some of the clues, without checking all of them; mixing up "the person who is lying" with "the person who did it". Tip: read each clue aloud as an "if… then…" sentence, and record what you know in a table of ✓ and ✗. At home, use a grid drawn on the ground, with maize grains for ✓ and stones for ✗.',
};

for (const t of [t09, t10, t11]) for (const st of t.explore.steps) if (st.art) { const f = st.art; st.art = () => fit(f()); }
// A diagram in a worked solution joins the step before it (so it is not a numbered step on its own).
for (const t of [t09, t10, t11]) for (const q of t.practice) if (Array.isArray(q.solution))
  q.solution = q.solution.reduce((acc, x) => { if (/^\s*<(svg|table|div)/.test(x) && acc.length) acc[acc.length - 1] += fit(x); else acc.push(x); return acc; }, []);

export default { t09, t10, t11 };
