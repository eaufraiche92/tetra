/* Course pages: reading only */
const frac = s => fmt(s).replace(/&amp;nbsp;/g, '&nbsp;').replace(/\[\[(.+?)\/\/(.+?)\]\](?!\])/g, '<span class="frac"><span>$1</span><span>$2</span></span>');
const cell = x => x[0] === '#' ? fig(x.slice(1), .95) : fmt(x);
const mech = (k, label) => { const f = FIG[k]; return `<div class="wide" tabindex="0" role="group" aria-label="${label}"><svg class="fig" style="width:${f[0]}px;min-width:${Math.round(f[0] * .72)}px" viewBox="${f[2]}" role="img" aria-label="${label}">${f[3]}</svg></div>`; };
function block(b, title) {
  if (typeof b === 'string') return `<p>${fmt(b)}</p>`;
  if (b.l) return `<ul>${b.l.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>`;
  if (b.n) return `<ol>${b.n.map(x => `<li>${fmt(x)}</li>`).join('')}</ol>`;
  if (b.k) return `<p class="keypt">${fmt(b.k)}</p>`;
  if (b.e) return `<p class="eq">${frac(b.e)}</p>`;
  if (b.m) return `<figure>${mech(b.m, 'Mechanism: ' + title.replace(/[_^{}]/g, ''))}${b.c ? `<figcaption>${fmt(b.c)}</figcaption>` : ''}</figure>`;
  if (b.f) return `<figure><div class="line">${b.r ? ranked(b.f, 1, b.r) : b.f.map(f => named(f, 1.1)).join('')}</div>${b.c ? `<figcaption>${fmt(b.c)}</figcaption>` : ''}</figure>`;
  if (b.t) return `<div class="scroll" tabindex="0" role="group" aria-label="Table: ${title.replace(/[_^{}]/g, '')}"><table><thead><tr>${b.t[0].map(x => `<th scope="col">${fmt(x)}</th>`).join('')}</tr></thead><tbody>${b.t.slice(1).map(r => `<tr>${r.map(x => `<td>${cell(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (b.g) { const d = CH.flatMap(c => c.decks).find(x => x.id === b.g); return `<ul class="deck">${d.items.map(x => `<li>${fig(x[0], .95)}<span><b>${fmt(x[1])}</b>${x[2] ? `<small>${fmt(x[2])}</small>` : ''}</span></li>`).join('')}</ul>`; }
  return '';
}
function courseHome() {
  main.innerHTML = `<div class="wrap chome"><h1>The course</h1><p class="lead">Everything to know by heart, chapter by chapter. Just reading, no questions.</p><ol>${CH.map(c => `<li><a href="#/course/${c.id}"><span class="pic">${fig(c.fig, .8, '')}</span><span><strong>${c.t}</strong><small>${COURSE[c.id].map(s => fmt(s.h)).join(', ')}</small></span></a></li>`).join('')}</ol></div>`;
}
function lesson(id, at) {
  const i = CH.findIndex(c => c.id === id); if (i < 0) return courseHome();
  const c = CH[i], L = COURSE[id], p = CH[i - 1], n = CH[i + 1];
  main.innerHTML = `<div class="wrap lesson"><aside><a class="back" href="#/course">All lessons</a><nav aria-label="In this lesson"><ol>${L.map((s, k) => `<li><a href="#/course/${id}/${k}">${fmt(s.h)}</a></li>`).join('')}</ol></nav></aside><article><h1>${c.t}</h1><p class="sub">${c.sub}. Slides ${c.course}.</p>${L.map((s, k) => `<section id="s${k}"><h2>${fmt(s.h)}</h2>${s.b.map(b => block(b, s.h)).join('')}</section>`).join('')}<nav class="pn" aria-label="Lessons">${p ? `<a href="#/course/${p.id}"><small>Previous</small>${p.t}</a>` : '<span></span>'}${n ? `<a class="nx" href="#/course/${n.id}"><small>Next</small>${n.t}</a>` : ''}</nav><p class="pgo"><a href="#/c/${id}">Practise this chapter</a></p></article></div>`;
  const links = $$('.lesson aside li a'), secs = $$('.lesson section');
  const spy = () => { if (!document.contains(secs[0])) return removeEventListener('scroll', spy); let k = 0; secs.forEach((s, j) => { if (s.getBoundingClientRect().top < 150) k = j; }); links.forEach((a, j) => a.toggleAttribute('aria-current', j === k)); };
  addEventListener('scroll', spy, { passive: true }); spy();
  if (at !== undefined && secs[+at]) return () => secs[+at].scrollIntoView();
}
