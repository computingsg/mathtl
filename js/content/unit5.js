// Unit 5 · Maths Modelling — original content, set in Timor-Leste.
import * as A from '../art.js';
const { svg, kid, leo } = A;
const INK = A.ink, S = A.stroke;
const F = 'font-family="Lexend, sans-serif" font-weight="800"';
const FB = 'font-family="Lilita One, sans-serif" font-weight="800"';
const tx = (x, y, t, { size = 14, fill = INK, anchor = 'middle', b = false } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" ${b ? FB : F} font-size="${size}" fill="${fill}">${t}</text>`;
let uid = 0;
const nid = p => `u5${p}${++uid}`;
const r1 = v => Math.round(v * 10) / 10;

// rounded panel with clipped contents
function panel(W, H, inner, bg = '#f3faff') {
  const c = nid('pc');
  return `<defs><clipPath id="${c}"><rect width="${W}" height="${H}" rx="16"/></clipPath></defs><g clip-path="url(#${c})"><rect width="${W}" height="${H}" fill="${bg}"/>${inner}</g>`;
}
// horizontal arrow from x1 to x2 (head at x2)
function arrowH(x1, x2, y, c, w = 7) {
  const d = Math.sign(x2 - x1) || 1, hl = 13, hw = w / 2 + 6, xe = r1(x2 - d * hl);
  return `<path d="M${r1(x1)} ${y} H${xe}" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round"/><path d="M${r1(x1)} ${y} H${xe}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${xe} ${y - hw} L${r1(x2)} ${y} L${xe} ${y + hw}Z" fill="${c}" ${S} stroke-width="2.5"/>`;
}
// square bracket with label. up=false: label below; up=true: label above
function bracket(x1, x2, y, label, { up = false, color = INK, size = 13 } = {}) {
  const d = up ? 6 : -6;
  return `<path d="M${r1(x1)} ${y + d} V${y} H${r1(x2)} V${y + d}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>` +
    (label ? tx(r1((x1 + x2) / 2), up ? y - 7 : y + 17, label, { size, fill: color }) : '');
}

/* ===================== Sea kit ===================== */
function water(x, y, w, h, c = '#9fd6f5') {
  let waves = '', row = 0;
  for (let yy = y + 14; yy < y + h - 6; yy += 22, row++)
    for (let xx = x + 12 + (row % 2) * 30; xx < x + w - 24; xx += 64)
      waves += `<path d="M${xx} ${yy} q6 -5 12 0 t12 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>${waves}`;
}
function currentTag(x, y, text) {
  const w = 52 + text.length * 7.2;
  return `<rect x="${x - 6}" y="${y - 15}" width="${r1(w)}" height="22" rx="11" fill="#fff" opacity=".9"/>` + flowArrow(x, y - 4, 30) + tx(x + 42, y + 1, text, { anchor: 'start', fill: '#1b6fa8', size: 13 });
}
function flowArrow(x, y, len = 44, c = '#1b6fa8') {
  return `<path d="M${x} ${y} h${len}" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 7"/><path d="M${x + len - 4} ${y - 6} l9 6 l-9 6" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
}
// a boat whose waterline is at y. dir 1 = facing right, -1 = facing left. kinds: 'boat' (wooden, with a sun roof), 'beiro' (outrigger canoe), 'ferry'
function boat(x, y, { kind = 'boat', dir = 1, color = '#f0523d', s = 1 } = {}) {
  let g = '';
  if (kind === 'boat') g = `
    <ellipse cx="0" cy="2" rx="68" ry="5" fill="#fff" opacity=".55"/>
    <path d="M-38 -16 V-40 M30 -16 V-40" ${S}/>
    <path d="M-50 -38 Q-4 -50 44 -38 L46 -34 H-52Z" fill="#ffb81c" ${S}/>
    ${[-22, 0].map(t => `<path d="M${t - 7} -16 q7 -12 14 0z" fill="#0b8f8c" ${S} stroke-width="2"/><circle cx="${t}" cy="-26" r="5.5" fill="#a86f48" ${S} stroke-width="2"/>`).join('')}
    <path d="M-62 -18 H66 Q60 -4 46 2 H-46 Q-58 -4 -62 -18Z" fill="${color}" ${S}/>
    <path d="M-54 -11 H58" stroke="#fff" stroke-width="3" opacity=".75"/>`;
  else if (kind === 'beiro') g = `
    <ellipse cx="0" cy="4" rx="66" ry="5" fill="#fff" opacity=".55"/>
    <path d="M-11 -10 q11 -20 22 0z" fill="#0b8f8c" ${S} stroke-width="2.4"/>
    <circle cx="0" cy="-29" r="8" fill="#a86f48" ${S} stroke-width="2.4"/><path d="M-8.5 -29 q1 -11 9 -10 q8 0 8 9 q-8 -5 -17 1z" fill="#1c1512" ${S} stroke-width="2"/>
    ${A.beiro(-65, 0, 1, color)}
    <path d="M-20 -42 L24 0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M-20 -42 L24 0" stroke="#d9a05b" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="26" cy="2" rx="4.5" ry="9" transform="rotate(-46 26 2)" fill="#d9a05b" ${S} stroke-width="2"/>`;
  else g = `
    <ellipse cx="0" cy="2" rx="78" ry="5" fill="#fff" opacity=".55"/>
    <path d="M-8 -58 v-16" ${S}/><path d="M-8 -74 l12 4 l-12 4z" fill="#f0523d" ${S} stroke-width="2"/>
    <rect x="-30" y="-58" width="44" height="16" rx="4" fill="#fff" ${S}/>
    <rect x="-52" y="-44" width="88" height="26" rx="6" fill="#fff" ${S}/>
    ${[-44, -24, -4, 16].map(t => `<rect x="${t}" y="-38" width="12" height="10" rx="2" fill="#8fc8ff"/>`).join('')}
    <path d="M-72 -20 H76 Q70 -2 52 2 H-58 Q-70 -6 -72 -20Z" fill="${color}" ${S}/>
    <path d="M-64 -12 H68" stroke="#fff" stroke-width="3" opacity=".75"/>`;
  return `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})">${g}</g>`;
}
function bottle(x, y) {
  return `<g transform="translate(${x} ${y}) rotate(-70)"><rect x="-7" y="-18" width="14" height="28" rx="5" fill="#b54ac4" ${S} stroke-width="2.4"/><rect x="-4" y="-25" width="8" height="8" rx="2" fill="#ffb81c" ${S} stroke-width="2"/></g>`;
}
// a cast kid sitting in a beiro (legs hidden by the hull)
function paddler(key, x, y, dir = 1, color = '#ffb81c') {
  const c = nid('kc');
  return `<g transform="translate(${x} ${y})">
    <defs><clipPath id="${c}"><rect x="-60" y="-70" width="120" height="98"/></clipPath></defs>
    <ellipse cx="0" cy="48" rx="84" ry="7" fill="#fff" opacity=".5"/>
    <g clip-path="url(#${c})">${kid(key, { x: 0, y: -4, s: .55, flip: dir < 0 })}</g>
    <g transform="scale(${dir} 1)">${A.beiro(-81, 46, 1.25, color)}
      <path d="M-34 0 L40 44" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-34 0 L40 44" stroke="#d9a05b" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="43" cy="46" rx="6" ry="13" transform="rotate(-60 43 46)" fill="#d9a05b" ${S} stroke-width="2"/>
    </g></g>`;
}
// far hills of an island on the horizon, base at y
const hills = (x, y, s = 1, c = '#7fbf9a') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 q20 -10 34 -30 q12 -10 24 2 q16 -30 34 -22 q14 6 22 24 q16 -4 24 10 q8 12 22 16z" fill="${c}" stroke="#4c8f6b" stroke-width="2" stroke-linejoin="round"/>`;
// sea picture for questions; the current flows to the right
function seaQ({ items = [], current = '2 km/h', W = 420, H = 150, beaches = [], dist = '', cx = 16 }) {
  const wy = 28, wh = H - wy - (dist ? 46 : 20);
  let g = `<rect width="${W}" height="${wy}" fill="#dff3ff"/>` + (beaches.length ? '' : hills(270, wy, .5)) + water(0, wy, W, wh) +
    `<rect y="${wy + wh}" width="${W}" height="${H - wy - wh}" fill="#ffe7b8"/>` + currentTag(cx, wy + 22, `current ${current}`);
  for (const j of beaches) g += `<path d="M${j.x - 34} ${wy} h68 q-6 24 -34 24 q-28 0 -34 -24z" fill="#ffe7b8" stroke="#d9b872" stroke-width="2"/>` + A.palm(j.x, wy + 18, .16) + tx(j.x, 17, j.label, { size: 13 });
  for (const it of items) {
    g += it.kind === 'bottle' ? bottle(it.x, it.y) : boat(it.x, it.y, it);
    if (it.label) g += tx(it.x + (it.lx || 0), it.y + (it.ly || 20), it.label, { size: 13, fill: it.lc || INK });
  }
  if (dist) g += bracket(beaches[0].x, beaches[1].x, wy + wh + 8, '') + tx((beaches[0].x + beaches[1].x) / 2, wy + wh + 26, dist, { size: 14 });
  return g;
}
// how the current adds to / takes away from the boat's own speed
function flowDiag(b, c, dir = 'with', { kind = 'beiro', unit = 'km/h' } = {}) {
  const W = 330, H = 214, k = 210 / (b + c), word = kind === 'beiro' ? 'paddling' : 'boat';
  let g = `<rect width="${W}" height="18" fill="#dff3ff"/>` + water(0, 18, W, 86) + `<rect y="104" width="${W}" height="10" fill="#ffe7b8"/>` +
    currentTag(16, 42, `current ${c} ${unit}`);
  if (dir === 'with') {
    const x0 = 60, x1 = x0 + b * k, x2 = x1 + c * k;
    g += boat(170, 92, { kind, dir: 1, color: '#ffb81c' }) + tx(252, 44, 'with the current →', { size: 14, fill: '#1f7a3f' }) +
      arrowH(x0, x1, 148, '#f0523d') + arrowH(x1, x2, 148, '#0b8f8c') +
      tx((x0 + x1) / 2, 134, `${word} ${b}`, { size: 14, fill: '#d6453a' }) + tx((x1 + x2) / 2 + 6, 134, `current + ${c}`, { size: 14, fill: '#0f7a73' }) +
      bracket(x0, x2, 168, '') + tx(W / 2, 192, `with the current: ${b} + ${c} = ${b + c} ${unit}`, { size: 16, fill: '#1f7a3f', b: true });
  } else {
    const xR = 290, x1 = xR - b * k, x2 = x1 + c * k;
    g += boat(244, 92, { kind, dir: -1, color: '#ffb81c' }) + tx(12, 94, '← against the current', { size: 14, fill: '#b8372d', anchor: 'start' }) +
      arrowH(xR, x1, 144, '#f0523d') + arrowH(x1, x2, 162, '#0b8f8c') +
      tx((x1 + xR) / 2, 132, `← ${word} ${b}`, { size: 14, fill: '#d6453a' }) + tx(x1 - 8, 167, `current − ${c}`, { size: 14, fill: '#0f7a73', anchor: 'end' }) +
      bracket(x2, xR, 180, '') + tx(W / 2, 204, `against the current: ${b} − ${c} = ${b - c} ${unit}`, { size: 16, fill: '#d6453a', b: true });
  }
  return svg(`0 0 ${W} ${H}`, panel(W, H, g), `${dir === 'with' ? 'With the current' : 'Against the current'}: ${word} speed ${b} ${dir === 'with' ? 'plus' : 'minus'} current ${c}`, 'style="max-width:400px"');
}
// bar model: the bars with and against the current
function sdBars(down, up) {
  const boatS = (down + up) / 2, cur = (down - up) / 2, k = 16, x0 = 90, W = 340, H = 134;
  const bw = boatS * k, cw = cur * k;
  const g = tx(84, 40, 'With', { anchor: 'end', size: 15 }) +
    `<rect x="${x0}" y="20" width="${bw}" height="30" fill="#ffb3ab" ${S} stroke-width="2.4"/><rect x="${x0 + bw}" y="20" width="${cw}" height="30" fill="#9fe3dc" ${S} stroke-width="2.4"/>` +
    tx(x0 + bw / 2, 40, 'boat', { size: 13 }) + tx(x0 + bw + cw / 2, 14, 'current', { size: 12, fill: '#0f7a73' }) + tx(x0 + bw + cw + 6, 40, `= ${down} km/h`, { anchor: 'start', size: 15 }) +
    tx(84, 84, 'Against', { anchor: 'end', size: 15 }) +
    `<rect x="${x0}" y="64" width="${bw - cw}" height="30" fill="#ffb3ab" ${S} stroke-width="2.4"/><rect x="${x0 + bw - cw}" y="64" width="${cw}" height="30" fill="#fff" stroke="${INK}" stroke-width="2.4" stroke-dasharray="5 4"/>` +
    `<path d="M${x0 + bw - cw + 6} 70 l${cw - 12} 18 M${x0 + bw - 6} 70 l-${cw - 12} 18" stroke="#d6453a" stroke-width="2.4" stroke-linecap="round"/>` +
    tx(x0 + (bw - cw) / 2, 84, 'boat − current', { size: 13 }) + tx(x0 + bw + 6, 84, `= ${up} km/h`, { anchor: 'start', size: 15 }) +
    bracket(x0 + bw - cw, x0 + bw + cw, 104, '', { color: '#b54ac4' }) + tx(W / 2 + 20, 124, `${down} − ${up} = ${down - up} = 2 lots of current`, { size: 14, fill: '#8f2f9e' });
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#fffaf0'), `Bar model: with the current, ${down} is boat plus current; against it, ${up} is boat minus current`, 'style="max-width:400px"');
}

