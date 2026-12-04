import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const isUserPage = repository.endsWith('.github.io');

export default defineConfig({
  // Domínio principal (Cloudflare). A cópia no GitHub Pages aponta para ele via canonical.
  site: process.env.SITE_URL ?? 'https://felextech.com.br',
  base: repository && !isUserPage ? `/${repository}` : '/',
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
