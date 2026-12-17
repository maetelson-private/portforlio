// 빌드 뒤에 돈다 (npm run build). public/data.js와 public/tpl.js를 그대로 실행해서
//  1) 홈(dist/index.html)에 내용과 구조화 데이터를 미리 써 넣고
//  2) 사례마다 검색에 잡히는 페이지 dist/projects/<slug>/ 와 공유 이미지 dist/og/<slug>.png 를 만들고
//  3) AI 검색용 llms.txt, llms-full.txt 를 만든다
// 홈 화면은 지금처럼 자바스크립트로 다시 그리므로 보이는 모습은 그대로다.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const SITE = 'https://maetelson-private.github.io';
const HOME = `${SITE}/portforlio/`;
const DIST = resolve('dist');

const V = createHash('sha1').update(readFileSync('public/data.js')).update(readFileSync('public/tpl.js')).digest('hex').slice(0, 8);
// data.js, tpl.js를 브라우저처럼 실행
const win = {};
const ctx = vm.createContext({ window: win });
for (const f of ['public/data.js', 'public/tpl.js']) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
const { PROJECTS: P, SITE: S, CLIPS: C, EXPERIENCE: E, TOOLS, FIELDS, TPL: T } = win;
const FL = Object.fromEntries(FIELDS);
const esc = T.esc;
const caseUrl = (p) => `${HOME}projects/${p.slug}/`;
const fieldNames = (p) => p.fields.map((f) => FL[f]);

// "2026.10 – 2026.11" → "2026-10/2026-11"
const isoPeriod = (s = '') => {
  const m = [...s.matchAll(/(\d{4})\.(\d{2})/g)].map((x) => `${x[1]}-${x[2]}`);
  return m.length >= 2 ? `${m[0]}/${m[1]}` : m[0];
};
const clip = (s, n) => (s.length <= n ? s : `${s.slice(0, s.lastIndexOf(' ', n - 1))}…`);

/* ---------- structured data ---------- */
const PERSON_ID = `${HOME}#person`;
const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: S.name,
  alternateName: ['손하늘', 'Maetelson'],
  givenName: 'Haneul',
  familyName: 'Son',
  url: HOME,
  image: `${HOME}og.png`,
  email: `mailto:${S.email}`,
  description: S.intro,
  jobTitle: 'Founder & CEO, KNEWIT',
  worksFor: { '@type': 'Organization', name: 'KNEWIT' },
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Ewha Womans University', url: 'https://www.ewha.ac.kr' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Ewha Womans University', url: 'https://www.ewha.ac.kr' },
  homeLocation: { '@type': 'Place', name: 'Seoul, South Korea' },
  knowsAbout: [
    'Business strategy',
    'Investment due diligence',
    'ESG due diligence',
    'Data analysis',
    'Market research',
    'UX design',
    'Product planning',
    'Frontend development',
  ],
  sameAs: S.links.map((l) => l[1]),
};
const personRef = { '@id': PERSON_ID, '@type': 'Person', name: S.name, url: HOME };

const work = (p, full) => ({
  '@type': 'CreativeWork',
  '@id': `${caseUrl(p)}#work`,
  name: p.title,
  url: caseUrl(p),
  abstract: p.line,
  ...(full && p.problem ? { description: p.problem } : {}),
  image: `${HOME}og/${p.slug}.png`,
  dateCreated: String(p.year),
  ...(isoPeriod(p.period) ? { temporalCoverage: isoPeriod(p.period) } : {}),
  creator: personRef,
  genre: fieldNames(p),
  ...(p.tools ? { keywords: p.tools } : {}),
  ...(p.award ? { award: p.award } : {}),
  inLanguage: 'en',
});

const homeGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${HOME}#website`, url: HOME, name: S.name, alternateName: '손하늘 포트폴리오', inLanguage: 'en', publisher: { '@id': PERSON_ID } },
    {
      '@type': 'ProfilePage',
      '@id': `${HOME}#page`,
      url: HOME,
      name: `${S.name} (손하늘) | Portfolio`,
      inLanguage: 'en',
      isPartOf: { '@id': `${HOME}#website` },
      mainEntity: { '@id': PERSON_ID },
      dateModified: new Date().toISOString(),
      hasPart: { '@id': `${HOME}#work` },
    },
    person,
    {
      '@type': 'ItemList',
      '@id': `${HOME}#work`,
      name: 'Projects',
      numberOfItems: P.length,
      itemListElement: P.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: caseUrl(p), name: p.title })),
    },
  ],
};

