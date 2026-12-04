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
  image: string;
  imageAlt: LocalizedText;
  stackLine: string;
  summary: LocalizedText;
  architectureNote: LocalizedText;
  stack: string[];
  links: ProjectLink[];
}

export const PROJECTS: ProjectEntry[] = [
  {
    index: '01',
    slug: 'lienzotab',
    name: 'LienzoTab',
    year: '2026',
    category: 'extension',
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
    status: 'lab',
    image: '/assets/plates/proj-musivox.png',
    imageAlt: {
      es: 'Interfaz oscura de Musivox Lab con esfera espectral de audio 3D y ecualizador circular a 48 kHz',
      en: 'Dark Musivox Lab interface featuring a 3D spherical audio visualizer and circular 48 kHz equalizer',
    },
    stackLine: 'FastAPI / Web Audio API / Lyria 3.5 / Cloud Run',
    summary: {
      es: 'Plataforma de streaming de audio en 48 kHz con visualizador espectral esférico 3D, ecualizador circular de 6 bandas y síntesis musical con Lyria 3.5.',
      en: '48 kHz audio streaming platform featuring a real-time 3D spherical visualizer, 6-band circular EQ, and AI music synthesis via Lyria 3.5.',
    },
    architectureNote: {
      es: 'FastAPI en Google Cloud Run con autenticación SQLite/PBKDF2 y DSP en navegador mediante AnalyserNode y 6 filtros BiquadFilterNode.',
      en: 'FastAPI monolith on Google Cloud Run with SQLite/PBKDF2 auth and live browser DSP using AnalyserNode and 6 BiquadFilterNodes.',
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
    name: 'ShotAPI',
    year: '2026',
    category: 'micro-saas',
    status: 'live',
    image: '/assets/plates/proj-shotapi.png',
    imageAlt: {
      es: 'Interfaz oscura de ShotAPI capturando una página web completa en PNG hacia almacenamiento aislado en Cloudflare R2',
      en: 'Dark ShotAPI interface capturing a full-page website screenshot into PNG stored in isolated Cloudflare R2 folders',
    },
    stackLine: 'Cloudflare Workers / R2 / Node.js / Puppeteer',
    summary: {
      es: 'API y aplicación micro-SaaS para capturar pantallas completas en PNG con carpetas aisladas por usuario en Cloudflare R2 y rotación FIFO.',
      en: 'Full-page PNG website screenshot API and micro-SaaS app with isolated per-user Cloudflare R2 storage folders and FIFO rotation.',
    },
    architectureNote: {
      es: 'Auth con correo (PBKDF2-SHA256) o Google, capturador con auth-gate, motor Puppeteer y ciclo completo de baja definitiva de cuenta.',
      en: 'Email (PBKDF2-SHA256) and Google sign-in, auth-gate capture flow, Puppeteer engine, and full account data deletion.',
    },
    stack: ['Cloudflare Workers', 'Cloudflare R2', 'Node.js', 'Puppeteer'],
    links: [
      {
        kind: 'live-demo',
        url: 'https://shotapi.appdeejemplo.site/',
        label: { es: 'Ver aplicación', en: 'Open live app' },
      },
    ],
  },
  {
    index: '04',
    slug: 'promptvault',
    name: 'PromptVault',
    year: '2026',
    category: 'micro-saas',
    status: 'private-mvp',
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
      es: 'Migraciones SQLite reproducibles con Wrangler (promptvault-db), preparada para operar en el edge protegida con Cloudflare Access.',
      en: 'Reproducible Wrangler D1 migrations (promptvault-db) engineered for fast personal edge workflows behind Cloudflare Access.',
    },
    stack: ['TypeScript', 'Cloudflare Workers', 'Cloudflare D1', 'Wrangler'],
    links: [],
  },
  {
    index: '05',
    slug: 'rulet-online',
    name: 'Ruleta Online',
    year: '2026',
    category: 'open-source',
    status: 'open-source',
    image: '/assets/plates/proj-ruleta.png',
    imageAlt: {
      es: 'Interfaz geométrica oscura de Ruleta Online mostrando una ruleta de ocho segmentos y lista de opciones',
      en: 'Dark geometric Ruleta Online web app preview showing an eight-segment decision wheel and editable option rows',
    },
    stackLine: 'HTML5 / CSS3 / Vanilla JS / ES & EN',
    summary: {
      es: 'Ruleta aleatoria web sin dependencias ni compilación, con física de frenado suave, audio de tics, tema día/noche, atajos e historial.',
      en: 'Zero-dependency online random wheel in vanilla HTML, CSS, and JavaScript with smooth braking physics, audio ticks, themes, and ES/EN routes.',
    },
    architectureNote: {
      es: 'Carpeta estática lista para cualquier hosting con persistencia en localStorage, etiquetas ARIA y soporte a prefers-reduced-motion.',
      en: 'Pure static folder with localStorage persistence, keyboard shortcuts, ARIA accessibility, and prefers-reduced-motion support.',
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

export const ECOSYSTEM_ROUTES = [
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
    repo: {
      es: 'FastAPI · Google Cloud Run',
      en: 'FastAPI · Google Cloud Run',
    },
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
