// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.andresortega.co',
  compressHTML: true,
  server: {
    host: true,
    port: 4321,
    allowedHosts: true,
  },
});