const caseGraph = (p) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': caseUrl(p),
      url: caseUrl(p),
      name: `${p.title} | ${S.name}`,
      description: p.line,
      inLanguage: 'en',
      isPartOf: { '@id': `${HOME}#website` },
      about: { '@id': `${caseUrl(p)}#work` },
      author: personRef,
      primaryImageOfPage: `${HOME}og/${p.slug}.png`,
      breadcrumb: { '@id': `${caseUrl(p)}#breadcrumb` },
    },
    work(p, true),
    {
      '@type': 'BreadcrumbList',
      '@id': `${caseUrl(p)}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: S.name, item: HOME },
        { '@type': 'ListItem', position: 2, name: 'Work', item: `${HOME}#index` },
        { '@type': 'ListItem', position: 3, name: p.title, item: caseUrl(p) },
      ],
    },
  ],
});

const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

/* ---------- 1) home ---------- */
let home = readFileSync(resolve(DIST, 'index.html'), 'utf8');
// 브라우저가 예전 data.js, tpl.js를 캐시에서 쓰지 않도록 내용 해시를 붙인다
home = home.replace('src="data.js"', `src="data.js?v=${V}"`).replace('src="tpl.js"', `src="tpl.js?v=${V}"`);
const fill = (from, to) => {
  if (!home.includes(from)) throw new Error(`prerender: home page has no ${from}`);
  home = home.replace(from, () => to);
};
fill('<!--jsonld-->', ld(homeGraph));
fill('<div id="cases"></div>', `<div id="cases">${T.cards(P)}</div>`);
fill('<ol class="ix c1-12" id="ix"></ol>', `<ol class="ix c1-12" id="ix">${T.index(P)}</ol>`);
fill('<p class="lead c4-9 rv" id="intro"></p>', `<p class="lead c4-9 rv" id="intro">${esc(S.intro)}</p>`);
fill('<span id="school"></span>', `<span id="school">${esc(S.school)}</span>`);
fill('<div class="xp" id="xp"></div>', `<div class="xp" id="xp">${T.xp(E)}</div>`);
fill('<div class="tl" id="tools"></div>', `<div class="tl" id="tools">${T.tools(TOOLS)}</div>`);
fill('<button class="mail" id="mail" title="Copy address"></button>', `<button class="mail" id="mail" title="Copy address">${esc(S.email)}</button>`);
fill('<div class="links" id="links"></div>', `<div class="links" id="links">${T.links(S.links)}</div>`);
writeFileSync(resolve(DIST, 'index.html'), home);

/* ---------- 2) case pages ---------- */
// 홈의 CSS를 파일 하나로 빼서 사례 페이지가 같이 쓴다 (fonts/ 경로는 dist 기준이라 그대로 맞는다)
const css = [...home.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).sort((a, b) => b.length - a.length)[0];
writeFileSync(resolve(DIST, 'site.css'), css);

const caseHead = (p) => {
  const title = `${p.title} | ${S.name}`;
  // 한 줄 요약이 짧으면 내 역할이나 문제 정의를 이어 붙여 검색 결과 설명을 채운다
  const desc = p.line.length < 110 ? clip(`${p.line}. ${p.part || p.problem || ''}`.trim(), 170) : clip(p.line, 200);
  const img = `${HOME}og/${p.slug}.png`;
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="${esc(S.name)}">
<meta name="theme-color" content="#ffffff">
<link rel="canonical" href="${caseUrl(p)}">
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">
<link rel="alternate" type="text/plain" href="../../llms.txt" title="Plain-text summary for AI assistants">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${esc(S.name)}">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${caseUrl(p)}">
<meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.title)}, a case by ${esc(S.name)}">
<meta property="article:author" content="${HOME}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<link rel="stylesheet" href="../../site.css">
${ld(caseGraph(p))}`;
};

const casePage = (p, i) => {
  const prev = P[(i - 1 + P.length) % P.length];
  const next = P[(i + 1) % P.length];
  return `<!DOCTYPE html>
