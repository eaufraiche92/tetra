/* Question makers and game widgets. Each widget calls done({ ok, why, answer }). */
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/_\{(.+?)\}/g, '<sub>$1</sub>').replace(/\^\{(.+?)\}/g, '<sup>$1</sup>');
const fig = (k, z = 1.15, label = 'Chemical structure') => { const f = FIG[k]; if (!f) return ''; return `<svg class="fig" width="${Math.round(f[0] * z)}" height="${Math.round(f[1] * z)}" viewBox="${f[2]}" role="img" aria-label="${label}">${f[3]}</svg>`; };
const show = (o, z) => o[0] === '#' ? fig(o.slice(1), z) : `<span>${fmt(o)}</span>`;
function rng(seed) { let h = 1779033703 ^ seed.length; for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } let a = h >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const shuf = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const chap = id => CH.find(c => c.id === id);

/* sound: two short tones, off unless switched on */
let AC; const beep = ok => { if (!Store.s.sound) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); (ok ? [523, 784] : [220, 165]).forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * .09; o.frequency.value = f; o.type = 'triangle'; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .18); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + .2); }); } catch (e) { /* no audio */ } };

/* ---------- pools of question ids ---------- */
const Pool = {
  mcq: c => c.mcq.map((_, i) => `${c.id}:mcq:${i}`),
  deck: c => c.decks.flatMap(d => d.items.flatMap((_, i) => [`${c.id}:deck:${d.id}-${i}-n`, `${c.id}:deck:${d.id}-${i}-s`])),
  match: c => [...c.match.map((_, i) => `${c.id}:match:${i}`), ...c.decks.filter(d => d.items.length > 4).map(d => `${c.id}:match:${d.id}`)],
  rank: c => [...c.order.map((_, i) => `${c.id}:order:${i}`), ...c.sort.map((_, i) => `${c.id}:sort:${i}`)],
  mech: c => [...(c.steps || []).map((_, i) => `${c.id}:steps:${i}`), ...(c.arrow || []).map(k => `${c.id}:arrow:${k}`)],
  mo: c => (c.mo || []).map((_, i) => `${c.id}:mo:${i}`),
  build: c => (c.build || []).map(i => `${c.id}:build:${i}`),
  calc: c => (c.calc || []).map(k => `${c.id}:calc:${k}`),
  draw: c => c.draw.map((_, i) => `${c.id}:draw:${i}`)
};
const head = (t, hint) => `<h2 class="ask">${t}</h2>${hint ? `<p class="hint">${hint}</p>` : ''}`;

