import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // TODO: 도메인이 정해지면 바꾸기
  site: 'https://jeongtae.com',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: { shikiConfig: { theme: 'github-light', wrap: true } },
});
