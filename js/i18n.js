// Language: English (default) or Tetum.
//  - The choice is kept in localStorage ('tltet-lang'); ?lang=tet or ?lang=en in the URL sets it once.
//  - t(english, ...args) returns the Tetum of a UI string in Tetum mode ({0}, {1} are filled from args).
//  - Catalog titles and blurbs: i18n/tet/catalog.json (English → Tetum), applied once at startup.
//  - Topic content: js/i18n/tet/topics/<topic id>.json (built by tools/i18n/build.mjs), applied to a topic just before it is shown.
//    Each entry is "<topicId>|<path>": [hash of the English, Tetum]; a stale or missing entry leaves the English in place.
import { walk, hash } from './walk.js';

const KEY = 'tltet-lang';
const browser = typeof window !== 'undefined' && typeof document !== 'undefined';
function detect() {
  if (!browser) return 'en';
  let lang = null;
  try {
    const u = new URL(location.href), q = u.searchParams.get('lang');
    if (q === 'tet' || q === 'en') {
      lang = q;
      try { localStorage.setItem(KEY, q); } catch { /* private mode */ }
      u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch { /* old browser */ }
  if (!lang) { try { lang = localStorage.getItem(KEY); } catch { /* private mode */ } }
  return lang === 'tet' ? 'tet' : 'en';
}
export const LANG = detect();
export const isTet = LANG === 'tet';
if (browser) document.documentElement.lang = isTet ? 'tet' : 'en-TL';

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* private mode: the reload falls back to ?lang= */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  location.replace(u.pathname + u.search + u.hash);
}

const fill = (s, a) => (a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[i] !== undefined ? a[i] : m)) : s);
export function t(s, ...a) { return fill(isTet && TET[s] !== undefined ? TET[s] : s, a); }

// SVG drawings from art.js carry English labels; swap the ones the shell shows.
const ART = ['Lenu the sea turtle', 'Children and Lenu the sea turtle on a beach in Timor-Leste'];
export function artLabel(html) {
  if (!isTet) return html;
  for (const s of ART) html = html.split(`aria-label="${s}"`).join(`aria-label="${TET[s]}"`).split(`<title>${s}</title>`).join(`<title>${TET[s]}</title>`);
  return html;
}

// ---------- catalog (level pages, topic lists) ----------
export async function translateCatalogs(levels) {
  if (!isTet) return;
  let d;
  try { const r = await fetch('i18n/tet/catalog.json'); if (!r.ok) return; d = await r.json(); } catch { return; }
  const tr = (o, k) => { if (typeof o[k] === 'string' && typeof d[o[k]] === 'string' && d[o[k]].trim()) o[k] = d[o[k]]; };
  for (const L of levels) {
    for (const p of L.parts) { tr(p, 'title'); tr(p, 'blurb'); tr(p, 'tag'); }
    for (const u of L.units) {
      tr(u, 'title'); tr(u, 'kicker'); tr(u, 'chapter');
      for (const x of u.topics) tr(x, 'title');
    }
  }
}

// ---------- topic content ----------
const files = {};
const done = new Set();
const loadWords = id => (files[id] ||= fetch(`js/i18n/tet/topics/${id}.json`)
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export const isTranslated = id => !isTet || done.has(id);
function setAt(obj, path, val) {
  const ks = path.split('.');
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) { o = o[ks[i]]; if (o == null) return; }
  if (typeof o[ks[ks.length - 1]] === 'string') o[ks[ks.length - 1]] = val;
}
// Swap the Tetum into one topic object (once). Resolves quietly to English if the file is missing.
// `loading` is the promise of the topic, so that the topic and its words download at the same time.
export async function translateTopic(id, loading) {
  if (!isTet || done.has(id)) return;
  const [topic, map] = await Promise.all([loading, loadWords(id)]);
  if (done.has(id)) return;
  for (const [p, s] of walk(topic, '', [])) {
    const e = map[id + '|' + p];
    if (Array.isArray(e) && e[0] === hash(s) && typeof e[1] === 'string' && e[1].trim()) setAt(topic, p, e[1]);
  }
  done.add(id);
}