/* ---------- widgets ---------- */
/* one curly arrow from hotspot n to hotspot m; it starts and stops clear of the letters */
const arc = (h, n, m) => {
  const p = h[n], q = h[m], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, b = Math.min(26, 10 + L * .28), up = dx >= 0 ? 1 : -1;
  const mx = (p[0] + q[0]) / 2 + dy / L * b * up, my = (p[1] + q[1]) / 2 - dx / L * b * up, letter = x => !/bond|^C\b|^C[^l]|ring|alkene/i.test(x);
  const v = Math.atan2(my - p[1], mx - p[0]), u = Math.atan2(q[1] - my, q[0] - mx), so = letter(n) ? Math.min(10, L * .3) : 0, eo = letter(m) ? Math.min(10, L * .42) : 5;
  const s = [p[0] + Math.cos(v) * so, p[1] + Math.sin(v) * so], e = [q[0] - Math.cos(u) * eo, q[1] - Math.sin(u) * eo], hd = t => `${(e[0] - Math.cos(u + t) * 8).toFixed(1)},${(e[1] - Math.sin(u + t) * 8).toFixed(1)}`;
  return `<g class="drawn"><path d="M${s.map(x => x.toFixed(1)).join(' ')}Q${mx.toFixed(1)} ${my.toFixed(1)} ${(e[0] - Math.cos(u) * 5).toFixed(1)} ${(e[1] - Math.sin(u) * 5).toFixed(1)}"/><polygon points="${e.map(x => x.toFixed(1))} ${hd(.42)} ${hd(-.42)}"/></g>`;
};
const W = {
  mcq(c, key, r, box, done) { const [q, o, why, f] = c.mcq[key]; choice(box, r, { q: fmt(q), f, o, why: fmt(why) }, done); },
  deck(c, key, r, box, done) {
    const [id, i, dir] = key.split('-'), d = c.decks.find(x => x.id === id), it = d.items[+i];
    const others = shuf(d.items.filter(x => x !== it && x[1] !== it[1]), r).slice(0, 3), full = `${it[1]}${it[2] ? `, ${it[2]}` : ''}`;
    if (dir === 's') choice(box, r, { q: `Which one is <b>${esc(it[1])}</b>?`, o: ['#' + it[0], ...others.map(x => '#' + x[0])], why: esc(full) }, done);
    else choice(box, r, { q: `Name this ${esc(d.ask)}`, f: it[0], o: [it[1], ...others.map(x => x[1])], why: esc(full) }, done);
  },
  match(c, key, r, box, done) {
    let t, pairs; if (/^\d+$/.test(key)) { ({ t, pairs } = c.match[key]); pairs = shuf(pairs, r).slice(0, 5); } else { const d = c.decks.find(x => x.id === key); t = 'Structure to name'; pairs = shuf(d.items, r).slice(0, 5).map(x => ['#' + x[0], x[1]]); }
    let sel = null, bad = 0, left = pairs.length;
    box.innerHTML = head(fmt(t), 'Tap one on the left, then its partner on the right.') + `<div class="match"><div class="col">${shuf(pairs.map((p, i) => [p[0], i]), r).map(([x, i]) => `<button class="tile" data-l="${i}">${show(x, .95)}</button>`).join('')}</div><div class="col">${shuf(pairs.map((p, i) => [p[1], i]), r).map(([x, i]) => `<button class="tile" data-r="${i}">${show(x, .95)}</button>`).join('')}</div></div>`;
    box.onclick = e => {
      const b = e.target.closest('.tile'); if (!b || b.disabled) return;
      const side = 'l' in b.dataset ? 'l' : 'r';
      if (!sel || ('l' in sel.dataset ? 'l' : 'r') === side) { if (sel) sel.classList.remove('on'); sel = sel === b ? null : b; if (sel) sel.classList.add('on'); return; }
      const a = sel; sel = null; a.classList.remove('on');
      if ((a.dataset.l ?? a.dataset.r) === (b.dataset.l ?? b.dataset.r)) { [a, b].forEach(x => { x.classList.add('good'); x.disabled = true; }); beep(true); if (!--left) done({ ok: bad <= 1, why: bad ? `${bad} wrong ${bad > 1 ? 'tries' : 'try'} on the way.` : 'All pairs at the first try.' }); }
      else { bad++; beep(false); [a, b].forEach(x => { x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 450); }); }
    };
  },
  order(c, key, r, box, done) { const o = c.order[key]; ranker(box, r, { q: fmt(o.q), hi: o.hi, lo: o.lo, items: o.items, why: fmt(o.why) }, done); },
  steps(c, key, r, box, done) { const o = c.steps[key]; ranker(box, r, { q: `Put the mechanism in order: ${fmt(o.q)}`, hi: 'Start', lo: 'End', items: o.s.map(x => '#' + x[0]), tags: o.s.map(x => fmt(x[1])), why: o.s.map(x => fmt(x[1])).join(', then ') + '.' }, done); },
  sort(c, key, r, box, done) {
    const o = c.sort[key], items = shuf(o.items, r).slice(0, 8); let i = 0; const wrong = [];
    box.innerHTML = head(fmt(o.q)) + `<div class="sorter"><div class="pips">${items.map(() => '<i></i>').join('')}</div><div class="card-now" aria-live="polite"></div><div class="bins n${o.bins.length}">${o.bins.map((b, k) => `<button class="bin" data-k="${k}">${fmt(b)}</button>`).join('')}</div></div>`;
    const now = $('.card-now', box), put = () => { now.innerHTML = `<div class="flash">${show(items[i][0], 1.3)}</div>`; }; put();
    let lock = false;
    box.onclick = e => {
      const b = e.target.closest('.bin'); if (!b || lock || i >= items.length) return;
      const ok = +b.dataset.k === items[i][1]; beep(ok); $$('.pips i', box)[i].className = ok ? 'ok' : 'no'; if (!ok) wrong.push(items[i]);
      const good = $$('.bin', box)[items[i][1]]; good.classList.add('good'); if (!ok) b.classList.add('bad'); lock = true;
      setTimeout(() => {
        $$('.bin', box).forEach(x => x.classList.remove('good', 'bad')); i++; lock = false;
        if (i < items.length) put(); else { now.innerHTML = wrong.length ? `<div class="fixes"><p>To review:</p>${wrong.map(w => `<div>${show(w[0], .9)}<b>${fmt(o.bins[w[1]])}</b></div>`).join('')}</div>` : '<div class="flash big">All right</div>'; done({ ok: wrong.length <= 1, why: fmt(o.why) }); }
      }, ok ? 320 : 1000);
    };
  },
  arrow(c, key, r, box, done) {
    const f = FIG[key], { h, a } = f[4], Z = 2.1, left = a.slice(), found = []; let from = null, bad = 0, fin = false;
    const [x0, y0, vw, vh] = f[2].split(' ').map(Number), P = 16;
    box.innerHTML = head(fmt(c.arrowQ[key]), `Draw ${a.length > 1 ? `the ${a.length} curly arrows` : 'the curly arrow'}. Tap where the electrons start, then where they go.`) + `<div class="lab"><svg viewBox="${x0 - P} ${y0 - P} ${vw + 2 * P} ${vh + 2 * P}" style="max-width:${Math.round((vw + 2 * P) * Z)}px">${f[3]}<g class="arrows"></g>${Object.entries(h).map(([n, [x, y]]) => `<g class="hot" tabindex="0" role="button" aria-label="${esc(n)}" data-n="${esc(n)}"><circle cx="${x}" cy="${y}" r="9"/></g>`).join('')}</svg><p class="status" aria-live="polite">Start point?</p></div>`;
    const st = $('.status', box), layer = $('.arrows', box);
    const tap = g => {
      if (fin) return; const n = g.dataset.n;
      if (from === null) { from = n; g.classList.add('on'); st.textContent = `From ${n} to…?`; return; }
      $('.hot.on', box)?.classList.remove('on'); if (from === n) { from = null; st.textContent = 'Start point?'; return; }
      const i = left.findIndex(q => q[0] === from && q[1] === n);
      if (i >= 0) { const q = left.splice(i, 1)[0]; found.push(q); layer.innerHTML += arc(h, q[0], q[1]); beep(true); st.textContent = q[2]; if (!left.length) { fin = true; box.querySelector('.lab').classList.add('fin'); done({ ok: bad <= 1, why: found.map(q => esc(q[2])).join('<br>') }); } }
      else { bad++; beep(false); const L = $('.lab', box); L.classList.remove('shake'); void L.offsetWidth; L.classList.add('shake'); const rev = left.some(q => q[0] === n && q[1] === from); st.textContent = rev ? 'Right pair, wrong direction: arrows follow the electrons.' : `Not from ${from} to ${n}. Start from an electron pair: a lone pair or a bond.`; if (bad >= 4) { fin = true; left.forEach(q => { layer.innerHTML += arc(h, q[0], q[1]); }); L.classList.add('fin'); done({ ok: false, why: a.map(q => `<b>${esc(q[0])} to ${esc(q[1])}.</b> ${esc(q[2])}`).join('<br>') }); } }
      from = null;
    };
    box.onclick = e => { const g = e.target.closest('.hot'); if (g) tap(g); };
    box.onkeydown = e => { const g = e.target.closest('.hot'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); tap(g); } };
  },
  mo(c, key, r, box, done) {
    const o = c.mo[key], want = []; let e = o.e; o.lv.forEach(([, g]) => { const a = Array(g).fill(0); for (let p = 0; p < 2; p++) for (let i = 0; i < g; i++) if (e > 0) { a[i]++; e--; } want.push(a); });
    const got = o.lv.map(([, g]) => Array(g).fill(0));
    box.innerHTML = head(fmt(o.t), `Place ${o.e} electrons. Tap a level to add one, tap a full level to empty it.`) + `<div class="mo"><div class="axis">Energy</div>${o.lv.map(([n, g], i) => `<div class="lv"><div class="slots">${Array(g).fill(0).map((_, j) => `<button class="slot" data-i="${i}" data-j="${j}" aria-label="${esc(n)}, empty"><span></span></button>`).join('')}</div><div class="nm">${fmt(n)}</div></div>`).reverse().join('')}</div><div class="row"><span class="left"></span><button class="btn" id="chk" disabled>Check</button></div>`;
    const paint = () => { $$('.slot', box).forEach(b => { const v = got[b.dataset.i][b.dataset.j]; b.firstChild.textContent = v === 2 ? '↿⇂' : v ? '↿' : ''; b.setAttribute('aria-label', `level, ${v} electron${v === 1 ? '' : 's'}`); }); const n = o.e - got.flat().reduce((a, b) => a + b, 0); $('.left', box).textContent = n > 0 ? `${n} left` : n < 0 ? `${-n} too many` : 'All placed'; $('#chk', box).disabled = n !== 0; }; paint();
    let fin = false;
    box.onclick = ev => {
      if (fin) return; const b = ev.target.closest('.slot');
      if (b) { const a = got[b.dataset.i]; a[b.dataset.j] = (a[b.dataset.j] + 1) % 3; paint(); return; }
      if (ev.target.id === 'chk') { fin = true; const ok = want.every((a, i) => a.slice().sort().join() === got[i].slice().sort().join()); if (!ok) { want.forEach((a, i) => a.forEach((v, j) => got[i][j] = v)); paint(); $('.mo', box).classList.add('fixed'); } $('.row', box).remove(); const f = want.map((a, i) => a.some(v => v) ? i : -1).filter(i => i >= 0).pop(), open = want[f].some(v => v === 1); done({ ok, why: `Fill from the bottom, one electron per equal level first. HOMO: ${fmt(o.lv[f][0])}.${open ? ' Two unpaired electrons: an open shell, so not aromatic.' : o.lv[f + 1] ? ` LUMO: ${fmt(o.lv[f + 1][0])}.` : ''}` }); }
    };
  },
  build(c, key, r, box, done) {
    const o = BUILD[key], name = o.t.join(''), tiles = shuf([...o.t, ...o.d], r), used = [];
    box.innerHTML = head('Build the IUPAC name', 'Tap the pieces in order. Some do not belong.') + `<div class="figbox">${fig(o.f, 1.5)}</div><div class="slotline" aria-live="polite"></div><div class="tray">${tiles.map((t, i) => `<button class="piece" data-i="${i}">${esc(t.trim())}</button>`).join('')}</div><div class="row"><button class="btn" id="chk" disabled>Check</button></div>`;
    const line = $('.slotline', box), paint = () => { line.innerHTML = used.length ? used.map((i, k) => `<button class="piece in" data-u="${k}">${esc(tiles[i].trim())}</button>`).join('') : '<span>Your name goes here</span>'; $$('.tray .piece', box).forEach(b => { b.disabled = used.includes(+b.dataset.i); }); $('#chk', box).disabled = !used.length; }; paint();
    let fin = false;
    box.onclick = e => { if (fin) return; const b = e.target.closest('.piece'); if (b) { if ('u' in b.dataset) used.splice(+b.dataset.u, 1); else used.push(+b.dataset.i); paint(); return; } if (e.target.id === 'chk') { fin = true; const ok = used.map(i => tiles[i]).join('') === name; line.classList.add(ok ? 'good' : 'bad'); $('.tray', box).remove(); $('.row', box).remove(); done({ ok, why: `<b>${esc(name)}</b>` }); } };
  },
  calc(c, key, r, box, done) {
    const o = CALC[key](r); let tries = 0;
    box.innerHTML = head(fmt(o.q)) + `<form class="calc"><label for="num" class="vh">Your answer</label><input id="num" inputmode="decimal" autocomplete="off" placeholder="Your answer">${o.u ? `<span class="unit">${fmt(o.u)}</span>` : ''}<button class="btn">Check</button></form><p class="status" aria-live="polite">Three significant figures are enough.</p>`;
    const inp = $('input', box); if (matchMedia('(pointer:fine)').matches) inp.focus();
    $('form', box).onsubmit = e => {
      e.preventDefault(); e.stopPropagation(); const v = parseFloat(inp.value.replace(/\s/g, '').replace(',', '.').replace('−', '-').replace('–', '-')); if (Number.isNaN(v)) { $('.status', box).textContent = 'Type a number, for example 12.5.'; return; }
      const ok = Math.abs(v - o.a) <= Math.abs(o.a) * o.tol + 1e-9;
      if (!ok && !tries++) { beep(false); $('.status', box).textContent = Math.abs(-v - o.a) <= Math.abs(o.a) * o.tol ? 'Check the sign. One more try.' : 'Not quite. One more try.'; inp.select(); return; }
      inp.disabled = true; $('form .btn', box).remove(); inp.classList.add(ok ? 'good' : 'bad'); done({ ok, why: fmt(o.sol) });
    };
  },
  draw(c, key, r, box, done) {
    const [t, f, txt] = c.draw[key];
    box.innerHTML = head(`Draw: <b>${fmt(t)}</b>`, 'Use the pad, or paper. Then compare honestly.') + `<div class="pad"><canvas aria-label="Drawing pad"></canvas><div class="padtools"><button class="txt" data-a="undo">Undo</button><button class="txt" data-a="clear">Clear</button></div></div><div class="reveal"></div><div class="row"><button class="btn" data-a="show">Show the answer</button></div>`;
    const cv = $('canvas', box), x = cv.getContext('2d'), strokes = []; let cur = null;
    const size = () => { const b = cv.getBoundingClientRect(), d = devicePixelRatio || 1; cv.width = b.width * d; cv.height = b.height * d; x.setTransform(d, 0, 0, d, 0, 0); paint(); };
    const paint = () => { x.clearRect(0, 0, cv.width, cv.height); x.lineWidth = 2.6; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#22304A'; strokes.forEach(s => { x.beginPath(); s.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); if (s.length === 1) x.lineTo(s[0][0] + .1, s[0][1]); x.stroke(); }); };
    const at = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); cur = [at(e)]; strokes.push(cur); paint(); }; cv.onpointermove = e => { if (cur) { cur.push(at(e)); paint(); } }; cv.onpointerup = cv.onpointercancel = () => { cur = null; };
    requestAnimationFrame(size);
    box.onclick = e => {
      const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
      if (a === 'undo') { strokes.pop(); paint(); } if (a === 'clear') { strokes.length = 0; paint(); }
      if (a === 'show') { $('.reveal', box).innerHTML = `<div class="figbox answer">${f ? fig(f, 1.6) : `<p>${fmt(txt)}</p>`}</div>`; $('.row', box).innerHTML = '<span>How did it go?</span><button class="btn red" data-a="no">Not yet</button><button class="btn green" data-a="yes">Got it</button>'; $('.reveal', box).scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' }); }
      if (a === 'yes' || a === 'no') { $('.row', box).remove(); done({ ok: a === 'yes', why: a === 'yes' ? 'Drawn from memory. That is exactly what the exam asks.' : 'It goes to your mistakes, so you can try again later.', quiet: true }); }
    };
  }
};
function choice(box, r, { q, f, o, why }, done) {
  const list = shuf(o.map((x, i) => [x, i]), r), pics = o[0][0] === '#'; let fin = false;
  box.innerHTML = head(q) + (f ? `<div class="figbox">${fig(f, 1.5)}</div>` : '') + `<div class="opts${pics ? ' pics' : ''}">${list.map(([x, i], k) => `<button class="opt" data-i="${i}"><kbd>${k + 1}</kbd>${show(x, 1.15)}</button>`).join('')}</div>`;
  const pickIt = b => { if (fin) return; fin = true; const ok = b.dataset.i === '0'; $$('.opt', box).forEach(x => { x.disabled = true; if (x.dataset.i === '0') x.classList.add('good'); }); if (!ok) b.classList.add('bad'); done({ ok, why }); };
  box.onclick = e => { const b = e.target.closest('.opt'); if (b) pickIt(b); };
  box._key = k => { const b = $$('.opt', box)[k - 1]; if (b) pickIt(b); };
  box._timeout = () => { if (fin) return; fin = true; $$('.opt', box).forEach(x => { x.disabled = true; if (x.dataset.i === '0') x.classList.add('good'); }); done({ ok: false, why: 'Time is up. ' + why }); };
}
function ranker(box, r, { q, hi, lo, items, tags, why }, done) {
  const n = items.length, tiles = shuf(items.map((x, i) => [x, i]), r), pickd = []; let fin = false;
  if (tiles.every((t, i) => t[1] === i)) tiles.reverse();
  box.innerHTML = head(q, 'Tap them in order. Tap again to take one back.') + `<div class="rank"><div class="ends"><span>${esc(hi)}</span><span>${esc(lo)}</span></div><div class="tiles">${tiles.map(([x, i]) => `<button class="tile" data-i="${i}"><b class="no"></b>${show(x, 1)}${tags ? '<em></em>' : ''}</button>`).join('')}</div></div><div class="row"><button class="btn" id="chk" disabled>Check</button></div>`;
  const paint = () => { $$('.tile', box).forEach(b => { const k = pickd.indexOf(+b.dataset.i); b.classList.toggle('on', k >= 0); $('.no', b).textContent = k >= 0 ? k + 1 : ''; }); $('#chk', box).disabled = pickd.length < n; };
  box.onclick = e => {
    if (fin) return; const b = e.target.closest('.tile');
    if (b) { const i = +b.dataset.i, k = pickd.indexOf(i); if (k >= 0) pickd.splice(k, 1); else pickd.push(i); paint(); return; }
    if (e.target.id === 'chk') { fin = true; const ok = pickd.every((v, i) => v === i); $('.row', box).remove(); const wrap = $('.tiles', box); wrap.classList.add(tags ? 'then' : 'gt'); const els = $$('.tile', box).sort((a, b) => a.dataset.i - b.dataset.i); els.forEach((b, i) => { b.disabled = true; b.classList.remove('on'); b.classList.add(pickd[i] === i ? 'good' : 'bad'); $('.no', b).textContent = i + 1; if (tags) $('em', b).innerHTML = tags[i]; wrap.append(b); }); done({ ok, why: (ok ? '' : 'The right order is shown above. ') + why }); }
  };
}