/* ===================== Convoy kit ===================== */
// one truck whose wheels sit on the road line yT, from x to x+w. dir 1 = cab on the right
function truck(x, yT, w, { dir = 1, load = '#ffb81c', cab = '#3fa7d6', h = 22 } = {}) {
  const c = Math.max(5, Math.min(13, w * .32)), y0 = yT - 4, r = Math.min(4, Math.max(2.4, w * .15));
  const bx = dir === 1 ? x : x + c, cx = dir === 1 ? x + w - c : x, ch = h * .74;
  return `<rect x="${r1(bx)}" y="${r1(y0 - h)}" width="${r1(w - c)}" height="${h}" rx="1.5" fill="${load}" ${S} stroke-width="2"/>
    <path d="M${r1(bx + 2)} ${r1(y0 - h * .62)} h${r1(w - c - 4)}" stroke="#fff" stroke-width="2" opacity=".7"/>
    <rect x="${r1(cx)}" y="${r1(y0 - ch)}" width="${r1(c)}" height="${r1(ch)}" rx="2" fill="${cab}" ${S} stroke-width="2"/>
    ${c > 7 ? `<rect x="${r1(dir === 1 ? cx + c - 5.5 : cx + 1.5)}" y="${r1(y0 - ch + 3)}" width="4" height="5" fill="#e8f7fb"/>` : ''}
    <circle cx="${r1(x + w * .22)}" cy="${yT - 3}" r="${r1(r)}" fill="${INK}"/><circle cx="${r1(x + w * .8)}" cy="${yT - 3}" r="${r1(r)}" fill="${INK}"/>`;
}
// n trucks with equal gaps, from x to x+len (the whole convoy)
const LOADS = ['#ffb81c', '#5ab14a', '#f0523d', '#b54ac4'];
function convoy(x, yT, len, { n = 3, dir = 1, cab = '#3fa7d6', h = 22, loads = LOADS } = {}) {
  const w = len / (2 * n - 1);
  return [...Array(n)].map((_, i) => truck(x + 2 * i * w, yT, w, { dir, cab, h, load: loads[i % loads.length] })).join('');
}
const road = (x1, x2, yT) => `<path d="M${x1} ${yT} H${x2}" stroke="${INK}" stroke-width="4"/>`;
function lampPost(x, yT) {
  return `<rect x="${x - 3}" y="${yT - 44}" width="6" height="44" fill="#5d6b88" ${S} stroke-width="2"/><path d="M${x} ${yT - 42} q0 -6 10 -6 h4" fill="none" ${S}/><rect x="${x + 10}" y="${yT - 52}" width="14" height="7" rx="3" fill="#ffb81c" ${S} stroke-width="2"/>`;
}
// ground under the road, plus a bridge between bx1 and bx2, or a post at bx1
function structure(kind, bx1, bx2, yT, W) {
  if (kind === 'post') return `<rect x="0" y="${yT}" width="${W}" height="24" fill="#d9b98a"/>` + lampPost(bx1, yT);
  let piers = '', stones = '';
  const pn = Math.max(2, Math.round((bx2 - bx1) / 60));
  for (let i = 1; i < pn; i++) piers += `<rect x="${r1(bx1 + i * (bx2 - bx1) / pn - 5)}" y="${yT + 2}" width="10" height="20" fill="#c9cfdc" stroke="${INK}" stroke-width="1.5"/>`;
  for (let x = bx1 + 12; x < bx2 - 12; x += 26) stones += `<ellipse cx="${r1(x)}" cy="${yT + 21}" rx="5" ry="2.6" fill="#b9b3a6"/>`;
  return `<rect x="0" y="${yT}" width="${r1(bx1)}" height="24" fill="#d9b98a"/><rect x="${r1(bx2)}" y="${yT}" width="${r1(W - bx2)}" height="24" fill="#d9b98a"/>` +
    `<rect x="${r1(bx1)}" y="${yT + 4}" width="${r1(bx2 - bx1)}" height="20" fill="#9fd6f5"/>${stones}${piers}` +
    `<path d="M${r1(bx1)} ${yT - 11} H${r1(bx2)}" stroke="#5d6b88" stroke-width="2.4"/>${[...Array(Math.round((bx2 - bx1) / 14) + 1)].map((_, i, a) => `<path d="M${r1(bx1 + i * (bx2 - bx1) / (a.length - 1))} ${yT - 11} V${yT}" stroke="#5d6b88" stroke-width="1.8"/>`).join('')}` +
    `<rect x="${r1(bx1)}" y="${yT - 1}" width="${r1(bx2 - bx1)}" height="6" fill="#5d6b88" stroke="${INK}" stroke-width="1.5"/>`;
}
/* Start/end picture. mode 'cross': front reaches the start, tail leaves the end.
   mode 'inside': tail just on, front reaches the far end. mode 'post': L = 0. */
