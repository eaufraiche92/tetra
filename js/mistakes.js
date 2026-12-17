/* The Mistakes page: every missed question with its answer, sorted by chapter */
const CALCNAME = { stereo: 'Count the stereoisomers', dG: 'ΔG° from the equilibrium constant', Kconv: 'K from the conversion', order2: 'Concentration in a second-order reaction', radsel: 'Share of products in a radical chlorination', xnp: 'X_{n} from the conversion', pfromxn: 'Conversion needed for a given X_{n}', xnr: 'X_{n} with an excess of one monomer', mnstep: 'M_{n} of a step-growth polymer', mwmn: 'Dispersity of a mixture', mrad: 'Radical concentration at steady state', rp: 'Rate of polymerisation', nu: 'X_{n} from the kinetic chain length', tenx: 'X_{n} with more initiator', living: 'X_{n} of a living polymerisation', livmn: 'Initiator needed for a given M_{n}' };
const seq = (xs, sign) => `<div class="seq">${xs.map((x, i) => `${i ? `<span class="sg">${sign}</span>` : ''}${show(x, .9)}`).join('')}</div>`;
const pairsOf = ps => `<div class="prs">${ps.map(([a, b]) => `${show(a, .85)}<b>${fmt(b)}</b>`).join('')}</div>`;
/* what was asked (q), its picture (f) and the answer (a) */
const TELL = {
  mcq(c, k) { const [q, o, why, f] = c.mcq[k]; return { q: fmt(q), f, a: `${o[0][0] === '#' ? fig(o[0].slice(1), 1.1) : `<b>${fmt(o[0])}</b>`}<p>${fmt(why)}</p>` }; },
  deck(c, k) { const [id, i, dir] = k.split('-'), d = c.decks.find(x => x.id === id), it = d.items[+i], nm = `<b>${esc(it[1])}</b>${it[2] ? `<p>${esc(it[2])}</p>` : ''}`; return dir === 's' ? { q: `Which structure is ${esc(it[1])}?`, a: fig(it[0], 1.2) + (it[2] ? `<p>${esc(it[2])}</p>` : '') } : { q: `Name this ${esc(d.ask)}`, f: it[0], a: nm }; },
  match(c, k) { if (/^\d+$/.test(k)) { const m = c.match[k]; return { q: `Match: ${fmt(m.t)}`, a: pairsOf(m.pairs) }; } const d = c.decks.find(x => x.id === k); return { q: `Match each ${esc(d.ask)} to its name`, a: pairsOf(d.items.map(x => ['#' + x[0], x[1]])) }; },
  order(c, k) { const o = c.order[k]; return { q: fmt(o.q), a: seq(o.items, '&gt;') + `<p>${fmt(o.why)}</p>` }; },
  sort(c, k) { const o = c.sort[k]; return { q: fmt(o.q), a: `<div class="prs">${o.bins.map((b, i) => `<b>${fmt(b)}</b>${o.items[0][0][0] === '#' ? `<div class="seq">${o.items.filter(x => x[1] === i).map(x => show(x[0], .7)).join('')}</div>` : `<span>${o.items.filter(x => x[1] === i).map(x => fmt(x[0])).join(', ')}</span>`}`).join('')}</div><p>${fmt(o.why)}</p>` }; },
  steps(c, k) { const o = c.steps[k]; return { q: `Put in order: ${fmt(o.q)}`, a: seq(o.s.map(x => '#' + x[0]), '→') + `<p>${o.s.map(x => fmt(x[1])).join(' → ')}</p>` }; },
  arrow(c, k) { const f = FIG[k], { h, a } = f[4], [x, y, w, t] = f[2].split(' ').map(Number), P = 16; return { q: `Draw the arrows: ${fmt(c.arrowQ[k])}`, a: `<svg class="fig" width="${Math.round((w + 2 * P) * 1.5)}" viewBox="${x - P} ${y - P} ${w + 2 * P} ${t + 2 * P}" role="img" aria-label="Mechanism with its arrows">${f[3]}${a.map(q => arc(h, q[0], q[1])).join('')}</svg>${a.map(q => `<p><b>${esc(q[0])} to ${esc(q[1])}.</b> ${esc(q[2])}</p>`).join('')}` }; },
  mo(c, k) { const o = c.mo[k]; let e = o.e; const rows = o.lv.map(([n, g]) => { const a = Array(g).fill(0); for (let p = 0; p < 2; p++) for (let i = 0; i < g; i++) if (e > 0) { a[i]++; e--; } return [fmt(n), a.reduce((x, y) => x + y, 0)]; }); return { q: `Place the electrons: ${fmt(o.t)}`, a: `<p>From bottom to top: ${rows.map(([n, x]) => `<b>${n}</b> ${x ? `${x} e<sup>–</sup>` : 'empty'}`).join(', ')}.</p>` }; },
  build(c, k) { const o = BUILD[k]; return { q: 'Build the name of this molecule', f: o.f, a: `<b>${esc(o.t.join(''))}</b>` }; },
  calc(c, k) { const o = CALC[k](rng(k)); return { q: `Calculate: ${fmt(CALCNAME[k] || k)}`, a: `<p>Example. ${fmt(o.q)}</p><p>${fmt(o.sol)}</p><p>The numbers change every time.</p>` }; },
  draw(c, k) { const [t, f, txt] = c.draw[k]; return { q: `Draw: ${fmt(t)}`, a: f ? fig(f, 1.3) : `<p>${fmt(txt)}</p>` }; }
};
function mistakes(note) {
  const all = Object.keys(Store.s.miss), of = c => all.filter(x => x.startsWith(c.id + ':')), n = all.length;
  const ok = note && note.fixed ? `<p class="fixed-note" role="status"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5l3.8 3.8 7.4-8"/></svg>${note.fixed} fixed${n ? `, ${n} still to go` : '. The list is empty'}</p>` : '';
  const run = ids => { shell('game'); play(main, { title: 'Mistakes', source: true, ids: shuf(ids), seed: String(Math.random()), back: '#/mistakes', onEnd: ({ res }) => { shell('mistakes'); mistakes({ fixed: res.filter(Boolean).length }); scrollTo(0, 0); } }); };
  if (!n) { main.innerHTML = `<section class="wrap end">${ok}<h1>No mistakes to fix</h1><p class="lead">When you miss a question it waits here, with its answer. Get it right and it disappears.</p><a class="btn" href="#/">Choose a chapter</a></section>`; return; }
  const row = id => { const [cid, type, ...r] = id.split(':'), k = r.join(':'), t = TELL[type](chap(cid), k); return `<details class="mq" data-id="${esc(id)}"><summary>${t.f ? fig(t.f, .8, '') : ''}<span>${t.q}</span><em><b>See answer</b><i>Hide</i></em></summary><div class="ma"><div class="ans">${t.a}</div><div class="row"><button class="btn ghost" data-a="try">Try again</button><button class="txt" data-a="drop">I know it now, remove it</button></div></div></details>`; };
  const part = all.slice(0, 10);
  main.innerHTML = `<section class="wrap mist">${ok}<h1>${n} mistake${n > 1 ? 's' : ''} to fix</h1><p class="lead">Read the answers, then practise. Each one you get right disappears.</p><button class="btn big" data-a="all">${n > 10 ? 'Practise the first 10' : n > 1 ? `Practise all ${n}` : 'Practise it'}</button>${CH.filter(c => of(c).length).map(c => `<section class="mch" data-c="${c.id}"><header><h2>${c.t}</h2><div><a class="txt" href="#/course/${c.id}">Read the lesson</a>${of(c).length > 1 && of(c).length < n ? `<button class="txt" data-a="ch">Practise these ${Math.min(10, of(c).length)}</button>` : ''}</div></header>${of(c).map(row).join('')}</section>`).join('')}</section>`;
  $('.mist').onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, li = b.closest('[data-id]'), id = li?.dataset.id;
    if (a === 'all') run(part);
    if (a === 'ch') run(of(chap(b.closest('.mch').dataset.c)).filter(x => Store.s.miss[x]).slice(0, 10));
    if (a === 'try') run([id]);
    if (a === 'drop') { Store.mark(id, true); const g = el(`<div class="gone" data-id="${esc(id)}"><span>Removed</span><button class="txt" data-a="undo">Undo</button></div>`); li.replaceWith(g); g._old = li; $('button', g).focus(); head2(); }
    if (a === 'undo') { Store.mark(id, false); li.replaceWith(li._old); head2(); }
  };
  const head2 = () => { const k = Object.keys(Store.s.miss).length; $('.mist h1').textContent = k ? `${k} mistake${k > 1 ? 's' : ''} to fix` : 'All done'; const b = $('[data-a="all"]'); b.hidden = !k; b.textContent = k > 10 ? 'Practise the first 10' : k > 1 ? `Practise all ${k}` : 'Practise it'; part.splice(0, part.length, ...Object.keys(Store.s.miss).slice(0, 10)); };
}
