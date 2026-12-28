// Original SVG illustration kit for TL Maths Thinkers.
// Flat, rounded, outlined style. All functions return SVG markup strings.
const INK = '#1d1a2b';
const S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
let uid = 0;
const limb = (d, c, w = 10) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const id = p => `${p}${++uid}`;
// Without a label the drawing is decoration, and screen readers skip it.
export const svg = (vb, inner, label = '', extra = '') =>
  `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} ${extra}>${label ? `<title>${label}</title>` : ''}${inner}</svg>`;

/* ---------------- Lenu the sea turtle (mascot), from the reefs of Atauro ("lenuk" is Tetum for turtle) ---------------- */
const TU = { skin: '#7cc36a', skinD: '#4c9444', shell: '#c9702b', plate: '#eda54a', rim: '#8a4315', belly: '#fff0c9', cheek: '#ff8f7a' };
// a strip of tais (woven cloth): stripes with small diamonds; w x h, drawn from its top left corner
export function tais(x, y, w, h, { extra = '' } = {}) {
  const c = id('tais'), n = Math.ceil(w / 16);
  let d = '';
  for (let i = 0; i < n; i++) d += `<path d="M${x + i * 16} ${y + h / 2} l8 ${-h * .2} l8 ${h * .2} l-8 ${h * .2}z" fill="#ffb81c"/>`;
  return `<g ${extra}><defs><clipPath id="${c}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${c})">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1d1a2b"/><rect x="${x}" y="${y + h * .08}" width="${w}" height="${h * .12}" fill="#d7263d"/>
    <rect x="${x}" y="${y + h * .8}" width="${w}" height="${h * .12}" fill="#d7263d"/>${d}</g></g>`;
}
function leoHead(mood = 'happy') {
  const eyes = mood === 'happy'
    ? `<path d="M-18 -4 q6 -8 13 0" fill="none" ${S}/><path d="M5 -4 q7 -8 13 0" fill="none" ${S}/>`
    : `<circle cx="-12" cy="-5" r="8" fill="#fff" ${S} stroke-width="2.4"/><circle cx="12" cy="-5" r="8" fill="#fff" ${S} stroke-width="2.4"/><circle cx="${mood === 'think' ? -10 : -12}" cy="${mood === 'think' ? -8 : -4}" r="4.2" fill="${INK}"/><circle cx="${mood === 'think' ? 14 : 12}" cy="${mood === 'think' ? -8 : -4}" r="4.2" fill="${INK}"/>`;
  const brows = mood === 'think' ? `<path d="M-20 -18 l11 -3" ${S}/><path d="M9 -22 l11 4" ${S}/>` : '';
  const mouth = mood === 'think' ? `<path d="M-6 16 q6 -4 12 0" fill="none" ${S} stroke-width="2.6"/>` : `<path d="M-13 11 q13 15 26 0z" fill="#b8301f" ${S} stroke-width="2.6"/>`;
  return `<path d="M-32 0 q-3 -36 32 -36 q35 0 32 36 q-3 28 -32 28 q-29 0 -32 -28z" fill="${TU.skin}" ${S}/>
    <path d="M-14 -31 l7 7 l-7 7 l-7 -6z M14 -31 l-7 7 l7 7 l7 -6z M0 -22 l5 5 l-5 6 l-5 -6z" fill="${TU.skinD}" opacity=".75"/>
    ${eyes}${brows}<circle cx="-3" cy="5" r="1.5" fill="${INK}"/><circle cx="3" cy="5" r="1.5" fill="${INK}"/>${mouth}
    <circle cx="-22" cy="9" r="5" fill="${TU.cheek}" opacity=".7"/><circle cx="22" cy="9" r="5" fill="${TU.cheek}" opacity=".7"/>`;
}
export function leoFace(mood = 'happy') {
  return svg('-50 -50 100 100', `<rect x="-47" y="-47" width="94" height="94" fill="${mood === 'happy' ? '#ffd9c9' : mood === 'think' ? '#ffe7a8' : '#c5e9ec'}"/>${tais(-47, 35, 94, 12)}<g transform="translate(0 0) scale(.98)">${leoHead(mood)}</g>`, 'Lenu the sea turtle');
}
// full-body Lenu, standing. pose: 'wave' | 'point' | 'stand'
export function leo({ x = 0, y = 0, s = 1, mood = 'happy', pose = 'wave' } = {}) {
  const fin = d => `<path d="${d}" fill="${TU.skin}" ${S}/>`;
  const armR = pose === 'wave' ? fin('M22 40 q26 -8 30 -44 q12 2 10 18 q-4 32 -34 44z')
    : pose === 'point' ? fin('M22 40 q24 -14 46 -14 q6 8 -4 14 q-18 12 -40 16z')
      : fin('M24 42 q20 10 16 38 q-10 4 -14 -6 q-2 -14 -8 -18z');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-42 62 q0 -46 42 -46 q42 0 42 46 q0 42 -42 42 q-42 0 -42 -42z" fill="${TU.shell}" ${S}/>
    <path d="M-38 48 l-8 8 l8 8 M38 48 l8 8 l-8 8 M-32 84 l-7 6 M32 84 l7 6" fill="none" stroke="${TU.rim}" stroke-width="4" stroke-linecap="round"/>
    ${fin('M-22 92 q-16 2 -16 12 q8 8 28 4 l4 -12z')}${fin('M22 92 q16 2 16 12 q-8 8 -28 4 l-4 -12z')}
    <path d="M-28 60 q0 -34 28 -34 q28 0 28 34 q0 38 -28 38 q-28 0 -28 -38z" fill="${TU.belly}" ${S}/>
    <path d="M-27 66 h54 M-23 82 h46 M0 50 v47" stroke="#d9b872" stroke-width="2.5" fill="none"/>
    ${fin('M-24 42 q-22 10 -18 38 q10 4 14 -6 q2 -14 10 -18z')}${armR}
    <path d="M-27 36 q27 18 54 0 l3 11 q-30 19 -60 0z" fill="#d7263d" ${S} stroke-width="2.5"/>
    <path d="M-22 41 l5 6 l6 -3 l5 6 l6 -5 l6 5 l5 -6 l6 3 l5 -6" fill="none" stroke="#ffb81c" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M8 46 l5 24 l11 -4 l-7 -24z" fill="#1d1a2b" ${S} stroke-width="2.5"/><path d="M12 54 l9 -3 M14 62 l9 -3" stroke="#ffb81c" stroke-width="2.4"/>
    <g>${leoHead(mood)}</g></g>`;
}
/* ---------------- Kids ---------------- */
export const KIDS = {
  weiming: { name: 'Nino', skin: '#a86f48', hair: 'short', hairC: '#1c1512', shirt: '#0b8f8c', bottom: '#1d1a2b' },
  aisyah: { name: 'Rosa', skin: '#b87d54', hair: 'bob', hairC: '#1c1512', shirt: '#d7263d', bottom: '#1d1a2b' },
  arjun: { name: 'Tomás', skin: '#8f5a3a', hair: 'curly', hairC: '#17110f', shirt: '#5ab14a', bottom: '#5a3a22' },
  chloe: { name: 'Zélia', skin: '#c48a5f', hair: 'ponytail', hairC: '#231813', shirt: '#ffb81c', bottom: '#8f2f9e' },
};
function kidHead(k, mood = 'happy') {
  const { skin, hair, hairC } = k;
  let back = '', front = '';
  if (hair === 'short') front = `<path d="M-30 -6 q-2 -34 30 -34 q32 0 30 34 q-8 -16 -22 -18 q-10 8 -26 4 q-8 4 -12 14z" fill="${hairC}" ${S}/>`;
  if (hair === 'curly') front = `<path d="M-31 -2 q-10 -14 0 -24 q2 -16 18 -16 q10 -10 24 -2 q16 -2 20 12 q12 8 0 30 q-6 -14 -16 -16 q-14 6 -30 0 q-10 4 -16 16z" fill="${hairC}" ${S}/>`;
  if (hair === 'ponytail') {
    back = `<path d="M24 -24 q30 -6 26 30 q-4 16 -14 18 q8 -20 -10 -32z" fill="${hairC}" ${S}/>`;
    front = `<path d="M-31 2 q-4 -40 31 -40 q34 0 31 38 q-10 -24 -30 -26 q-18 6 -32 28z" fill="${hairC}" ${S}/><circle cx="25" cy="-24" r="5" fill="#ffb81c" ${S}/>`;
  }
  if (hair === 'bob') {
    back = `<path d="M-36 24 q-10 -62 36 -62 q46 0 36 62 q-8 6 -16 2 h-40 q-8 4 -16 -2z" fill="${hairC}" ${S}/>`;
    front = `<path d="M-31 0 q-2 -34 31 -35 q33 1 31 35 q-8 -18 -30 -18 q-22 0 -32 18z" fill="${hairC}" ${S}/><path d="M-29 -16 q29 -18 58 0" fill="none" stroke="#ffb81c" stroke-width="5"/>`;
  }
  const eyes = mood === 'happy'
    ? `<path d="M-15 2 q5 -6 10 0 M5 2 q5 -6 10 0" fill="none" ${S}/>`
    : `<circle cx="-10" cy="2" r="4" fill="${INK}"/><circle cx="10" cy="2" r="4" fill="${INK}"/><circle cx="-8.6" cy=".6" r="1.4" fill="#fff"/><circle cx="11.4" cy=".6" r="1.4" fill="#fff"/>`;
  const mouth = mood === 'think' ? `<circle cx="4" cy="17" r="3.5" fill="#c0504d"/>` : `<path d="M-8 13 q8 9 16 0z" fill="#c0504d" ${S} stroke-width="2.4"/>`;
  return `${back}<circle r="31" fill="${skin}" ${S}/>${front}
    <circle cx="-31" cy="6" r="6" fill="${skin}" ${S}/><circle cx="31" cy="6" r="6" fill="${skin}" ${S}/>
    ${eyes}${mouth}<circle cx="-18" cy="11" r="5" fill="#ff8a7a" opacity=".45"/><circle cx="18" cy="11" r="5" fill="#ff8a7a" opacity=".45"/>`;
}
export function kid(key, { x = 0, y = 0, s = 1, mood = 'happy', pose = 'stand', flip = false } = {}) {
  const k = KIDS[key] || key;
  const armL = `${limb("M-20 44 q-14 16 -12 34", k.skin, 10)}`;
  const armR = pose === 'wave'
    ? `${limb("M20 44 q20 -8 22 -36", k.skin, 10)}<circle cx="42" cy="6" r="7" fill="${k.skin}" ${S}/>`
    : pose === 'cheer'
      ? `${limb("M20 44 q16 -16 14 -40", k.skin, 10)}${limb("M-20 44 q-16 -16 -14 -40", k.skin, 10)}`
      : pose === 'think'
        ? `${limb("M20 44 q14 4 -2 -18", k.skin, 10)}`
        : `${limb("M20 44 q14 16 12 34", k.skin, 10)}`;
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <rect x="-15" y="84" width="10" height="26" rx="4" fill="${k.skin}" ${S} stroke-width="2.4"/><rect x="5" y="84" width="10" height="26" rx="4" fill="${k.skin}" ${S} stroke-width="2.4"/>
    <ellipse cx="-11" cy="112" rx="10" ry="5" fill="#fff" ${S} stroke-width="2.4"/><ellipse cx="11" cy="112" rx="10" ry="5" fill="#fff" ${S} stroke-width="2.4"/>
    <path d="M-22 70 h44 l4 22 h-52z" fill="${k.bottom}" ${S}/>
    ${pose === 'cheer' ? '' : armL}${armR}
    <path d="M-24 36 q24 -10 48 0 l2 38 h-52z" fill="${k.shirt}" ${S}/>
    <path d="M-8 34 l8 8 l8 -8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(0 0)">${kidHead(k, mood)}</g></g>`;
}
export function kidFace(key, mood = 'happy') {
  const k = KIDS[key];
  return svg('-50 -50 100 100', `<circle r="48" fill="#eef5ff"/><g transform="translate(0 6) scale(.95)">${kidHead(k, mood)}</g>`, k.name);
}

