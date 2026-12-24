import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';

const mode = process.env.CATALOG_MODE ?? 'public';
if (!['public', 'demo'].includes(mode)) throw Error('Unknown CATALOG_MODE: ' + mode);
const demo = mode === 'demo';
const site = process.env.PUBLIC_SITE_URL || 'http://localhost:4321';
const origin = new URL(site);
if (demo && (!['http:', 'https:'].includes(origin.protocol) ||
    !['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname))) {
  throw Error('Demo requires a loopback site origin');
}
export default defineConfig({
  site,
  base: origin.pathname,
  outDir: demo ? './dist-demo' : './dist',
  trailingSlash: 'always',
  integrations: demo ? [] : [sitemap({filter: url => !/\/(404|privacy-policy|request-quote)\/?$/.test(new URL(url).pathname)})],
  devToolbar: {enabled:false},
  vite: {plugins:[tailwind()], define:{'import.meta.env.CATALOG_DEMO': JSON.stringify(demo)}},
});
