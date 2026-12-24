// Units a pupil may type with a number, in English or Tetum.
// A bare number is always fine. A typed unit must be the one the answer box asks for: the unit is read from the text
// printed next to the box, or from `unit` on the blank. In Tetum the unit word comes first: "minutu {0}", "sentavu {0}".
import { t, isTet } from './i18n.js?v=20261224b';

export const UNITS = {
  $: ['$', 'us$', 'usd', 'dollar', 'dollars', 'dolar', 'dólar'], centavos: ['¢', 'cent', 'cents', 'centavo', 'centavos', 'sentavu'],
  '%': ['%', 'percent', 'per cent', 'porsentu', 'pursentu'],
  mm: ['mm', 'millimetre', 'millimetres', 'milímetru'], cm: ['cm', 'centimetre', 'centimetres', 'sentímetru'],
  m: ['m', 'metre', 'metres', 'meter', 'meters', 'metru'], km: ['km', 'kilometre', 'kilometres', 'kilómetru', 'kilometer', 'kilometers'],
  'mm²': ['mm²'], 'cm²': ['cm²'], 'dm²': ['dm²'], 'm²': ['m²'], 'km²': ['km²'], 'cm³': ['cm³'], 'm³': ['m³'],
  g: ['g', 'gram', 'grams', 'grama'], kg: ['kg', 'kilogram', 'kilograms', 'kilograma', 'kilo', 'kilos', 'kilu'],
  ml: ['ml', 'millilitre', 'millilitres', 'mililitru'], l: ['l', 'litre', 'litres', 'liter', 'liters', 'litru'],
  s: ['s', 'sec', 'secs', 'second', 'seconds', 'segundu'], min: ['min', 'mins', 'minute', 'minutes', 'minutu'], h: ['h', 'hr', 'hrs', 'hour', 'hours', 'oras'],
  days: ['day', 'days', 'loron'], weeks: ['week', 'weeks', 'semana'], months: ['month', 'months', 'fulan'], years: ['year', 'years', 'tinan'],
  'km/h': ['km/h', 'kmh', 'kph', 'km/oras'], 'm/s': ['m/s', 'm/segundu'], 'm/min': ['m/min', 'm/minutu'], 'cm/s': ['cm/s'], 'km/min': ['km/min'],
  '°': ['°', 'degree', 'degrees', 'grau'], '°c': ['°c'],
};
const MONEY_BEFORE = /^([-−–]?)\s*(us\$|usd|\$)\s*/;
// How a unit is named in the feedback.
const SHOW = { l: 'litres', ml: 'mL', '°': 'degrees', '°c': '°C', s: 'seconds', min: 'minutes', h: 'hours', $: 'dollars', centavos: 'centavos', days: 'days', weeks: 'weeks', months: 'months', years: 'years' };
export const showUnit = u => t(SHOW[u] || u);

const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // "kilometru" is as good as "kilómetru"
const ALIAS = new Map(Object.entries(UNITS).flatMap(([k, names]) => names.map(n => [flat(n), k])));
const unitOf = w => ALIAS.get(flat(w));
const tidy = s => s.toLowerCase().replace(/’/g, "'")
  .replace(/(?:sq\.?|square)\s+([ckmd]?m)(?![a-z])/g, '$1²').replace(/(?:cu\.?|cubic)\s+([ckm]?m)(?![a-z])/g, '$1³')
  .replace(/(?:sq\.?|square)\s+(centimetre|kilometre|metre)s?/g, (_, w) => unitOf(w) + '²')
  .replace(/(?:sentímetru|sentimetru)\s+kuadradu/g, 'cm²').replace(/(?:kilómetru|kilometru)\s+kuadradu/g, 'km²').replace(/metru\s+kuadradu/g, 'm²')
  .replace(/(?<![a-z])([ckmd]?m)\s*(?:\^\s*|<sup>)?([23])(?:<\/sup>)?(?!\d)/g, (_, u, p) => u + (p === '2' ? '²' : '³'))
  .replace(/\s*\/\s*(?=[a-z])/g, '/');

