import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Domínio publicado na Cloudflare. SITE_URL permite sobrescrever (ex.: testes).
  site: process.env.SITE_URL ?? 'https://felextech.com.br',
  output: 'static',
  // Português na raiz e inglês em /en/.
  i18n: {
    locales: ['pt', 'en'],
    defaultLocale: 'pt',
    routing: { prefixDefaultLocale: false }
  },
  // Ícones são embutidos como SVG na build; o sitemap liga as versões de cada idioma.
  integrations: [
    icon(),
    sitemap({
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en' } },
      // O currículo (/cv/) e a 404 são páginas utilitárias, fora das buscas.
      filter: (page) => !/\/(cv|404)\/?$/.test(new URL(page).pathname)
    })
  ],
  build: {
    assets: '_assets'
  }
});
