// The numbers behind a graph, as a table the reader can open. It holds only what the graph shows, never the answer:
// a bar that ends between two lines of the scale is described that way.
export const reading = (v, step, from = 0) => {
  const k = (v - from) / step, a = from + Math.floor(k + 1e-9) * step, part = k - Math.floor(k + 1e-9), n = x => +x.toFixed(2);
  if (part < 1e-9) return `${n(v)}`;
  return `${Math.abs(part - 0.5) < 1e-9 ? 'halfway between' : 'between'} ${n(a)} and ${n(a + step)}`;
};
export const dataTable = (head, rows, note = '') => `<details class="data-table"><summary>Read this graph as a table</summary><table class="tbl"><thead><tr>${head.map(h => h ? `<th scope="col">${h}</th>` : '<td></td>').join('')}</tr></thead><tbody>${rows.map(([n, ...v]) => `<tr><th scope="row">${n}</th>${v.map(x => `<td>${x ?? '?'}</td>`).join('')}</tr>`).join('')}</tbody></table>${note ? `<p>${note}</p>` : ''}</details>`;
