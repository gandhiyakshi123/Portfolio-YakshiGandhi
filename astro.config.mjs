// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages project site:
// https://gandhiyakshi123.github.io/Portfolio-YakshiGandhi/
export default defineConfig({
  site: 'https://gandhiyakshi123.github.io',
  base: '/Portfolio-YakshiGandhi',
  vite: {
    plugins: [tailwindcss()],
  },
});
