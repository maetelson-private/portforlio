// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { MOVED_MAP } from './src/data/moved.ts';

// GitHub Pages: https://maetelson-private.github.io/portforlio/
const HOME = 'https://maetelson-private.github.io/portforlio/';
// 사례 페이지(/projects/<slug>/)는 빌드 뒤 scripts/prerender.mjs가 public/data.js로 만든다
const CASES = [...new Set(Object.values(MOVED_MAP))].map((s) => `${HOME}projects/${s}/`);
// 사이트맵에는 홈과 사례 페이지만 넣는다 (리다이렉트, 예전 디자인의 보관 페이지는 뺀다)
const indexable = new Set([HOME, ...CASES]);

export default defineConfig({
  site: 'https://maetelson-private.github.io',
  base: '/portforlio',
  trailingSlash: 'ignore',
  // 홈은 public/index.html(한 페이지 포폴). 예전 About 주소와 이름이 바뀐 사례 주소만 넘긴다
  redirects: {
    '/about': '/portforlio/#about',
    ...Object.fromEntries(
      Object.entries(MOVED_MAP)
        .filter(([id, slug]) => id !== slug)
        .map(([id, slug]) => [`/projects/${id}`, `/portforlio/projects/${slug}/`]),
    ),
  },
  integrations: [sitemap({ customPages: [HOME, ...CASES], filter: (page) => indexable.has(page) })],
});
