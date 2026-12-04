import type { Lang } from './ui';

/**
 * Textos da página por idioma. O português define o formato; o inglês precisa ter as mesmas chaves.
 * Dados que não mudam com o idioma (email, WhatsApp, redes, stack) ficam em src/data/site.ts.
 *
 * Sistemas corporativos aparecem com nomes descritivos (ex.: "sistema de logística rodoviária"),
 * nunca pelo nome interno do produto.
 */
const pt = {
  meta: {
    title: 'FelexTech | Guilherme Felex — Integração, Automação e IA',
    description: 'FelexTech, por Guilherme Felex: automação, integrações, sistemas internos e IA aplicada para tirar o trabalho manual da sua operação. Resposta em até 1 dia útil.',
    imageAlt: 'FelexTech — Integração, Automação e IA',
    role: 'Analista de Dados e Automação Sênior'
  },
  skipLink: 'Ir para o conteúdo',
  header: {
    brandLabel: 'FelexTech — voltar ao início',
    menu: 'Menu',
    navLabel: 'Navegação principal',
    nav: { services: 'Serviços', projects: 'Projetos', about: 'Sobre', career: 'Trajetória', contact: 'Contato' },
    switchLabel: 'Read this page in English'
  },
  hero: {
    location: 'São Paulo, Brasil',
    titleStart: 'Automação e integrações que',
    titleAccent: 'tiram o trabalho manual',
    titleEnd: 'da sua operação.',
    lead: 'Pela FelexTech, ajudo empresas a conectar sistemas, automatizar rotinas e aplicar IA em processos que ainda dependem de trabalho manual. São mais de 4 anos fazendo isso em siderurgia, mineração, agronegócio e banco digital.',
    ctaPrimary: 'Falar sobre um projeto',
    ctaSecondary: 'Ver serviços',
    recruiterLink: 'Recrutador? Veja a trajetória'
  },
  diagram: {
    label: 'Diagrama: ERP/SAP, planilhas e WhatsApp conectados por orquestração com n8n e IA a sistemas e painéis',
    inputs: 'entradas',
    orchestration: 'orquestração',
    outputs: 'saídas',
    inputNodes: ['ERP / SAP', 'Planilhas', 'WhatsApp'],
    outputNodes: ['Sistemas', 'Painéis'],
    core: 'IA',
    coreSub: 'n8n · agentes',
    footnote: 'regras · aprovação · rastreabilidade'
  },
  about: {
    lead: 'Tecnologia só importa quando resolve o que está travando a operação.',
    introBefore: 'Sou ',
    introAfter: ', desenvolvedor de automação e integrações há mais de 4 anos. Trabalho entre negócio e engenharia: conecto ERPs, planilhas, APIs e modelos de IA para tirar trabalho manual da operação, tanto em grandes empresas quanto em projetos pela FelexTech.',
    body: 'Meu trabalho começa entendendo o processo — mapeando, documentando e conversando com quem opera — e termina com uma solução em produção que as pessoas conseguem usar, manter e evoluir.'
  },
  services: {
    label: 'Serviços',
    title: 'O que a FelexTech entrega.',
    intro: 'Projetos sob medida para empresas que querem tirar trabalho manual da operação, do diagnóstico à solução em produção.',
    tagsLabel: 'Tecnologias de',
    deliverablesLabel: 'Entregas de',
    items: [
      {
        icon: 'lucide:workflow',
        title: 'Automação',
        outcome: 'Sua equipe para de repetir tarefas e de redigitar dados.',
        description: 'Robôs que tiram da equipe o trabalho repetitivo em ERPs, planilhas e portais.',
        deliverables: ['Robôs em Python ou UiPath, com logs e evidências', 'Lançamentos no SAP e em portais a partir de planilhas'],
        tags: ['RPA', 'Python', 'UiPath']
      },
      {
        icon: 'lucide:cable',
        title: 'Integrações',
        outcome: 'O dado entra uma vez e chega certo em todos os sistemas.',
        description: 'Sistemas que conversam entre si, sem retrabalho nem copia e cola.',
        deliverables: ['Fluxos n8n versionados e monitorados', 'APIs e webhooks seguros para parceiros'],
        tags: ['n8n', 'APIs', 'WhatsApp']
      },
      {
        icon: 'lucide:app-window',
        title: 'Sistemas internos',
        outcome: 'O processo sai da planilha e ganha controle de acesso e histórico.',
        description: 'Aplicações web sob medida para o que planilha e e-mail já não dão conta.',
        deliverables: ['Login com MFA, perfis de acesso e auditoria', 'Deploy em nuvem com CI/CD'],
        tags: ['Next.js', 'React', 'PostgreSQL']
      },
      {
        icon: 'lucide:brain-circuit',
        title: 'IA aplicada',
        outcome: 'Respostas sobre a sua base de conhecimento, sem inventar o que não sabe.',
        description: 'IA conectada aos seus dados e regras, com controle sobre o que ela pode responder.',
        deliverables: ['Assistentes com RAG sobre a sua base de conhecimento', 'Consultas aos seus dados com acesso controlado'],
        tags: ['RAG', 'Agentes', 'OpenAI']
      }
    ],
    processLabel: 'Como trabalho',
    process: [
      { title: 'Diagnóstico', text: 'Entendo o processo com quem opera e defino o que vale automatizar.' },
      { title: 'Proposta', text: 'Escopo, prazo e critério de pronto combinados antes de começar.' },
      { title: 'Entrega', text: 'Versões curtas, validadas com o time, até chegar à produção.' },
      { title: 'Evolução', text: 'Documentação e passagem de conhecimento para o time manter e evoluir.' }
    ]
  },
  projects: {
    title: 'Soluções para operações reais.',
    intro: 'Quatro casos recentes, do mapeamento ao deploy. A maior parte do código é corporativa e privada, por isso os sistemas aparecem com nomes descritivos.',
    problemLabel: 'Problema',
    solutionLabel: 'Solução',
    resultLabel: 'Resultado',
    highlightsLabel: 'Destaques de',
    items: [
      {
        title: 'Gestão laboratorial rastreável',
        context: 'Mineração · 2026',
        problem: 'Lotes, amostras, medições e aprovações precisavam de rastreio e de controle sobre quem pode fazer o quê.',
        description: 'Sistema web com MFA, perfis de acesso e auditoria no banco, construído sobre um template próprio com migrations versionadas, Docker e CI.',
        result: 'Cada etapa fica registrada com autor e histórico, e o template virou base para os próximos sistemas do time.',
        highlights: [
          'MFA, controle de acesso por perfil e auditoria no banco',
          '40 migrations SQL versionadas e leitura por views',
          'Docker, Nginx e CI para homologação e produção'
        ],
        tags: ['Next.js', 'tRPC', 'PostgreSQL']
      },
      {
        title: 'Padrão de robôs e automação fiscal',
        context: 'Mineração · 2025–2026',
        problem: 'Lançamentos fiscais e fechamentos de pedido no SAP Business One dependiam de digitação a partir de planilhas.',
        description: 'Padrão corporativo de robôs em Python, com fila de itens, retry, logs e testes, aplicado às automações fiscais no SAP Business One.',
        result: 'CT-e e fechamento de pedidos saem das planilhas direto para o SAP, com evidência de cada execução.',
        highlights: [
          'Fila de itens, retry, logs e evidências em caso de erro',
          'Lançamento de CT-e e fechamento de pedidos a partir de planilhas',
          'Qualidade com testes, tipagem e lint'
        ],
        tags: ['Python', 'UiPath', 'SAP B1']
      },
      {
        title: 'Hub de integrações e API para parceiros',
        context: 'Mineração · 2026',
        problem: 'A área precisava centralizar as integrações e oferecer um canal seguro para parceiros externos.',
        description: 'n8n como hub da área, com backup versionado dos fluxos, e uma API B2B com OAuth 2.0 e webhooks assinados.',
        result: 'Integrações centralizadas e monitoradas, com alertas no Teams, um canal de denúncias via WhatsApp e uma porta segura para parceiros externos.',
        highlights: [
          'Backup versionado de workflows com diff e alertas no Teams',
          'Canal de denúncias via WhatsApp como máquina de estados',
          'API B2B com OAuth 2.0, webhooks assinados e rastreio por request'
        ],
        tags: ['n8n', 'WhatsApp', 'AWS']
      },
      {
        title: 'Assistente contábil e tributário',
        context: 'FelexTech · 2026',
        problem: 'Em dúvidas contábeis e tributárias, uma resposta errada custa mais caro que nenhuma resposta.',
        description: 'RAG supervisionado com busca híbrida, léxica e vetorial (pgvector), exposto por uma API em FastAPI.',
        result: 'O assistente busca na base e se abstém em cálculos conclusivos, validado com 100 cenários de teste.',
        highlights: [
          'Busca híbrida, léxica e vetorial, com pgvector',
          'Abstenção segura em cálculos tributários conclusivos',
          'API FastAPI validada com 100 cenários de teste'
        ],
        tags: ['RAG', 'pgvector', 'FastAPI']
      }
    ],
    contributionsLabel: 'Também contribuí em',
    contributions: [
      'plataforma SaaS de CRM com WhatsApp e IA (frontend React)',
      'sistema de logística rodoviária',
      'plataforma de dados com Airflow e dbt'
    ],
    evidence: 'Experimentos e projetos públicos no'
  },
  hire: {
    title: 'Como contratar.',
    intro: 'A primeira conversa é gratuita: entendo o processo e digo se vale automatizar antes de qualquer proposta.',
    models: [
      { title: 'Projeto fechado', text: 'Escopo, prazo e preço definidos na proposta. Uma primeira automação ou integração costuma levar de 2 a 4 semanas.' },
      { title: 'Banco de horas', text: 'Um pacote mensal de horas para demandas contínuas, priorizadas junto com o seu time.' },
      { title: 'Suporte mensal', text: 'Manutenção, monitoramento e evolução do que já está em produção.' }
    ],
    faqTitle: 'Perguntas frequentes',
    faq: [
      { question: 'Quanto tempo leva um primeiro projeto?', answer: 'Uma automação ou integração de escopo pequeno costuma levar de 2 a 4 semanas. O prazo exato fica na proposta, junto com o critério de pronto.' },
      { question: 'Você assina acordo de confidencialidade (NDA)?', answer: 'Sim. Assino o NDA antes de ter acesso a dados, sistemas ou processos da empresa.' },
      { question: 'Atende empresas fora de São Paulo?', answer: 'Sim. O atendimento é remoto para todo o Brasil: reuniões, entregas e acompanhamento a distância.' },
      { question: 'De quem é o código no final?', answer: 'Da sua empresa. Ao final, você fica com o código, os acessos e a documentação para o seu time manter e evoluir.' },
      { question: 'E se algo der errado depois da entrega?', answer: 'Há um período de garantia, combinado na proposta, com correções sem custo. Depois dele, o suporte mensal é opcional.' }
    ]
  },
  career: {
    label: 'Trajetória',
    title: 'Da automação de tela à arquitetura de sistemas.',
    intro: 'Formação, certificações, idiomas e stack completa estão no currículo.',
    items: [
      {
        period: '2025 — hoje',
        company: 'Sigma Lithium',
        role: 'Analista de Dados e Automação Sênior',
        description: 'Lidero inovação e a estratégia de IA da área: n8n como hub de integrações, sistemas internos, RPA em Python e CI/CD.'
      },
      {
        period: '2024 — 2025',
        company: 'Nubank',
        role: 'RPA Software Engineer',
        description: 'Automações com UiPath, Python e Zapier, ferramentas internas para o time de desenvolvimento e IA para extrair dados não estruturados.'
      },
      {
        period: '2023 — 2024',
        company: 'Biti9',
        role: 'Desenvolvedor RPA',
        description: 'Automações em UiPath e Python para um time dedicado a um cliente do agronegócio, com extração e lançamento de dados no SAP.'
      },
      {
        period: '2022 — 2023',
        company: 'CSN',
        role: 'Analista de TI · Estagiário',
        description: 'Responsável pelo programa de RPA: coordenei uma equipe terceira com Scrum e code review e cuidei de contrato e RFP.'
      }
    ],
    educationLabel: 'Formação',
    education: [
      'Análise e Desenvolvimento de Sistemas — Cruzeiro do Sul Virtual, 2023',
      'Técnico em Mecatrônica — Senai São Paulo, 2020'
    ],
    certificationsLabel: 'Certificações',
    certifications: ['UiPath RPA Developer', 'UiPath RPA Business Analyst', 'Power Platform Digital Belt', 'Scrum (Certiprof)'],
    languagesLabel: 'Idiomas',
    languages: 'Português nativo; inglês e espanhol do básico ao intermediário',
    linkedinCta: 'Perfil completo no LinkedIn',
    cvCta: 'Baixar currículo (PDF)'
  },
  stack: {
    label: 'Stack atual'
  },
  cv: {
    title: 'Currículo — Guilherme Felex',
    description: 'Currículo de Guilherme Felex: automação, integrações, sistemas internos e IA aplicada.',
    summary: 'Resumo',
    experience: 'Experiência',
    projects: 'Projetos selecionados',
    skills: 'Competências',
    location: 'São Paulo, Brasil',
    back: 'Voltar ao site',
    download: 'Baixar PDF'
  },
  contact: {
    title: 'Tem um processo que pode funcionar melhor?',
    lead: 'Conte qual processo trava a sua operação. Vamos conversar sobre o problema antes de falar sobre a ferramenta.',
    response: 'Respondo em até 1 dia útil.',
    whatsappCta: 'Chamar no WhatsApp',
    whatsappMessage: 'Olá, Guilherme! Vim pelo site da FelexTech e quero conversar sobre um projeto.',
    emailLabel: 'Email',
    subject: 'Projeto FelexTech',
    linkedinCta: 'LinkedIn',
    recruiters: 'Recrutador? O currículo e o LinkedIn trazem a trajetória completa.',
    copy: 'Copiar',
    copied: 'Copiado',
    copiedStatus: 'Email copiado para a área de transferência.',
    copyFailed: 'Selecionado',
    copyFailedStatus: 'Não foi possível copiar. O email ficou selecionado; use Ctrl+C.',
    emailFallback: 'contato [arroba] felextech.com.br',
    remote: 'atendimento remoto'
  },
  footer: {
    slogan: 'Construir. Integrar. Automatizar.',
    backToTop: 'Voltar ao topo',
    contactLabel: 'Contato'
  },
  fab: 'Chamar no WhatsApp'
};

