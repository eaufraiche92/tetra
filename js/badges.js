/* One small badge per game. Grey: not played. Blue outline: started. Green: three stars. */
const ICON = {
  quiz: '<path d="M8.500 9a3.500 3.500 0 1 1 5.200 3.100c-1.100.6-1.700 1.200-1.700 2.400"/><path d="M12 18v.01"/>',
  match: '<circle cx="6.500" cy="7" r="2"/><circle cx="17.500" cy="17" r="2"/><path d="M8.200 8.600l7.600 6.800M17.500 7v.01M6.500 17v.01"/>',
  rank: '<path d="M6.500 18v-4M12 18v-8M17.500 18V6"/>',
  mech: '<path d="M5.500 16C6 6.500 16.500 5 17.500 13.500"/><path d="M14 12l3.700 4.300L20 11.200"/>',
  mo: '<path d="M4.500 18.500h15M9.500 15.500V6M7 8.500L9.500 6M14.500 6v9.500M17 13l-2.500 2.500"/>',
  build: '<path d="M8.500 5.500h-3v13h3M15.500 5.500h3v13h-3M10 12h4"/>',
  calc: '<path d="M6 9h5M8.500 6.500v5M14 9h4.500M6.500 15.500l4 4M10.500 15.500l-4 4M14 16h4.500M14 19h4.500"/>',
  draw: '<path d="M5.500 18.500l1-4L15.500 5.500l3 3L9.500 17.500zM13.500 7.500l3 3"/>'
};
const icon = (id, n) => `<i class="bdg ${n >= 3 ? 'won' : n ? 'part' : ''}" aria-hidden="true"><svg viewBox="0 0 24 24">${ICON[id]}</svg></i>`;
const best = (c, m) => Store.s.best[c.id]?.[m.id] || 0;
const won = c => modesOf(c).filter(m => best(c, m) >= 3).length, complete = c => won(c) === modesOf(c).length;
const badges = c => `<span class="bdgs" title="${modesOf(c).map(m => `${m.t}: ${best(c, m)} of 3 stars`).join('\n')}">${modesOf(c).map(m => icon(m.id, best(c, m))).join('')}<span class="vh">${won(c)} of ${modesOf(c).length} games mastered</span></span>`;
const seal = '<svg class="seal" viewBox="0 0 40 44" aria-hidden="true"><path d="M20 2l17.300 10v20L20 42 2.700 32V12z"/><path class="ck" d="M12 22.500l5.700 5.700L28.500 16.500"/></svg>';
/* ring around a chapter: the share of its stars already won */
const ring = c => { const p = stars(c) / maxStars(c), L = 2 * Math.PI * 52; return `<svg class="ring" viewBox="0 0 108 108" aria-hidden="true"><circle cx="54" cy="54" r="52"/>${p ? `<circle class="pr" cx="54" cy="54" r="52" stroke-dasharray="${(L * p).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 54 54)"/>` : ''}</svg>`; };
