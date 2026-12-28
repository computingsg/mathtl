import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { TOPICS, loadTopic, isLoaded } from './content/load.js';
import { fmt } from './format.js';
// The ?v= makes returning visitors load a matching set of files. Change it whenever one of these files changes.
import { renderQuestion } from './engine.js?v=20261229a';
import { getQ, topicScore, scoreLine, resetTopic, resetAll } from './store.js?v=20261229a';
import { sectionNav, clearSectionNav } from './lesson.js?v=20261229a';
import { t as tr, isTet, setLang, artLabel, translateCatalogs, translateTopic, isTranslated } from './i18n.js?v=20261229a';
import * as A from './art.js';
import { mountNumberNote } from './numbers.js?v=20261229a';
import { fitLabels } from './fit.js';
import { mountWide } from './wide.js?v=20261229c';
if (isTet) (await import('./labels.js')).startLabels(); // Tetum words inside the drawings

const main = document.getElementById('main');
fitLabels(main);
mountWide(main, tr);
const SITE = 'TL Maths Thinkers';

// Levels: #/ is the all-levels index; each level has its own home (#/p1 … #/p6). Topic links (#/t/id) work from anywhere.
// Routes keep the p1…p6 keys (and progress is stored by topic id), but every label says Grade / Klase.
const LEVELS = {
  p1: { key: 'p1', label: tr('Grade 1'), home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  p2: { key: 'p2', label: tr('Grade 2'), home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  p3: { key: 'p3', label: tr('Grade 3'), home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  p4: { key: 'p4', label: tr('Grade 4'), home: '#/p4', parts: PARTS, units: UNITS },
  p5: { key: 'p5', label: tr('Grade 5'), home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  p6: { key: 'p6', label: tr('Grade 6'), home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
};
await translateCatalogs(Object.values(LEVELS)); // Tetum titles and blurbs, before anything copies them
const allTopics = Object.values(LEVELS).flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key }))));
let current = LEVELS.p4;

// ---------- the static shell (index.html) ----------
function shell() {
  document.getElementById('brandLogo').innerHTML = artLabel(A.leoFace('happy'));
  document.querySelector('.skip').textContent = tr('Skip to content');
  document.querySelector('.brand').setAttribute('aria-label', tr('TL Maths Thinkers home'));
  document.querySelector('.brand-text small').textContent = tr('Grade 1 to 6');
  const nav = document.querySelector('.topnav');
  nav.querySelector('a[href="#/"]').textContent = tr('Home');
  nav.querySelector('a[href="#/progress"]').textContent = tr('My Stars');
  nav.querySelector('a[href="#/about"]').textContent = tr('For Adults');
  // Language toggle: two buttons, the current language pressed. Choosing the other saves it and reloads.
  const box = document.createElement('span');
  box.className = 'lang-toggle';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', isTet ? 'Lian / Language' : 'Language / Lian');
  box.innerHTML = [['en', 'EN', 'English', 'en'], ['tet', 'TET', 'Tetun', 'tet']].map(([code, short, name, lang]) => {
    const on = (code === 'tet') === isTet;
    return `<button type="button" lang="${lang}" data-lang="${code}" aria-pressed="${on}" aria-label="${name}" title="${name}">${short}</button>`;
  }).join('');
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-lang]');
    if (b && b.getAttribute('aria-pressed') !== 'true') setLang(b.dataset.lang);
  });
  nav.append(box);
  const foot = document.querySelector('.foot');
  foot.innerHTML = `<p>${tr('Free maths-thinking practice for children in Timor-Leste, Grade 1 to Grade 6. The questions and stories are set in Timor-Leste. Pictures are AI-generated; Lenu the sea turtle and all the maths drawings are drawn in code.')}</p>
  <p>${tr('Adapted from {0} by ComputingSG · Progress is saved on this device only.', '<a href="https://computing.sg/mathsg/" rel="noopener">SG Maths Thinkers</a>')}</p>
  <p>${tr('Other countries: {0}', '<a href="https://computing.sg/aseanmath/">Maths Thinkers around ASEAN</a>')}</p>`;
}
shell();

