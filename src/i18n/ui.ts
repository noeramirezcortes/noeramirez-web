import type { Locale, ProjectCategory, ProjectStatus } from '../data/projects';

export interface UIBundle {
  metaTitle: string;
  metaDescription: string;
  skipToContent: string;
  nav: {
    works: string;
    ecosystem: string;
    contact: string;
    switchLangLabel: string;
    switchLangHref: string;
  };
  hero: {
    name: string;
    subtitle: string;
    verifiedCount: string;
    filters: { id: 'all' | ProjectCategory; label: string }[];
  };
  statusLabels: Record<ProjectStatus, string>;
  categoryLabels: Record<ProjectCategory, string>;
  catalog: {
    sectionTitle: string;
    sectionSubtitle: string;
    privateNote: string;
    architectureLabel: string;
    stackLabel: string;
    emptyState: string;
    resetFilter: string;
    inspectInChamber: string;
  };
  ecosystem: {
    heading: string;
    lead: string;
    colDomain: string;
    colRole: string;
    colInfra: string;
    colStatus: string;
    pillarsHeading: string;
    pillars: { title: string; detail: string }[];
  };
  contact: {
    heading: string;
    lead: string;
    emailAction: string;
    copyAction: string;
    copiedFeedback: string;
    githubAction: string;
    footnote: string;
  };
  footer: {
    rights: string;
    architectureNote: string;
  };
}

