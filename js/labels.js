// Tetum words inside the drawings and tables. The art functions draw their labels in English; in Tetum mode app.js calls
// startLabels() and each label is replaced as it appears, from js/i18n/tet/labels.json (built from i18n/tet/labels/*.json).
// In that file a number is written as #, so "# cans" covers "5 cans" and "12 cans".
// A label that comes out wider than the English one is made a little smaller, so that it still fits its place.
import { labelKey } from './label-key.js';

let LABELS = {};
const PLACES = '.art,.art-inline,.q-art,svg';
const SKIP = 'script,style,title,desc,textarea,button';
const SMALLEST = 0.72; // never shrink a label below this share of its size
const width = el => { try { return el.getComputedTextLength(); } catch { return 0; } };

function tetumFor(text) {
  if (!/[A-Za-z]{2}/.test(text)) return null;
  const { key, nums } = labelKey(text);
  if (!Object.hasOwn(LABELS, key) || LABELS[key] === key) return null;
  let i = 0;
  const [, before, after] = text.match(/^(\s*)[\s\S]*?(\s*)$/);
  return before + LABELS[key].replace(/#/g, () => nums[i++]) + after;
}

function translate(node) {
  const p = node.parentElement;
  if (!p || !p.closest(PLACES) || p.closest(SKIP)) return;
  const tet = tetumFor(node.nodeValue);
  if (tet === null || tet === node.nodeValue) return;
  const label = p.closest('svg text');
  const was = label ? width(label) : 0;
  node.nodeValue = tet;
  if (!label) return;
  const now = width(label);
  if (was && now > was * 1.1) {
    const scale = Math.max(SMALLEST, (was * 1.1) / now);
    p.style.fontSize = `${(parseFloat(getComputedStyle(p).fontSize) * scale).toFixed(1)}px`;
  }
}

function sweep(root) {
  if (root.nodeType === Node.TEXT_NODE) { translate(root); return; }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) translate(w.currentNode);
}

export async function startLabels() {
  try { const r = await fetch('js/i18n/tet/labels.json'); if (!r.ok) return; LABELS = await r.json(); } catch { return; }
  sweep(document.body);
  new MutationObserver(list => {
    for (const m of list) { if (m.type === 'characterData') translate(m.target); else m.addedNodes.forEach(sweep); }
  }).observe(document.body, { subtree: true, childList: true, characterData: true });
}