<html lang="en">
<head>
${caseHead(p)}
</head>
<body class="pg">
<article class="cp on" id="cp">
  <div class="bar grid">
    <span class="lab c1-3"><a href="../../"><span class="ul">${esc(S.name)}</span></a><span class="cn">&emsp;Case ${T.pad(i + 1)} / ${P.length}</span></span>
    <span class="tt c4-9">${esc(p.title)}</span>
    <nav class="c10-12" aria-label="Cases"><a href="../${prev.slug}/" rel="prev"><span class="ul">← Prev</span></a><a href="../${next.slug}/" rel="next"><span class="ul">Next →</span></a><a href="../../#index"><span class="ul">All work</span></a></nav>
  </div>
  <main id="cb">${T.caseBody(P, i, C, true)}</main>
  <footer class="grid lab g" style="padding-block:24px"><span class="c1-3">© ${new Date().getFullYear()} ${esc(S.name)}</span><span class="c4-12"><a href="../../#about"><span class="ul">About</span></a>&emsp;<a href="../../#contact"><span class="ul">Contact</span></a></span></footer>
</article>
<script src="../../data.js?v=${V}"></script>
<script>
/* video: local greyscale file first, then the online copy */
document.querySelectorAll('video[data-k]').forEach(function(v){var c=window.CLIPS[v.dataset.k],f=v.closest('.frame');if(!c){f&&f.classList.add('nv');return}
  var t=0,s=['../../media/'+c.file,c.src];function n(){if(t>=s.length){f&&f.classList.add('nv');return}v.src=s[t++]}
  v.muted=true;v.addEventListener('error',n);n();v.play().catch(function(){})});
document.addEventListener('keydown',function(e){if(e.target.closest('input,textarea'))return;
  if(e.key==='Escape')location.href='../../#index';if(e.key==='ArrowRight')location.href='../${next.slug}/';if(e.key==='ArrowLeft')location.href='../${prev.slug}/'});
</script>
</body>
</html>
`;
};

P.forEach((p, i) => {
  const dir = resolve(DIST, 'projects', p.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, 'index.html'), casePage(p, i));
});

// 새 홈에 없는 예전 디자인의 보관 페이지는 검색에서 뺀다 (주소는 살려 둔다)
for (const d of readdirSync(resolve(DIST, 'projects'))) {
  const f = resolve(DIST, 'projects', d, 'index.html');
  if (P.some((p) => p.slug === d) || !existsSync(f)) continue;
  const html = readFileSync(f, 'utf8');
  if (html.includes('http-equiv="refresh"') || html.includes('name="robots"')) continue;
  writeFileSync(f, html.replace('<head>', '<head><meta name="robots" content="noindex, follow">'));
}

/* ---------- share images in the site's look ---------- */
const font = (w) => readFileSync(resolve(`node_modules/pretendard/dist/public/static/Pretendard-${w}.otf`));
const fonts = [
  { name: 'P', data: font('Regular'), weight: 400, style: 'normal' },
  { name: 'P', data: font('SemiBold'), weight: 600, style: 'normal' },
  { name: 'P', data: font('Black'), weight: 900, style: 'normal' },
];
const h = (type, style, children) => ({ type, props: { style, children } });
const row = (style, children) => h('div', { display: 'flex', ...style }, children);

async function og(p, i) {
  const size = p.title.length <= 12 ? 148 : p.title.length <= 22 ? 112 : p.title.length <= 34 ? 84 : 68;
  const tree = h('div', { width: 1200, height: 630, display: 'flex', position: 'relative', background: '#fff', color: '#000', fontFamily: 'P' }, [
    h('div', { position: 'absolute', top: 0, left: 48, right: 48, bottom: 40, display: 'flex', flexDirection: 'column' }, [
      row({ height: 56, alignItems: 'center', borderBottom: '1.5px solid #000', fontSize: 18 }, [
        h('div', { width: 282, fontWeight: 600 }, S.name),
        h('div', { flex: 1, color: '#6e6e6e' }, fieldNames(p).join(', ')),
        h('div', { color: '#6e6e6e' }, `Case ${T.pad(i + 1)} / ${P.length}  ·  ${p.year}`),
      ]),
      h('div', { marginTop: 36, fontSize: size, fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.03em', display: 'flex' }, p.title),
      row({ marginTop: 'auto', alignItems: 'flex-end', borderTop: '1.5px solid #000', paddingTop: 22 }, [
        h('div', { width: 282, display: 'flex', flexDirection: 'column', paddingRight: 24 }, p.stat
          ? [h('div', { fontSize: 56, fontWeight: 900, lineHeight: 0.9, letterSpacing: '-0.02em' }, p.stat[0]),
             h('div', { marginTop: 10, fontSize: 16, lineHeight: 1.35, color: '#6e6e6e' }, p.stat[1])]
          : [h('div', { fontSize: 18, color: '#6e6e6e' }, 'Portfolio')]),
        h('div', { flex: 1, fontSize: 26, lineHeight: 1.3, letterSpacing: '-0.01em', display: 'block', lineClamp: 4 }, p.line),
      ]),
    ]),
  ]);
  const svg = await satori(tree, { width: 1200, height: 630, fonts });
  mkdirSync(resolve(DIST, 'og'), { recursive: true });
  writeFileSync(resolve(DIST, 'og', `${p.slug}.png`), new Resvg(svg).render().asPng());
}
for (const [i, p] of P.entries()) await og(p, i);

/* ---------- 3) llms.txt / llms-full.txt ---------- */
const main = T.MAIN.map((s) => P.find((p) => p.slug === s));
const rest = P.filter((p) => !T.MAIN.includes(p.slug));
const lineOf = (p) => `- [${p.title}](${caseUrl(p)}) (${p.period || p.year}; ${fieldNames(p).join(', ')}): ${p.line}.${p.part ? ` My part: ${p.part}` : ''}${p.award ? ` Award: ${p.award}.` : ''}`;
const profile = `# ${S.name} (손하늘)

