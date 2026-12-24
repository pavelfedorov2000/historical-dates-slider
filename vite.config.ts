import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const LAYERS = ['app', 'pages', 'widgets', 'entities', 'shared'];

export default defineConfig({
  // Относительные пути: сборка работает и в корне домена, и в подпапке GitHub Pages
  base: './',
  plugins: [react()],
  resolve: {
    alias: Object.fromEntries(
      LAYERS.map((layer) => [
        `@${layer}`,
        fileURLToPath(new URL(`./src/${layer}`, import.meta.url)),
      ]),
    ),
  },
});