/* ---------------- scenery bits ---------------- */
export function cloud(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity=".95"><path d="M0 20 q-2 -20 20 -18 q6 -16 26 -10 q16 -10 28 6 q18 0 16 22z" fill="#fff"/></g>`;
}
export function tree(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0 q2 -30 -2 -50 h14 q-4 20 -2 50z" fill="#8a5a3c" ${S}/>
   <path d="M-52 -46 q-6 -26 22 -30 q8 -22 34 -16 q24 -12 40 8 q26 2 18 30 q-4 10 -20 10 h-80 q-14 0 -14 -2z" fill="#5ab14a" ${S}/>
   <path d="M-30 -60 q10 -8 20 -4 M14 -66 q12 -4 22 6" fill="none" stroke="#2c9654" stroke-width="3" stroke-linecap="round"/></g>`;
}
export function hdb(x, y, w, h, c, floors) {
  let win = '';
  const fh = h / floors;
  for (let f = 0; f < floors - 1; f++) for (let i = 0; i < Math.floor(w / 18); i++)
    win += `<rect x="${x + 8 + i * 18}" y="${y + 10 + f * fh}" width="10" height="${fh * .45}" rx="2" fill="#cfe9ff"/>`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}" ${S}/>${win}
    <rect x="${x - 4}" y="${y - 8}" width="${w + 8}" height="12" rx="4" fill="#fff" ${S}/>
    <rect x="${x + w / 2 - 12}" y="${y + h - 24}" width="24" height="24" fill="#5d6b88"/>`;
}
export function mrt(x, y, s = 1) {
  const car = cx => `<rect x="${cx}" y="0" width="96" height="36" rx="12" fill="#f4f6fb" ${S}/>
    <rect x="${cx}" y="22" width="96" height="6" fill="#e1484b"/>
    <rect x="${cx + 10}" y="7" width="20" height="12" rx="3" fill="#8fc8ff"/><rect x="${cx + 38}" y="7" width="20" height="12" rx="3" fill="#8fc8ff"/><rect x="${cx + 66}" y="7" width="20" height="12" rx="3" fill="#8fc8ff"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${car(0)}${car(100)}${car(200)}
    <path d="M296 0 q20 0 22 30 v6 h-24z" fill="#f4f6fb" ${S}/></g>`;
}

/* ---------------- Timor-Leste props (origin of each: bottom left on the ground, unless noted) ---------------- */
// uma lulik, the tall sacred house on posts of the Lospalos area: about 110 wide, 190 tall
export function umaLulik(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${[14, 40, 66, 92].map(p => `<rect x="${p - 4}" y="-52" width="8" height="52" fill="#8a4b22" ${S} stroke-width="2.4"/><ellipse cx="${p}" cy="-50" rx="11" ry="4" fill="#d9a05b" ${S} stroke-width="2.4"/>`).join('')}
    <rect x="4" y="-84" width="98" height="30" fill="#b8622b" ${S}/><path d="M14 -69 l10 -8 l10 8 l-10 8z M43 -69 l10 -8 l10 8 l-10 8z M72 -69 l10 -8 l10 8 l-10 8z" fill="#ffe7a8"/>
    <path d="M-8 -80 L36 -178 h34 L114 -80z" fill="#7a5a33" ${S}/><path d="M8 -92 l30 -70 M30 -90 l16 -74 M53 -90 v-76 M76 -90 l-16 -74 M98 -92 l-30 -70" stroke="#a9834f" stroke-width="2.4"/>
    <path d="M30 -178 h46 M36 -178 l-10 -14 M70 -178 l10 -14" ${S} fill="none"/></g>`;
}
// microlet, the small blue bus of Dili: 128 wide, 66 tall
export function microlet(x, y, s = 1, { color = '#3fa7d6', route = '' } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M4 -12 v-36 q0 -14 14 -14 h74 q10 0 16 12 l10 18 q6 2 6 10 v10z" fill="${color}" ${S}/>
    <path d="M12 -34 v-14 q0 -6 6 -6 h14 v20z M38 -34 v-20 h20 v20z M64 -34 v-20 h20 v20z M90 -34 v-20 q8 0 12 8 l6 12z" fill="#e8f7fb" ${S} stroke-width="2.4"/>
    <path d="M5 -26 h113" stroke="#ffb81c" stroke-width="5"/>${route ? `<rect x="40" y="-22" width="24" height="12" fill="#fff"/><text x="52" y="-12" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="11" fill="${INK}">${route}</text>` : ''}
    <circle cx="30" cy="-10" r="10" fill="${INK}"/><circle cx="30" cy="-10" r="4" fill="#fff"/><circle cx="96" cy="-10" r="10" fill="${INK}"/><circle cx="96" cy="-10" r="4" fill="#fff"/></g>`;
}
// beiro, a fishing canoe with outriggers: 130 wide, 60 tall
export function beiro(x, y, s = 1, color = '#f0523d') {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -24 q14 22 40 22 h50 q26 0 40 -22 q-24 8 -44 8 h-42 q-20 0 -44 -8z" fill="${color}" ${S}/><path d="M12 -14 q50 12 106 0" fill="none" stroke="#fff" stroke-width="3"/>
    <path d="M34 -18 q6 -18 22 -10 M80 -18 q6 -18 22 -10" fill="none" ${S}/><path d="M36 4 h72" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M36 4 h72" stroke="#d9a05b" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M52 -26 l-2 28 M96 -26 l-2 28" ${S} stroke-width="2.4"/></g>`;
}
export function palm(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 0 q10 -40 2 -84 h9 q8 46 5 84z" fill="#a8733f" ${S}/>${[[-46, -70], [-40, -100], [0, -118], [42, -100], [48, -68]].map(([a, b]) => `<path d="M0 -84 Q${a * .5} ${b - 14} ${a} ${b} Q${a * .4} ${b + 12} 0 -84z" fill="#3f8f3a" ${S} stroke-width="2.4"/>`).join('')}</g>`;
}
// coffee branch with n red cherries; about 90 wide
export function coffee(x, y, s = 1, n = 5) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 h90" stroke="#7a4a24" stroke-width="5" stroke-linecap="round"/>${[10, 34, 58, 80].map((p, i) => `<path d="M${p} 0 q${i % 2 ? 6 : -6} ${i % 2 ? 28 : -28} 20 ${i % 2 ? 30 : -30} q2 ${i % 2 ? -18 : 18} -20 ${i % 2 ? -30 : 30}z" fill="#3f8f3a" ${S} stroke-width="2.2"/>`).join('')}
    ${Array.from({ length: n }, (_, i) => `<circle cx="${12 + i * 66 / Math.max(1, n - 1)}" cy="${i % 2 ? -6 : 7}" r="6.5" fill="#d7263d" ${S} stroke-width="2"/>`).join('')}</g>`;
}

/* ---------------- Hero (home) ---------------- */
export function heroScene() {
  return svg('0 0 520 400', `<rect width="520" height="400" fill="#ffd97a"/><circle cx="430" cy="78" r="42" fill="#f0523d"/>
  <path d="M0 210 L90 110 L160 180 L250 80 L350 190 L430 130 L520 210 V400 H0z" fill="#2e7d5b"/><path d="M0 250 L110 170 L230 240 L340 180 L520 260 V400 H0z" fill="#5ab14a"/>
  <path d="M0 290 q65 -16 130 0 t130 0 t130 0 t130 0 V400 H0z" fill="#0b8f8c"/><path d="M0 322 q65 -14 130 0 t130 0 t130 0 t130 0 V400 H0z" fill="#ffe7b8"/>
  ${umaLulik(36, 262, .82)}${palm(486, 300, .9)}${beiro(330, 296, .8)}
  ${kid('aisyah', { x: 78, y: 262, s: .92, pose: 'wave' })}${kid('weiming', { x: 170, y: 268, s: .88, pose: 'cheer' })}
  ${kid('arjun', { x: 362, y: 264, s: .9, pose: 'think', mood: 'think' })}${kid('chloe', { x: 450, y: 268, s: .86, pose: 'wave', flip: true })}
  <g class="float">${leo({ x: 266, y: 262, s: .92, pose: 'wave' })}</g>${tais(0, 380, 520, 20)}`, 'Children and Lenu the sea turtle on a beach in Timor-Leste');
}

/* ---------------- Unit icons ---------------- */
export const UNIT_ICONS = {
  number: () => svg('0 0 64 64', `<rect x="6" y="10" width="52" height="44" rx="10" fill="#fff"/><text x="32" y="42" text-anchor="middle" font-family="Lilita One" font-weight="800" font-size="22" fill="#0b8f8c">1.5</text><circle cx="46" cy="20" r="3" fill="#f0523d"/>`, ''),
  calc: () => svg('0 0 64 64', `<rect x="10" y="6" width="44" height="52" rx="8" fill="#fff"/><rect x="16" y="12" width="32" height="12" rx="3" fill="#bfe9e6"/><g fill="#f0523d"><circle cx="22" cy="34" r="4"/><circle cx="32" cy="34" r="4"/><circle cx="42" cy="34" r="4"/><circle cx="22" cy="46" r="4"/><circle cx="32" cy="46" r="4"/></g><rect x="38" y="42" width="8" height="8" rx="2" fill="#ffb81c"/>`, ''),
  geometry: () => svg('0 0 64 64', `<polygon points="14,48 30,14 46,48" fill="#ffb81c" ${S} stroke-width="2.5"/><rect x="34" y="30" width="22" height="22" rx="3" fill="#3fa7d6" ${S} stroke-width="2.5"/><circle cx="16" cy="18" r="8" fill="#f0523d" ${S} stroke-width="2.5"/>`, ''),
  logic: () => svg('0 0 64 64', `<path d="M32 8 a18 18 0 0 1 10 33 v7 h-20 v-7 a18 18 0 0 1 10 -33z" fill="#ffe27a" ${S} stroke-width="2.5"/><rect x="24" y="50" width="16" height="6" rx="2" fill="#fff" ${S} stroke-width="2.5"/><path d="M28 30 l4 4 l4 -4" fill="none" ${S} stroke-width="2.5"/>`, ''),
  model: () => svg('0 0 64 64', `<path d="M8 42 h48 l-8 12 h-32z" fill="#f0523d" ${S} stroke-width="2.5"/><path d="M32 8 v34" ${S} stroke-width="2.5"/><path d="M33 10 l18 26 h-18z" fill="#fff" ${S} stroke-width="2.5"/><path d="M4 58 q8 -4 14 0 t14 0 t14 0 t14 0" fill="none" stroke="#fff" stroke-width="3"/>`, ''),
  bar: () => svg('0 0 64 64', `<rect x="6" y="14" width="40" height="14" rx="3" fill="#ffb81c" ${S} stroke-width="2.5"/><rect x="6" y="36" width="52" height="14" rx="3" fill="#3fa7d6" ${S} stroke-width="2.5"/><path d="M46 36 v14" ${S} stroke-width="2.5"/>`, ''),
  back: () => svg('0 0 64 64', `<path d="M50 34 a18 18 0 1 1 -6 -16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M46 8 l0 12 l-12 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`, ''),
  suppose: () => svg('0 0 64 64', `<rect x="8" y="10" width="48" height="36" rx="12" fill="#fff"/><path d="M20 46 l-4 10 l14 -10" fill="#fff"/><text x="32" y="38" text-anchor="middle" font-family="Lilita One" font-weight="800" font-size="24" fill="#b54ac4">if…</text>`, ''),
  add: () => svg('0 0 64 64', `<circle cx="32" cy="32" r="24" fill="#fff"/><path d="M32 18 v28 M18 32 h28" stroke="#5ab14a" stroke-width="8" stroke-linecap="round"/>`, ''),
  mult: () => svg('0 0 64 64', `<g fill="#fff">${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<circle cx="${14 + c * 12}" cy="${18 + r * 14}" r="5"/>`).join('')).join('')}</g>`, ''),
  venn: () => svg('0 0 64 64', `<circle cx="24" cy="26" r="15" fill="#ffb81c" opacity=".85"/><circle cx="40" cy="26" r="15" fill="#f0523d" opacity=".75"/><circle cx="32" cy="40" r="15" fill="#3fa7d6" opacity=".75"/>`, ''),
  pigeon: () => svg('0 0 64 64', `<rect x="6" y="30" width="16" height="22" rx="3" fill="#fff"/><rect x="24" y="30" width="16" height="22" rx="3" fill="#fff"/><rect x="42" y="30" width="16" height="22" rx="3" fill="#fff"/><circle cx="14" cy="22" r="6" fill="#ffb81c"/><circle cx="32" cy="22" r="6" fill="#ffb81c"/><circle cx="50" cy="22" r="6" fill="#ffb81c"/><circle cx="50" cy="10" r="6" fill="#f0523d"/>`, ''),
  star: () => svg('0 0 64 64', `<path d="M32 6 l8 17 l18 2 l-14 12 l4 19 l-16 -9 l-16 9 l4 -19 l-14 -12 l18 -2z" fill="#ffe27a" ${S} stroke-width="2.5"/>`, ''),
};

/* ---------------- Maths visuals ---------------- */
// circle cut into `parts`, first `shaded` parts filled
export function fractionCircle(parts, shaded, { r = 40, color = '#ffb81c', x = 0, y = 0 } = {}) {
  let p = '';
  for (let i = 0; i < parts; i++) {
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / parts, a1 = a0 + 2 * Math.PI / parts;
    const big = parts === 1 ? 1 : 0;
    if (parts === 1) { p += `<circle cx="${x}" cy="${y}" r="${r}" fill="${i < shaded ? color : '#fff'}" ${S}/>`; break; }
    const x0 = x + r * Math.cos(a0), y0 = y + r * Math.sin(a0), x1 = x + r * Math.cos(a1), y1 = y + r * Math.sin(a1);
    p += `<path d="M${x} ${y} L${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${big} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z" fill="${i < shaded ? color : '#fff'}" ${S} stroke-width="2.5"/>`;
  }
  return p;
}
// several circles each cut into `parts`, total shaded `num` parts
export function fractionCircles(parts, num, count, { color = '#ffb81c', label = '' } = {}) {
  const r = 38, gap = 96;
  let g = '';
  for (let i = 0; i < count; i++) g += fractionCircle(parts, Math.max(0, Math.min(parts, num - i * parts)), { r, color, x: 50 + i * gap, y: 50 });
  return svg(`0 0 ${count * gap + 4} 100`, g, label, `style="max-width:${count * 120}px"`);
}
// prata: round flatbread with crispy swirl, cut into parts, `eaten` parts missing
export function prata(x, y, parts, eaten = 0, r = 46) {
  let p = `<ellipse cx="${x}" cy="${y + 8}" rx="${r + 14}" ry="${r * .55 + 8}" fill="#fff" ${S}/>`;
  for (let i = eaten; i < parts; i++) {
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / parts, a1 = a0 + 2 * Math.PI / parts;
    const pt = a => `${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * .55 * Math.sin(a)).toFixed(1)}`;
    p += `<path d="M${x} ${y} L${pt(a0)} A${r} ${r * .55} 0 0 1 ${pt(a1)} Z" fill="#f2b65a" stroke="#b77a2a" stroke-width="2"/>`;
  }
  if (eaten < parts) p += `<path d="M${x - r * .5} ${y} q${r * .5} -${r * .32} ${r} 0 M${x - r * .3} ${y + 8} q${r * .3} -${r * .2} ${r * .6} 0" fill="none" stroke="#d8933b" stroke-width="2.2"/>`;
  return p;
}
export function cup(x, y, level, { w = 40, h = 56, color = '#ff8fb1' } = {}) {
  const c = id('cup');
  const d = `M${x} ${y} h${w} l-5 ${h} h-${w - 10}z`;
  return `<defs><clipPath id="${c}"><path d="${d}"/></clipPath></defs><path d="${d}" fill="#fff"/>
    <rect x="${x - 2}" y="${y + h * (1 - level)}" width="${w + 4}" height="${h * level + 2}" fill="${color}" clip-path="url(#${c})"/>
    <path d="${d}" fill="none" ${S}/>`;
}
export function bottle(x, y, { color = '#ff8fb1', label = '1 L' } = {}) {
  return `<g transform="translate(${x} ${y})"><path d="M14 0 h20 v14 q14 8 14 26 v66 q0 10 -10 10 h-32 q-10 0 -10 -10 v-66 q0 -18 14 -26z" fill="#fff" ${S}/>
    <path d="M3 50 h42 v56 q0 7 -7 7 h-28 q-7 0 -7 -7z" fill="${color}"/><path d="M14 0 h20 v14 q14 8 14 26 v66 q0 10 -10 10 h-32 q-10 0 -10 -10 v-66 q0 -18 14 -26z" fill="none" ${S}/>
    <rect x="12" y="-8" width="24" height="10" rx="3" fill="#0b8f8c" ${S}/>
    <rect x="6" y="62" width="36" height="22" rx="5" fill="#fff"/><text x="24" y="78" text-anchor="middle" font-family="Lilita One" font-weight="800" font-size="14" fill="${INK}">${label}</text></g>`;
}
// matchstick squares in a row
export function matchSquares(n, { unit = 46, x0 = 14, y0 = 14 } = {}) {
  const stick = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b98a4a" stroke-width="10" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#f3d29b" stroke-width="6.5" stroke-linecap="round"/>`;
  let s = '';
  for (let i = 0; i <= n; i++) s += stick(x0 + i * unit, y0 + unit - 4, x0 + i * unit, y0 + 4);
  for (let i = 0; i < n; i++) { s += stick(x0 + i * unit + 4, y0, x0 + (i + 1) * unit - 4, y0); s += stick(x0 + i * unit + 4, y0 + unit, x0 + (i + 1) * unit - 4, y0 + unit); }
  return s;
}
export function matchPattern(ns = [1, 2, 3]) {
  let x = 0, g = '';
  const u = 40;
  for (const n of ns) {
    g += `<g transform="translate(${x} 0)">${matchSquares(n, { unit: u })}<text x="${14 + n * u / 2}" y="${u + 48}" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="16" fill="${INK}">${n} square${n > 1 ? 's' : ''}</text></g>`;
    x += n * u + 50;
  }
  return svg(`0 0 ${x} ${u + 60}`, g, 'Squares made with ice-cream sticks', `style="max-width:${x * 1.15}px"`);
}
// labelled bar for simple bar models
export function bars(rows, { unitW = 26, label = '' } = {}) {
  // rows: [{name, units, color, extra:'text'}]
  const h = 30, gap = 16, x0 = 90;
  let g = '';
  rows.forEach((r, i) => {
    const y = 10 + i * (h + gap);
    g += `<text x="${x0 - 10}" y="${y + 21}" text-anchor="end" font-family="Lexend" font-weight="800" font-size="15" fill="${INK}">${r.name}</text>`;
    for (let u = 0; u < r.units; u++) g += `<rect x="${x0 + u * unitW}" y="${y}" width="${unitW}" height="${h}" fill="${r.color}" ${S} stroke-width="2.2"/>`;
    if (r.tail) g += `<rect x="${x0 + r.units * unitW}" y="${y}" width="${r.tail.w}" height="${h}" fill="${r.tail.color || '#fff'}" ${S} stroke-width="2.2" stroke-dasharray="${r.tail.dash ? '5 4' : ''}"/>`;
    if (r.extra) g += `<text x="${x0 + r.units * unitW + (r.tail ? r.tail.w : 0) + 10}" y="${y + 21}" font-family="Lexend" font-weight="800" font-size="15" fill="${INK}">${r.extra}</text>`;
  });
  const W = x0 + Math.max(...rows.map(r => r.units * unitW + (r.tail ? r.tail.w : 0))) + 120;
  return svg(`0 0 ${W} ${rows.length * (h + gap) + 10}`, g, label);
}
export const ink = INK;
export const stroke = S;

