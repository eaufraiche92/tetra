/* Pages and routing */
const MODES = [
  { id: 'quiz', t: 'Quick quiz', d: '12 questions, 30 seconds each, 3 lives', ids: c => { const a = shuf(Pool.mcq(c)), b = shuf(Pool.deck(c)); const k = b.length ? Math.min(5, b.length) : 0; return shuf([...a.slice(0, 12 - k), ...b.slice(0, Math.max(k, 12 - a.length))]).slice(0, 12); }, o: { lives: 3, clock: 30 } },
  { id: 'match', t: 'Match up', d: 'Find the pairs', ids: c => shuf(Pool.match(c)).slice(0, 4) },
  { id: 'rank', t: 'Rank and sort', d: 'Put things in order, drop them in the right box', ids: c => shuf(Pool.rank(c)).slice(0, 5) },
  { id: 'mech', t: 'Mechanism lab', d: 'Draw the curly arrows, order the steps', ids: c => shuf(Pool.mech(c)) },
  { id: 'mo', t: 'Fill the orbitals', d: 'Place the electrons, find HOMO and LUMO', ids: c => shuf(Pool.mo(c)) },
  { id: 'build', t: 'Name builder', d: 'Assemble the IUPAC name piece by piece', ids: c => { const p = Pool.build(c); return [1, 2, 3].flatMap(l => shuf(p.filter(x => BUILD[x.split(':')[2]].l === l)).slice(0, l === 2 ? 4 : 2)); } },
  { id: 'calc', t: 'Number crunch', d: 'New numbers every time', ids: c => { const p = Pool.calc(c); return shuf([...p, ...p, ...p]).slice(0, Math.min(5, p.length * 2)); } },
  { id: 'draw', t: 'Draw from memory', d: 'Sketch it, then compare', ids: c => shuf(Pool.draw(c)).slice(0, 5) }
];
const poolOf = { quiz: 'mcq', match: 'match', rank: 'rank', mech: 'mech', mo: 'mo', build: 'build', calc: 'calc', draw: 'draw' };
const modesOf = c => MODES.filter(m => Pool[poolOf[m.id]](c).length);
const stars = c => modesOf(c).reduce((a, m) => a + (Store.s.best[c.id]?.[m.id] || 0), 0), maxStars = c => modesOf(c).length * 3;
const bond = c => { const p = stars(c) / maxStars(c); return p >= .8 ? 3 : p >= .4 ? 2 : p > 0 ? 1 : 0; };
const starRow = n => `<span class="stars" aria-label="${n} of 3 stars">${[0, 1, 2].map(i => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.8l2.5 5.3 5.8.7-4.3 4 1.2 5.7L10 14.6l-5.2 2.9L6 11.8 1.7 7.8l5.8-.7z" class="${i < n ? 'on' : ''}"/></svg>`).join('')}</span>`;
const main = $('#main'); const EPOCH = dnum('2026-12-17');

/* questions that moved to another chapter keep their place in Mistakes, unknown ones are dropped */
const MOVED = { 'names:mcq:5': 'substitution:mcq:15', 'names:mcq:6': 'isomers:mcq:12', 'names:mcq:7': 'carbonyls:mcq:16', 'names:order:0': 'energy:order:4', 'names:match:lg': 'energy:match:lg', 'nomenclature:mcq:11': 'isomers:mcq:13', 'nomenclature:build:20': 'isomers:build:20', 'nomenclature:build:21': 'isomers:build:21' };
(() => {
  const all = new Set(CH.flatMap(c => Object.values(Pool).flatMap(f => f(c)))), m = Store.s.miss, out = {}, old = !Store.s.v;
  Object.keys(m).forEach(k => { const n = old ? MOVED[k] || k.replace(/^names:deck:lg-/, 'energy:deck:lg-') : k; if (all.has(n)) out[n] = 1; });
  if (old || Object.keys(out).length !== Object.keys(m).length) { Store.s.miss = out; Store.s.v = 2; Store.save(); }
})();

/* ---------- daily quiz: same questions for everyone on a given date ---------- */
function dailyIds(date) {
  const r = rng('curly' + date), take = p => p[Math.floor(r() * p.length)], any = f => { const cs = CH.filter(c => f(c).length); const c = cs[Math.floor(r() * cs.length)]; return take(f(c)); };
  const one = CH.map(c => take(Pool.mcq(c)));
  const deck = shuf(CH.filter(c => c.decks.length), r).slice(0, 2).map(c => take(Pool.deck(c)));
  const list = [...shuf([...one, ...deck], r)];
  const extra = [any(Pool.match), any(c => c.order.map((_, i) => `${c.id}:order:${i}`)), any(c => c.sort.map((_, i) => `${c.id}:sort:${i}`)), any(c => (c.arrow || []).map(k => `${c.id}:arrow:${k}`)), any(Pool.build), any(Pool.calc), any(Pool.draw)];
  extra.forEach((x, i) => list.splice(2 + i * 3, 0, x));
  return list;
}

/* ---------- shell ---------- */
function shell(page) {
  const m = Object.keys(Store.s.miss).length, n = Store.streak(), st = state(), cur = x => page === x ? 'aria-current="page"' : '';
  $('#top').innerHTML = `<div class="wrap"><a class="logo" href="#/">${BRAND.logo}${BRAND.name}</a><nav aria-label="Main"><a href="#/" ${cur('home')}>Play</a><a href="#/course" ${cur('course')}>Course</a><a href="#/daily" ${cur('daily')}>Daily</a><a href="#/mistakes" ${cur('mistakes')}>Mistakes${m ? ` <span class="count">${m}</span>` : ''}</a><a href="#/exam" ${cur('exam')}>Exam</a></nav><div class="side"><a class="pill ${st}" href="#/daily"><b>${n}</b><span>day streak<small>${st === 'done' ? 'done for today' : st === 'risk' ? left() + ' left' : n ? 'play today' : 'start today'}</small></span></a><button id="snd" class="txt" aria-pressed="${Store.s.sound}">Sound ${Store.s.sound ? 'on' : 'off'}</button></div></div>`;
  $('#snd').onclick = () => { Store.s.sound = !Store.s.sound; Store.save(); shell(page); beep(true); };
  $('#foot').innerHTML = `<div class="wrap"><p>Made by students, for students. Not an official EPFL site. Your progress stays in this browser.</p></div>`;
  $('#foot').hidden = $('#top').hidden = page === 'game';
}
/* ---------- the streak band, on the home page and around the daily quiz ---------- */
const toMidnight = () => { const x = new Date(); return new Date(x.getFullYear(), x.getMonth(), x.getDate() + 1) - x; };
const left = () => { const m = toMidnight(), h = Math.floor(m / 36e5); return h ? `${h} h ${String(Math.floor(m / 6e4) % 60).padStart(2, '0')}` : `${Math.max(1, Math.floor(m / 6e4))} min`; };
const state = () => Store.today() ? 'done' : Store.streak() && toMidnight() < 6 * 36e5 ? 'risk' : 'wait';
const GOALS = [[3, 'Trimer'], [7, 'Heptamer'], [14, 'Oligomer'], [30, 'Polymer'], [60, 'Entangled polymer'], [100, 'Ultra-high polymer']];
const days = n => `${n} day${n === 1 ? '' : 's'}`;
function week() {
  const t = dnum(dstr()), from = t - (new Date(t * DAY).getUTCDay() + 6) % 7;
  return `<ol class="week" aria-label="This week">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => { const k = dfrom(from + i), on = Store.s.days[k], fz = Store.s.frozen.includes(k), w = from + i === t ? ' today' : ''; return `<li class="${on ? 'on' : fz ? 'fz' : from + i < t ? 'off' : ''}${w}"><i aria-hidden="true">${on ? '<svg viewBox="0 0 20 20"><path d="M4.5 10.5l3.8 3.8 7.4-8"/></svg>' : ''}</i>${d}<span class="vh">${on ? ', done' : fz ? ', saved by TEMPO' : from + i < t ? ', missed' : ''}</span></li>`; }).join('')}</ol>`;
}
const stage = grow => `<div class="stage${grow ? ' growing' : ''}">${chainSVG({ n: Store.streak(), days: Store.lastDays(40), done: !!Store.today(), w: Math.min(1040, Math.max(300, main.clientWidth - 40)), grow })}</div>`;
function band({ h = 'h1', grow, action = '', title, line } = {}) {
  const n = Store.streak(), best = Store.s.longest, g = GOALS.find(x => x[0] > n), st = state();
  const say = line || (st === 'done' ? 'Today’s unit is on the chain. Come back tomorrow.' : st === 'risk' ? `Only ${left()} left to keep your chain alive.` : n ? `Today’s monomer is waiting. ${left()} left.` : best ? `Your last chain stopped at ${days(best)} at best. Start a new one today.` : 'Finish the daily quiz and one monomer joins your chain. Every day, one more.');
  return `<section class="band ${st}"><div class="wrap"><div class="count-n"><${h}>${n ? `<span class="big-n">${n}</span><span class="dlab">day streak<small>${unitName(n)}</small></span>` : '<span class="none">Start your streak</span>'}</${h}><div>${week()}${g ? `<div class="goal"><span style="--p:${Math.round(n / g[0] * 100)}%"></span><p>Next goal: ${g[0]} days, ${g[1].toLowerCase()}</p></div>` : '<p class="goal">Every goal reached</p>'}</div></div>${stage(grow)}<div class="act"><div>${title ? `<h2>${title}</h2>` : ''}<p>${say}</p>${Store.s.saved ? `<p>TEMPO paused your chain for ${days(Store.s.saved)} you missed. Your streak is safe.</p>` : ''}</div>${action}</div></div></section>`;
}
/* home page: the streak on one line, then the progress in every chapter */
function slim(action) {
  const n = Store.streak(), st = state();
  return `<section class="band slim ${st}"><div class="wrap"><p class="sl">${n ? `<b>${n}</b>` : ''}<span>${n ? 'day streak' : 'Start your streak'}<small>${Store.s.saved ? 'TEMPO saved the day you missed' : st === 'done' ? 'Done for today' : n ? `${left()} left today` : 'One quiz a day, 15 minutes'}</small></span></p>${week()}${action}</div></section>`;
}
const starsWon = () => CH.reduce((a, c) => a + stars(c), 0), starsAll = () => CH.reduce((a, c) => a + maxStars(c), 0);
const pc = (a, b) => a && a < b ? Math.min(99, Math.max(1, Math.round(a / b * 100))) : a ? 100 : 0, percent = () => pc(starsWon(), starsAll());
function progress() {
  const got = starsWon(), all = starsAll();
  return `<section class="wrap prog"><h2>Your progress</h2><div class="total"><div class="meter" role="img" aria-label="${pc(got, all)} percent of the course"><i style="width:${got / all * 100}%"></i></div><b>${pc(got, all)} %</b></div><p class="sub">${got} of ${all} stars, ${CH.filter(complete).length} of ${CH.length} chapters complete. Each block is one game.</p><ol>${CH.map(c => `<li class="${complete(c) ? 'full' : ''}"><a href="#/c/${c.id}"><span class="pn1">${c.t}</span><span class="segs" aria-hidden="true">${modesOf(c).map(m => `<i title="${m.t}: ${best(c, m)} of 3 stars"><u class="${best(c, m) >= 3 ? 'won' : ''}" style="width:${best(c, m) / 3 * 100}%"></u></i>`).join('')}</span><b>${pc(stars(c), maxStars(c))} %</b></a></li>`).join('')}</ol></section>`;
}
const goals = () => `<ul class="goals">${GOALS.map(([d, t]) => `<li class="${Store.s.longest >= d ? 'got' : ''}"><svg viewBox="0 0 64 72" aria-hidden="true"><path d="M32 3l28 16.5v33L32 69 4 52.500V19.500z"/><text x="32" y="44" text-anchor="middle">${d}</text></svg><span>${t}</span></li>`).join('')}</ul>`;

function home() {
  const t = Store.today(), p = Store.s.prog, mid = p && p.date === dstr() && p.res.length;
  main.innerHTML = slim(`<a class="btn" href="#/daily">${t ? 'See today’s result' : mid ? 'Finish today’s quiz' : 'Play today’s quiz'}</a>`) + `
  <section class="wrap path"><div class="ph"><h1>Choose a chapter</h1><button class="txt" id="seep">Your progress: ${percent()} %</button></div><p class="sub">One badge per game. Get three stars and it turns green.</p><ol>${CH.map((c, i) => { const b = bond(c); return `<li class="b${b} ${complete(c) ? 'full ' : ''}${i % 2 ? 'r' : 'l'}"><a href="#/c/${c.id}"><span class="node">${fig(c.fig, .8, '')}${ring(c)}${complete(c) ? seal : ''}</span><span class="tx"><strong>${c.t}</strong><span>${c.sub}</span>${badges(c)}</span></a>${i < CH.length - 1 ? '<svg class="link" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + (b === 0 ? [0] : b === 1 ? [0] : b === 2 ? [-5, 5] : [-9, 0, 9]).map(d => `<line x1="${0 + d}" y1="0" x2="${100 + d}" y2="100" vector-effect="non-scaling-stroke"/>`).join('') + '</svg>' : ''}</li>`; }).join('')}</ol></section>` + progress();
  $('#seep').onclick = () => $('.prog').scrollIntoView({ behavior: still() ? 'auto' : 'smooth' });
}

function chapter(id) {
  const c = chap(id); if (!c) return home(); let k = 0;
  main.innerHTML = `<div class="wrap chap"><a class="back" href="#/">All chapters</a><header><div><h1>${c.t}</h1><p class="lead">${c.sub}. Slides ${c.course}.</p></div><div class="badge">${fig(c.fig, 1.1, '')}</div></header><div class="two"><section><h2>Learn it</h2><p class="sub">The key cards. For the whole story, <a href="#/course/${c.id}">read the lesson</a>.</p><div class="sheet" aria-live="polite"></div><div class="flip"><button class="txt" data-d="-1">Previous</button><span></span><button class="txt" data-d="1">Next</button></div></section><section><h2>Play it</h2><ul class="games">${modesOf(c).map(m => `<li><a href="#/c/${c.id}/${m.id}">${icon(m.id, best(c, m))}<span class="g"><strong>${m.t}</strong><small>${m.d}</small></span>${starRow(Store.s.best[c.id]?.[m.id] || 0)}</a></li>`).join('')}</ul></section></div></div>`;
  const sheet = $('.sheet'), paint = () => { const x = c.cards[k]; sheet.innerHTML = `<h3>${fmt(x.t)}</h3><p>${fmt(x.b)}</p>${x.f ? `<div class="figs">${x.r ? ranked(x.f, 1, x.r) : x.f.map(f => named(f, 1.05)).join('')}</div>` : ''}`; $('.flip span').textContent = `${k + 1} of ${c.cards.length}`; }; paint();
  $('.flip').onclick = e => { const d = +e.target.dataset.d; if (d) { k = (k + d + c.cards.length) % c.cards.length; paint(); } };
}

function game(id, mode) {
  const c = chap(id), m = MODES.find(x => x.id === mode); if (!c || !m) return home();
  const ids = m.ids(c);
  play(main, { title: `${c.t}, ${m.t}`, ids, seed: String(Math.random()), ...(m.o || {}), back: `#/c/${id}`, onEnd: ({ res, best, dead }) => {
    const ok = res.filter(Boolean).length, p = ok / ids.length, st = dead ? 0 : p >= .9 ? 3 : p >= .7 ? 2 : p >= .4 ? 1 : 0, was = complete(c), fresh = Store.star(id, mode, st), done = complete(c) && !was;
    shell(''); const next = modesOf(c)[(modesOf(c).indexOf(m) + 1) % modesOf(c).length];
    main.innerHTML = `<section class="wrap end">${done ? seal : ''}<h1>${done ? 'Chapter complete' : dead ? 'Out of lives' : p === 1 ? 'Perfect run' : p >= .7 ? 'Well done' : 'Keep going'}</h1><div class="bigstars">${starRow(st)}</div><p class="lead">${ok} of ${ids.length} right${best >= 3 ? `, best series ${best}` : ''}.${done ? ` Every badge of ${c.t} is green.` : fresh && st === 3 ? ' Badge won.' : fresh ? ' New best.' : ''}</p>${ok < res.length ? '<p>The ones you missed are saved in Mistakes.</p>' : ''}<div class="row"><button class="btn" id="again">Play again</button><a class="btn ghost" href="#/c/${id}/${next.id}">Next: ${next.t}</a><a class="txt" href="#/c/${id}">Back to the chapter</a></div>${Store.today() ? '' : `<a class="remind" href="#/daily"><b>${Store.streak()}</b><span>${Store.streak() ? `Your ${Store.streak()}-day streak still needs today’s quiz` : 'Start a streak with today’s quiz'}<small>${left()} left</small></span></a>`}</section>`;
    $('#again').onclick = () => { shell('game'); game(id, mode); };
  } });
}

