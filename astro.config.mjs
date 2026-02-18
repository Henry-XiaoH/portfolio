// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://huxiao.github.io',
  base: '/portfolio',
  vite: {
    plugins: [tailwindcss()]
  }
});