function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : tr('Grade 1 to 6');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="${tr('Choose a grade')}">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.label}</a>`).join('')}<a href="#/">${tr('All grades')}</a></nav>`;
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  const no = ++routeNo;
  clearSectionNav();
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  main.removeAttribute('aria-busy');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !(isLoaded(arg) && isTranslated(arg))) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = `<div class="card loading"><p>${tr('Loading…')}</p></div>`;
      const topic = loadTopic(arg);
      const arrived = await Promise.all([topic, translateTopic(arg, topic)]).then(() => true, () => false);
      if (no !== routeNo) return; // the reader has moved on
      main.removeAttribute('aria-busy');
      if (!arrived) return renderNotLoaded();
    }
    renderTopic(arg);
  }
  else if (page === 'progress') { setLevel(null); renderProgress(); }
  else if (page === 'about') { setLevel(null); renderAbout(); }
  else if (LEVELS[page]) { setLevel(LEVELS[page]); renderHome(); }
  else { setLevel(null); renderIndex(); }
  const here = page === 'progress' || page === 'about' ? '#/' + page : (page === 't' ? null : '#/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === here));
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);
function renderNotLoaded() {
  main.innerHTML = `<div class="card loading" role="alert" style="text-align:center"><p>${tr('This page did not load. Check the internet connection, then try again.')}</p><p><button type="button" class="btn">${tr('Try again')}</button></p></div>`;
  main.querySelector('button').addEventListener('click', () => location.reload());
}

const FEAT = { Life: '☀', Story: '❖', Method: '✚', Explore: '◎', Challenge: '★' };
const FEAT_LABEL = { Life: tr('Maths in Life'), Story: tr('Maths Story'), Method: tr('Method'), Explore: tr('Investigation'), Challenge: tr('Challenge') };
const unitKicker = u => u.kicker || tr('Unit {0}', u.id);
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}" style="${t.feature ? `background:${t.unit.color}22;color:${t.unit.color}` : ''}">${t.feature ? (FEAT[t.n] || '★') : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>${tr('Coming soon')}</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}</span><span class="stars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</span></a></li>`;
}

// A feature page shows its kind in the kicker, so the heading drops a repeated "Maths Story:" prefix (English or Tetum).
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation|Istória matemátika|Matemátika iha moris): /, '').replace(/^./, c => c.toUpperCase());
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : tr('Topic {0}', t.n) + ': ') + bareTitle(t.title);
const btnAdults = (style = '') => `<a class="btn alt" href="#/about"${style ? ` style="${style}"` : ''}>${tr('For parents & teachers')}</a>`;

// A collage picture. Every unit has one (img/units/p1-3.webp = Grade 1, Unit 3); the grades and the front page have their own.
const unitPic = (L, u) => `img/units/${L}-${u.id}.webp`;
const starsOf = topics => topics.reduce((s, t) => s + topicScore(TOPICS[t.id]).stars, 0);

// Front page: one wide picture, then the six grades as bands of one cloth.
function renderIndex() {
  document.title = tr('TL Maths Thinkers · Grade 1 to Grade 6');
  const topicsOf = L => allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
  const opts = L => L.units.map(u => `<optgroup label="${unitKicker(u)}: ${u.title}">${topicsOf(L).filter(t => t.unit === u).map(t => `<option value="${t.id}">${topicLabel(t)}</option>`).join('')}</optgroup>`).join('');
  main.innerHTML = `
  <section class="front">
    <img class="front-pic" src="img/home.webp" width="1600" height="900" alt="${tr('Children and a sea turtle on the shore of Timor-Leste, with fishing canoes, a tall sacred house and coffee hills, made of cut paper')}">
    <div class="front-card">
      <h1>${tr('Think it through, ')}<span>${tr('one thread at a time.')}</span></h1>
      <p>${tr('Maths-thinking pages for <b>Grade 1</b> to <b>Grade 6</b>, woven from life in Timor-Leste: the reef, the coffee hills, the market and the loom. Start anywhere you like.')}</p>
      <form class="picker" id="picker" aria-label="${tr('Pick a page')}">
        <label>${tr('Grade')} <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
        <label>${tr('Topic')} <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
        <button class="btn coral" type="submit">${tr('Start here →')}</button>
      </form>
    </div>
  </section>
  <div class="cloth-head"><h2>${tr('Choose your cloth')}</h2><p>${tr('Each grade is a band of the same cloth. Open one, or pick a page above.')}</p></div>
  <div class="cloth">${Object.values(LEVELS).map(L => {
    const ts = topicsOf(L), H = HEROES[L.key];
    return `<a class="band band-${L.key}" href="${L.home}">
      <span class="band-no" aria-hidden="true">${L.key[1]}</span>
      <span class="band-txt"><b>${L.label}</b><em>${tr(H.h[0])}${tr(H.h[1])}</em><span>${tr(H.p)}</span>
        <small>${tr('{0} pages', ts.length)} · ${starsOf(ts)}/${ts.length * 3} ★</small></span>
      <img src="${H.img.src}" width="1200" height="675" alt="" loading="lazy">
      <span class="band-go">${tr('Open {0} →', L.label)}</span></a>`;
  }).join('')}</div>
  <p class="front-adults">${btnAdults()}</p>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// Grade pages. Lenu (SVG) is laid over the picture.