function crossDiag({ L = 0, T, kind = 'bridge', mode = 'cross', Llab = '', Tlab = '', travel = '', start = '', end = '', W = 420, n = 3, label = '' }) {
  const pad = 24, span = mode === 'inside' ? L : 2 * T + L, k = (W - 2 * pad) / span;
  const bx1 = mode === 'inside' ? pad : pad + T * k, bx2 = bx1 + L * k;
  const s0 = mode === 'inside' ? bx1 : bx1 - T * k, s1 = mode === 'inside' ? bx2 - T * k : bx2;
  const f0 = s0 + T * k, f1 = s1 + T * k;
  const y1 = 92, y2 = mode === 'inside' ? 226 : 200, yb = y2 + 42, H = yb + (travel ? 30 : 8);
  const row = (yT, sx, cap) => tx(pad - 8, yT - 68, cap, { anchor: 'start', size: 14, fill: '#0f7a73', b: true }) +
    structure(kind, bx1, bx2, yT, W) + (kind === 'post' ? road(0, W, yT) : road(0, r1(bx1), yT) + road(r1(bx2), W, yT)) + convoy(sx, yT, T * k, { n });
  let g = row(y1, s0, start) + row(y2, s1, end);
  if (Llab) g += bracket(bx1, bx2, y1 - 40, Llab, { up: true, size: 14 });
  if (Tlab) g += mode === 'inside' ? bracket(s0, s0 + T * k, y1 + 30, '') + tx(r1(s0 + T * k / 2), y1 + 46, Tlab, { size: 13 })
    : bracket(s0, s0 + T * k, y1 - 40, Tlab, { up: true, size: Tlab.length * 7 > T * k + 10 ? 12 : 14 });
  if (travel) {
    g += `<path d="M${r1(f0)} ${y1 - 12} V${yb} M${r1(f1)} ${y2 - 12} V${yb}" stroke="#d6453a" stroke-width="2" stroke-dasharray="4 4"/>` +
      bracket(f0, f1, yb, '', { color: '#d6453a' }) + tx(Math.min(W - 8 - travel.length * 3.9, Math.max(8 + travel.length * 3.9, r1((f0 + f1) / 2))), yb + 21, travel, { size: 16, fill: '#d6453a', b: true });
  }
  g += `<circle cx="${r1(f0)}" cy="${y1 - 28}" r="5.5" fill="#f0523d" ${S} stroke-width="2"/><circle cx="${r1(f1)}" cy="${y2 - 28}" r="5.5" fill="#f0523d" ${S} stroke-width="2"/>`;
  return svg(`0 0 ${W} ${H}`, panel(W, H, g, '#f4fbff'), label || 'A convoy at its start and end positions; the red dot marks the front of the convoy', `style="max-width:${W + 40}px"`);
}
// two convoys passing each other in opposite directions
function passDiag({ a, b, sa, sb, W = 420, label = 'Two convoys passing each other: start and end positions' }) {
  const t = (a + b) / (sa + sb), lo = Math.min(-a, -sb * t), hi = Math.max(b, sa * t);
  const pad = 24, k = (W - 2 * pad) / (hi - lo), X = v => r1(pad + (v - lo) * k);
  const row = (yT, aL, bL, cap, mark) => tx(pad - 8, yT - 58, cap, { anchor: 'start', size: 14, fill: '#0f7a73', b: true }) +
    `<rect y="${yT - 2}" width="${W}" height="40" fill="#cfd4de"/><path d="M0 ${yT + 5} H${W}" stroke="#fff" stroke-width="2.4" stroke-dasharray="12 9"/>` +
    convoy(X(aL), yT, a * k, { dir: 1, cab: '#ffe9c2' }) + convoy(X(bL), yT + 34, b * k, { dir: -1, loads: ['#3fa7d6', '#0b8f8c', '#8fc8ff'], cab: '#dcefff' }) +
    tx(X(aL + a / 2), yT - 33, 'Convoy A →', { size: 14, fill: '#a86200' }) + tx(X(bL + b / 2), yT + 55, '← Convoy B', { size: 14, fill: '#1b6fa8' }) +
    `<path d="M${X(mark)} ${yT - 28} V${yT + 38}" stroke="#d6453a" stroke-width="2.4" stroke-dasharray="4 4"/>`;
  return svg(`0 0 ${W} 286`, panel(W, 286, row(80, -a, 0, 'Start: the two fronts meet', 0) + row(222, sa * t - a, -sb * t, 'End: the two tails separate', sa * t - a), '#f4fbff'), label, `style="max-width:${W + 40}px"`);
}
function bike(x, yb) {
  return `<circle cx="${x - 11}" cy="${yb - 8}" r="8" fill="#fff" ${S} stroke-width="2.2"/><circle cx="${x + 11}" cy="${yb - 8}" r="8" fill="#fff" ${S} stroke-width="2.2"/>
    <path d="M${x - 11} ${yb - 8} L${x - 2} ${yb - 20} L${x + 11} ${yb - 8} M${x - 2} ${yb - 20} H${x + 8} L${x + 11} ${yb - 8} M${x + 8} ${yb - 20} l-2 -6" fill="none" stroke="#0b8f8c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M${x - 2} ${yb - 22} L${x + 2} ${yb - 38} L${x + 7} ${yb - 26}" fill="none" stroke="#f0523d" stroke-width="5" stroke-linecap="round"/>
    <circle cx="${x + 4}" cy="${yb - 45}" r="6" fill="#a86f48" ${S} stroke-width="2"/><path d="M${x - 3} ${yb - 47} q7 -10 14 0z" fill="#ffb81c" ${S} stroke-width="2"/>`;
}
// a convoy overtaking a cyclist on the path beside the road
function cycleDiag({ T, st, sc, W = 420 }) {
  const t = T / (st - sc), lo = -T, hi = st * t, pad = 30, k = (W - 2 * pad) / (hi - lo), X = v => r1(pad + (v - lo) * k);
  const row = (yT, tl, c, cap) => tx(pad - 14, yT - 42, cap, { anchor: 'start', size: 14, fill: '#0f7a73', b: true }) +
    `<rect y="${yT}" width="${W}" height="68" fill="#8edb9f"/><rect y="${yT + 42}" width="${W}" height="14" fill="#e6d3ae"/>` +
    road(0, W, yT) + convoy(X(tl), yT, T * k) +
    `<path d="M${X(c)} ${yT - 30} V${yT + 56}" stroke="#d6453a" stroke-width="2" stroke-dasharray="4 4"/>` + bike(X(c), yT + 52);
  const g = row(62, -T, 0, 'Start: the front reaches Tiu Juvinal') + row(188, sc * t, sc * t, 'End: the tail passes Tiu Juvinal');
  return svg(`0 0 ${W} 262`, panel(W, 262, g, '#f4fbff'), 'A convoy overtaking a cyclist: start and end positions', `style="max-width:${W + 40}px"`);
}

