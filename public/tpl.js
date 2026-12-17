/* Markup for the home page and the case pages. The browser uses it to draw the page,
   and the build (scripts/prerender.mjs) runs the same code so the HTML is already there for search engines. */
(function (w) {
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const pad = (n) => String(n).padStart(2, '0');
  const FL = () => Object.fromEntries(w.FIELDS);
  const fields = (p) => p.fields.map((f) => esc(FL()[f])).join(', ');
  const MAIN = ['hyundai-fod', 'kidsning-esg-dd', 'polaris-office', 'lotte-mart', 'knewit', 'zighang', 'niedu'];
  const href = (p, base) => `${base}projects/${p.slug}/`;

  /* selected work. base is the path back to the site root ('' on the home page) */
  const cards = (P, base = '') =>
    MAIN.map((s, i) => {
      const p = P.find((x) => x.slug === s);
      const n = P.indexOf(p);
      return `<article class="case grid rv" data-i="${n}">
    <div class="txt"><span class="lab">${pad(i + 1)}&emsp;${p.year}</span>
      <div><h3 class="d3"><span class="ul">${esc(p.title)}</span></h3><p>${esc(p.line)}</p></div>
      <div class="fig">${p.stat ? `<b>${esc(p.stat[0])}</b><span>${esc(p.stat[1])}</span>` : ''}</div>
      <div class="lab g">${fields(p)}${p.award ? `<br>${esc(p.award)}` : ''}</div>
      <a class="go" href="${href(p, base)}" data-i="${n}"><span>Read the case</span><i>→</i></a></div>
    <div class="frame"><video data-k="${s}" muted loop playsinline preload="none"></video></div>
  </article>`;
    }).join('');

  const index = (P, base = '') =>
    P.map((p, i) => `<li><a href="${href(p, base)}" data-i="${i}"><span class="lab n">${pad(i + 1)}</span><span class="lab y">${p.year}</span><span class="t">${esc(p.title)}</span><span class="l g5">${esc(p.line)}</span><span class="s">${p.stat ? esc(p.stat[0]) : ''}</span></a></li>`).join('');

  const xp = (E) => E.map((e) => `<div><span class="p lab">${esc(e[0])}</span><span class="o">${esc(e[1])}</span><span class="ro">${esc(e[2])}</span></div>`).join('');
  const tools = (T) => T.map((t) => `<div><span class="lab">${esc(t[0])}</span><p>${esc(t[1])}</p></div>`).join('');
  const links = (L) => L.map((l) => `<a href="${esc(l[1])}" target="_blank" rel="noopener me"><span class="ul">${esc(l[0])} ↗</span></a>`).join('');

  /* one case. On its own page (page: true) the next case is a link; in the home overlay it is a button */
  const blk = (t, h) => (h ? `<section class="blk grid"><h2 class="lab c1-3">${t}</h2><div class="body">${h}</div></section>` : '');
  const ul = (a) => (a && a.length ? `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '');
  const meta = (k, v, c) => (v ? `<div class="${c}"><span class="lab g">${k}</span>${esc(v)}</div>` : `<div class="${c}"></div>`);
  function caseBody(P, i, C, page = false) {
    const p = P[i];
    const nx = P[(i + 1) % P.length];
    const has = !!(C && C[p.slug]);
    return `
  <header class="hd grid"><span class="lab c1-3">${p.year}&emsp;${fields(p)}</span><span class="lab g c4-12">${esc(p.award || '')}</span><h1 class="d1">${esc(p.title)}</h1></header>
  <div class="grid">${has ? `<div class="frame"><video data-k="${p.slug}" muted loop playsinline autoplay></video></div>` : `<div class="frame ph"><b>${esc(p.stat ? p.stat[0] : p.year)}</b></div>`}</div>
  <div class="mt grid">
    ${meta(p.clientLabel || 'Client', p.client, 'c1-3')}
    ${meta('Period', p.period, 'c4-6')}
    ${meta('Role', p.role, 'c7-9')}
    ${meta('Tools &amp; methods', p.tools, 'c10-12')}
  </div>
  <div class="kf grid"><h2 class="lab c1-3">Summary</h2><p class="lead c4-9">${esc(p.line)}</p>${p.stat ? `<div class="c10-12"><b>${esc(p.stat[0])}</b><span class="small" style="display:block;margin-top:8px">${esc(p.stat[1])}</span></div>` : ''}</div>
  ${blk('My part', p.part ? `<p>${esc(p.part)}</p>` : '')}
  ${blk('Problem', p.problem ? `<p>${esc(p.problem)}</p>` : '')}
  ${blk('What I did', ul(p.did))}
  ${blk('Decisions', p.decisions && p.decisions.length ? `<div class="dec">${p.decisions.map((d) => `<div><h3>${esc(d[0])}</h3><p>${esc(d[1])}</p></div>`).join('')}</div>` : '')}
  ${blk('Outcome', ul(p.outcome))}
  ${blk('Limits', p.limits ? (Array.isArray(p.limits) ? ul(p.limits) : `<p>${esc(p.limits)}</p>`) : '')}
  <div class="nx grid"><span class="lab c1-3">Next case</span>${
    page
      ? `<a class="c4-12" href="../${nx.slug}/"><span class="d2 ul">${esc(nx.title)} →</span></a>`
      : `<button class="c4-12" data-go="${(i + 1) % P.length}"><span class="d2 ul">${esc(nx.title)} →</span></button>`
  }</div>`;
  }

  w.TPL = { esc, pad, MAIN, cards, index, xp, tools, links, caseBody };
})(window);