const HEROES = {
  p1: { h: ['Slow and sure ', 'with Lenu'], p: 'Tens and ones, long and short, shapes, patterns and queues. Lenu the sea turtle takes it one small step at a time.',
    img: { src: 'img/p1.webp', alt: 'Rosa, Nino, Tomás and Zélia laying woven mats and shells in a pattern under a palm tree' } },
  p2: { h: ['Count on ', 'the market'], p: 'Odd and even, times and shares, brackets, cube puzzles, rows of trees and the first bar models.',
    img: { src: 'img/p2.webp', alt: 'Rosa, Nino, Tomás and Zélia sorting fruit and vegetables into heaps at a market' } },
  p3: { h: ['Up into ', 'the coffee hills'], p: 'Decimals and fractions, clever sums, areas, calendars, meeting on the road and repeating patterns.',
    img: { src: 'img/p3.webp', alt: 'Rosa, Nino, Tomás and Zélia weighing baskets of red coffee cherries in the hills, with a pony' } },
  p4: { h: ['Read ', 'the threads'], p: 'Angles and tiles, digit puzzles, averages, boats in the current, and working backwards.',
    img: { src: 'img/p4.webp', alt: 'Rosa, Nino, Tomás and Zélia beside a weaver at her loom, looking at the stripes of a tais' } },
  p5: { h: ['Out on ', 'the open sea'], p: 'Factors and primes, surface area, journey graphs, equations, shortest routes and fair averages.',
    img: { src: 'img/p5.webp', alt: 'Rosa, Nino, Tomás and Zélia in a fishing canoe over a reef, reading a map' } },
  p6: { h: ['All the way to ', 'the summit'], p: 'Numbers below zero, circles, powers, arrangements, sharing work, percentages and chance.',
    img: { src: 'img/p6.webp', alt: 'Rosa, Nino, Tomás and Zélia at sunrise on a mountain top above the clouds' } },
};
function renderHome() {
  const L = current, H = HEROES[L.key];
  document.title = `${SITE} · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id] && !t.feature);
  main.innerHTML = `${levelSwitch()}
  <section class="grade-hero">
    <div class="grade-pic"><img src="${H.img.src}" width="1200" height="675" alt="${tr(H.img.alt)}"><div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Lenu the sea turtle'))}</div></div>
    <div class="grade-txt"><small>${L.label}</small>
      <h1>${tr(H.h[0])}<span>${tr(H.h[1])}</span></h1>
      <p>${tr(H.p)} ${tr('Check your answers straight away, get hints, and see worked solutions.')}</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">${tr('Start with Topic {0} →', first.n)}</a>` : ''}</div>
  </section>
  ${L.parts.map(p => `
    <div class="part-head" style="--c:${p.color}"><span class="tag">${p.tag || tr('Part {0}', p.id)}</span><div><h2>${p.title}</h2><p>${p.blurb}</p></div></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit" style="--c:${u.color}">
        <img class="unit-pic" src="${unitPic(L.key, u)}" width="800" height="450" alt="" loading="lazy">
        <div class="unit-top"><small>${unitKicker(u)}</small><h3>${u.title}</h3></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
      </section>`).join('')}</div>`).join('')}`;
}