/* ===================== Topic 14 ===================== */
const t14 = {
  id: 't14',
  title: 'Boats With and Against the Current',
  intro: 'The sea can give a boat a free push, or slow it right down! Find out how the current changes a boat\'s speed, and use it to solve puzzles about trips between Dili and Atauro.',
  skills: ['Speed', 'Add and subtract speeds', 'Bar models'],
  art: () => svg('0 0 360 220', panel(360, 220, `
    <circle cx="322" cy="34" r="16" fill="#ffd45c"/>${A.cloud(20, 14, .7)}${A.cloud(206, 10, .55)}
    ${hills(60, 104, 1.5)}
    ${water(0, 102, 360, 118)}
    ${currentTag(150, 126, 'current')}
    <path d="M12 172 h18 M4 182 h22 M14 192 h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    ${boat(98, 188, { kind: 'ferry', dir: 1, color: '#f0523d', s: .82 })}
    ${tx(98, 209, 'with the current: faster!', { size: 12, fill: '#14532d' })}
    ${boat(282, 184, { kind: 'beiro', dir: -1, color: '#ffb81c', s: .95 })}
    ${tx(282, 209, 'against it: slower', { size: 12, fill: '#8f2018' })}`, '#dff3ff'), 'A ferry going with the sea current and a beiro, an outrigger canoe, going against it, with the hills of Atauro behind'),
  explore: {
    setup: 'Nino\'s family lives on Atauro island. His uncle, Tiu Amaro, is taking the friends out in two beiros (canoes with outriggers). On still water (like a calm lagoon), Nino can paddle at <b>6 km/h</b>. But along this coast the sea flows at a steady <b>2 km/h</b>. This is the <b>current</b>. A fishing beach is <b>8 km</b> away, in the direction the current flows.',
    art: () => svg('0 0 340 300', panel(340, 300, `
      ${A.cloud(20, 10, .6)}${A.cloud(118, 22, .45)}
      ${hills(-30, 88, 1.1)}
      <path d="M0 116 V92 q90 -14 180 0 q90 12 160 -6 V116z" fill="#ffe7b8"/>
      ${A.palm(40, 104, .55)}
      ${leo({ x: 150, y: 40, s: .42, pose: 'point' })}
      <path d="M260 92 v-50" ${S}/><rect x="192" y="18" width="138" height="34" rx="8" fill="#fff" ${S}/>
      ${tx(261, 40, 'current 2 km/h →', { size: 14, fill: '#1b6fa8' })}
      ${water(0, 108, 340, 192)}
      ${flowArrow(158, 138, 40)}${flowArrow(40, 258, 40)}${flowArrow(230, 290, 40)}
      ${paddler('weiming', 92, 172, 1, '#ffb81c')}
      ${paddler('aisyah', 244, 226, -1, '#f0523d')}`, '#e3f4ff'), 'Nino paddles a beiro with the current and Rosa paddles one against it, off a beach on Atauro; Lenu points at a sign showing the current'),
    steps: [
      { who: 'leo', text: '<b>Speed</b> tells us how far you go in each unit of time. <b>6 km/h</b> (say "6 kilometres per hour") means 6 km in every hour. So <b>speed = distance ÷ time</b>, and distance = speed × time.' },
      { who: 'weiming', text: 'Going <b>with the current</b>, the sea carries me along! Every hour I paddle 6 km, and the water carries me another 2 km.', art: () => flowDiag(6, 2, 'with') },
      { who: 'aisyah', mood: 'think', text: 'Coming back <b>against the current</b>, the sea pushes us the other way. Every hour it carries us back 2 km.', art: () => flowDiag(6, 2, 'against') },
      { who: 'arjun', text: 'So the trip to the beach takes 8 ÷ 8 = <b>1 hour</b>, but the trip back takes 8 ÷ 4 = <b>2 hours</b>. Same sea, same paddler, very different times!',
        art: () => `<table class="tbl"><thead><tr><th>8 km trip</th><th>Speed (km/h)</th><th>Time (h)</th></tr></thead><tbody><tr><th>With</th><td>6 + 2 = 8</td><td>8 ÷ 8 = <b>1</b></td></tr><tr><th>Against</th><td>6 − 2 = 4</td><td class="hl">8 ÷ 4 = <b>2</b></td></tr></tbody></table>` },
      { who: 'chloe', mood: 'think', text: 'Tiu Amaro\'s motorboat goes <b>11 km/h</b> with the current and <b>7 km/h</b> against it. Can we work backwards to find its speed on still water, and the speed of the current?' },
      { who: 'leo', mood: 'teach', text: 'Draw a model! The two bars differ by <b>2 lots</b> of the current. 11 − 7 = 4, so the current is 4 ÷ 2 = <b>2 km/h</b>. The boat goes 7 + 2 = <b>9 km/h</b> on still water.', art: () => sdBars(11, 7) },
      { who: 'weiming', text: 'Let me check: 9 + 2 = 11 ✓ and 9 − 2 = 7 ✓. And the current is 2 km/h, the same as the one we paddled in. It works!' },
    ],
  },
  keys: [
    { title: 'Speed', text: 'Speed = distance ÷ time. 9 km/h means 9 km every hour. So distance = speed × time, and time = distance ÷ speed.' },
    { title: 'With the current', text: 'The current helps. <b>Speed with the current = boat speed + current speed.</b> On a river this is called going <b>downstream</b>.' },
    { title: 'Against the current', text: 'The current pushes back. <b>Speed against the current = boat speed − current speed.</b> On a river this is called going <b>upstream</b>.' },
    { title: 'Working backwards', text: 'Speed with − speed against = 2 lots of current. So current = (with − against) ÷ 2, and boat speed = against + current.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Off the coast of Atauro, imagine the sea flows steadily at <b>2 km/h</b>. A small passenger boat travels at <b>9 km/h</b> on still water. What is its speed going with the current? What is its speed going against the current?',
      art: svg('0 0 420 150', panel(420, 150, seaQ({ current: '2 km/h', items: [{ kind: 'boat', x: 210, y: 102, dir: 1, color: '#f0523d', s: .85, label: 'passenger boat: 9 km/h on still water', ly: 20 }] })), 'A passenger boat on the sea, with a current of 2 km/h', 'style="max-width:440px"'),
      template: 'With the current: {0} km/h &nbsp;&nbsp; Against the current: {1} km/h', blanks: [{ answer: 11 }, { answer: 7 }],
      hint: 'Going with the current, the sea helps the boat along. Going against it, the sea slows the boat down.',
      solution: ['With the current, add its speed: 9 + 2 = <b>11 km/h</b>.', 'Against the current, take its speed away: 9 − 2 = <b>7 km/h</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Zito paddles his beiro <b>with the current</b> at <b>10 km/h</b>. The current flows at <b>3 km/h</b>. How fast can he paddle on still water? How fast will he go when he paddles home <b>against the current</b>?',
      template: 'On still water: {0} km/h &nbsp;&nbsp; Against the current: {1} km/h', blanks: [{ answer: 7 }, { answer: 4 }],
      hint: 'Speed with the current = paddling speed + current. Which number added to 3 makes 10?',
      solution: ['Speed with the current = paddling speed + current, so 10 = paddling speed + 3.', 'Paddling speed on still water = 10 − 3 = <b>7 km/h</b>.', 'Against the current: 7 − 3 = <b>4 km/h</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A boat carries sacks of rice along the north coast. It travels at <b>13 km/h</b> on still water, and the current flows at <b>2 km/h</b>. How long does the boat take to travel <b>45 km</b> with the current?',
      template: '{0} hours', blanks: [{ answer: 3 }],
      hint: 'First find the speed with the current. Then use time = distance ÷ speed.',
      solution: ['Speed with the current: 13 + 2 = 15 km/h, so the boat goes 15 km every hour.', 'Time = 45 ÷ 15 = <b>3 hours</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Tia Lurdes\'s fishing boat travels at <b>14 km/h</b> with the current and <b>8 km/h</b> against the current. Find the speed of the boat on still water and the speed of the current.',
      template: 'Boat on still water: {0} km/h &nbsp;&nbsp; Current: {1} km/h', blanks: [{ answer: 11 }, { answer: 3 }],
      hint: 'Draw two bars: with = boat + current, against = boat − current. How many lots of the current make up the difference?',
      solution: ['With the current: boat + current = 14', 'Against the current: boat − current = 8', 'The difference 14 − 8 = 6 is 2 lots of the current, so the current is 6 ÷ 2 = <b>3 km/h</b>.', 'Boat speed on still water = 8 + 3 = <b>11 km/h</b>.', 'Check: 11 + 3 = 14 ✓ and 11 − 3 = 8 ✓'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Two ferries sail <b>towards each other</b> between Dili and Atauro. Ferry A goes with the current and Ferry B goes against it. On still water, Ferry A goes <b>10 km/h</b> and Ferry B goes <b>8 km/h</b>. The current is <b>2 km/h</b>. By how much does the distance between them shrink every hour?',
      art: svg('0 0 420 150', panel(420, 150, seaQ({ current: '2 km/h', items: [{ kind: 'ferry', x: 110, y: 110, dir: 1, color: '#3fa7d6', s: .72, label: 'Ferry A →', ly: 17 }, { kind: 'ferry', x: 314, y: 110, dir: -1, color: '#b54ac4', s: .72, label: '← Ferry B', ly: 17 }] })), 'Two ferries sailing towards each other on the sea', 'style="max-width:440px"'),
      options: ['18 km', '22 km', '14 km', '20 km'], answer: 0,
      hint: 'Find each ferry\'s real speed first. How far does each one travel in 1 hour?',
      solution: ['Ferry A goes with the current: 10 + 2 = 12 km/h.', 'Ferry B goes against the current: 8 − 2 = 6 km/h.', 'In 1 hour they travel 12 + 6 = <b>18 km</b> towards each other.', 'Notice: 18 = 10 + 8. The current adds 2 to one ferry and takes 2 away from the other, so it cancels out!'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A boat takes vegetables from Dili to Atauro and brings dried fish back. Say the trip is <b>24 km</b> each way. The boat goes <b>10 km/h</b> on still water, and a current of <b>2 km/h</b> flows from Atauro towards Dili. How long does the trip from Atauro to Dili take? How long does the trip from Dili to Atauro take?',
      template: 'Atauro to Dili: {0} hours &nbsp;&nbsp; Dili to Atauro: {1} hours', blanks: [{ answer: 2 }, { answer: 3 }],
      hint: 'On which trip does the current help? Work out the speed for each trip first.',
      solution: ['Atauro to Dili is with the current. Speed: 10 + 2 = 12 km/h. Time: 24 ÷ 12 = <b>2 hours</b>.', 'Dili to Atauro is against the current. Speed: 10 − 2 = 8 km/h. Time: 24 ÷ 8 = <b>3 hours</b>.', 'The trip to Atauro takes 1 hour longer, because the current is against the boat.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A motorboat travels against the current for <b>3 hours</b> to reach a fishing ground. On still water it goes <b>15 km/h</b>, and the current is <b>3 km/h</b>. How far did it travel? How long will the trip back, with the current, take?',
      template: 'Distance: {0} km &nbsp;&nbsp; Trip back: {1} hours', blanks: [{ answer: 36 }, { answer: 2 }],
      hint: 'Speed against the current × time gives the distance. Then use the speed with the current for the trip back.',
      solution: ['Speed against the current: 15 − 3 = 12 km/h.', 'Distance: 12 × 3 = <b>36 km</b>.', 'Speed with the current: 15 + 3 = 18 km/h.', 'Trip back: 36 ÷ 18 = <b>2 hours</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Two beaches are <b>60 km</b> apart on the same coast. The current flows from the west beach to the east beach at <b>3 km/h</b>. At 9 a.m., Boat A leaves the east beach and goes against the current. At the same time, Boat B leaves the west beach and goes with the current. They meet at 12 noon. On still water, Boat A goes <b>12 km/h</b>. What is Boat B\'s speed on still water?',
      art: svg('0 0 420 180', panel(420, 180, seaQ({ current: '3 km/h', H: 180, cx: 150, dist: '60 km', beaches: [{ x: 44, label: 'west beach' }, { x: 376, label: 'east beach' }], items: [{ kind: 'boat', x: 120, y: 106, dir: 1, color: '#5ab14a', s: .6, label: 'Boat B →', ly: 20 }, { kind: 'boat', x: 300, y: 106, dir: -1, color: '#f0523d', s: .6, label: '← Boat A', ly: 20 }] })), 'Boat A and Boat B start 60 km apart and travel towards each other', 'style="max-width:440px"'),
      template: 'Boat B: {0} km/h', blanks: [{ answer: 8 }],
      hint: 'How many hours do they travel? How much closer do they get each hour? Then find Boat A\'s real speed.',
      solution: ['From 9 a.m. to 12 noon is 3 hours.', 'Each hour the boats get 60 ÷ 3 = 20 km closer.', 'Boat A goes against the current, so its real speed is 12 − 3 = 9 km/h.', 'Boat B\'s real speed (with the current) must be 20 − 9 = 11 km/h.', 'Boat B on still water: 11 − 3 = <b>8 km/h</b>.', 'Check: in 3 hours, A goes 9 × 3 = 27 km and B goes 11 × 3 = 33 km. 27 + 33 = 60 km ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Bui paddles a canoe <b>against the current</b>. On still water she paddles at <b>6 km/h</b>, and the current flows at <b>3 km/h</b>. Her water bottle falls into the sea and floats along with the current. She notices <b>10 minutes</b> later, turns round at once and paddles with the current to fetch it. How many minutes after turning round does she reach her bottle?',
      art: svg('0 0 420 150', panel(420, 150, seaQ({ current: '3 km/h', items: [{ kind: 'beiro', x: 130, y: 98, dir: -1, color: '#f0523d', s: .8, label: '← Bui paddles against the current', ly: 25 }, { kind: 'bottle', x: 330, y: 92, label: 'bottle drifts →', ly: 31, lc: '#8f2f9e' }] })), 'Bui paddling against the current while her bottle drifts with it', 'style="max-width:440px"'),
      template: '{0} minutes', blanks: [{ answer: 10 }],
      hint: 'Change the speeds into metres per minute: 6 km/h = 6000 m in 60 minutes = 100 m every minute. How far apart are Bui and the bottle after 10 minutes?',
      solution: ['In metres per minute: Bui paddles 100 m/min and the current flows 50 m/min.', 'Against the current, Bui moves 100 − 50 = 50 m each minute. The bottle drifts 50 m each minute the other way.', 'After 10 minutes, Bui is 500 m on one side of the place where the bottle fell, and the bottle is 500 m on the other side. They are 1000 m apart.', 'With the current, Bui moves 100 + 50 = 150 m each minute, and the bottle still drifts 50 m each minute.', 'She gains 150 − 50 = 100 m every minute, so she needs 1000 ÷ 100 = <b>10 minutes</b>.', 'Surprise: the same 10 minutes! The current carries Bui and the bottle equally, so only her paddling matters.'] },
  ],
  adult: 'Curriculum link: number, calculation and measurement; builds the logical reasoning and problem-solving the national curriculum asks for. <b>Extra challenge:</b> speed (distance ÷ time) goes beyond what most Grade 4 classes do. Your child needs only adding, subtracting, multiplying and dividing whole numbers first, plus the sum-and-difference bar model. Common mistakes: adding the current in both directions; forgetting that when two boats travel <i>towards</i> each other the current helps one and slows the other by the same amount, so it cancels out. Tip: draw arrows for the boat and the current before calculating. At home, let a small leaf float along a channel of water and walk your fingers with it and against it. The sea here is simplified: a real current changes with the tide, the wind and the place, and the distances and speeds are round numbers chosen for the sums. On a real beiro trip, go with an adult who knows the sea.',
};

/* ===================== Topic 15 ===================== */
const t15 = {
  id: 't15',
  title: 'Convoys Crossing Bridges',
  intro: 'A convoy is a line of trucks driving one behind the other, and it is long! So when it crosses a bridge, it has to travel further than the bridge itself. Learn to follow the front of the convoy and you\'ll never be fooled.',
  skills: ['Speed', 'Length and distance', 'Diagrams'],
  art: () => svg('0 0 360 220', panel(360, 220, `
    <circle cx="316" cy="32" r="16" fill="#ffd45c"/>${A.cloud(20, 12, .7)}
    ${hills(-20, 124, 1.5)}${hills(170, 124, 1.3, '#9fd3ae')}
    <path d="M0 220 V122 H60 L92 220z M360 220 V122 H300 L268 220z" fill="#d9b98a" ${S} stroke-width="2.4"/>
    <path d="M62 128 H298 L268 220 H92z" fill="#e9dcc0"/><path d="M118 178 q60 -14 124 0 l14 42 H100z" fill="#7cc4ef"/>
    ${[[92, 170], [106, 200], [262, 168], [250, 206], [84, 150], [276, 150]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" fill="#b9b3a6" ${S} stroke-width="1.8"/>`).join('')}
    ${[120, 180, 240].map(x => `<rect x="${x - 7}" y="132" width="14" height="60" fill="#dfe4ee" ${S} stroke-width="2.4"/>`).join('')}
    <rect x="0" y="122" width="360" height="12" fill="#5d6b88" ${S} stroke-width="2.4"/>
    ${convoy(64, 122, 230, { n: 3, h: 30, cab: '#3fa7d6' })}
    ${bracket(64, 294, 78, 'the gaps count too!', { up: true, color: '#d6453a', size: 14 })}
    ${tx(180, 212, 'Comoro river', { size: 14, fill: '#12507a', b: true })}`, '#e3f4ff'), 'A convoy of three trucks crossing a bridge over the Comoro river'),
  explore: {
    setup: 'Tomás and Zélia are beside the Comoro river in Dili. A convoy of <b>3</b> long trucks is about to cross the bridge. Each truck is <b>20 m</b> long, and the gap between two trucks is always <b>20 m</b>. The convoy travels at <b>10 m/s</b>, which means 10 metres every second. Say the bridge is <b>200 m</b> long. Tomás has a stopwatch ready!',
    art: () => svg('0 0 340 300', panel(340, 300, `
      ${A.cloud(16, 12, .6)}${A.cloud(210, 8, .5)}
      ${hills(-10, 106, 1.3)}${hills(170, 106, 1.2, '#9fd3ae')}
      <rect y="104" width="340" height="90" fill="#e9dcc0"/>
      <path d="M0 158 q90 -14 170 -2 t170 -4 V182 q-90 10 -170 2 t-170 4z" fill="#7cc4ef"/>
      ${[[30, 146], [118, 150], [226, 144], [316, 148], [76, 190], [270, 190]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" fill="#b9b3a6" ${S} stroke-width="1.8"/>`).join('')}
      ${[50, 170, 290].map(x => `<rect x="${x - 7}" y="112" width="14" height="60" fill="#dfe4ee" ${S} stroke-width="2.4"/>`).join('')}
      <rect x="0" y="104" width="340" height="11" fill="#5d6b88" ${S} stroke-width="2.4"/>
      ${convoy(60, 104, 220, { n: 3, h: 28 })}
      <rect y="194" width="340" height="106" fill="#8edb9f"/>
      ${A.palm(308, 256, .75)}
      ${kid('arjun', { x: 90, y: 200, s: .72, pose: 'wave' })}
      <g transform="translate(122 200)"><circle r="11" fill="#fff" ${S}/><rect x="-3" y="-17" width="6" height="6" fill="#ffb81c" ${S} stroke-width="2"/><path d="M0 0 V-7 M0 0 l5 3" stroke="#d6453a" stroke-width="2.4" stroke-linecap="round"/></g>
      ${kid('chloe', { x: 206, y: 204, s: .72, pose: 'think', mood: 'think' })}`, '#e3f4ff'), 'Tomás with a stopwatch and Zélia watching a convoy of three trucks on a bridge over a stony river'),
    steps: [
      { who: 'aisyah', text: 'First, how long is the convoy? From the front of the first truck to the back of the last one there are 3 trucks and 2 gaps: 3 × 20 + 2 × 20 = <b>100 m</b>.' },
      { who: 'chloe', mood: 'think', text: 'The bridge is 200 m and the convoy goes 10 m every second. So it takes 200 ÷ 10 = 20 seconds to cross. Easy?' },
      { who: 'leo', text: 'Let\'s check where the convoy is. We measure from the start of the bridge. The <b>front</b> is the front of the first truck. The <b>tail</b> is the back of the last truck. Remember: distance = speed × time, so in 10 s the convoy goes 10 × 10 = 100 m.',
        art: () => `<table class="tbl"><thead><tr><th>Time</th><th>Front of convoy</th><th>Tail of convoy</th></tr></thead><tbody>
          <tr><td>0 s</td><td>start of bridge</td><td>100 m before it</td></tr>
          <tr><td>10 s</td><td>100 m on</td><td>start of bridge</td></tr>
          <tr><td>20 s</td><td>end of bridge</td><td class="hl">100 m on: still on!</td></tr>
          <tr><td>25 s</td><td>50 m past</td><td>150 m on</td></tr>
          <tr><td>30 s</td><td>100 m past</td><td><b>end of bridge ✓</b></td></tr></tbody></table>` },
      { who: 'arjun', text: 'At 20 s, the whole convoy is still on the bridge! To cross <b>completely</b>, the front must travel the whole bridge <b>and</b> one whole convoy length.',
        art: () => crossDiag({ W: 330, L: 200, T: 100, Llab: 'bridge 200 m', Tlab: 'convoy 100 m', start: 'Start: front reaches the bridge', end: 'End: tail leaves the bridge', travel: 'front travels 200 + 100 = 300 m' }) },
      { who: 'leo', mood: 'teach', text: 'Distance = 200 + 100 = <b>300 m</b>. Time = distance ÷ speed = 300 ÷ 10 = <b>30 seconds</b>.' },
      { who: 'aisyah', text: 'What about passing a lamp post? A post is so thin that we count its length as 0. So the front only travels <b>one convoy length</b>: 100 ÷ 10 = <b>10 seconds</b>.',
        art: () => crossDiag({ W: 330, T: 100, kind: 'post', mode: 'post', Tlab: 'convoy 100 m', start: 'Start: front reaches the post', end: 'End: tail passes the post', travel: 'front travels 100 m', label: 'A convoy passing a lamp post' }) },
      { who: 'weiming', text: 'So the trick is: pick <b>one point</b> on the convoy, like the front. Find where it starts and where it ends. That is the distance the convoy travels!' },
    ],
  },
  keys: [
    { title: 'Follow the front', text: 'Pick one point on the convoy (the front is easiest). The distance the convoy travels is how far that point moves.' },
    { title: 'Crossing a bridge', text: 'From the front going on to the tail coming off: <b>distance = bridge length + convoy length</b>. The convoy length includes the gaps between the trucks.' },
    { title: 'Passing a post or a person', text: 'Count a lamp post, or a person standing still, as having no length. So <b>distance = convoy length</b>.' },
    { title: 'Two things moving', text: 'Moving towards each other: <b>add</b> the speeds. Moving the same way (overtaking): <b>subtract</b> the speeds.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A convoy of 4 trucks takes rice from Dili to Baucau. It is <b>135 m</b> long, counting the gaps, and travels at <b>15 m/s</b>. How long does it take to pass a lamp post, from the moment the front reaches the post to the moment the tail passes it?',
      art: crossDiag({ T: 135, n: 4, kind: 'post', mode: 'post', Tlab: 'convoy 135 m', start: 'Start: the front reaches the lamp post', end: 'End: the tail passes the lamp post', label: 'A convoy of 4 trucks passing a lamp post' }),
      template: '{0} seconds', blanks: [{ answer: 9 }],
      hint: 'How far does the front of the convoy move between the start and the end?',
      solution: ['The front moves one convoy length: 135 m.', 'Time = 135 ÷ 15 = <b>9 seconds</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A convoy of 4 trucks loaded with sacks of salt leaves Manatuto and crosses a river at <b>10 m/s</b>. The convoy is <b>160 m</b> long. Suppose the bridge is <b>240 m</b> long. How long does the convoy take to cross it completely, from the front going on to the tail coming off?',
      art: crossDiag({ L: 240, T: 160, n: 4, Llab: 'bridge 240 m', Tlab: 'convoy 160 m', start: 'Start: the front reaches the bridge', end: 'End: the tail leaves the bridge', label: 'A convoy of 4 trucks crossing a bridge' }),
      template: '{0} seconds', blanks: [{ answer: 40 }],
      hint: 'The front must travel the bridge length plus the convoy length.',
      solution: ['Distance = 240 + 160 = 400 m', 'Time = 400 ÷ 10 = <b>40 seconds</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Two angunas (open trucks with benches) drive one behind the other to a wedding in Same. From the front of the first to the back of the second is <b>25 m</b>. They cross a bridge <b>95 m</b> long. How far does the front of the first anguna travel, from the moment it gets onto the bridge to the moment the back of the second one gets off?',
      art: crossDiag({ L: 95, T: 25, n: 2, Llab: 'bridge 95 m', Tlab: '25 m', start: 'Start: the front reaches the bridge', end: 'End: the tail leaves the bridge', label: 'Two angunas crossing a bridge' }),
      options: ['120 m', '95 m', '70 m', '25 m'], answer: 0,
      hint: 'Look at the red dots. The front has to go over the bridge, and then further, until the tail is off.',
      solution: ['The front travels the length of the bridge, and then another 25 m so that the tail gets off.', 'Distance = 95 + 25 = <b>120 m</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A convoy of 3 coffee trucks from Ermera travels at <b>12 m/s</b>. It takes <b>25 seconds</b> to cross a bridge <b>200 m</b> long completely, from the front going on to the tail coming off. How long is the convoy?',
      art: crossDiag({ L: 200, T: 100, n: 3, Llab: 'bridge 200 m', Tlab: 'convoy ? m', start: 'Start: the front reaches the bridge', end: 'End: the tail leaves the bridge', label: 'A convoy of 3 coffee trucks crossing a bridge' }),
      template: '{0} m', blanks: [{ answer: 100 }],
      hint: 'First find how far the front travels in 25 seconds. That distance is the bridge plus the convoy.',
      solution: ['Distance travelled = 12 × 25 = 300 m.', 'This is the bridge length + the convoy length.', 'Convoy length = 300 − 200 = <b>100 m</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A convoy <b>100 m</b> long crosses a bridge <b>260 m</b> long at <b>8 m/s</b>. For how many seconds is the <b>whole</b> convoy on the bridge?',
      art: crossDiag({ L: 260, T: 100, n: 3, mode: 'inside', Llab: 'bridge 260 m', Tlab: 'convoy 100 m', start: 'Start: the tail has just gone on', end: 'End: the front reaches the far end', label: 'A convoy completely on a bridge: start and end positions' }),
      template: '{0} seconds', blanks: [{ answer: 20 }],
      hint: 'The whole convoy is on the bridge from the moment the tail goes on until the moment the front reaches the far end. Follow the front: where is it at the start?',
      solution: ['When the tail has just gone on, the front is already 100 m along the bridge.', 'The front then travels on to the far end: 260 − 100 = 160 m.', 'Time = 160 ÷ 8 = <b>20 seconds</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A convoy passes a road sign in <b>9 seconds</b>. At the same speed, it crosses a bridge <b>220 m</b> long completely in <b>31 seconds</b>. Find the speed of the convoy and its length.',
      template: 'Speed: {0} m/s &nbsp;&nbsp; Length: {1} m', blanks: [{ answer: 10 }, { answer: 90 }],
      hint: 'Passing the sign: the convoy travels its own length. Crossing the bridge: its own length <b>plus</b> 220 m. What do the extra seconds pay for?',
      solution: ['Passing the sign, the convoy travels 1 convoy length in 9 s.', 'Crossing the bridge, it travels 1 convoy length + 220 m in 31 s.', 'So the extra 220 m takes 31 − 9 = 22 s. Speed = 220 ÷ 22 = <b>10 m/s</b>.', 'Length = 10 × 9 = <b>90 m</b>.', 'Check: (220 + 90) ÷ 10 = 310 ÷ 10 = 31 s ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'On the coast road, two convoys travel <b>towards each other</b>, each on its own side of the road. Convoy A is <b>140 m</b> long and goes at <b>16 m/s</b>. Convoy B is <b>160 m</b> long and goes at <b>14 m/s</b>. How long is it from the moment their fronts meet to the moment their tails separate?',
      art: passDiag({ a: 140, b: 160, sa: 16, sb: 14 }),
      template: '{0} seconds', blanks: [{ answer: 10 }],
      hint: 'Each second, the convoys move 16 + 14 m past each other. Altogether, how far must they move past each other?',
      solution: ['From fronts meeting to tails separating, the convoys move past each other by both lengths: 140 + 160 = 300 m.', 'They are moving towards each other, so each second they pass each other by 16 + 14 = 30 m.', 'Time = 300 ÷ 30 = <b>10 seconds</b>.', 'Check: in 10 s, A goes 160 m and B goes 140 m. 160 + 140 = 300 m ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Tiu Juvinal cycles at <b>4 m/s</b> along a path beside the road to Maliana. A convoy <b>120 m</b> long comes up behind him at <b>14 m/s</b>, going the same way. How long does the convoy take to pass him, from its front reaching him to its tail passing him?',
      art: cycleDiag({ T: 120, st: 14, sc: 4 }),
      template: '{0} seconds', blanks: [{ answer: 12 }],
      hint: 'Tiu Juvinal is moving too! Each second, how many metres does the convoy gain on him?',
      solution: ['Both are going the same way, so each second the convoy gains 14 − 4 = 10 m on Tiu Juvinal.', 'The convoy must gain one whole convoy length, 120 m, to get its tail past him.', 'Time = 120 ÷ 10 = <b>12 seconds</b>.', 'Check: in 12 s the convoy goes 168 m and Tiu Juvinal goes 48 m. 168 − 48 = 120 m ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Delfina sits by the window of a biskota (a big bus), which travels at <b>14 m/s</b>. A convoy <b>150 m</b> long comes the other way. From the moment the front of the convoy passes Delfina\'s window until its tail passes, she counts <b>6 seconds</b>. What is the speed of the convoy?',
      template: 'Convoy: {0} m/s', blanks: [{ answer: 11 }],
      hint: 'In those 6 seconds, the convoy moves past Delfina by its own length. The bus and the convoy move towards each other, so their speeds add up.',
      solution: ['The convoy moves past Delfina by its own length, 150 m, in 6 s.', 'So every second Delfina and the convoy move past each other by 150 ÷ 6 = 25 m.', 'They move towards each other, so 25 = 14 + speed of the convoy.', 'Speed of the convoy = 25 − 14 = <b>11 m/s</b>.'] },
  ],
  adult: 'Curriculum link: number, calculation and measurement; builds the logical reasoning and problem-solving the national curriculum asks for. <b>Extra challenge:</b> speed (distance ÷ time) goes beyond what most Grade 4 classes do, but the calculations use only whole numbers. Common mistakes: using only the bridge length and forgetting the length of the convoy; forgetting the gaps between the trucks; adding the convoy length when the question asks how long the convoy is <i>completely on</i> the bridge (then it is bridge − convoy); and adding speeds when both move the same way. Tip: act it out. Put three beans in a line on a strip of paper as the convoy, and push the strip across a pencil "bridge" while your child watches only the first bean. All lengths and speeds here are round numbers chosen for the sums, not measurements of real bridges. 10 m/s is 36 km/h.',
};

export default { t14, t15 };
