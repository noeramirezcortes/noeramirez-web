export type Locale = 'es' | 'en';

export type ProjectCategory = 'web-tools' | 'micro-saas' | 'ai-audio' | 'open-source';

export type ProjectStatus = 'live' | 'lab' | 'open-source' | 'practice' | 'private-mvp';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface ProjectLink {
  kind: 'website' | 'chrome-store' | 'live-demo' | 'github';
  url: string;
  label: LocalizedText;
}

export interface ProjectEntry {
  index: string;
  slug: string;
  name: string;
  year: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured?: boolean;
  domain?: string;
  image: string;
  imageAlt: LocalizedText;
  stackLine: string;
  summary: LocalizedText;
  architectureNote: LocalizedText;
  stack: string[];
  links: ProjectLink[];
}

export interface EcosystemRoute {
  domain: string;
  repo: LocalizedText;
  runtime: string;
  role: LocalizedText;
  url?: string;
  state: 'live' | 'lab' | 'practice' | 'blueprint';
}

export const PROJECTS: ProjectEntry[] = [
  {
    index: '01',
    slug: 'lienzotab',
    name: 'LienzoTab',
    year: '2026',
    category: 'web-tools',
    status: 'live',
    featured: true,
    domain: 'lienzotab.noeramirez.dev',
    image: '/assets/plates/proj-lienzotab.png',
    imageAlt: {
      es: 'Vista previa de LienzoTab mostrando una nueva pestaña minimalista en Chrome con selector de colores e imagen propia',
      en: 'LienzoTab preview showing a clean Chrome new tab canvas with color swatches and custom image upload control',
    },
    stackLine: 'Chrome Manifest V3 / Cloudflare Pages',
    summary: {
      es: 'Extensión de Chrome que personaliza tu nueva pestaña con cualquier color sólido o tu propia imagen. Ligera, local y sin telemetría.',
      en: 'Chrome extension that customizes your new tab page with any solid color or your own image. Fast, local-first, and zero telemetry.',
    },
    architectureNote: {
      es: 'Chrome Storage API sin librerías externas, junto a su sitio estático independiente de soporte y privacidad en lienzotab.noeramirez.dev.',
      en: 'Zero-dependency Chrome Storage API build paired with its own standalone support and privacy site at lienzotab.noeramirez.dev.',
    },
    stack: ['Chrome Manifest V3', 'HTML/CSS/JS', 'Chrome Storage API', 'Cloudflare Pages'],
    links: [
      {
        kind: 'website',
        url: 'https://lienzotab.noeramirez.dev',
        label: { es: 'Sitio web', en: 'Website' },
      },
      {
        kind: 'chrome-store',
        url: 'https://chromewebstore.google.com/detail/lienzotab/lmghnghalkomillbacfcenedebcaflie',
        label: { es: 'Chrome Web Store', en: 'Chrome Web Store' },
      },
    ],
  },
  {
    index: '02',
    slug: 'musivox-lab',
    name: 'Musivox Lab',
    year: '2026',
    category: 'ai-audio',
    status: 'live',
    domain: 'musivoxlab.click',
    image: '/assets/plates/proj-musivox.png',
    imageAlt: {
      es: 'Interfaz oscura de Musivox Lab con esfera espectral de audio 3D y ecualizador circular a 48 kHz',
      en: 'Dark Musivox Lab interface featuring a 3D spherical audio visualizer and circular 48 kHz equalizer',
    },
    stackLine: 'FastAPI / Web Audio API / Lyria 3.5 / Cloud Run',
    summary: {
      es: 'Plataforma en producción de streaming de audio en 48 kHz con visualizador espectral esférico 3D, ecualizador circular de 6 bandas y composición con Lyria 3.5.',
      en: 'Production 48 kHz audio streaming platform featuring a real-time 3D spherical visualizer, 6-band circular EQ, and AI music composition via Lyria 3.5.',
    },
    architectureNote: {
      es: 'FastAPI desplegado en Google Cloud Run bajo musivoxlab.click, aislamiento privado de pistas por usuario, descargas autenticadas y DSP en navegador.',
      en: 'FastAPI monolith running on Google Cloud Run at musivoxlab.click with per-user track isolation, gated downloads, and live Web Audio DSP.',
    },
    stack: ['FastAPI', 'Web Audio API', 'Lyria 3.5', 'Google Cloud Run'],
    links: [
      {
        kind: 'website',
        url: 'https://musivoxlab.click/',
        label: { es: 'Abrir musivoxlab.click', en: 'Open musivoxlab.click' },
      },
    ],
  },
  {
    index: '03',
    slug: 'yadale',
    name: 'YaDale',
    year: '2026',
    category: 'web-tools',
    status: 'live',
    domain: 'yadale.click',
    image: '/assets/plates/proj-yadale.png',
    imageAlt: {
      es: 'Interfaz oscura en vivo de YaDale.click con el Laboratorio de Decisión Rápida para moneda 3D, números aleatorios y dados',
      en: 'Live dark-mode UI of YaDale.click showing the quick decision lab for 3D coin flips, random numbers, and dice rolls',
    },
    stackLine: 'React 19 / Vite 6 / Tailwind v4 / Cloudflare Workers',
    summary: {
      es: 'Portal web de micro-herramientas gratuitas sin registro: sorteador de nombres, generador de equipos, moneda 3D, dados, temporizador y enlace directo a la ruleta.',
      en: 'Free browser-based micro-tools hub with zero sign-up: name picker, random team generator, 3D coin, dice roller, timer, and quick access to the decision wheel.',
    },
    architectureNote: {
      es: 'Ejecución 100 % en navegador con generador criptográfico de 256 bits, persistencia en localStorage y despliegue edge en Cloudflare Workers.',
      en: '100% client-side execution with 256-bit crypto RNG, localStorage persistence, and edge delivery on Cloudflare Workers.',
    },
    stack: ['React 19', 'Vite 6', 'Tailwind CSS v4', 'Cloudflare Workers'],
    links: [
      {
        kind: 'website',
        url: 'https://yadale.click/',
        label: { es: 'Abrir yadale.click', en: 'Open yadale.click' },
      },
    ],
  },
  {
    index: '04',
    slug: 'tareitas',
    name: 'Tareitas',
    year: '2026',
    category: 'micro-saas',
    status: 'live',
    domain: 'tareitas.online',
    image: '/assets/plates/proj-tareitas.png',
    imageAlt: {
      es: 'Panel oscuro de Tareitas mostrando workspaces multi-tenant, tabla de tareas, políticas RLS de Supabase y plan Pro con Stripe',
      en: 'Dark Tareitas SaaS dashboard preview displaying multi-tenant workspaces, task board, Supabase RLS, and Stripe Pro billing',
    },
    stackLine: 'React 19 / TypeScript / Supabase RLS / Stripe / Workers',
    summary: {
      es: 'Aplicación SaaS multi-tenant de gestión de tareas por organización con workspaces, roles, cuotas por plan y facturación integrada con Stripe.',
      en: 'Multi-tenant SaaS task manager organized by workspaces and team roles, backed by Supabase PostgreSQL RLS and Stripe billing.',
    },
    architectureNote: {
      es: 'React 19 + Vite 8 + shadcn/ui servido en Cloudflare Workers Static Assets, aislamiento RLS en PostgreSQL y Edge Functions para webhooks de Stripe.',
      en: 'React 19 + Vite 8 + shadcn/ui on Cloudflare Workers Static Assets, tested PostgreSQL RLS isolation, and Stripe webhook Edge Functions.',
    },
    stack: ['React 19', 'TypeScript', 'Supabase RLS', 'Stripe', 'Cloudflare Workers'],
    links: [
      {
        kind: 'website',
        url: 'https://tareitas.online/',
        label: { es: 'Abrir tareitas.online', en: 'Open tareitas.online' },
      },
    ],
  },
  {
    index: '05',
    slug: 'shotapi',
    name: 'ShotAPI',
    year: '2026',
    category: 'micro-saas',
    status: 'live',
    domain: 'shotapi.appdeejemplo.site',
    image: '/assets/plates/proj-shotapi.png',
    imageAlt: {
      es: 'Interfaz oscura de ShotAPI capturando una página web completa en PNG hacia almacenamiento aislado en Cloudflare R2',
      en: 'Dark ShotAPI interface capturing a full-page website screenshot into PNG stored in isolated Cloudflare R2 folders',
    },
    stackLine: 'Cloudflare Workers / R2 / Browser Rendering / Node.js',
    summary: {
      es: 'API y aplicación micro-SaaS para capturar pantallas completas en PNG con carpetas aisladas por usuario en Cloudflare R2 y rotación FIFO.',
      en: 'Full-page PNG website screenshot API and micro-SaaS app with isolated per-user Cloudflare R2 storage folders and FIFO rotation.',
    },
    architectureNote: {
      es: 'Auth con correo (PBKDF2-SHA256) o Google, capturador con auth-gate, motor de renderizado y ciclo completo de baja definitiva de cuenta.',
      en: 'Email (PBKDF2-SHA256) and Google sign-in, auth-gate capture flow, browser capture engine, and full account data deletion.',
    },
    stack: ['Cloudflare Workers', 'Cloudflare R2', 'Browser Rendering', 'Node.js'],
    links: [
      {
        kind: 'live-demo',
        url: 'https://shotapi.appdeejemplo.site/',
        label: { es: 'Abrir aplicación', en: 'Open live app' },
      },
    ],
  },
  {
    index: '06',
    slug: 'promptvault',
    name: 'PromptVault',
    year: '2026',
    category: 'micro-saas',
    status: 'lab',
    domain: 'promptvault.appdeejemplo.site',
    image: '/assets/plates/proj-promptvault.png',
    imageAlt: {
      es: 'Interfaz de escritorio de PromptVault con tarjetas estructuradas de prompts sobre TypeScript y Cloudflare D1',
      en: 'PromptVault dark workspace showing structured AI prompt cards backed by TypeScript and Cloudflare D1',
    },
    stackLine: 'TypeScript / Cloudflare Workers / D1 SQLite',
    summary: {
      es: 'Biblioteca personal full-stack para guardar, organizar y administrar prompts de inteligencia artificial sobre Cloudflare Workers y D1.',
      en: 'Full-stack personal library to store, organize, and manage AI prompts built on Cloudflare Workers and edge-distributed D1.',
    },
    architectureNote: {
      es: 'Desplegada en promptvault.appdeejemplo.site con migraciones SQLite reproducibles en Wrangler (promptvault-db).',
      en: 'Deployed at promptvault.appdeejemplo.site with reproducible Wrangler D1 SQLite migrations (promptvault-db).',
    },
    stack: ['TypeScript', 'Cloudflare Workers', 'Cloudflare D1', 'Wrangler'],
    links: [
      {
        kind: 'live-demo',
        url: 'https://promptvault.appdeejemplo.site/',
        label: { es: 'Abrir demo', en: 'Open live demo' },
      },
    ],
  },
  {
    index: '07',
    slug: 'rulet-online',
    name: 'Ruleta de la Suerte',
    year: '2026',
    category: 'open-source',
    status: 'live',
    domain: 'ruleta.yadale.click',
    image: '/assets/plates/proj-ruleta.png',
    imageAlt: {
      es: 'Interfaz geométrica oscura de Ruleta de la Suerte mostrando una ruleta de ocho segmentos y lista de opciones',
      en: 'Dark geometric Ruleta de la Suerte web app preview showing an eight-segment decision wheel and editable option rows',
    },
    stackLine: 'HTML5 / CSS3 / Vanilla JS / Cloudflare Workers / ES & EN',
    summary: {
      es: 'Ruleta aleatoria web bilingüe sin dependencias ni compilación, con física de frenado suave, audio de tics, tema día/noche, atajos e historial.',
      en: 'Zero-dependency bilingual random wheel in vanilla HTML, CSS, and JavaScript with smooth braking physics, audio ticks, themes, and ES/EN routes.',
    },
    architectureNote: {
      es: 'Publicada en producción en ruleta.yadale.click como parte del ecosistema YaDale, con código fuente abierto y persistencia en localStorage.',
      en: 'Live in production at ruleta.yadale.click inside the YaDale ecosystem, with open-source code and localStorage persistence.',
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Cloudflare Workers', 'Open Source'],
    links: [
      {
        kind: 'website',
        url: 'https://ruleta.yadale.click/',
        label: { es: 'Abrir ruleta.yadale.click', en: 'Open ruleta.yadale.click' },
      },
      {
        kind: 'github',
        url: 'https://github.com/noeramirezcortes/rulet-online',
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
      },
    ],
  },
  {
    index: '08',
    slug: 'wezterm-terminal-config',
    name: 'WezTerm Lua',
    year: '2026',
    category: 'open-source',
    status: 'open-source',
    image: '/assets/plates/proj-wezterm.png',
    imageAlt: {
      es: 'Ventana de terminal WezTerm con tema Tokyo Night, código .wezterm.lua y menú InputSelector para elegir Git Bash, PowerShell o Kali WSL',
      en: 'Tokyo Night WezTerm terminal preview displaying real .wezterm.lua code and InputSelector picker for Git Bash, PowerShell, and Kali WSL',
    },
    stackLine: 'Lua / WezTerm / Windows & WSL / Noe+IA',
    summary: {
      es: 'Configuración curada en Lua y guía en español (Noe+IA) para trabajar con Git Bash, PowerShell, CMD y Kali/WSL en pestañas y paneles.',
      en: 'Curated Lua configuration and practical guide (Noe+IA educational project) for organizing Git Bash, PowerShell, CMD, and WSL panes in WezTerm.',
    },
    architectureNote: {
      es: 'Selector dinámico InputSelector al dividir paneles, tema Tokyo Night con JetBrains Mono y documentación de instalación en Windows.',
      en: 'Dynamic InputSelector shell chooser on split panes, Tokyo Night styling with JetBrains Mono, and complete Windows setup docs.',
    },
    stack: ['Lua', 'WezTerm', 'Windows / WSL', 'Open Source'],
    links: [
      {
        kind: 'github',
        url: 'https://github.com/noeramirezcortes/wezterm-terminal-config',
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
      },
    ],
  },
];

export const ECOSYSTEM_ROUTES: EcosystemRoute[] = [
  {
    domain: 'noeramirez.dev',
    repo: {
      es: 'noeramirezcortes/noeramirez-web',
      en: 'noeramirezcortes/noeramirez-web',
    },
    runtime: 'Astro · Cloudflare Pages',
    role: {
      es: 'Portafolio principal y catálogo maestro (ES / EN)',
      en: 'Main portfolio and master software catalog (ES / EN)',
    },
    url: 'https://noeramirez.dev',
    state: 'live',
  },
  {
    domain: 'lienzotab.noeramirez.dev',
    repo: {
      es: 'Repo privado · Cloudflare Pages',
      en: 'Private repo · Cloudflare Pages',
    },
    runtime: 'Static HTML · Cloudflare Pages',
    role: {
      es: 'Sitio oficial, soporte y privacidad de LienzoTab',
      en: 'Official landing, support, and privacy site for LienzoTab',
    },
    url: 'https://lienzotab.noeramirez.dev',
    state: 'live',
  },
  {
    domain: 'musivoxlab.click',
    repo: {
      es: 'Repo privado · Google Cloud Run',
      en: 'Private repo · Google Cloud Run',
    },
    runtime: 'FastAPI · Web Audio · Lyria 3.5',
    role: {
      es: 'Plataforma de audio 48 kHz y síntesis musical con IA',
      en: '48 kHz audio streaming and AI music synthesis platform',
    },
    url: 'https://musivoxlab.click/',
    state: 'live',
  },
  {
    domain: 'yadale.click',
    repo: {
      es: 'Repo privado · Cloudflare Workers',
      en: 'Private repo · Cloudflare Workers',
    },
    runtime: 'React 19 · Vite 6 · Workers',
    role: {
      es: 'Portal público de micro-herramientas web gratuitas',
      en: 'Public hub of instant client-side web micro-tools',
    },
    url: 'https://yadale.click/',
    state: 'live',
  },
  {
    domain: 'ruleta.yadale.click',
    repo: {
      es: 'noeramirezcortes/rulet-online',
      en: 'noeramirezcortes/rulet-online',
    },
    runtime: 'Vanilla JS · Cloudflare Workers',
    role: {
      es: 'Ruleta de la Suerte interactiva y bilingüe (ES / EN)',
      en: 'Interactive bilingual random decision wheel (ES / EN)',
    },
    url: 'https://ruleta.yadale.click/',
    state: 'live',
  },
  {
    domain: 'tareitas.online',
    repo: {
      es: 'Repo privado · Cloudflare Workers',
      en: 'Private repo · Cloudflare Workers',
    },
    runtime: 'React 19 · Supabase · Stripe',
    role: {
      es: 'SaaS multi-tenant de gestión de tareas y facturación',
      en: 'Multi-tenant task management SaaS with Stripe billing',
    },
    url: 'https://tareitas.online/',
    state: 'live',
  },
  {
    domain: '*.noeramirez.dev',
    repo: {
      es: '1 producto = 1 repo independiente',
      en: '1 product = 1 independent repo',
    },
    runtime: 'Cloudflare Pages / Workers / R2 / D1',
    role: {
      es: 'Patrón modular listo para próximas extensiones, apps y micro-SaaS',
      en: 'Decoupled blueprint for upcoming extensions, apps, and micro-SaaS',
    },
    url: undefined,
    state: 'blueprint',
  },
];

export const SANDBOX_ROUTES: EcosystemRoute[] = [
  {
    domain: 'shotapi.appdeejemplo.site',
    repo: {
      es: 'Repo privado · Worker + R2',
      en: 'Private repo · Worker + R2',
    },
    runtime: 'Workers · R2 · Browser Rendering',
    role: {
      es: 'Micro-SaaS de capturas web PNG con carpetas por usuario y FIFO',
      en: 'Full-page PNG screenshot micro-SaaS with per-user R2 folders',
    },
    url: 'https://shotapi.appdeejemplo.site/',
    state: 'live',
  },
  {
    domain: 'promptvault.appdeejemplo.site',
    repo: {
      es: 'Repo privado · Worker + D1',
      en: 'Private repo · Worker + D1',
    },
    runtime: 'TypeScript · Workers · D1 SQLite',
    role: {
      es: 'Biblioteca full-stack para organizar prompts de IA en el edge',
      en: 'Full-stack edge workspace to manage AI prompts on D1 SQLite',
    },
    url: 'https://promptvault.appdeejemplo.site/',
    state: 'lab',
  },
  {
    domain: 'nexusia.appdeejemplo.site',
    repo: {
      es: 'noeramirezcortes/landingpage-cmdc',
      en: 'noeramirezcortes/landingpage-cmdc',
    },
    runtime: 'React · Canvas · GSAP · Workers',
    role: {
      es: 'Práctica de landing cinemática Nexus IA con lluvia digital en canvas',
      en: 'Nexus IA cinematic landing practice with interactive digital-rain canvas',
    },
    url: 'https://nexusia.appdeejemplo.site/',
    state: 'practice',
  },
  {
    domain: 'elotes.appdeejemplo.site',
    repo: {
      es: 'noeramirezcortes/elotes-site',
      en: 'noeramirezcortes/elotes-site',
    },
    runtime: 'HTML · CSS · Cloudflare Workers',
    role: {
      es: 'Sitio de práctica Don Elote para vitrina web de negocio local',
      en: 'Don Elote practice site showcasing a local food storefront',
    },
    url: 'https://elotes.appdeejemplo.site/',
    state: 'practice',
  },
  {
    domain: 'memelas.appdeejemplo.site',
    repo: {
      es: 'noeramirezcortes/memelas-site',
      en: 'noeramirezcortes/memelas-site',
    },
    runtime: 'HTML · CSS · Cloudflare Workers',
    role: {
      es: 'Sitio de práctica La Comalería (Memelas de autor)',
      en: 'La Comalería practice culinary showcase site',
    },
    url: 'https://memelas.appdeejemplo.site/',
    state: 'practice',
  },
];
