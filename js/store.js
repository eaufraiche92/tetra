/* Saved progress. Everything goes through Store, so an online leaderboard can plug in here later. */
const DAY = 864e5;
const dstr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dnum = s => Math.round(Date.UTC(+s.slice(0, 4), s.slice(5, 7) - 1, +s.slice(8, 10)) / DAY);
const dfrom = n => new Date(n * DAY).toISOString().slice(0, 10);
const Store = (() => {
  const KEY = 'tetra.v1', OLD = 'curly.v1';
  const blank = { best: {}, miss: {}, days: {}, frozen: [], tempo: 0, prog: null, longest: 0, sound: false };
  let s = { ...blank };
  try { s = { ...blank, ...JSON.parse(localStorage.getItem(KEY) || localStorage.getItem(OLD) || '{}') }; } catch (e) { /* storage blocked: play without saving */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* same */ } };
  const on = n => s.days[dfrom(n)] || s.frozen.includes(dfrom(n));
  /* TEMPO pauses a chain: each one covers a single missed day. */
  function repair() {
    const t = dnum(dstr()); let last = t - 1;
    while (!on(last) && last > t - 4) last--;
    const gap = t - 1 - last;
    if (gap > 0 && on(last) && gap <= s.tempo) {
      for (let n = last + 1; n < t; n++) s.frozen.push(dfrom(n));
      s.tempo -= gap; s.saved = gap; save(); return gap;
    }
    return 0;
  }
  function streak() {
    const t = dnum(dstr()); let n = s.days[dfrom(t)] ? t : t - 1, c = 0;
    while (on(n)) { if (s.days[dfrom(n)]) c++; n--; }
    return c;
  }
  return {
    get s() { return s; }, save, repair, streak,
    today: () => s.days[dstr()],
    finishDay(score, total, sec) {
      const d = dstr(); if (s.days[d]) return { gained: false };
      s.days[d] = { s: score, t: total, sec }; s.prog = null; s.saved = 0;
      const n = streak(); s.longest = Math.max(s.longest, n);
      const gained = n % 7 === 0 && s.tempo < 2; if (gained) s.tempo++;
      save(); return { n, gained };
    },
    star(ch, mode, v) { const b = s.best[ch] = s.best[ch] || {}; if (v > (b[mode] || 0)) { b[mode] = v; save(); return true; } return false; },
    mark(id, ok) { if (ok) delete s.miss[id]; else s.miss[id] = 1; save(); },
    lastDays(k) { const out = []; let n = dnum(dstr()); if (!s.days[dfrom(n)]) n--; while (on(n) && out.length < k) { out.unshift(s.days[dfrom(n)] ? { ...s.days[dfrom(n)] } : { frozen: true }); n--; } return out; }
  };
})();
