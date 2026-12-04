/**
 * Validação de conteúdo, SEO e comportamento do site construído.
 *
 * Complementa validate-a11y (acessibilidade) e validate-responsive (layout). Cada verificação tem um
 * identificador (ex.: "1-marca", "V4-curriculo") que corresponde ao plano de melhorias do site.
 * Usa a build em dist/ servida pelo `astro preview`, ou a URL em SITE_BASE_URL.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { chromium } from 'playwright';
import { astroCli } from './lib/astro-cli.mjs';
import YAML from 'yaml';

const root = process.cwd();
const dist = path.join(root, 'dist');
const baseUrl = process.env.SITE_BASE_URL ?? 'http://127.0.0.1:4332';
const startsServer = !process.env.SITE_BASE_URL;
const email = 'contato@felextech.com.br';
const whatsapp = 'https://wa.me/5511977039355';
const accent = 'rgb(110, 203, 255)';
// Mesmo valor do token --text-soft (#c9d6dd) em src/styles/tokens.css.
const textSoft = 'rgb(201, 214, 221)';

const results = [];
const check = (id, passed, detail = '') => results.push({ id, passed: Boolean(passed), detail });
const read = (file) => fs.readFileSync(path.join(dist, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(dist, file));

async function waitForServer() {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    try {
      if ((await fetch(baseUrl)).ok) return;
    } catch {
      // O preview ainda está iniciando.
    }
    await wait(300);
  }
  throw new Error(`O servidor não respondeu em ${baseUrl}.`);
}

/** Conta páginas de um PDF pelos objetos /Type /Page (sem /Pages). */
const pdfPages = (file) => (fs.readFileSync(file, 'latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;

let server;
let browser;

try {
  // ---------- Verificações estáticas sobre dist/ ----------
  const htmlFiles = ['index.html', 'en/index.html', 'cv/index.html', 'en/cv/index.html', '404.html'];
  for (const file of htmlFiles) {
    check(`W2-email-oculto ${file}`, exists(file) && !read(file).includes(email) && !/hotmail/.test(read(file)), 'endereço completo não pode estar no HTML');
  }

  for (const [file, lang] of [['index.html', 'pt'], ['en/index.html', 'en']]) {
    const html = read(file);
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const service = ld['@graph'].find((node) => node['@type'] === 'ProfessionalService');
    const offers = service?.hasOfferCatalog?.itemListElement ?? [];
    const faqLd = ld['@graph'].find((node) => node['@type'] === 'FAQPage');
    check(`V3-faq-estruturado ${lang}`, faqLd?.mainEntity?.length === 5 && faqLd.mainEntity.every((q) => q.name && q.acceptedAnswer?.text), `${faqLd?.mainEntity?.length ?? 0} perguntas`);
    check(`V3-dados-estruturados ${lang}`,
      service && offers.length === 4 && offers.every((offer) => offer.itemOffered?.['@type'] === 'Service' && offer.itemOffered.name) && !JSON.stringify(ld).includes(email),
      `${offers.length} serviços no catálogo`);
    const og = html.match(/property="og:image" content="([^"]+)"/)?.[1] ?? '';
    const expected = lang === 'en' ? 'og-felex-en.jpg' : 'og-felex.jpg';
    check(`V6-imagem-social ${lang}`, og.endsWith(`/images/${expected}`) && exists(`images/${expected}`), og);
    check(`W1-manifest-link ${lang}`, html.includes('rel="manifest" href="/site.webmanifest"'));
  }

  const manifest = JSON.parse(read('site.webmanifest'));
  const iconsOk = manifest.icons.every((icon) => exists(icon.src.slice(1)));
  check('W1-manifest', manifest.name && manifest.short_name === 'FelexTech' && manifest.icons.length >= 2 && iconsOk, `${manifest.icons.length} ícones`);

  const notFound = read('404.html');
  check('V5-pagina-404', notFound.includes('name="robots" content="noindex"') && notFound.includes('href="/"') && notFound.includes('href="/en/"') && notFound.includes('lang="en"'));
  const sitemap = read('sitemap-0.xml');
  check('V5/V4-fora-do-sitemap', !/404|\/cv\//.test(sitemap) && sitemap.includes('/en/'), 'sitemap sem 404 e sem /cv/');

  for (const file of ['curriculo-guilherme-felex.pdf', 'en/resume-guilherme-felex.pdf']) {
    const full = path.join(dist, file);
    const pages = exists(file) ? pdfPages(full) : 0;
    check(`V4-curriculo ${file}`, exists(file) && fs.statSync(full).size > 10_000 && pages >= 1 && pages <= 3, `${pages} página(s)`);
  }
  check('V4-curriculo-noindex', read('cv/index.html').includes('content="noindex"') && read('en/cv/index.html').includes('content="noindex"'));

  const dependabot = YAML.parse(fs.readFileSync(path.join(root, '.github/dependabot.yml'), 'utf8'));
  const ecosystems = dependabot.updates.map((update) => update['package-ecosystem']);
  check('V7-dependabot', dependabot.version === 2 && ecosystems.includes('npm') && ecosystems.includes('github-actions'), ecosystems.join(', '));

  // ---------- Verificações no navegador ----------
  if (startsServer) {
      const { port } = new URL(baseUrl);
    server = spawn(process.execPath, [astroCli, 'preview', '--host', '127.0.0.1', '--port', port], { cwd: root, stdio: 'ignore', windowsHide: true });
  }
  await waitForServer();
  browser = await chromium.launch({ channel: process.env.RESPONSIVE_BROWSER_CHANNEL ?? 'chrome', headless: true });

  for (const lang of ['pt', 'en']) {
    const pagePath = lang === 'pt' ? '/' : '/en/';
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(new URL(pagePath, baseUrl).href, { waitUntil: 'networkidle' });

    const data = await page.evaluate(() => {
      const style = (selector, prop) => {
        const element = document.querySelector(selector);
        return element ? getComputedStyle(element)[prop] : null;
      };
      const all = (selector) => [...document.querySelectorAll(selector)];
      const sectionIds = all('main > section[id]').map((section) => section.id);
      return {
        brand: document.querySelector('.brand-name')?.textContent?.trim(),
        footer: document.querySelector('.footer-brand strong')?.textContent?.trim(),
        h1: document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim(),
        diagram: all('.diagram-node text').map((node) => node.textContent),
        about: document.querySelector('.about-copy')?.textContent ?? '',
        // Formação, certificações e stack ficam só no currículo.
        recruiterBlocks: all('.stack-chips, .career-extra, .career-stack, .projects-contributions').length,
        careerSize: parseFloat(style('.career-title', 'fontSize')),
        projectsSize: parseFloat(style('.projects-intro h2', 'fontSize')),
        servicesBg: style('.services', 'backgroundImage'),
        ctaBg: style('.contact-link', 'backgroundColor'),
        bodyText: ['.project-story dd', '.process-list p', '.hire-models p', '.career-description', '.service-deliverables li']
          .map((selector) => ({ selector, size: parseFloat(style(selector, 'fontSize')), color: style(selector, 'color') })),
        kickers: all('.section-title, .hero-kicker, .contact-eyebrow, .item-number').length,
        sectionIds,
        outcomes: all('.service-outcome').length,
        serviceParagraphs: all('.expertise-item p').length,
        faqItems: all('.faq-item summary').length,
        footerWhatsapp: Boolean(document.querySelector('.footer-contact a[href^="https://wa.me/"]')),
        footerMail: document.querySelector('.footer-contact a[href^="mailto:"]')?.textContent?.trim(),
        fab: Boolean(document.querySelector('.whatsapp-fab[href^="https://wa.me/"]')),
        stories: all('.project-story').filter((story) => story.querySelectorAll('dd').length === 3).length,
        heroCta: document.querySelector('.hero .text-link')?.getAttribute('href'),
        navCta: document.querySelector('.site-nav .nav-cta')?.getAttribute('href'),
        langName: document.querySelector('.lang-switch')?.textContent?.replace(/\s+/g, ' ').trim(),
        whatsapp: all('a[href^="https://wa.me/"]').map((a) => a.getAttribute('href')),
        response: document.querySelector('.contact-response')?.textContent?.trim(),
        mailtos: all('a[href^="mailto:"]').map((a) => a.getAttribute('href')),
        emailText: document.querySelector('[data-copy-target]')?.textContent,
        cvLinks: all('a[download]').map((a) => a.getAttribute('href')),
        processMarkers: all('.process-list li').filter((li) => getComputedStyle(li, '::before').content !== 'none').length
      };
    });

    check(`1-marca ${lang}`, data.brand === 'FelexTech' && data.footer === 'FelexTech', `${data.brand} / ${data.footer}`);
    const heroOk = lang === 'pt' ? data.h1.includes('tiram o trabalho manual') : data.h1.includes('take manual work');
    const diagramOk = data.diagram.includes('ERP / SAP') && data.diagram.includes('WhatsApp') && !data.diagram.some((label) => /Marketplace/.test(label));
    check(`2-hero ${lang}`, heroOk && diagramOk, `${data.h1} | ${data.diagram.join(', ')}`);
    check(`5-sobre-sem-empresas ${lang}`, !/CSN|Biti9|Nubank|Sigma/.test(data.about));
    check(`8-hierarquia ${lang}`, data.careerSize < data.projectsSize * 0.75 && data.servicesBg.includes('gradient'), `trajetória ${data.careerSize}px × projetos ${data.projectsSize}px`);
    check(`9-home-sem-blocos-de-curriculo ${lang}`, data.recruiterBlocks === 0, `${data.recruiterBlocks} bloco(s)`);
    check(`10-cta-preenchido ${lang}`, data.ctaBg === accent, data.ctaBg);
    const smallText = data.bodyText.filter((item) => item.size < 15 || item.color !== textSoft);
    check(`11-legibilidade ${lang}`, smallText.length === 0, smallText.map((item) => `${item.selector} ${item.size}px ${item.color}`).join('; '));
    check(`12-sem-rotulos-numerados ${lang}`, data.kickers === 0, `${data.kickers} rótulo(s)`);
    check(`detalhe-como-trabalho ${lang}`, data.processMarkers === 4);

    // Conversão: contato logo depois dos casos, com chamada no hero e no menu.
    const ids = lang === 'pt'
      ? ['servicos', 'projetos', 'como-contratar', 'contato', 'sobre', 'trajetoria']
      : ['services', 'projects', 'how-to-hire', 'contact', 'about', 'career'];
    check(`C1-ordem-e-ancoras ${lang}`, data.sectionIds.join() === ids.join(), data.sectionIds.join(', '));
    check(`C2-cta-contato ${lang}`, data.heroCta === `#${ids[3]}` && data.navCta === `#${ids[3]}`, `${data.heroCta} | ${data.navCta}`);
    // Contato, rodapé e botão flutuante: os três links levam ao mesmo número.
    check(`C3-whatsapp ${lang}`, data.whatsapp.length === 3 && data.whatsapp.every((href) => href.startsWith(`${whatsapp}?text=`)) && data.footerWhatsapp && data.fab, data.whatsapp.length + ' links');
    check(`C7-servicos-enxutos ${lang}`, data.serviceParagraphs === 4, `${data.serviceParagraphs} parágrafo(s) nos cards`);
    check(`C8-como-contratar ${lang}`, data.faqItems === 5, `${data.faqItems} perguntas`);
    check(`C9-email-no-rodape ${lang}`, data.footerMail === email, data.footerMail ?? '');
    const responseText = lang === 'pt' ? 'Respondo em até 1 dia útil.' : 'I reply within 1 business day.';
    check(`C4-prazo-de-resposta ${lang}`, data.response === responseText, data.response ?? '');
    check(`C5-resultados ${lang}`, data.outcomes === 4 && data.stories === 4, `${data.outcomes} resultados, ${data.stories} casos completos`);
    check(`C6-idioma-nome-acessivel ${lang}`, data.langName?.startsWith(lang === 'pt' ? 'EN' : 'PT'), data.langName ?? '');

    const subject = lang === 'pt' ? 'Projeto%20FelexTech' : 'FelexTech%20project';
    check(`W2-email-montado ${lang}`,
      data.emailText === email && data.mailtos.length === 2 && data.mailtos.every((href) => href === `mailto:${email}?subject=${subject}`),
      data.mailtos.join(' | '));
    const cvExpected = lang === 'pt' ? '/curriculo-guilherme-felex.pdf' : '/en/resume-guilherme-felex.pdf';
    check(`V4-link-curriculo ${lang}`, data.cvLinks.length === 2 && data.cvLinks.every((href) => href === cvExpected) && (await fetch(new URL(cvExpected, baseUrl))).ok);

    // V8: sem permissão de área de transferência, o botão avisa e seleciona o email.
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('negado')) }, configurable: true });
    });
    await page.locator('.copy-email').click();
    await page.waitForFunction(() => /is-(copied|failed)/.test(document.querySelector('.copy-email')?.className ?? ''));
    const failed = await page.evaluate(() => ({
      state: document.querySelector('.copy-email')?.classList.contains('is-failed'),
      selection: window.getSelection()?.toString(),
      status: document.querySelector('[data-copy-status]')?.textContent
    }));
    check(`V8-copiar-falha ${lang}`, failed.state && failed.selection === email && failed.status, failed.status ?? '');
    await context.close();

    // V8: com permissão, o email vai para a área de transferência.
    const okContext = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
    const okPage = await okContext.newPage();
    await okPage.goto(new URL(pagePath, baseUrl).href, { waitUntil: 'networkidle' });
    await okPage.locator('.copy-email').click();
    // O clique dispara uma cópia assíncrona: espera o botão sair do estado inicial antes de conferir.
    await okPage.waitForFunction(() => /is-(copied|failed)/.test(document.querySelector('.copy-email')?.className ?? ''));
    const copied = await okPage.evaluate(async () => ({
      className: document.querySelector('.copy-email')?.className,
      clipboard: await navigator.clipboard.readText()
    }));
    check(`V8-copiar-ok ${lang}`, copied.className.includes('is-copied') && copied.clipboard === email, `${copied.className} | ${copied.clipboard}`);
    await okContext.close();

    // V8 e W2 no celular: cards alinhados ao título; sem JS o email aparece na forma legível.
    const mobile = await browser.newContext({ viewport: { width: 375, height: 812 }, javaScriptEnabled: false });
    const mobilePage = await mobile.newPage();
    await mobilePage.goto(new URL(pagePath, baseUrl).href);
    const mobileData = await mobilePage.evaluate(() => ({
      title: document.querySelector('#services-title')?.getBoundingClientRect().left,
      card: document.querySelector('.expertise-item')?.getBoundingClientRect().left,
      fallback: document.querySelector('[data-copy-target]')?.textContent
    }));
    check(`V8-alinhamento-celular ${lang}`, Math.abs(mobileData.title - mobileData.card) <= 1, `título ${mobileData.title}px, card ${mobileData.card}px`);
    check(`W2-sem-js ${lang}`, /\[(arroba|at)\]/.test(mobileData.fallback ?? ''), mobileData.fallback ?? '');
    await mobile.close();
  }

  const notFoundPage = await browser.newPage();
  const response = await notFoundPage.goto(new URL('/pagina-que-nao-existe', baseUrl).href);
  check('V5-404-servida', response.status() === 404 && (await notFoundPage.locator('h1').textContent()).includes('não encontrada'));
  await notFoundPage.close();
} finally {
  await browser?.close();
  server?.kill();
}

const failures = results.filter((result) => !result.passed);
for (const result of results) {
  console.log(`${result.passed ? 'ok  ' : 'FALHA'} ${result.id}${result.detail ? ` — ${result.detail}` : ''}`);
}
console.log(`\n${results.length - failures.length}/${results.length} verificações aprovadas.`);
if (failures.length) process.exit(1);
