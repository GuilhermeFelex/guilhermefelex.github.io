import { getRelativeLocaleUrl } from 'astro:i18n';

/** Idiomas publicados. A chave é o código usado nas rotas (`/` e `/en/`). */
export const languages = {
  pt: { htmlLang: 'pt-BR', ogLocale: 'pt_BR', short: 'PT' },
  en: { htmlLang: 'en', ogLocale: 'en_US', short: 'EN' }
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'pt';

/** URL da página inicial de um idioma, já considerando o `base` do GitHub Pages. */
export const homeUrl = (lang: Lang) => getRelativeLocaleUrl(lang);

export const otherLang = (lang: Lang): Lang => (lang === 'pt' ? 'en' : 'pt');

/** Âncoras das seções no idioma da página (ex.: /#servicos e /en/#services). */
export const anchors = {
  pt: { services: 'servicos', projects: 'projetos', hire: 'como-contratar', contact: 'contato', about: 'sobre', career: 'trajetoria' },
  en: { services: 'services', projects: 'projects', hire: 'how-to-hire', contact: 'contact', about: 'about', career: 'career' }
} as const satisfies Record<Lang, Record<string, string>>;

const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

/** PDF do currículo gerado na build por scripts/build-cv.mjs a partir das páginas /cv/ e /en/cv/. */
export const cvFiles: Record<Lang, string> = {
  pt: 'curriculo-guilherme-felex.pdf',
  en: 'en/resume-guilherme-felex.pdf'
};

export const cvUrl = (lang: Lang) => `${base}${cvFiles[lang]}`;
