import { defineConfig } from 'astro/config';

export default defineConfig({
  // CSS da página vai embutido no HTML: evita um arquivo extra travando a primeira pintura
  build: { inlineStylesheets: 'always' },
});
