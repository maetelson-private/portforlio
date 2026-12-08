// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { MOVED_MAP } from './src/data/moved.ts';

// 예전 분야별 주소(/strategy/ 등)는 홈 필터로 넘기는 리다이렉트라 사이트맵에서 뺀다
const redirects = /\/(strategy|investment|data|design|development)\/?$/;

// GitHub Pages: https://maetelson-private.github.io/portforlio/
export default defineConfig({
  site: 'https://maetelson-private.github.io',
  base: '/portforlio',
  trailingSlash: 'ignore',
  // 홈은 public/index.html(한 페이지 포폴). 예전 About·프로젝트 상세 주소는 새 홈으로 넘긴다
  redirects: {
    '/about': '/portforlio/#about',
    ...Object.fromEntries(Object.entries(MOVED_MAP).map(([id, h]) => [`/projects/${id}`, `/portforlio/#${h}`])),
  },
  integrations: [sitemap({ filter: (page) => !redirects.test(page), customPages: ['https://maetelson-private.github.io/portforlio/'] })],
});