/* ---------------- extra props ---------------- */
export function balance(left, right, tilt = -8) {
  // tilt < 0: right side lower (right heavier)
  const r = tilt * Math.PI / 180, L = 120;
  const lx = 160 - L * Math.cos(r), ly = 70 - L * Math.sin(r), rx = 160 + L * Math.cos(r), ry = 70 + L * Math.sin(r);
  const pan = (x, y, t) => `<path d="M${x} ${y} l-34 50 M${x} ${y} l34 50" stroke="${INK}" stroke-width="2.5"/>
    <path d="M${x - 46} ${y + 50} h92 q-6 22 -46 22 q-40 0 -46 -22z" fill="#ffd45c" ${S}/>
    <rect x="${x - 40}" y="${y + 6}" width="80" height="38" rx="10" fill="#fff" ${S}/>
    <text x="${x}" y="${y + 33}" text-anchor="middle" font-family="Lilita One, sans-serif" font-weight="800" font-size="${String(t).length > 4 ? 17 : 22}" fill="${INK}">${t}</text>`;
  return `<path d="M130 230 h60 l-12 -150 h-36z" fill="#b54ac4" ${S}/><rect x="110" y="226" width="100" height="14" rx="6" fill="#8f2f9e" ${S}/>
    <line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#b7a8ff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="160" cy="70" r="10" fill="#ffd45c" ${S}/>${pan(lx, ly, left)}${pan(rx, ry, right)}`;
}
export function kopi(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 h44 l-6 46 h-32z" fill="#fff" ${S}/><path d="M3 8 h38 l-4 34 h-30z" fill="#a8693d"/>
   <path d="M44 12 q16 2 10 18 q-4 6 -12 4" fill="none" ${S}/><ellipse cx="22" cy="50" rx="34" ry="6" fill="#fff" ${S}/>
   <path d="M14 -10 q-6 -8 0 -14 M28 -10 q-6 -8 0 -14" fill="none" stroke="#b9c3d6" stroke-width="3" stroke-linecap="round"/></g>`;
}
export function kayaToast(x, y, s = 1) {
  const slice = dy => `<path d="M0 ${dy} h70 q8 0 8 -8 v-4 q0 -14 -14 -14 h-58 q-14 0 -14 14 v4 q0 8 8 8z" fill="#f6c779" ${S}/><path d="M4 ${dy - 9} h62" stroke="#3c9a5f" stroke-width="5" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="38" cy="8" rx="56" ry="10" fill="#fff" ${S}/>${slice(0)}${slice(-16)}</g>`;
}
export function eggs(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="24" ry="9" fill="#fff" ${S}/><ellipse cx="-8" cy="-6" rx="9" ry="7" fill="#fff8e6" ${S} stroke-width="2"/><ellipse cx="9" cy="-6" rx="9" ry="7" fill="#fff8e6" ${S} stroke-width="2"/><circle cx="-8" cy="-6" r="3" fill="#f2b632"/><circle cx="9" cy="-6" r="3" fill="#f2b632"/></g>`;
}
export function mysteryBox(x, y, label = 'n', s = 1, color = '#b54ac4') {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 14 l40 -14 l40 14 v52 l-40 14 l-40 -14z" fill="${color}" ${S}/><path d="M0 14 l40 14 l40 -14 M40 28 v52" fill="none" ${S}/>
    <path d="M0 14 l40 14 v52 l-40 -14z" fill="#fff" opacity=".18"/>
    <text x="20" y="62" text-anchor="middle" font-family="Lilita One, sans-serif" font-weight="800" font-size="30" fill="#fff" font-style="italic">${label}</text>
    <text x="60" y="62" text-anchor="middle" font-family="Lilita One, sans-serif" font-weight="800" font-size="26" fill="#fff">?</text></g>`;
}
// kueh pieces
export const KUEH = {
  ondeh: (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4fae5a" ${S} stroke-width="2"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .22}" fill="#fff" opacity=".8"/><circle cx="${x + r * .2}" cy="${y + r * .1}" r="${r * .18}" fill="#fff" opacity=".8"/>`,
  lapis: (x, y, r = 9) => `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="3" fill="#ff8fb1" ${S} stroke-width="2"/><path d="M${x - r} ${y - r / 3} h${2 * r} M${x - r} ${y + r / 3} h${2 * r}" stroke="#fff" stroke-width="2.4"/>`,
  tart: (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f3c46b" ${S} stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * .5}" fill="#e98a1f"/>`,
};
export function kuehBox(x, y, counts, { w = 120, h = 74, title = '' } = {}) {
  // counts: {ondeh, lapis, tart}
  let items = [];
  for (const k of ['ondeh', 'lapis', 'tart']) for (let i = 0; i < (counts[k] || 0); i++) items.push(k);
  const cols = Math.max(1, Math.ceil(Math.sqrt(items.length * w / h)));
  const sx = (w - 16) / cols, rows = Math.ceil(items.length / cols), sy = rows ? (h - 16) / rows : 0;
  const r = Math.min(9, sx * .42, sy * .42 || 9);
  let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff6e4" ${S}/>`;
  items.forEach((k, i) => { const cx = x + 8 + sx * (i % cols) + sx / 2, cy = y + 8 + sy * Math.floor(i / cols) + sy / 2; g += KUEH[k](cx, cy, r); });
  if (title) g += `<text x="${x + w / 2}" y="${y + h + 20}" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="15" fill="${INK}">${title}</text>`;
  return g;
}

export function table(x, y, w = 260) {
  return `<rect x="${x}" y="${y}" width="${w}" height="14" rx="6" fill="#c98b55" ${S}/><rect x="${x + 20}" y="${y + 14}" width="12" height="60" fill="#a86f3f" ${S}/><rect x="${x + w - 32}" y="${y + 14}" width="12" height="60" fill="#a86f3f" ${S}/>`;
}
export function puddle(x, y, w = 90) {
  return `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 8}" fill="#8cc9ff" ${S} stroke-width="2"/><path d="M${x - w / 4} ${y - 2} q8 -4 16 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
}