/* ---------- runner ---------- */
function play(root, { title, ids, seed, lives = 0, clock = 0, start = [], source = false, onAnswer, onEnd, back }) {
  let i = start.length, life = lives, combo = 0, best = 0, timer = null; const res = start.slice(), t0 = Date.now();
  root.innerHTML = `<section class="play"><div class="bar"><a class="quit" href="${back}" aria-label="Leave this game">✕</a><div class="track" role="progressbar" aria-label="${esc(title)}" aria-valuemin="0" aria-valuemax="${ids.length}">${ids.map(() => '<i></i>').join('')}</div>${lives ? '<div class="lives" aria-live="polite"></div>' : ''}</div>${clock ? '<div class="fuse"><i></i></div>' : ''}<div class="q"></div><div class="fb" hidden></div></section>`;
  const q = $('.q', root), fb = $('.fb', root), tr = $$('.track i', root);
  const bar = () => { tr.forEach((x, k) => { x.className = k < res.length ? (res[k] ? 'ok' : 'no') : k === i ? 'now' : ''; }); $('.track', root).setAttribute('aria-valuenow', res.length); if (lives) $('.lives', root).innerHTML = `<span class="vh">${life} lives left</span>` + Array.from({ length: lives }, (_, k) => `<b class="${k < life ? '' : 'gone'}" aria-hidden="true">••</b>`).join(''); };
  const stop = () => { clearInterval(timer); timer = null; };
  function next() {
    if (i >= ids.length || (lives && life <= 0)) { off(); return onEnd({ res, total: ids.length, sec: Math.round((Date.now() - t0) / 1000), best, dead: lives && life <= 0 }); }
    bar(); fb.hidden = true; const id = ids[i], [cid, type, ...rest] = id.split(':'), key = rest.join(':'), box = el('<div class="box"></div>'); q.replaceChildren(box);
    let answered = false;
    W[type](chap(cid), /^\d+$/.test(key) && type !== 'match' ? +key : key, rng(seed + id + i), box, a => {
      if (answered) return; answered = true; stop(); if (!a.quiet) beep(a.ok); res.push(a.ok ? 1 : 0); combo = a.ok ? combo + 1 : 0; best = Math.max(best, combo); if (!a.ok && lives) life--;
      Store.mark(id, a.ok); i++; bar(); onAnswer && onAnswer(res);
      const last = i >= ids.length || (lives && life <= 0);
      fb.className = 'fb ' + (a.ok ? 'good' : 'bad'); fb.hidden = false;
      fb.innerHTML = `<div class="in"><div><strong>${a.ok ? (combo >= 3 ? `${combo} in a row` : ['Right', 'Correct', 'Nice'][i % 3]) : 'Not this time'}</strong><p>${a.why}</p>${source ? `<small>From ${esc(chap(cid).t)}</small>` : ''}</div><button class="btn ${a.ok ? 'green' : 'red'}">${last ? 'Finish' : 'Continue'}</button></div>`;
      const b = $('.btn', fb); b.onclick = next; b.focus({ preventScroll: true });
    });
    scrollTo(0, 0);
    if (clock && box._timeout) { const f = $('.fuse i', root); let left = clock * 10; f.style.width = '100%'; timer = setInterval(() => { left--; f.style.width = left / clock * 10 + '%'; f.classList.toggle('hot', left < 60); if (left <= 0) { stop(); box._timeout(); } }, 100); }
  }
  const kd = e => { if (!root.isConnected || !$('.play', root)) return off(); const n = +e.key; if (n >= 1 && n <= 9 && fb.hidden && e.target.tagName !== 'INPUT') { const b = $('.box', root); if (b && b._key) b._key(n); else if (b) $$('.bin', b)[n - 1]?.click(); } };
  const off = () => { stop(); removeEventListener('keydown', kd); play.off = null; };
  if (play.off) play.off(); play.off = off; addEventListener('keydown', kd); next();
}