> ${S.intro}

- Portfolio: ${HOME}
- Education: ${S.school}
- Contact: ${S.email}
${S.links.map((l) => `- ${l[0]}: ${l[1]}`).join('\n')}
- Fields: ${FIELDS.map((f) => f[1]).join(', ')}`;

const llms = `${profile}

## Selected cases

${main.map(lineOf).join('\n')}

## Other projects

${rest.map(lineOf).join('\n')}

## Experience

${E.map((e) => `- ${e[0]} ${e[1]}: ${e[2]}`).join('\n')}

## Tools

${TOOLS.map((t) => `- ${t[0]}: ${t[1]}`).join('\n')}

## Optional

- [Full text of every case](${HOME}llms-full.txt)
`;

const full = (p) => {
  const out = [`## ${p.title}`, '', `URL: ${caseUrl(p)}`, `Summary: ${p.line}`];
  for (const [k, v] of [['Period', p.period], ['Client', p.client], ['Role', p.role], ['Tools and methods', p.tools], ['Fields', fieldNames(p).join(', ')], ['Award', p.award], ['Headline figure', p.stat && `${p.stat[0]} (${p.stat[1]})`]])
    if (v) out.push(`${k}: ${v}`);
  if (p.part) out.push('', '### My part', '', p.part);
  if (p.problem) out.push('', '### Problem', '', p.problem);
  if (p.did?.length) out.push('', '### What I did', '', ...p.did.map((x) => `- ${x}`));
  if (p.decisions?.length) out.push('', '### Decisions', '', ...p.decisions.map((d, n) => `${n + 1}. ${d[0]}. ${d[1]}`));
  if (p.outcome?.length) out.push('', '### Outcome', '', ...p.outcome.map((x) => `- ${x}`));
  if (p.limits) out.push('', '### Limits', '', ...(Array.isArray(p.limits) ? p.limits.map((x) => `- ${x}`) : [p.limits]));
  return out.join('\n');
};
const llmsFull = `${profile}

${P.map(full).join('\n\n')}
`;
writeFileSync(resolve(DIST, 'llms.txt'), llms);
writeFileSync(resolve(DIST, 'llms-full.txt'), llmsFull);

if (!existsSync(resolve(DIST, 'sitemap-0.xml'))) throw new Error('prerender: sitemap missing');
console.log(`prerender: home + ${P.length} case pages, ${P.length} share images, llms.txt`);