// ---------- the Tetum dictionary for the site shell ----------
export const TET = {
  "Skip to content": "Bá kedas ba konteúdu",
  "TL Maths Thinkers home": "Pájina prinsipál TL Maths Thinkers",
  "Home": "Uma",
  "My Stars": "Ha'u-nia Fitun",
  "For Adults": "Ba Ema Boot",
  "Language": "Lian",
  "Grade 1 to 6": "Klase 1 to'o 6",
  "Grade 1": "Klase 1",
  "Grade 2": "Klase 2",
  "Grade 3": "Klase 3",
  "Grade 4": "Klase 4",
  "Grade 5": "Klase 5",
  "Grade 6": "Klase 6",
  "Free maths-thinking practice for children in Timor-Leste, Grade 1 to Grade 6. The questions and stories are set in Timor-Leste. Pictures are AI-generated; Lenu the sea turtle and all the maths drawings are drawn in code.": "Pratika hanoin matemátika, gratuita, ba labarik sira iha Timor-Leste, Klase 1 to'o Klase 6. Pergunta no istória sira akontese iha Timor-Leste. Dezeñu boot sira halo ho IA; Lenu, lenuk tasi nian, no dezeñu matemátika hotu halo ho kódigu.",
  "Adapted from {0} by ComputingSG · Progress is saved on this device only.": "Adapta hosi {0}, ComputingSG nian · Ita-nia progresu rai de'it iha aparellu ida-ne'e.",
  "Choose a grade": "Hili klase",
  "All grades": "Klase hotu",
  "Loading…": "Loke hela…",
  "Other countries: {0}": "Nasaun seluk: {0}",
  "This page did not load. Check the internet connection, then try again.": "Pájina ida-ne'e la loke. Haree internet, depois koko fali.",
  "Try again": "Koko fali",
  "Coming soon": "Sei mai",
  "{0} of 3 stars": "fitun {0} hosi 3",
  "Unit {0}": "Unidade {0}",
  "Part {0}": "Parte {0}",
  "Topic {0}": "Tópiku {0}",
  "Topic {0}: {1}": "Tópiku {0}: {1}",
  "Maths in Life": "Matemátika iha Moris",
  "Maths Story": "Istória Matemátika",
  "Method": "Métodu",
  "Investigation": "Investigasaun",
  "Challenge": "Dezafiu",
  "TL Maths Thinkers · Grade 1 to Grade 6": "TL Maths Thinkers · Klase 1 to'o Klase 6",
  "Think it through, ": "Hanoin didi'ak, ",
  "one thread at a time.": "kabas ida-ida.",
  "Maths-thinking pages for <b>Grade 1</b> to <b>Grade 6</b>, woven from life in Timor-Leste: the reef, the coffee hills, the market and the loom. Start anywhere you like.": "Pájina sira atu hanoin matemátika, ba <b>Klase 1</b> to'o <b>Klase 6</b>, soru hosi moris iha Timor-Leste: tasi no ahu-ruin, foho kafé, merkadu no atis tais. Hahú iha ne'ebé de'it.",
  "Grade": "Klase",
  "Topic": "Tópiku",
  "Start here →": "Hahú iha ne'e →",
  "For parents & teachers": "Ba inan-aman no mestre sira",
  "{0} pages": "pájina {0}",
  "Open {0} →": "Loke {0} →",
  "Pick a page": "Hili pájina ida",
  "Choose your cloth": "Hili ita-nia tais",
  "Each grade is a band of the same cloth. Open one, or pick a page above.": "Klase ida-idak mak riska ida iha tais ida de'it. Loke ida, ka hili pájina iha leten.",
  "Start with Topic {0} →": "Hahú ho Tópiku {0} →",
  "Check your answers straight away, get hints, and see worked solutions.": "Verifika resposta kedas, simu pista, no haree solusaun pasu ba pasu.",
  "Lenu the sea turtle": "Lenu, lenuk tasi nian",
  "Children and Lenu the sea turtle on a beach in Timor-Leste": "Labarik sira no Lenu, lenuk tasi nian, iha tasi-ibun iha Timor-Leste",
  "Children and a sea turtle on the shore of Timor-Leste, with fishing canoes, a tall sacred house and coffee hills, made of cut paper": "Labarik sira no lenuk ida iha tasi-ibun Timor-Leste, ho beiro sira, uma lulik aas no foho kafé, halo ho surat-tahan tesi",
  "Slow and sure ": "Neineik maibé metin, ",
  "with Lenu": "ho Lenu",
  "Tens and ones, long and short, shapes, patterns and queues. Lenu the sea turtle takes it one small step at a time.": "Dezena no unidade, naruk no badak, forma, padraun no fila. Lenu, lenuk tasi nian, la'o pasu ki'ik ida-ida.",
  "Count on ": "Sura ho ",
  "the market": "merkadu",
  "Odd and even, times and shares, brackets, cube puzzles, rows of trees and the first bar models.": "Ímpar no pár, multiplika no fahe, parénteze, kebra-kabesa kubu, ai-hun iha fila no modelu barra dahuluk.",
  "Up into ": "Sa'e ba ",
  "the coffee hills": "foho kafé",
  "Decimals and fractions, clever sums, areas, calendars, meeting on the road and repeating patterns.": "Desimál no frasaun, kálkulu ho matenek, área, kalendáriu, hasoru malu iha dalan no padraun ne'ebé repete.",
  "Read ": "Lee ",
  "the threads": "kabas sira",
  "Angles and tiles, digit puzzles, averages, boats in the current, and working backwards.": "Ángulu no mozaiku, kebra-kabesa díjitu, média, ró iha korrente, no hala'o hosi ikus ba oin.",
  "Out on ": "Sai ba ",
  "the open sea": "tasi luan",
  "Factors and primes, surface area, journey graphs, equations, shortest routes and fair averages.": "Fatór no númeru primu, área superfísie, gráfiku viajen, ekuasaun, dalan badak liu hotu no média ne'ebé loos.",
  "All the way to ": "To'o iha ",
  "the summit": "foho-tutun",
  "Numbers below zero, circles, powers, arrangements, sharing work, percentages and chance.": "Númeru iha zero nia okos, sírkulu, poténsia, arranja, fahe serbisu, porsentu no probabilidade.",
  "Rosa, Nino, Tomás and Zélia laying woven mats and shells in a pattern under a palm tree": "Rosa, Nino, Tomás no Zélia tau biti no sipu tuir padraun iha palmeira nia okos",
  "Rosa, Nino, Tomás and Zélia sorting fruit and vegetables into heaps at a market": "Rosa, Nino, Tomás no Zélia fahe ai-fuan no modo ba butuk iha merkadu",
  "Rosa, Nino, Tomás and Zélia weighing baskets of red coffee cherries in the hills, with a pony": "Rosa, Nino, Tomás no Zélia tetu raga kafé mean iha foho, ho kuda ida",
  "Rosa, Nino, Tomás and Zélia beside a weaver at her loom, looking at the stripes of a tais": "Rosa, Nino, Tomás no Zélia iha soru-na'in ida nia sorin, haree tais nia riska",
  "Rosa, Nino, Tomás and Zélia in a fishing canoe over a reef, reading a map": "Rosa, Nino, Tomás no Zélia iha beiro ida iha ahu-ruin nia leten, lee mapa",
  "Rosa, Nino, Tomás and Zélia at sunrise on a mountain top above the clouds": "Rosa, Nino, Tomás no Zélia iha foho-tutun kalohan nia leten, bainhira loro sa'e",
  "That page isn't ready yet": "Pájina ne'e seidauk prontu",
  "Back to all grades": "Fila ba klase hotu",
  "Let's Explore": "Mai Esplora",
  "Remember": "Hanoin Hetan",
  "Practise": "Pratika",
  "Next step ▶": "Pasu tuirmai ▶",
  "Show all": "Hatudu hotu",
  "Step {0} of {1}": "Pasu {0} hosi {1}",
  "All done ✓": "Remata ona ✓",
  "Notes for parents & teachers": "Nota ba inan-aman no mestre sira",
  "Back to all topics": "Fila ba tópiku hotu",
  "Start again": "Hahú fali",
  "Clear your answers for this topic?": "Hamoos ita-nia resposta ba tópiku ne'e?",
  "My Stars · TL Maths Thinkers": "Ha'u-nia Fitun · TL Maths Thinkers",
  "You have collected {0} star so far. Keep going!": "Ita hetan ona fitun {0}. Kontinua ba oin!",
  "You have collected {0} stars so far. Keep going!": "Ita hetan ona fitun {0}. Kontinua ba oin!",
  "Stars": "Fitun",
  "Clear all my progress": "Hamoos ha'u-nia progresu hotu",
  "Clear ALL progress on this device?": "Hamoos progresu HOTU iha aparellu ida-ne'e?",
  "For Parents & Teachers · TL Maths Thinkers": "Ba Inan-Aman no Mestre Sira · TL Maths Thinkers",
  "<b>Choose all</b> that are correct.": "<b>Hili hotu</b> ne'ebé loos.",
  "is less than": "ki'ik liu",
  "is equal to": "hanesan ho",
  "is greater than": "boot liu",
  "Write your working or proof here": "Hakerek ita-nia kálkulu ka prova iha ne'e",
  "Write your argument here first. Then reveal the model answer and tick off what you covered.": "Hakerek uluk ita-nia razaun iha ne'e. Depois loke resposta ezemplu no marka buat ne'ebé ita hakerek ona.",
  "For more than one answer, type them all, e.g. <code>3 or -5</code>.": "Se iha resposta liu ida, hakerek hotu, ezemplu <code>3 ka -5</code>.",
  "Type a pair like <code>(2, -1)</code>.": "Hakerek parella ida hanesan <code>(2, -1)</code>.",
  "Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).": "Hakerek inekuasaun ida hanesan <code>m &lt; 2</code> ka <code>-1 &lt;= x &lt; 3</code> (uza &lt;= ba ≤).",
  "Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.": "Hakerek espresaun ida hanesan <code>3x - 4</code> ka <code>a^2 + 2ab</code>.",
  "Reveal model answer": "Loke resposta ezemplu",
  "Check my answer": "Verifika ha'u-nia resposta",
  "Show me how": "Hatudu mai ha'u oinsá",
  "↻ Try it again": "↻ Koko fali",
  "Finish first!": "Kompleta uluk!",
  "Pick an answer, then press <b>Check</b>.": "Hili resposta ida, depois hanehan <b>Verifika</b>.",
  "Fill in every answer first.": "Prenxe uluk resposta hotu.",
  "Nearly there!": "Besik ona!",
  "<b>Hint:</b> {0}": "<b>Pista:</b> {0}",
  "Read the question again carefully.": "Lee fali pergunta ho kuidadu.",
  "Model answer": "Resposta ezemplu",
  "<b>Check your own answer:</b>": "<b>Verifika ita-nia resposta rasik:</b>",
  "Hide solution": "Subar solusaun",
  "Show solution": "Hatudu solusaun",
  "Let's look at it together": "Mai haree hamutuk",
  "Here's how to do it": "Ne'e mak dalan atu halo",
  "Read the steps, then press <b>Try it again</b> to have another go.": "Lee pasu sira, depois hanehan <b>Koko fali</b> atu halo dala ida tan.",
  "Worked solution": "Solusaun pasu ba pasu",
  "Self-check": "Verifika rasik",
  "Not tried": "Seidauk koko",
  "✓ Self-checked": "✓ Verifika rasik ona",
  "✓ First try!": "✓ Koko dahuluk loos!",
  "Spot the error": "Buka sala",
  "Explain your thinking": "Esplika ita-nia hanoin",
  "Compare methods": "Kompara métodu sira",
  "Read the data": "Lee dadus",
  "Work it out together": "Rezolve hamutuk",
  "Around the world": "Iha mundu tomak",
  "Invent your own": "Kria ita-nian rasik",
  "Does it make sense?": "Halo sentidu ka lae?",
  "Explore": "Esplora",
  "Play with it": "Koko halimar",
  "Both {0}": "Rua hotu {0}",
  "School": "Eskola",
  "Graph": "Gráfiku",
  "Track": "Pista",
  "Progress bar": "Barra progresu",
  // marking and saved progress (js/marking.js, js/units.js, js/store.js, js/engine.js)
  "{0} of {1} questions solved": "Rezolve ona pergunta {0} hosi {1}",
  "{0} on your own": "{0} rezolve mesak",
  "{0} with help": "{0} ho ajuda",
  "{0} solution opened": "{0} loke solusaun",
  "{0} solutions opened": "{0} loke solusaun",
  "{0} left": "{0} seidauk halo",
  "Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.": "Rezolve pergunta atu hetan fitun. Resposta ne'ebé loos iha koko dahuluk mak vale liu, no loke solusaun la fó fitun. ★★★ = 90% ka liu.",
  "This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.": "Ne'e mak serbisu ne'ebé rai iha browser ne'e. Se labarik barak uza aparellu ida de'it, sira-nia serbisu kahur hamutuk iha ne'e. Tan ne'e, favór keta uza fitun sira hanesan relatóriu kona-ba labarik ida nia kapasidade.",
  "Solved": "Rezolve ona",
  "Warm-up": "Hamanas",
  "Practice": "Pratika",
  "Question {0}": "Pergunta {0}",
  "Question {0}, choices": "Pergunta {0}, opsaun sira",
  "answer": "resposta",
  "answer {0} of {1}": "resposta {0} hosi {1}",
  "in {0}": "unidade {0}",
  "whole number": "númeru inteiru",
  "numerator": "numeradór",
  "denominator": "denominadór",
  "Check what you typed": "Verifika buat ne'ebé ita hakerek",
  "That is the same answer as before": "Resposta ne'e hanesan ho resposta uluk",
  "It has not used up your second try. What would you like to do?": "Ida-ne'e la sura hanesan koko daruak. Ita hakarak halo saida?",
  "Try a different answer": "Koko resposta seluk",
  "See the working": "Haree solusaun",
  "Have another go": "Koko dala ida tan",
  "✓ Solved with help": "✓ Rezolve ho ajuda",
  "Solution opened": "Loke ona solusaun",
  "Not solved yet": "Seidauk rezolve",
  "Answer {n}": "Resposta {n}",
  "{box} is not right yet.": "{box} seidauk loos.",
  "{typed} does not have the right value.": "{typed} nia valór la loos.",
  "{box}: {typed} does not have the right value.": "{box}: {typed} nia valór la loos.",
  "Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.": "Ita-nia frasaun nia valór loos ona, maibé seidauk iha <b>forma simples liu</b>. Fahe numeradór no denominadór ho fatór komún ida, depois verifika fali.",
  "{box} has the right value, but it is not in its <b>simplest form</b>.": "{box} nia valór loos ona, maibé seidauk iha <b>forma simples liu</b>.",
  "Your fraction is equal to the answer, but the question asks for it in another form. Read the question again.": "Ita-nia frasaun hanesan ho resposta, maibé pergunta husu forma seluk. Lee fali pergunta.",
  "{box} is equal to the answer, but the question asks for another form.": "{box} hanesan ho resposta loos, maibé pergunta husu forma seluk.",
  "Your expression is equal to the answer, but it still has brackets. Expand and simplify it.": "Ita-nia espresaun hanesan ho resposta, maibé sei iha paréntezi. Hasai paréntezi no simplifika.",
  "{box} is equal to the answer, but it still has brackets.": "{box} hanesan ho resposta loos, maibé sei iha paréntezi.",
  "Check the <b>unit</b>. This answer is in <b>{unit}</b>.": "Verifika <b>unidade</b>. Resposta ne'e uza unidade <b>{unit}</b>.",
  "Check the <b>unit</b> of {box}. It is in <b>{unit}</b>.": "Verifika <b>unidade</b> ba {box}. Nia uza unidade <b>{unit}</b>.",
  "Check the <b>unit</b>. This answer does not use the one you typed.": "Verifika <b>unidade</b>. Resposta ne'e la uza unidade ne'ebé ita hakerek.",
  "Check the <b>unit</b> of {box}. It does not use the one you typed.": "Verifika <b>unidade</b> ba {box}. Nia la uza unidade ne'ebé ita hakerek.",
  "The denominator cannot be <b>0</b>: nothing can be shared into zero equal parts.": "Denominadór la bele <b>0</b>: ita la bele fahe buat ida ba parte zero.",
  "{box}: the denominator cannot be <b>0</b>, because nothing can be shared into zero equal parts.": "{box}: denominadór la bele <b>0</b>, tanba ita la bele fahe buat ida ba parte zero.",
  "I cannot read that answer. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.": "Ha'u la bele lee resposta ne'e. Hakerek númeru de'it, hanesan <b>12</b>, <b>0.5</b> ka <b>3/4</b>.",
  "I cannot read {box}. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.": "Ha'u la bele lee {box}. Hakerek númeru de'it, hanesan <b>12</b>, <b>0.5</b> ka <b>3/4</b>.",
  "I cannot read that answer. Look at the example under the box.": "Ha'u la bele lee resposta ne'e. Haree ezemplu iha kaixa nia okos.",
  "I cannot read {box}. Look at the example under the boxes.": "Ha'u la bele lee {box}. Haree ezemplu iha kaixa sira-nia okos.",
  "Slide sideways to see the rest": "Book ba sorin atu haree restu",
  "How to type numbers": "Oinsá hakerek númeru",
  "Type a whole number with digits only. Leave out any comma, point or space you see inside a big number.": "Hakerek númeru inteiru ho díjitu de'it. Keta hakerek vírgula, pontu ka espasu ne'ebé ita haree iha númeru boot nia laran.",
  "Accepted": "Simu",
  "Not accepted": "La simu",
  "Whole number": "Númeru inteiru",
  "Decimal": "Desimál",
  "Fraction": "Frasaun",
  "In a decimal, a point and a comma both work: <b>0.5</b> and <b>0,5</b> are the same.": "Ba desimál, bele uza pontu ka vírgula: <b>0.5</b> no <b>0,5</b> hanesan de'it.",
  "A fraction must be in its simplest form.": "Frasaun tenke iha forma simples liu.",
  "Check how you typed the number. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.": "Verifika oinsá ita hakerek númeru ne'e. Hakerek <b>20000</b>, la'ós <b>20,000</b>, <b>20.000</b> ka <b>20 000</b>.",
  "Check how you typed {box}. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.": "Verifika oinsá ita hakerek {box}. Hakerek <b>20000</b>, la'ós <b>20,000</b>, <b>20.000</b> ka <b>20 000</b>.",
  "{box} is right.": "{box} loos ona.",
  // the links that stay in view on a page (js/lesson.js)
  "On this page": "Iha pájina ne'e", "Example": "Ezemplu",
  "litres": "litru",
  "degrees": "grau",
  "seconds": "segundu",
  "minutes": "minutu",
  "hours": "oras",
  "dollars": "dolar",
  "centavos": "sentavu",
  "days": "loron",
  "weeks": "semana",
  "months": "fulan",
  "years": "tinan",
};

export const PRAISE = isTet
  ? ['Di\'ak tebes!', 'Loos duni!', 'Hanoin ho matenek!', 'Parabéns!', 'Serbisu di\'ak!', 'Loos! Kontinua nafatin!', 'Ita hetan ona!']
  : ['Well done!', 'Spot on!', 'Excellent thinking!', 'You got it!', 'Brilliant!', 'Correct, great work!', 'Slow and sure. Correct!'];
export const TRY = isTet
  ? ['Seidauk loos…', 'Besik ona! Koko fali.', 'Hmm, verifika fali.', 'Koko di\'ak! Haree pista.']
  : ['Not quite yet…', 'Almost! Have another go.', 'Hmm, check again.', 'Good try! Look at the hint.'];
