// Words drawn inside diagrams and tables (SVG <text> and HTML in `art`).
//   node tools/i18n/labels.mjs js/content/p1/unit1.js    prints {"label": "where it is"} for that unit file: write its Tetum in i18n/tet/labels/p1-unit1.json
//   node tools/i18n/labels.mjs                           joins i18n/tet/labels/*.json into js/i18n/tet/labels.json and lists what is missing
import fs from 'fs';
import path from 'path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const { labelKey, needsTetum } = await import(ROOT + '/js/label-key.js');
const decode = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&times;/g, '×').replace(/&amp;/g, '&');
export function labelsOf(topics) {
  const seen = new Map();
  const scan = (id, html, all) => {
    const h = html.replace(/<title>[\s\S]*?<\/title>/g, '');
    for (const p of all ? [h] : h.match(/<svg[\s\S]*?<\/svg>/g) || []) for (const s of p.split(/<[^>]*>/)) {
      const k = labelKey(decode(s)).key;
      if (needsTetum(k) && !seen.has(k)) seen.set(k, `${id}: ${decode(s).trim()}`);
    }
  };
  const walk = (id, v, key) => {
    if (typeof v === 'function') { if (key === 'art') scan(id, v(), true); return; }
    if (typeof v === 'string') { if (key === 'art' || v.includes('<svg')) scan(id, v, key === 'art'); return; }
    if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(id, x, k);
  };
  for (const [id, t] of Object.entries(topics)) walk(id, t, '');
  return seen;
}
if (process.argv[2]) {
  console.log(JSON.stringify(Object.fromEntries(labelsOf((await import(path.resolve(process.argv[2]))).default)), null, 1));
} else {
  const dir = ROOT + '/i18n/tet/labels', all = {};
  const holes = s => (s.match(/#/g) || []).length;
  let bad = 0;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()) for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8')))) {
    if (holes(k) !== holes(v)) { bad++; console.log(`NUMBERS  ${f}: ${k} → ${v}`); continue; }
    if (all[k] && all[k] !== v) console.log(`note: two versions of "${k}": ${all[k]} / ${v} (${f}); the first is used`);
    all[k] ??= v;
  }
  const need = labelsOf((await import(ROOT + '/js/content/index.js')).TOPICS);
  let missing = 0;
  for (const [k, w] of need) if (!all[k]) { missing++; console.log(`MISSING  ${k}   (${w})`); }
  fs.mkdirSync(ROOT + '/js/i18n/tet', { recursive: true });
  fs.writeFileSync(ROOT + '/js/i18n/tet/labels.json', JSON.stringify(all));
  console.log(`diagram labels: ${need.size} needed, ${Object.keys(all).length} translated, ${missing} missing, ${bad} rejected`);
  process.exit(bad ? 1 : 0);
}
