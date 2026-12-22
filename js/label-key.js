// A drawing label with every number taken out: "12 cans" → { key: "# cans", nums: ["12"] }. Used by js/labels.js and tools/i18n/labels.mjs.
const NUM = /\d+(?:,\d{3})*(?:\.\d+)?/g;
export function labelKey(s) {
  const nums = [];
  const key = s.replace(/\s+/g, ' ').trim().replace(NUM, n => { nums.push(n); return '#'; });
  return { key, nums };
}
// Labels made only of numbers, signs, units and single letters need no Tetum.
const PLAIN = /^(?:[^A-Za-z]|(?<![A-Za-z])(?:cm|mm|km|kg|mL|ml|m|g|L|h|[A-Za-z])(?![A-Za-z]))*$/;
export const needsTetum = k => /[A-Za-z]{2}/.test(k) && !PLAIN.test(k);
