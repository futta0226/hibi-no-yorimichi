import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// GitHub Pages のワークフローでは実際の公開先を受け取る。ローカルは / で起動。
const site = process.env.SITE_URL?.trim();
const base = process.env.BASE_PATH?.trim() || '/';

export default defineConfig({
  output: 'static',
  ...(site ? { site: new URL(site).origin } : {}),
  base,
  trailingSlash: 'always',
  integrations: [mdx()],
  devToolbar: { enabled: false },
});
