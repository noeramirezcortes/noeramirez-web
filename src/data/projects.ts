export type Locale = 'es' | 'en';

export type ProjectCategory = 'extension' | 'micro-saas' | 'ai-audio' | 'open-source';

export type ProjectStatus = 'live' | 'lab' | 'open-source' | 'private-mvp';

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
  shortMeta: LocalizedText;
  summary: LocalizedText;
  architectureNote: LocalizedText;
  stack: string[];
  links: ProjectLink[];
}

export const PROJECTS: ProjectEntry[] = [
  {
    index: '01',
    slug: 'lienzotab',
    name: 'LIENZOTAB',
    year: '2026',
    category: 'extension',
    status: 'live',
    featured: true,
    domain: 'lienzotab.noeramirez.dev',
    shortMeta: {
      es: 'Chrome Manifest V3 · Cloudflare Pages · lienzotab.noeramirez.dev · En producción',
      en: 'Chrome Manifest V3 · Cloudflare Pages · lienzotab.noeramirez.dev · Live in production',
    },
    summary: {
      es: 'Personaliza la nueva pestaña de Chrome con cualquier color sólido o tu propia imagen. Ligera, local y sin telemetría.',
      en: 'Customize your Chrome new tab with any solid color or your own image. Fast, local-first, and zero telemetry.',
    },
    architectureNote: {
      es: 'Extensión Manifest V3 respaldada por Chrome Storage API sin librerías externas, acompañada de su propio sitio estático independiente de soporte y privacidad en Cloudflare Pages.',
      en: 'Manifest V3 extension built on Chrome Storage API with zero third-party bloat, paired with its own standalone support and privacy site on Cloudflare Pages.',
    },
    stack: ['Chrome Manifest V3', 'HTML/CSS/JS', 'Chrome Storage API', 'Cloudflare Pages'],
    links: [
      {
        kind: 'website',
        url: 'https://lienzotab.noeramirez.dev',
        label: { es: 'Abrir lienzotab.noeramirez.dev', en: 'Open lienzotab.noeramirez.dev' },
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
    name: 'MUSIVOX LAB',
    year: '2026',
    category: 'ai-audio',
    status: 'lab',
    shortMeta: {
      es: 'Audio 48 kHz · Lyria 3.5 · Cloud Run',
      en: '48 kHz Audio · Lyria 3.5 · Cloud Run',
    },
    summary: {
      es: 'Plataforma de streaming de audio en 48 kHz con visualizador espectral esférico 3D, ecualizador circular de 6 bandas y síntesis musical con Google DeepMind Lyria 3.5.',
      en: '48 kHz audio streaming platform featuring a real-time 3D spherical soundwave visualizer, 6-band circular EQ, and AI music synthesis powered by Google DeepMind Lyria 3.5.',
    },
    architectureNote: {
      es: 'Monolito ágil en FastAPI desplegado en Google Cloud Run con autenticación SQLite/PBKDF2 y procesamiento en vivo vía Web Audio API (AnalyserNode y 6 filtros BiquadFilterNode).',
      en: 'FastAPI backend running on Google Cloud Run with SQLite/PBKDF2 authentication and real-time browser DSP via Web Audio API (AnalyserNode + 6 BiquadFilterNodes).',
    },
    stack: ['FastAPI', 'Web Audio API', 'Lyria 3.5', 'Google Cloud Run'],
    links: [
      {
        kind: 'live-demo',
        url: 'https://musivox-lab-213181152987.us-central1.run.app',
        label: { es: 'Abrir laboratorio', en: 'Open live lab' },
      },
    ],
  },
  {
    index: '03',
    slug: 'shotapi',
    name: 'SHOTAPI',
    year: '2026',
    category: 'micro-saas',
    status: 'live',
    shortMeta: {
      es: 'Cloudflare Workers · R2 · PNG',
      en: 'Cloudflare Workers · R2 · PNG',
    },
    summary: {
      es: 'API y aplicación micro-SaaS para capturar pantallas completas de sitios web en PNG con carpetas aisladas por usuario en Cloudflare R2 y rotación FIFO automática.',
      en: 'Full-page PNG website screenshot API and micro-SaaS web app with isolated per-user Cloudflare R2 storage folders, auth-gate capture flow, and automatic FIFO rotation.',
    },
    architectureNote: {
      es: 'Autenticación con correo (PBKDF2-SHA256) o Google, motor Node.js/Express/Puppeteer, almacenamiento en R2 por usuario y planes escalonados con baja definitiva de cuenta.',
      en: 'Email (PBKDF2-SHA256) and Google sign-in, Node.js/Express/Puppeteer rendering, per-user R2 storage isolation, tiered limits, and full account data deletion.',
    },
    stack: ['Cloudflare Workers', 'Cloudflare R2', 'Node.js', 'Puppeteer'],
    links: [
      {
        kind: 'live-demo',
        url: 'https://shotapi.appdeejemplo.site/',
        label: { es: 'Ver demo en vivo', en: 'Open live app' },
      },
    ],
  },
  {
    index: '04',
    slug: 'promptvault',
    name: 'PROMPTVAULT',
    year: '2026',
    category: 'micro-saas',
    status: 'private-mvp',
    shortMeta: {
      es: 'TypeScript · Cloudflare D1 · MVP privado',
      en: 'TypeScript · Cloudflare D1 · Private MVP',
    },
    summary: {
      es: 'Biblioteca personal full-stack para guardar, organizar y versionar prompts de inteligencia artificial sobre Cloudflare Workers y base de datos SQLite distribuida D1.',
      en: 'Full-stack personal library to store, organize, and manage AI prompts built on Cloudflare Workers and edge-distributed Cloudflare D1 SQLite migrations.',
    },
    architectureNote: {
      es: 'Esquema reproducible con migraciones Wrangler D1 (promptvault-db) pensado para uso personal en el edge bajo protección de Cloudflare Access.',
      en: 'Reproducible Wrangler D1 schema migrations (promptvault-db) designed for fast personal edge workflows protected behind Cloudflare Access.',
    },
    stack: ['TypeScript', 'Cloudflare Workers', 'Cloudflare D1', 'Wrangler'],
    links: [],
  },
  {
    index: '05',
    slug: 'rulet-online',
    name: 'RULETA ONLINE',
    year: '2026',
    category: 'open-source',
    status: 'open-source',
    shortMeta: {
      es: 'HTML · CSS · Vanilla JS · Bilingüe ES/EN',
      en: 'HTML · CSS · Vanilla JS · Bilingual ES/EN',
    },
    summary: {
      es: 'Ruleta aleatoria web sin dependencias ni compilación, con física de frenado suave, audio de tics, tema día/noche, atajos de teclado, historial y soporte ES/EN.',
      en: 'Zero-dependency online random wheel built in pure HTML, CSS, and JavaScript with smooth braking physics, tick audio, day/night themes, shortcuts, and ES/EN routes.',
    },
    architectureNote: {
      es: 'Carpeta estática lista para cualquier hosting con persistencia en localStorage, etiquetas ARIA y respeto nativo a prefers-reduced-motion.',
      en: 'Pure static folder ready for any edge host with localStorage persistence, accessible ARIA labels, keyboard controls, and prefers-reduced-motion support.',
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Open Source'],
    links: [
      {
        kind: 'github',
        url: 'https://github.com/noeramirezcortes/rulet-online',
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
      },
    ],
  },
  {
    index: '06',
    slug: 'wezterm-terminal-config',
    name: 'WEZTERM LUA',
    year: '2026',
    category: 'open-source',
    status: 'open-source',
    shortMeta: {
      es: 'Lua · WezTerm · Windows & WSL · Noe+IA',
      en: 'Lua · WezTerm · Windows & WSL · Noe+IA',
    },
    summary: {
      es: 'Configuración curada en Lua y guía práctica en español (Noe+IA) para trabajar con Git Bash, PowerShell, CMD y Kali/WSL en pestañas y paneles divididos.',
      en: 'Curated Lua configuration and practical guide (Noe+IA educational project) for organizing Git Bash, PowerShell, CMD, and WSL panes inside WezTerm on Windows.',
    },
    architectureNote: {
      es: 'Selector interactivo InputSelector para elegir shell al dividir paneles, tema Tokyo Night con JetBrains Mono y documentación paso a paso de instalación.',
      en: 'Interactive InputSelector shell picker on pane split, Tokyo Night palette with JetBrains Mono, and complete setup & troubleshooting documentation.',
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

export const ECOSYSTEM_ROUTES = [
  {
    domain: 'noeramirez.dev',
    repo: 'noeramirezcortes/noeramirez-web',
    runtime: 'Astro · Cloudflare Pages',
    role: {
      es: 'Portafolio principal y catálogo maestro (ES / EN)',
      en: 'Main portfolio and master software catalog (ES / EN)',
    },
    url: 'https://noeramirez.dev',
    state: 'live' as const,
  },
  {
    domain: 'lienzotab.noeramirez.dev',
    repo: {
      es: 'Repositorio privado · Cloudflare Pages',
      en: 'Private repo · Cloudflare Pages',
    },
    runtime: 'Static HTML · Cloudflare Pages',
    role: {
      es: 'Sitio oficial, soporte y privacidad de LienzoTab',
      en: 'Official landing, support, and privacy site for LienzoTab',
    },
    url: 'https://lienzotab.noeramirez.dev',
    state: 'live' as const,
  },
  {
    domain: 'musivox-lab · Cloud Run',
    repo: 'FastAPI · Google Cloud Run',
    runtime: 'Python · Web Audio API · Lyria 3.5',
    role: {
      es: 'Laboratorio de streaming 48 kHz y síntesis musical IA',
      en: '48 kHz audio streaming and AI music synthesis lab',
    },
    url: 'https://musivox-lab-213181152987.us-central1.run.app',
    state: 'lab' as const,
  },
  {
    domain: '*.noeramirez.dev',
    repo: {
      es: '1 producto = 1 repo independiente',
      en: '1 product = 1 independent repo',
    },
    runtime: 'Cloudflare Pages / Workers / R2 / D1',
    role: {
      es: 'Patrón listo para próximas extensiones, apps y micro-SaaS',
      en: 'Decoupled blueprint for upcoming extensions, apps, and micro-SaaS',
    },
    url: undefined,
    state: 'blueprint' as const,
  },
];