const WHO = {
  leo: m => artLabel(A.leoFace(m || 'teach')),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = allTopics.find(x => x.id === id);
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>${tr("That page isn't ready yet")}</h2><p><a href="#/">${tr('Back to all grades')}</a></p></div>`; return; }
  document.title = `${meta.title} · ${SITE}`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || tr('Challenge')) : tr('Topic {0}', meta.n);

  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › ${unitKicker(u)}: ${u.title}</div>
  <section class="topic-hero" style="--c:${u.color}">
    <img class="topic-cover" src="${t.img ? t.img.src : unitPic(meta.level, u)}" width="1200" height="675" alt="${t.img ? t.img.alt : ''}">
    <div class="topic-card">
      <div class="kicker">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
    ${t.art ? `<div class="art topic-art">${t.art()}</div>` : ''}
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico i1">1</div><h2>${t.explore.title || tr("Let's Explore")}</h2></div>
    <div class="card"><div class="story">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">${tr('Next step ▶')}</button><button class="btn alt small" id="allSteps">${tr('Show all')}</button><span class="step-count" id="stepCount"></span></div></div>
      <div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art ? t.explore.art() : ''}</div>
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico i2">2</div><h2>${tr('Remember')}</h2></div>
    <div class="keys">${t.keys.map((k, j) => `<div class="key k${j % 4}"><h4>${k.title}</h4><p>${fmt(k.text)}</p></div>`).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico i3">3</div><h2>${tr('Practise')}</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>${tr('Notes for parents & teachers')}</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : tr('Topic {0}', prev.n)}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : tr('Topic {0}: {1}', next.n, next.title)} →</a>` : `<a class="btn" href="${LEVELS[meta.level].home}">${tr('Back to all topics')}</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${s.art()}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = tr('Step {0} of {1}', shown, steps.length);
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = tr('All done ✓'); main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${tr('{0} of {1} questions solved', sc.done, sc.total)}</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${tr('Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.')}</small></div>
      <button class="btn alt small" id="resetT">${tr('Start again')}</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm(tr('Clear your answers for this topic?'))) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  mountNumberNote(main, tr);
  update();
  // the links that stay in view: the last one goes to the question the child is on
  const stillOpen = el => !['first', 'later', 'proof'].includes(getQ(t.id, el.id.slice(2))?.status);
  sectionNav(main, [
    { label: tr('Example'), el: main.querySelector('#explore') },
    { label: tr('Remember'), el: main.querySelector('#keys') },
    { el: main.querySelector('#practice') },
  ], stillOpen);
}

// AI illustration: { src, alt, w, h }
const pic = p => `<img src="${p.src}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 676}" loading="lazy" decoding="async">`;

function renderProgress() {
  document.title = tr('My Stars · TL Maths Thinkers');
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : tr('Topic {0}: {1}', t.n, t.title)}</a></td><td>${sc.done}/${sc.total}${sc.done ? `<br><small>${tr('{0} on your own', sc.independent)}</small>` : ''}</td><td style="color:var(--star);font-size:22px;white-space:nowrap" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  const big = `<b style="font-size:26px;color:var(--teal)">${total}</b>`;
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Lenu the sea turtle'))}</div>
    <div><h1 style="margin:0">${tr('My Stars')}</h1><p style="margin:0">${tr(total === 1 ? 'You have collected {0} star so far. Keep going!' : 'You have collected {0} stars so far. Keep going!', big)}</p><p style="margin:6px 0 0"><small>${tr('This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.')}</small></p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">${tr('Topic')}</th><th>${tr('Solved')}</th><th>${tr('Stars')}</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">${tr('Clear all my progress')}</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm(tr('Clear ALL progress on this device?'))) { resetAll(); renderProgress(); } };
}

// ---------- For parents & teachers (English and Tetum) ----------
const LAW = 'https://www.mj.gov.tl/jornal/?q=node/6512';
const MAP = 'https://github.com/computingsg/mathtl/blob/main/docs/CURRICULUM.md';
const WORDS = 'https://github.com/computingsg/mathtl/blob/main/docs/TETUM-MATHS-WORDS.md';
const ORIGINAL = 'https://computing.sg/mathsg/';
const LICENCE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const ISSUES = 'https://github.com/computingsg/mathtl/issues';
const ABOUT_EN = `
  <h1>For parents &amp; teachers</h1>
  <p><b>TL Maths Thinkers</b> is free, interactive maths-thinking practice for children in <b>Grade 1</b> to <b>Grade 6</b> in Timor-Leste. It opens in English, and every page has a <b>Tetum</b> version: press <b>TET</b> at the top. The stories come from everyday life here: change on a microlet, coffee in the hills of Ermera, the ferry to Atauro, the stripes of a tais, the school garden. Children meet Lenu, a young sea turtle, and four friends: Rosa (Lospalos), Nino (Atauro), Tomás (Ermera) and Zélia (Dili).</p>
  <h3>How a page works</h3>
  <ul>
    <li><b>Let's Explore</b>: a worked story, shown one step at a time, so children can think before the next step.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practise</b>: questions marked Warm-up, Practice or Challenge. A wrong first try gives a <i>hint</i>; a second, different wrong try shows the <i>worked solution</i>, and the child can try again. "Show me how" is there at any time.</li>
    <li><b>Stars</b>: earned for solved questions (★★★ for 90% or more, with first tries counting most). Opening a solution earns no star, and a question solved after a hint or a solution is counted separately as "with help". Stars are encouragement, not an assessment: to check understanding, ask the child to explain an answer or to solve a similar question with new numbers. Progress is kept only in this browser, so nothing is sent anywhere, and children who share a device share one record.</li>
  </ul>
  <h3>The curriculum</h3>
  <p>The national basic curriculum for the first two cycles (<a href="${LAW}" rel="noopener">Decree-Law 4/2015</a>) asks for logical reasoning, problem-solving and abstract thinking in Grades 1 to 4, and for pupils who can question, form hypotheses and solve harder problems by the end of Grade 6. These pages are written for that aim. We have <b>not</b> been able to check them against the ministry's year-by-year maths programme, so the grade of a page is our judgement: use an easier or harder grade if it fits your pupils better. Many pages are extra challenges. The <a href="${MAP}" rel="noopener">page list by strand</a> shows what each unit practises.</p>
  <h3>Tetum and Portuguese</h3>
  <p>Schools move from Tetum to Portuguese over the years, and maths words in Tetum are not fully settled. We use Portuguese-based words in Tetum spelling (<i>frasaun, perímetru, triángulu</i>), so that they also help in Portuguese lessons. The Tetum was translated by AI and <b>still needs checking by Timorese teachers</b>. The words we chose are in <a href="${WORDS}" rel="noopener">this list</a>; please tell us what you would change.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes take whole numbers, decimals (<code>2.5</code> or <code>2,5</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>). Whole numbers are typed with digits only: <code>20000</code>, not <code>20,000</code>, <code>20.000</code> or <code>20 000</code>. Fractions must be in their simplest form. The unit can be left out. If a child types one, in English or Tetum, it must be the unit the question asks for: <code>80 kg</code> is not accepted for a length in centimetres, and <code>50 centavos</code> is not accepted in a box marked <code>$</code>.</p>
  <h3>Credits and licence</h3>
  <p>Adapted from <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> by ComputingSG, by way of its Malaysian edition, and rewritten for Timor-Leste. The order of topics follows the contents list of a maths-thinking workbook; no text or pictures from it are used. The collage pictures are <b>AI-generated</b>. The maths drawings are coded by hand to match each question. The woven patterns are invented for this site and are not copies of any community's tais. Content is shared under <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; the code is MIT.</p>
  <p class="note">Found a mistake, or a better Tetum word? Tell us on the <a href="${ISSUES}" rel="noopener">GitHub project page</a>.</p>`;
const ABOUT_TET = `
  <h1>Ba inan-aman no mestre sira</h1>
  <p><b>TL Maths Thinkers</b> mak pratika hanoin matemátika, gratuita no interativa, ba labarik sira iha <b>Klase 1</b> to'o <b>Klase 6</b> iha Timor-Leste. Pájina hotu iha versaun <b>Tetun</b> no versaun Inglés: hanehan <b>TET</b> ka <b>EN</b> iha leten. Istória sira mai hosi moris loron-loron iha ne'e: osan-troku iha mikrolete, kafé iha foho Ermera, ró ba Atauro, riska tais nian, eskola nia to'os. Labarik sira hasoru Lenu, lenuk-oan tasi nian, no kolega na'in haat: Rosa (Lospalos), Nino (Atauro), Tomás (Ermera) no Zélia (Dili).</p>
  <h3>Pájina ida la'o oinsá</h3>
  <ul>
    <li><b>Mai Esplora</b>: istória ida ho solusaun, hatudu pasu ida-ida, atu labarik hanoin molok haree pasu tuirmai.</li>
    <li><b>Hanoin Hetan</b>: ideia importante sira iha fraze badak balu.</li>
    <li><b>Pratika</b>: pergunta ho marka Hamanas, Pratika ka Dezafiu. Se koko dahuluk sala, mosu <i>pista</i>; se koko daruak ho resposta seluk mós sala, mosu <i>solusaun pasu ba pasu</i>, no labarik bele koko fali. Bele mós hanehan "Hatudu mai ha'u oinsá" bainhira de'it.</li>
    <li><b>Fitun</b>: labarik hetan fitun bainhira rezolve pergunta (★★★ ba 90% ka liu; resposta ne'ebé loos iha koko dahuluk mak vale liu). Loke solusaun la fó fitun, no pergunta ne'ebé rezolve depois de haree pista ka solusaun sura ketak hanesan "ho ajuda". Fitun mak atu fó korajen, la'ós avaliasaun: atu hatene se labarik komprende, husu nia atu esplika resposta ida ka rezolve pergunta hanesan ho númeru foun. Progresu rai de'it iha browser ne'e; la haruka buat ida ba fatin seluk. Labarik sira ne'ebé uza aparellu ida de'it iha rejistu ida de'it.</li>
  </ul>
  <h3>Kurríkulu</h3>
  <p>Kurríkulu nasionál ba siklu dahuluk no daruak (<a href="${LAW}" rel="noopener">Dekretu-Lei 4/2015</a>) husu atu alunu sira iha Klase 1 to'o 4 dezenvolve hanoin lójiku, rezolve problema no hanoin abstratu, no atu iha Klase 6 nia rohan sira bele husu pergunta, halo ipóteze no rezolve problema susar liu. Pájina sira-ne'e hakerek ba objetivu ne'e. Ami <b>seidauk</b> bele kompara ho ministériu nia programa matemátika tinan ba tinan, nune'e klase ba pájina ida-idak mak ami-nia hanoin de'it: uza klase ne'ebé fasil liu ka susar liu se di'ak liu ba ita-nia alunu. Pájina barak mak dezafiu tan. <a href="${MAP}" rel="noopener">Lista pájina sira</a> hatudu unidade ida-idak pratika saida.</p>
  <h3>Tetun no Portugés</h3>
  <p>Eskola la'o hosi Tetun ba Portugés neineik-neineik, no liafuan matemátika iha Tetun seidauk metin hotu. Ami uza liafuan hosi Portugés ho ortografia Tetun (<i>frasaun, perímetru, triángulu</i>), atu ajuda mós iha aula Portugés. IA mak tradús testu Tetun ne'e, no <b>mestre timoroan sira presiza verifika</b>. Liafuan ne'ebé ami hili iha <a href="${WORDS}" rel="noopener">lista ne'e</a>; favór hato'o mai ami saida mak ita hakarak troka.</p>
  <h3>Hakerek resposta</h3>
  <p>Kaixa resposta simu númeru inteiru, desimál (<code>2.5</code> ka <code>2,5</code>), frasaun (<code>7/4</code>), númeru mistu (<code>1 3/4</code>) no númeru negativu (<code>-5</code>). Númeru inteiru hakerek ho díjitu de'it: <code>20000</code>, la'ós <code>20,000</code>, <code>20.000</code> ka <code>20 000</code>. Frasaun tenke iha forma simples liu. Bele la hakerek unidade. Se labarik hakerek unidade, iha Tetun ka Inglés, tenke hanesan ho unidade ne'ebé pergunta husu: <code>80 kg</code> la simu ba naruk iha sentímetru, no <code>sentavu 50</code> la simu iha kaixa ho marka <code>$</code>.</p>
  <h3>Kréditu no lisensa</h3>
  <p>Adapta hosi <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a>, ComputingSG nian, liuhosi edisaun Malázia, no hakerek fali ba Timor-Leste. Orden tópiku sira tuir índise livru hanoin matemátika ida; la uza testu ka dezeñu hosi livru ne'e. Dezeñu kolajen sira <b>halo ho IA</b>. Dezeñu matemátika halo ho kódigu atu hanesan loos ho pergunta ida-idak. Padraun soru sira kria foun ba site ne'e; la'ós kópia hosi komunidade ida nia tais. Konteúdu fahe ho lisensa <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; kódigu MIT.</p>
  <p class="note">Hetan sala ida, ka iha liafuan Tetun di'ak liu? Hato'o mai ami iha <a href="${ISSUES}" rel="noopener">pájina GitHub</a>.</p>`;

function renderAbout() {
  document.title = tr('For Parents & Teachers · TL Maths Thinkers');
  main.innerHTML = `<div class="card about" lang="${isTet ? 'tet' : 'en-TL'}">${isTet ? ABOUT_TET : ABOUT_EN}</div>`;
}

route();
