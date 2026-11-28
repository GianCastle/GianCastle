import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { SITES } from '@giancastle/ui/sites';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: SITES.blog,
  trailingSlash: 'always',
  integrations: [react(), sitemap({ filter: page => !page.includes('/admin/') })],
  vite: { plugins: [tailwindcss()] },
});
