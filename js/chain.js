/* The streak, drawn as a polymer: one repeat unit per day. */
const unitName = n => n < 8 ? ['No chain yet', 'Monomer', 'Dimer', 'Trimer', 'Tetramer', 'Pentamer', 'Hexamer', 'Heptamer'][n] : n < 14 ? 'Short chain' : n < 30 ? 'Oligomer' : n < 60 ? 'Polymer' : n < 100 ? 'Entangled polymer' : 'Ultra-high polymer';
function chainSVG({ n, days, done, w, grow }) {
  const U = w < 520 ? 42 : 72, A = U * .3, R = U * .2, top = U * 1.02, pad = U * .55;
  const room = Math.floor((w - pad * 2 - U * (done ? 1.1 : 2.5)) / U), show = days.slice(-Math.max(1, room));
  const H = U * 2.15, y = k => top + (k % 2 ? A : 0);
  const col = d => d.frozen ? '#fff' : d.s / d.t >= .8 ? '#8FE07A' : d.s / d.t >= .5 ? '#fff' : '#FFB648';
  let o = '', x0 = pad + U * .35, k = show.length * 2, X = i => x0 + i * U / 2;
  const L = (a, b, c, e, st = '#fff', sw = 3, ex = '') => `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${e.toFixed(1)}" stroke="${st}" stroke-width="${sw}" stroke-linecap="round" ${ex}/>`;
  if (!show.length) {
    const cx = w / 2 - U * 1.1;
    o += `<text x="${cx}" y="${top + 9}" font-size="${U * .42}" font-weight="700" fill="#fff" text-anchor="middle">R</text><circle cx="${cx + U * .26}" cy="${top - 4}" r="5" fill="#FFB648"/>`;
    o += ghost(cx + U * 1.25, top); o += half(cx + U * .34, top - 14, cx + U * 1.18, top - 6);
    return wrap(o);
  }
  o += L(X(0) - U * .42, y(1), X(0), y(0));
  for (let i = 0; i < k; i++) {
    const last = i === k - 1, d = show[i >> 1], g = grow && (i >> 1) === show.length - 1 ? ' class="grow"' : '';
    o += `<g${g}>`;
    if (!last) o += L(X(i), y(i), X(i + 1), y(i + 1));
    if (i % 2 === 1) {
      o += L(X(i), y(i), X(i), y(i) + U * .34);
      o += d.frozen ? hex(X(i), y(i) + U * .34 + R, R) : `<circle cx="${X(i)}" cy="${y(i) + U * .34 + R}" r="${R}" fill="${col(d)}"/>`;
    }
    o += '</g>';
  }
  const e = k - 1, ex = X(e);
  o += L(ex, y(e), ex + U * .42, y(e) - A);
  const bl = X(0) - U * .22, br = ex + U * .22, t0 = top - U * .48, t1 = top + A + U * .34;
  o += `<path d="M${bl + 8} ${t0}H${bl}V${t1}H${bl + 8}M${br - 8} ${t0}H${br}V${t1}H${br - 8}" fill="none" stroke="#fff" stroke-width="2.5"/><text x="${br + 5}" y="${t1 + 9}" font-size="${U * .34}" font-weight="700" fill="#fff">${n}</text>`;
  if (!done) { const gx = ex + U * 1.35; o += `<circle cx="${ex + U * .5}" cy="${y(e) - A - 8}" r="5" fill="#FFB648"/>` + half(ex + U * .56, y(e) - A - 16, gx - 6, top - 8) + ghost(gx, top); }
  const used = ex + U * (done ? .9 : 2.2), shift = Math.max(0, (w - used - pad * .4) / 2);
  return wrap(`<g transform="translate(${shift.toFixed(1)} 0)">${o}</g>`);
  function ghost(x, yy) { return `<g class="ghost">${L(x, yy + A, x + U * .5, yy, '#fff', 3)}${L(x + 2, yy + A + 8, x + U * .5 + 2, yy + 8, '#fff', 3)}${L(x + U * .5, yy, x + U * .5, yy - U * .3, '#fff', 3)}<circle cx="${x + U * .5}" cy="${yy - U * .3 - R}" r="${R}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 5"/></g>`; }
  function half(a, b, c, e) { const mx = (a + c) / 2, my = Math.min(b, e) - U * .42, an = Math.atan2(e - my, c - mx), h = 13; return `<path class="arc" d="M${a} ${b}Q${mx} ${my} ${c} ${e}" fill="none" stroke="#FFB648" stroke-width="2.6"/><path d="M${c} ${e}l${(-h * Math.cos(an - .5)).toFixed(1)} ${(-h * Math.sin(an - .5)).toFixed(1)}l${(h * .5 * Math.cos(an + .6)).toFixed(1)} ${(h * .5 * Math.sin(an + .6)).toFixed(1)}z" fill="#FFB648"/>`; }
  function hex(x, yy, r) { return `<polygon points="${[0, 1, 2, 3, 4, 5].map(i => (x + r * Math.sin(i * Math.PI / 3)).toFixed(1) + ',' + (yy - r * Math.cos(i * Math.PI / 3)).toFixed(1)).join(' ')}" fill="none" stroke="#fff" stroke-width="3"/>`; }
  function wrap(s) { return `<svg class="chain" viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" role="img" aria-label="${n ? `Your streak: a chain of ${n} unit${n > 1 ? 's' : ''}` : 'An initiator radical waiting for its first monomer'}">${s}</svg>`; }
}