export const UI: Record<Locale, UIBundle> = {
  es: {
    metaTitle: 'Noé Ramírez Cortés — Software independiente, extensiones y micro-SaaS | noeramirez.dev',
    metaDescription:
      'Portafolio técnico y catálogo de productos independientes de Noé Ramírez Cortés: LienzoTab, Musivox Lab, ShotAPI, PromptVault y herramientas open source en *.noeramirez.dev.',
    skipToContent: 'Saltar al contenido principal',
    nav: {
      works: 'Obras',
      ecosystem: 'Ecosistema',
      contact: 'Contacto',
      switchLangLabel: 'Switch to English',
      switchLangHref: '/en/',
    },
    hero: {
      name: 'NOÉ RAMÍREZ CORTÉS',
      subtitle: 'Estudio independiente · Extensiones, micro-SaaS e IA · *.noeramirez.dev',
      verifiedCount: '6 obras verificadas',
      filters: [
        { id: 'all', label: 'Todos (6)' },
        { id: 'extension', label: 'Extensión' },
        { id: 'micro-saas', label: 'Micro-SaaS' },
        { id: 'ai-audio', label: 'IA & Audio' },
        { id: 'open-source', label: 'Open Source' },
      ],
    },
    statusLabels: {
      live: 'En producción',
      lab: 'Laboratorio',
      'open-source': 'Open Source',
      'private-mvp': 'MVP privado',
    },
    categoryLabels: {
      extension: 'Extensión',
      'micro-saas': 'Micro-SaaS',
      'ai-audio': 'IA & Audio',
      'open-source': 'Open Source',
    },
    catalog: {
      sectionTitle: 'Catálogo completo de obras',
      sectionSubtitle:
        'Software real publicado en repositorios independientes. Cada ficha documenta su arquitectura verificada y sus enlaces públicos activos.',
      privateNote: 'Repo privado · Acceso interno',
      architectureLabel: 'Arquitectura',
      stackLabel: 'Stack',
      emptyState: 'No hay obras en esta categoría todavía.',
      resetFilter: 'Ver todas las obras',
      inspectInChamber: 'Destacar arriba',
    },
    ecosystem: {
      heading: 'Arquitectura del ecosistema *.noeramirez.dev',
      lead: 'Cada extensión, app o micro-SaaS vive en su propio repositorio y despliegue en Cloudflare Pages, Workers o Cloud Run. Así cada lanzamiento escala limpio, sin acoplar ni arriesgar otros productos.',
      colDomain: 'Ruta / Dominio',
      colRole: 'Propósito',
      colInfra: 'Infraestructura',
      colStatus: 'Estado',
      pillarsHeading: 'Áreas técnicas en producción',
      pillars: [
        {
          title: 'Cloudflare Edge & Web Estática',
          detail: 'Pages, Workers, almacenamiento R2, bases SQLite D1 y Astro estático con despliegue automático desde GitHub.',
        },
        {
          title: 'Extensiones de Navegador & Producto',
          detail: 'Chrome Extensions Manifest V3 sin telemetría, almacenamiento local-first y publicación en Chrome Web Store.',
        },
        {
          title: 'IA Aplicada, Audio y APIs',
          detail: 'Síntesis musical con Google DeepMind Lyria 3.5, DSP en Web Audio API, FastAPI en Cloud Run y APIs Node/Puppeteer.',
        },
      ],
    },
    contact: {
      heading: 'Contacto directo',
      lead: '¿Tienes soporte sobre alguna extensión, una propuesta técnica o quieres colaborar en un producto? Escríbeme directo sin formularios intermedios.',
      emailAction: 'Escribir a hola@noeramirez.dev',
      copyAction: 'Copiar correo',
      copiedFeedback: 'Correo copiado',
      githubAction: 'github.com/noeramirezcortes',
      footnote: 'Idiomas de trabajo: Español e Inglés · Base de código y proyectos educativos Noe+IA.',
    },
    footer: {
      rights: 'Noé Ramírez Cortés · noeramirez.dev',
      architectureNote: 'Estático en Astro · Servido desde Cloudflare Pages',
    },
  },
  en: {
    metaTitle: 'Noé Ramírez Cortés — Independent Software, Extensions & Micro-SaaS | noeramirez.dev',
    metaDescription:
      'Technical portfolio and independent software hub of Noé Ramírez Cortés: LienzoTab, Musivox Lab, ShotAPI, PromptVault, and open-source developer tools on *.noeramirez.dev.',
    skipToContent: 'Skip to main content',
    nav: {
      works: 'Works',
      ecosystem: 'Ecosystem',
      contact: 'Contact',
      switchLangLabel: 'Cambiar a Español',
      switchLangHref: '/',
    },
    hero: {
      name: 'NOÉ RAMÍREZ CORTÉS',
      subtitle: 'Independent studio · Extensions, micro-SaaS & AI · *.noeramirez.dev',
      verifiedCount: '6 verified works',
      filters: [
        { id: 'all', label: 'All (6)' },
        { id: 'extension', label: 'Extension' },
        { id: 'micro-saas', label: 'Micro-SaaS' },
        { id: 'ai-audio', label: 'AI & Audio' },
        { id: 'open-source', label: 'Open Source' },
      ],
    },
    statusLabels: {
      live: 'Live',
      lab: 'Live Lab',
      'open-source': 'Open Source',
      'private-mvp': 'Private MVP',
    },
    categoryLabels: {
      extension: 'Extension',
      'micro-saas': 'Micro-SaaS',
      'ai-audio': 'AI & Audio',
      'open-source': 'Open Source',
    },
    catalog: {
      sectionTitle: 'Complete catalog of works',
      sectionSubtitle:
        'Real software deployed from isolated repositories. Every entry lists verified architecture notes and live public endpoints only.',
      privateNote: 'Private repository · Internal MVP stage',
      architectureLabel: 'Architecture',
      stackLabel: 'Stack',
      emptyState: 'No works match this category yet.',
      resetFilter: 'Show all works',
      inspectInChamber: 'Feature above',
    },
    ecosystem: {
      heading: '*.noeramirez.dev ecosystem architecture',
      lead: 'Every extension, web app, or micro-SaaS runs in its own clean repository and independent Cloudflare Pages, Workers, or Cloud Run deployment—zero cross-project coupling.',
      colDomain: 'Route / Domain',
      colRole: 'Role',
      colInfra: 'Infrastructure',
      colStatus: 'Status',
      pillarsHeading: 'Production engineering focus',
      pillars: [
        {
          title: 'Cloudflare Edge & Static Web',
          detail: 'Pages, Workers, R2 object storage, D1 SQLite databases, and static Astro builds deployed automatically from GitHub.',
        },
        {
          title: 'Browser Extensions & Craft',
          detail: 'Zero-telemetry Manifest V3 Chrome extensions, local-first storage, and clean Chrome Web Store shipping.',
        },
        {
          title: 'Applied AI, Audio & APIs',
          detail: 'AI music synthesis with Google DeepMind Lyria 3.5, real-time Web Audio DSP, FastAPI on Cloud Run, and Node/Puppeteer APIs.',
        },
      ],
    },
    contact: {
      heading: 'Direct contact',
      lead: 'Need product support, exploring an engineering collaboration, or have a project in mind? Reach out directly—no form friction.',
      emailAction: 'Email hola@noeramirez.dev',
      copyAction: 'Copy email',
      copiedFeedback: 'Email copied',
      githubAction: 'github.com/noeramirezcortes',
      footnote: 'Working languages: Spanish & English · Independent builds & Noe+IA developer guides.',
    },
    footer: {
      rights: 'Noé Ramírez Cortés · noeramirez.dev',
      architectureNote: 'Static Astro build · Served on Cloudflare Pages',
    },
  },
};