export type Content = typeof pt;

const en: Content = {
  meta: {
    title: 'FelexTech | Guilherme Felex — Integration, Automation & AI',
    description: 'FelexTech by Guilherme Felex: automation, integrations, internal systems and applied AI that take manual work out of your operations. Replies within 1 business day.',
    imageAlt: 'FelexTech — Integration, Automation and AI',
    role: 'Senior Data and Automation Analyst'
  },
  skipLink: 'Skip to content',
  header: {
    brandLabel: 'FelexTech — back to top',
    menu: 'Menu',
    navLabel: 'Main navigation',
    nav: { services: 'Services', projects: 'Projects', about: 'About', career: 'Career', contact: 'Contact' },
    switchLabel: 'Ler esta página em português'
  },
  hero: {
    location: 'São Paulo, Brazil',
    titleStart: 'Automation and integrations that',
    titleAccent: 'take manual work',
    titleEnd: 'out of your operations.',
    lead: 'Through FelexTech, I help companies connect systems, automate routines and apply AI to processes that still rely on manual work. I have been doing this for more than 4 years in steel, mining, agribusiness and digital banking.',
    ctaPrimary: 'Talk about a project',
    ctaSecondary: 'See services',
    recruiterLink: 'Recruiter? See my career'
  },
  diagram: {
    label: 'Diagram: ERP/SAP, spreadsheets and WhatsApp connected through n8n and AI orchestration to systems and dashboards',
    inputs: 'inputs',
    orchestration: 'orchestration',
    outputs: 'outputs',
    inputNodes: ['ERP / SAP', 'Spreadsheets', 'WhatsApp'],
    outputNodes: ['Systems', 'Dashboards'],
    core: 'AI',
    coreSub: 'n8n · agents',
    footnote: 'rules · approval · traceability'
  },
  about: {
    lead: 'Technology only matters when it unblocks the operation.',
    introBefore: "I'm ",
    introAfter: ', an automation and integration developer with more than 4 years of experience. I work between business and engineering: I connect ERPs, spreadsheets, APIs and AI models to take manual work out of operations, both at large companies and in FelexTech projects.',
    body: 'My work starts by understanding the process — mapping it, documenting it and talking to the people who run it — and ends with a production solution people can actually use, maintain and evolve.'
  },
  services: {
    label: 'Services',
    title: 'What FelexTech delivers.',
    intro: 'Tailored projects for companies that want to take manual work out of their operations, from diagnosis to a solution in production.',
    tagsLabel: 'Technologies for',
    deliverablesLabel: 'Deliverables for',
    items: [
      {
        icon: 'lucide:workflow',
        title: 'Automation',
        outcome: 'Your team stops repeating tasks and retyping data.',
        description: 'Bots that take repetitive work in ERPs, spreadsheets and portals off your team.',
        deliverables: ['Python or UiPath bots with logs and evidence', 'SAP and portal entries driven by spreadsheets'],
        tags: ['RPA', 'Python', 'UiPath']
      },
      {
        icon: 'lucide:cable',
        title: 'Integrations',
        outcome: 'Data is entered once and arrives correctly in every system.',
        description: 'Systems that talk to each other, with no rework and no copy-paste.',
        deliverables: ['Versioned, monitored n8n workflows', 'Secure APIs and webhooks for partners'],
        tags: ['n8n', 'APIs', 'WhatsApp']
      },
      {
        icon: 'lucide:app-window',
        title: 'Internal systems',
        outcome: 'The process leaves the spreadsheet and gains access control and history.',
        description: 'Custom web applications for what spreadsheets and email can no longer handle.',
        deliverables: ['MFA login, access profiles and auditing', 'Cloud deployment with CI/CD'],
        tags: ['Next.js', 'React', 'PostgreSQL']
      },
      {
        icon: 'lucide:brain-circuit',
        title: 'Applied AI',
        outcome: 'Answers from your knowledge base, without making up what it does not know.',
        description: 'AI connected to your data and rules, with control over what it is allowed to answer.',
        deliverables: ['RAG assistants over your knowledge base', 'Data queries with controlled access'],
        tags: ['RAG', 'Agents', 'OpenAI']
      }
    ],
    processLabel: 'How I work',
    process: [
      { title: 'Diagnosis', text: 'I map the process with the people who run it and define what is worth automating.' },
      { title: 'Proposal', text: 'Scope, timeline and definition of done agreed before we start.' },
      { title: 'Delivery', text: 'Short iterations, validated with your team, all the way to production.' },
      { title: 'Evolution', text: 'Documentation and knowledge transfer so your team can maintain and evolve it.' }
    ]
  },
  projects: {
    title: 'Solutions for real operations.',
    intro: 'Four recent cases, from process mapping to deployment. Most of the code is corporate and private, so systems are described rather than named.',
    problemLabel: 'Problem',
    solutionLabel: 'Solution',
    resultLabel: 'Result',
    highlightsLabel: 'Highlights of',
    items: [
      {
        title: 'Traceable laboratory management',
        context: 'Mining · 2026',
        problem: 'Batches, samples, measurements and approvals needed traceability and control over who can do what.',
        description: 'A web system with MFA, access profiles and database auditing, built on an in-house template with versioned migrations, Docker and CI.',
        result: 'Every step is recorded with its author and history, and the template became the base for the team’s next systems.',
        highlights: [
          'MFA, role-based access control and database auditing',
          '40 versioned SQL migrations and view-based reads',
          'Docker, Nginx and CI for staging and production'
        ],
        tags: ['Next.js', 'tRPC', 'PostgreSQL']
      },
      {
        title: 'Bot standard and tax automation',
        context: 'Mining · 2025–2026',
        problem: 'Tax entries and order closing in SAP Business One depended on typing data from spreadsheets.',
        description: 'A corporate standard for Python bots, with a work-item queue, retries, logs and tests, applied to tax automations in SAP Business One.',
        result: 'Freight invoices and order closing go from spreadsheets straight into SAP, with evidence for every run.',
        highlights: [
          'Work-item queue, retries, logs and evidence on failure',
          'Freight invoice entry and order closing from spreadsheets',
          'Quality gates with tests, typing and linting'
        ],
        tags: ['Python', 'UiPath', 'SAP B1']
      },
      {
        title: 'Integration hub and partner API',
        context: 'Mining · 2026',
        problem: 'The team needed to centralize its integrations and offer a secure channel for external partners.',
        description: 'n8n as the team’s hub, with versioned workflow backups, and a B2B API with OAuth 2.0 and signed webhooks.',
        result: 'Centralized, monitored integrations with Teams alerts, a WhatsApp whistleblowing channel and a secure gateway for external partners.',
        highlights: [
          'Versioned workflow backups with diffs and Teams alerts',
          'WhatsApp whistleblowing channel built as a state machine',
          'B2B API with OAuth 2.0, signed webhooks and request tracing'
        ],
        tags: ['n8n', 'WhatsApp', 'AWS']
      },
      {
        title: 'Accounting and tax assistant',
        context: 'FelexTech · 2026',
        problem: 'In accounting and tax questions, a wrong answer costs more than no answer.',
        description: 'Supervised RAG with hybrid lexical and vector search (pgvector), served through a FastAPI service.',
        result: 'The assistant searches the knowledge base and abstains on conclusive calculations, validated against 100 test scenarios.',
        highlights: [
          'Hybrid lexical and vector search with pgvector',
          'Safe abstention on conclusive tax calculations',
          'FastAPI service validated against 100 test scenarios'
        ],
        tags: ['RAG', 'pgvector', 'FastAPI']
      }
    ],
    contributionsLabel: 'Also contributed to',
    contributions: [
      'a SaaS CRM platform with WhatsApp and AI (React frontend)',
      'a road logistics system',
      'a data platform with Airflow and dbt'
    ],
    evidence: 'Public experiments and projects on'
  },
  hire: {
    title: 'How to hire.',
    intro: 'The first conversation is free: I learn the process and tell you whether it is worth automating before any proposal.',
    models: [
      { title: 'Fixed-scope project', text: 'Scope, timeline and price defined in the proposal. A first automation or integration usually takes 2 to 4 weeks.' },
      { title: 'Hour bank', text: 'A monthly package of hours for ongoing work, prioritized together with your team.' },
      { title: 'Monthly support', text: 'Maintenance, monitoring and evolution of what is already in production.' }
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      { question: 'How long does a first project take?', answer: 'A small-scope automation or integration usually takes 2 to 4 weeks. The exact timeline goes in the proposal, along with the definition of done.' },
      { question: 'Do you sign a non-disclosure agreement (NDA)?', answer: 'Yes. I sign the NDA before accessing any company data, systems or processes.' },
      { question: 'Do you work with companies outside São Paulo?', answer: 'Yes. I work remotely with companies across Brazil: meetings, deliveries and follow-up are all done remotely.' },
      { question: 'Who owns the code at the end?', answer: 'Your company does. At the end you keep the code, the access credentials and the documentation so your team can maintain and evolve it.' },
      { question: 'What if something goes wrong after delivery?', answer: 'There is a warranty period, agreed in the proposal, with fixes at no cost. After that, monthly support is optional.' }
    ]
  },
  career: {
    label: 'Career',
    title: 'From screen automation to systems architecture.',
    intro: 'Education, certifications, languages and the full stack are in the résumé.',
    items: [
      {
        period: '2025 — now',
        company: 'Sigma Lithium',
        role: 'Senior Data and Automation Analyst',
        description: 'I lead innovation and the team’s AI strategy: n8n as the integration hub, internal systems, Python RPA and CI/CD.'
      },
      {
        period: '2024 — 2025',
        company: 'Nubank',
        role: 'RPA Software Engineer',
        description: 'Automations with UiPath, Python and Zapier, internal tools for the development team and AI to extract unstructured data.'
      },
      {
        period: '2023 — 2024',
        company: 'Biti9',
        role: 'RPA Developer',
        description: 'UiPath and Python automations for a team dedicated to an agribusiness client, extracting and entering data in SAP.'
      },
      {
        period: '2022 — 2023',
        company: 'CSN',
        role: 'IT Analyst · Intern',
        description: 'Owned the RPA program: coordinated an outsourced team with Scrum and code review, and handled contracts and RFPs.'
      }
    ],
    educationLabel: 'Education',
    education: [
      'Systems Analysis and Development — Cruzeiro do Sul Virtual, 2023',
      'Mechatronics Technician — Senai São Paulo, 2020'
    ],
    certificationsLabel: 'Certifications',
    certifications: ['UiPath RPA Developer', 'UiPath RPA Business Analyst', 'Power Platform Digital Belt', 'Scrum (Certiprof)'],
    languagesLabel: 'Languages',
    languages: 'Native Portuguese; English and Spanish from basic to intermediate',
    linkedinCta: 'Full profile on LinkedIn',
    cvCta: 'Download résumé (PDF)'
  },
  stack: {
    label: 'Current stack'
  },
  cv: {
    title: 'Résumé — Guilherme Felex',
    description: 'Résumé of Guilherme Felex: automation, integrations, internal systems and applied AI.',
    summary: 'Summary',
    experience: 'Experience',
    projects: 'Selected projects',
    skills: 'Skills',
    location: 'São Paulo, Brazil',
    back: 'Back to the site',
    download: 'Download PDF'
  },
  contact: {
    title: 'Have a process that could work better?',
    lead: "Tell me which process is holding your operation back. Let's talk about the problem before talking about the tool.",
    response: 'I reply within 1 business day.',
    whatsappCta: 'Message on WhatsApp',
    whatsappMessage: 'Hi Guilherme! I found the FelexTech website and would like to talk about a project.',
    emailLabel: 'Email',
    subject: 'FelexTech project',
    linkedinCta: 'LinkedIn',
    recruiters: 'Recruiter? The résumé and LinkedIn cover my full career.',
    copy: 'Copy',
    copied: 'Copied',
    copiedStatus: 'Email copied to clipboard.',
    copyFailed: 'Selected',
    copyFailedStatus: 'Could not copy. The email is selected; press Ctrl+C.',
    emailFallback: 'contato [at] felextech.com.br',
    remote: 'remote work'
  },
  footer: {
    slogan: 'Build. Integrate. Automate.',
    backToTop: 'Back to top',
    contactLabel: 'Contact'
  },
  fab: 'Message on WhatsApp'
};

export const content: Record<Lang, Content> = { pt, en };