// "30 cm" -> { num: '30', unit: 'cm' }   "$4.50" -> { num: '4.50', unit: '$' }   "8 tins" -> { num: '8', word: 'tins' }
// "minutu 5" -> { num: '5', unit: 'min' }   "manu 5" -> { num: '5', word: 'manu' }
export function splitUnit(raw) {
  let s = tidy(String(raw ?? '').trim()).replace(/(\d)\s*\.$/, '$1'), unit = '';
  const money = s.match(MONEY_BEFORE);
  if (money) { unit = unitOf(money[2]); s = money[1] + s.slice(money[0].length); }
  const first = !money && s.match(/^(\p{L}[^\d]*?)\s*([-−–]?[\d.].*)$/u);
  if (first) {
    const word = first[1].trim(), known = unitOf(word);
    if (/\d\s*\p{L}/u.test(first[2])) return { num: s, unit: '', word: s }; // words on both sides of the number
    return { num: first[2], unit: known || '', word: known ? '' : word };
  }
  const m = s.match(/^(.*\d\.?)\s*([^\d\s.,/][^\d]*)$/);
  if (!m) return { num: s, unit, word: '' };
  const word = m[2].replace(/[\s.]+$/, ''), known = unitOf(word) || (word === 'c' ? 'centavos' : undefined);
  if (unit && known !== unit) return { num: s, unit, word };
  return { num: m[1], unit: known || '', word: known ? '' : word };
}

const plain = s => s.replace(/\s+/g, ' ').replace(/ ?<br *\/?> ?/g, '\n').replace(/<sup>([23])<\/sup>/g, (_, p) => (p === '2' ? '²' : '³')).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ');
const SYMBOL = /^(?:[ckmd]?m[²³]?|k?g|m?l|h|s|min|k?m\/(?:h|s|min)|cm\/s|km\/oras|%|°c?|¢)$/;
// What is printed around each answer box: { before, after, unit } by blank number.
export function boxContext(q, tet = isTet) {
  const tpl = String(q.template || ''), out = [];
  const toks = [...tpl.matchAll(/\{(?:[fm]:)?([\d,]+)\}/g)];
  toks.forEach((tok, k) => {
    const prevEnd = k ? toks[k - 1].index + toks[k - 1][0].length : 0, rest = tpl.slice(tok.index + tok[0].length, toks[k + 1]?.index ?? tpl.length);
    const before = plain(tpl.slice(prevEnd, tok.index));
    // Only what stands right beside the box counts: not the next line, and not the text after a wide gap.
    let after = plain(rest).split(/\n|\s{3,}/)[0];
    // not a unit: a letter in italics ("{0}<i>m</i>"), the name of the next box ("mane: {1}"), a plural s ("five {0}s")
    const w = !/^s(?![\w/])/.test(rest) && tidy(plain(rest.replace(/<i>.*?<\/i>/g, ' = ')).split(/\n|\s{3,}/)[0]).match(/^\s*([\p{L}°¢²³/%]+)(?![\p{L}²³/%]|\s*:)/u);
    let lead = (tidy(before).match(/([\p{L}'-]+)\s*$/u) || [])[1];
    if (!tet && !/^(?:day|week|month|year)$/.test(lead)) lead = ''; // "Day {0}"
    let unit = /\$\s*$/.test(before) ? '$' : '';
    if (!unit && lead && !SYMBOL.test(lead)) unit = unitOf(lead) || '';
    // In Tetum a word after the box belongs to the next box ("oras {0} minutu {1}"),
    // but a symbol belongs to this one ("{0} cm"), and so does a word after a label ("tama: {0} sentavu").
    const nexts = tet && !!toks[k + 1] && !(w && (SYMBOL.test(w[1]) || /:\s*$/.test(before) || /^[^{]*\S[^{]*<br/.test(rest)));
    if (!unit && w && !nexts) unit = unitOf(w[1]) || '';
    if (nexts) after = '';
    for (const i of tok[1].split(',')) out[+i] = { before, after, unit: q.blanks?.[i]?.unit ?? unit };
  });
  return out;
}
// Does what was typed with the number agree with the box? '' = yes, 'unit' = another unit, 'word' = not a unit we know.
// With no box to compare with, any known unit passes.
export function unitClash(typed, box) {
  if (!box) return typed.word ? 'word' : '';
  if (typed.word) {
    const words = s => flat(s.toLowerCase().replace(/’/g, "'")).split(/[^\p{L}'-]+/u).filter(Boolean).map(w => w.replace(/s$/, ''));
    const w = words(typed.word), near = [words(box.after || '')[0], ...words(box.before || '').slice(-2)];
    return near.includes(w[0]) || near.includes(w.at(-1)) ? '' : 'word';
  }
  return typed.unit && typed.unit !== box.unit ? 'unit' : '';
}