function daily() {
  const d = dstr(), t = Store.today(), no = Math.max(1, dnum(d) - EPOCH + 1), ids = dailyIds(d), p = Store.s.prog && Store.s.prog.date === d ? Store.s.prog : null;
  if (t) return dailyDone(t, no);
  const go = () => { shell('game'); const t0 = Date.now(), had = p ? p.sec || 0 : 0; play(main, { title: 'Daily quiz', source: true, ids, seed: d, start: p ? p.res : [], back: '#/daily', onAnswer: res => { Store.s.prog = { date: d, res: res.slice(), sec: had + Math.round((Date.now() - t0) / 1000) }; Store.save(); }, onEnd: ({ res }) => { const s = res.filter(Boolean).length, sec = had + Math.round((Date.now() - t0) / 1000), g = Store.finishDay(s, ids.length, sec); Store.s.days[d].r = res.join(''); Store.save(); shell('daily'); dailyDone(Store.today(), no, true, g.gained); } }); };
  if (p && p.res.length >= ids.length) { go(); return; }
  main.innerHTML = band({ title: `Daily quiz no. ${no}`, line: `${ids.length} questions from all ${CH.length} chapters, about 15 minutes. The same ones for everyone, ${left()} left.`, action: `<button class="btn big" id="go">${p && p.res.length ? `Continue at question ${p.res.length + 1}` : 'Start'}</button>` }) + `<section class="wrap dstart"><p class="sub">No lives, no clock. Finish it and today’s unit joins your chain, whatever your score. You can stop and come back before midnight.</p>${stats()}</section>`;
  $('#go').onclick = go;
}
function stats() {
  const t = dnum(dstr()), dow = (new Date(t * DAY).getUTCDay() + 6) % 7, from = t - dow - 28, cells = [];
  for (let n = from; n <= t - dow + 6; n++) { const k = dfrom(n), x = Store.s.days[k], f = Store.s.frozen.includes(k); cells.push(`<i class="${n > t ? 'fut' : x ? (x.s / x.t >= .8 ? 'a' : x.s / x.t >= .5 ? 'b' : 'c') : f ? 'f' : ''}${n === t ? ' today' : ''}" title="${k}${x ? `: ${x.s} of ${x.t}` : f ? ': paused with TEMPO' : ''}">${+k.slice(8)}</i>`); }
  return `<h2 class="gh">Goals</h2>${goals()}<div class="stats"><div><h2>Your chain</h2><dl><div><dt>Longest streak</dt><dd>${Store.s.longest}</dd></div><div><dt>TEMPO in stock</dt><dd>${Store.s.tempo}<small>of 2</small></dd></div></dl><p class="sub">TEMPO is a persistent radical that pauses a growing chain. You earn one every 7 days, and it saves your streak if you miss a day.</p></div><div><h2>Last five weeks</h2><div class="cal"><b>M</b><b>T</b><b>W</b><b>T</b><b>F</b><b>S</b><b>S</b>${cells.join('')}</div><p class="key"><span class="a">80 % or more</span><span class="b">50 % or more</span><span class="c">below 50 %</span><span class="f">paused</span></p></div></div>`;
}
function dailyDone(t, no, fresh, gained) {
  const n = Store.streak(), r = t.r || '', mn = Math.max(1, Math.round((t.sec || 0) / 60));
  const sq = [...r].map(x => x === '1' ? '🟦' : '🟥').join('').replace(/((?:🟦|🟥){11})/gu, '$1\n').trim(), txt = `${BRAND.name} daily no. ${no}: ${t.s}/${t.t}\n${n}-day streak\n${sq}\n${location.href.split('#')[0]}`;
  const hit = fresh && GOALS.find(x => x[0] === n);
  main.innerHTML = band({ grow: fresh, title: fresh ? (hit ? `Goal reached: ${hit[1]}` : n === 1 ? 'Chain initiated' : 'One more unit') : 'Today is done', line: `${t.s} of ${t.t} right in ${mn} minute${mn > 1 ? 's' : ''}.${gained ? ' You earned a TEMPO: it will save one missed day.' : ''}`, action: '<button class="btn big" id="share">Share my result</button>' }) + `<section class="wrap dstart"><div class="squares" aria-hidden="true">${[...r].map(x => `<i class="${x === '1' ? 'ok' : 'no'}"></i>`).join('')}</div><p class="sub">Next quiz in <span id="cd"></span>.${Object.keys(Store.s.miss).length ? ' Until then, <a href="#/mistakes">review your mistakes</a>.' : ''}</p>${stats()}</section>`;
  if (fresh && !still()) { const el = $('.big-n'); el.textContent = n - 1; setTimeout(() => { el.textContent = n; el.classList.add('bump'); }, 700); }
  const cd = () => { const e = $('#cd'); if (!e) return clearInterval(iv); e.textContent = left(); }, iv = setInterval(cd, 2e4); cd();
  $('#share').onclick = async e => { const b = e.currentTarget; try { if (navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ text: txt }); else { await navigator.clipboard.writeText(txt); b.textContent = 'Copied'; } } catch (x) { if (x.name !== 'AbortError') b.textContent = 'Copying is blocked here'; } setTimeout(() => { b.textContent = 'Share my result'; }, 1800); };
}

