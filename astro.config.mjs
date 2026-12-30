// @ts-check
import { defineConfig } from 'astro/config';

const isStaging = process.env.ASTRO_STAGING === 'true';
const site =
  process.env.ASTRO_SITE ||
  (isStaging ? 'https://edwinhuertasp.github.io' : 'https://www.andresortega.co');
const base = process.env.ASTRO_BASE || (isStaging ? '/aocweb' : '/');

export default defineConfig({
  site,
  base,
  compressHTML: true,
  server: {
    host: true,
    port: 4321,
    allowedHosts: true,
  },
});
