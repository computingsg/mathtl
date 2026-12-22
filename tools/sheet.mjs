// Draws every `art` of one unit file on a single sheet, to look for overlaps, clipped text and wrong counts.
// Usage: node tools/sheet.mjs js/content/p1/unit1.js out.png   (needs Playwright)
import path from 'path';
import { createRequire } from 'module';
import { execSync } from 'child_process';
const require = createRequire(execSync('npm root -g').toString().trim() + '/x.js');
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const topics = (await import(path.resolve(process.argv[2]))).default;
let html = '';
const walk = (where, v, key) => {
  if (key === 'art' && (typeof v === 'function' || typeof v === 'string')) { html += `<figure><figcaption>${where}</figcaption>${typeof v === 'function' ? v() : v}</figure>`; return; }
  if (typeof v === 'string' && v.includes('<svg')) { html += `<figure><figcaption>${where}</figcaption>${v}</figure>`; return; }
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(`${where}.${k}`, x, k);
};
for (const [id, t] of Object.entries(topics)) walk(id, t, '');
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1500, height: 900 } });
await p.setContent(`<base href="file://${ROOT}/"><style>body{font:14px sans-serif;columns:4;margin:8px}figure{break-inside:avoid;margin:0 0 10px;border:1px solid #ccc;padding:4px}figcaption{color:#a00;font-size:12px}svg{max-width:100%;height:auto}.tbl{border-collapse:collapse}.tbl td,.tbl th{border:1px solid #999;padding:3px 6px}</style>${html}`);
await p.screenshot({ path: process.argv[3], fullPage: true });
await b.close();