function mistakes() {
  const ids = Object.keys(Store.s.miss).filter(x => chap(x.split(':')[0]));
  if (!ids.length) { main.innerHTML = '<section class="wrap end"><h1>No mistakes waiting</h1><p class="lead">Questions you miss land here. Answer one correctly and it leaves the list.</p><a class="btn" href="#/">Choose a chapter</a></section>'; return; }
  const by = CH.map(c => [c, ids.filter(x => x.startsWith(c.id + ':')).length]).filter(x => x[1]);
  main.innerHTML = `<section class="wrap end"><h1>${ids.length} to review</h1><p class="lead">Answer one correctly and it leaves the list.</p><ul class="bych">${by.map(([c, n]) => `<li><a href="#/c/${c.id}">${c.t}</a><span>${n}</span></li>`).join('')}</ul><button class="btn big" id="go">Review ${Math.min(10, ids.length)}</button></section>`;
  $('#go').onclick = () => { shell('game'); const set = shuf(ids).slice(0, 10); play(main, { title: 'Mistakes', source: true, ids: set, seed: String(Math.random()), back: '#/mistakes', onEnd: () => { shell('mistakes'); mistakes(); } }); };
}

function exam() {
  const B = [['Mechanisms', 48, 'blue', ['substitution', 'carbonyls', 'alkenes', 'arenes', 'radicals'], 'Draw every step with arrows, name the mechanism precisely, justify the major product.'], ['Polymers', 25, 'orange', ['stepgrowth', 'chaingrowth'], 'Write the reaction, draw initiation, propagation and termination, calculate X_{n}, masses and rates.'], ['Bonds and aromaticity', 17, 'green', ['bonds', 'aromatic'], 'Hybridisation, MO diagrams, Hückel’s rule, resonance forms.'], ['Names and isomers', 10, 'red', ['nomenclature', 'isomers'], 'Name to structure, structure to name, E/Z, stereocentres.']];
  main.innerHTML = `<article class="wrap exam"><h1>How the exam works</h1><p class="lead">A written exam in the winter session. This page describes its shape, never its questions, so you can still use the past paper as a real test.</p>
  <h2>Where the points are</h2><div class="split" role="img" aria-label="Mechanisms 48 points, polymers 25, bonds and aromaticity 17, names and isomers 10">${B.map(b => `<span class="${b[2]}" style="flex:${b[1]}">${b[1]}</span>`).join('')}</div><ul class="blocks">${B.map(b => `<li class="${b[2]}"><h3>${b[0]}, about ${b[1]} points</h3><p>${fmt(b[4])}</p><p class="go">${b[3].map(i => `<a href="#/c/${i}">${chap(i).t}</a>`).join('')}</p></li>`).join('')}</ul><p class="sub">Counted on the fall 2025 exam, the only one published. Treat it as a guide: the split can change.</p>
  <h2>The format</h2><dl class="facts"><div><dt>Questions</dt><dd>8 in fall 2025, for 100 points</dd></div><div><dt>Language</dt><dd>English and French. The English version counts.</dd></div><div><dt>Writing</dt><dd>Pen only. Pencil is not corrected.</dd></div><div><dt>Formula sheet</dt><dd>None for organic chemistry. One page of polymer formulas was attached in fall 2025. Ask an assistant about this year.</dd></div><div><dt>Content</dt><dd>Chapters 2 to 5. Chapter 6 is not on the exam.</dd></div><div><dt>Style</dt><dd>Close to the exercise series.</dd></div></dl>
  <h2>How the grade is built</h2><div class="split grade" role="img" aria-label="Exam 75 percent, exercise series 15 percent, lab 10 percent"><span class="blue" style="flex:75">Exam 75 %</span><span class="green" style="flex:15">Series 15 %</span><span class="orange" style="flex:10">Lab 10 %</span></div><p class="sub">The series only count if they improve your grade.</p>
  <h2>Points not to lose</h2><ul class="plain"><li><b>Vague names.</b> Write “S<sub>N</sub>2” or “electrophilic aromatic substitution, Friedel-Crafts acylation”, not “substitution”.</li><li><b>Arrows the wrong way round.</b> They start at a pair of electrons and end at the electrophile. Half arrows for radicals.</li><li><b>Missing charges.</b> Check the total charge after every step.</li><li><b>Forgotten stereochemistry.</b> Say racemic, inversion or anti addition.</li><li><b>No reason given.</b> To choose a major product, compare the stability of the intermediates.</li></ul>
  <h2>A plan that works</h2><ol class="plain"><li>Play the daily quiz every day. It touches all chapters.</li><li>Get every chapter to a double bond, starting with the mechanisms.</li><li>Use “Draw from memory” with real paper: the exam asks you to draw.</li><li>Redo the exercise series without the solutions.</li><li>Keep the past exam for the end, with a timer.</li></ol><a class="btn big" href="#/daily">Play today’s quiz</a></article>`;
}

/* ---------- router ---------- */
function route() {
  if (play.off) play.off();
  const [, a, b, c] = location.hash.split('/'); Store.repair();
  const page = a === 'c' && c ? 'game' : a || 'home'; shell(page === 'c' ? 'home' : page); let after;
  document.title = (a === 'daily' ? 'Daily quiz' : a === 'exam' ? 'The exam' : a === 'mistakes' ? 'Mistakes' : a === 'course' ? (chap(b) ? chap(b).t + ', lesson' : 'The course') : a === 'c' && chap(b) ? chap(b).t : 'Organic chemistry, one bond at a time') + ' | ' + BRAND.name;
  if (a === 'daily') daily(); else if (a === 'exam') exam(); else if (a === 'mistakes') mistakes(); else if (a === 'course') after = b ? lesson(b, c) : courseHome(); else if (a === 'c' && c) game(b, c); else if (a === 'c') chapter(b); else home();
  scrollTo(0, 0); if (after) after();
}
addEventListener('hashchange', route);
/* a link to the page we are already on (leaving the daily quiz or a review) does not change the address: redraw by hand */
document.addEventListener('click', e => { const l = e.target.closest('a[href^="#/"]'); if (l && l.getAttribute('href') === location.hash && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); route(); } });
let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw && $('.stage')) { rw = innerWidth; const s = $('.stage'); s.outerHTML = stage(); } });
route();

/* GitHub Pages lets browsers keep an old page for ten minutes: ask for the current one, reload once if it changed */
(async () => {
  try {
    const now = (await (await fetch(location.pathname, { cache: 'no-store' })).text()).match(/\w+\.(?:js|css)\?v=\w+/g)?.join();
    const mine = [...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(x => (x.src || x.href).match(/\w+\.(?:js|css)\?v=\w+/)?.[0]).join();
    if (now && now !== mine && sessionStorage.getItem('v') !== now && !$('.play')) { sessionStorage.setItem('v', now); location.reload(); }
  } catch (e) { /* offline: keep playing */ }
})();
