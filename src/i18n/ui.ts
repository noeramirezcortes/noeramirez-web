import type { Locale, ProjectCategory, ProjectStatus } from '../data/projects';

export interface CapabilityItem {
  icon: 'extension' | 'cloud' | 'ai' | 'code';
  title: string;
  detail: string;
}

export interface UIBundle {
  metaTitle: string;
  metaDescription: string;
  skipToContent: string;
  brandSubtitle: string;
  nav: {
    home: string;
    about: string;
    capabilities: string;
    projects: string;
    ecosystem: string;
    contact: string;
    cta: string;
    switchLangHref: string;
  };
  hero: {
    name: string;
    role: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    stackHeading: string;
    stackItems: string[];
  };
  about: {
    heading: string;
    body1: string;
    body2: string;
    highlights: string[];
    cta: string;
    card: {
      domainLabel: string;
      emailLabel: string;
      githubLabel: string;
      languagesLabel: string;
      languagesValue: string;
    };
  };
  capabilities: {
    heading: string;
    lead: string;
    items: CapabilityItem[];
  };
  projects: {
    heading: string;
    lead: string;
    verifiedCount: string;
    privateNote: string;
    filters: { id: 'all' | ProjectCategory; label: string }[];
  };
  statusLabels: Record<ProjectStatus, string>;
  ecosystem: {
    heading: string;
    lead: string;
    colDomain: string;
    colRole: string;
    colInfra: string;
    colStatus: string;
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
    metaTitle: 'Noé Ramírez Cortés — Software Independiente, Cloud Edge e IA | noeramirez.dev',
    metaDescription:
      'Portafolio técnico y hub de productos independientes de Noé Ramírez Cortés: extensiones de Chrome, micro-SaaS en Cloudflare Edge, plataformas de IA/audio y herramientas open source.',
    skipToContent: 'Saltar al contenido principal',
    brandSubtitle: 'NOERAMIREZ.DEV',
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      capabilities: 'Capacidades',
      projects: 'Proyectos',
      ecosystem: 'Ecosistema',
      contact: 'Contacto',
      cta: 'Contactar',
      switchLangHref: '/en/',
    },
    hero: {
      name: 'Noé Ramírez Cortés',
      role: 'Software Independiente & Cloud Edge',
      lead: 'Construyo extensiones de navegador, micro-SaaS en Cloudflare Edge, herramientas con inteligencia artificial y software open source desplegados de forma independiente bajo *.noeramirez.dev.',
      primaryCta: 'Ver proyectos',
      secondaryCta: 'Contactar',
      stackHeading: 'Tecnologías en producción',
      stackItems: [
        'Cloudflare Pages & Workers',
        'R2 & D1 SQLite',
        'Chrome Manifest V3',
        'Astro & TypeScript',
        'FastAPI & Cloud Run',
        'DeepMind Lyria 3.5',
      ],
    },
    about: {
      heading: 'Construyendo soluciones de software reales',
      body1:
        'Soy desarrollador y creador independiente enfocado en llevar ideas desde la arquitectura inicial hasta producción real: sitios ultrarrápidos, APIs en el edge, extensiones ligeras y laboratorios de audio con IA.',
      body2:
        'Cada producto que publico vive en su propio repositorio y despliegue independiente para mantenerse limpio, mantenible y enlazado desde esta sede principal.',
      highlights: [
        '6 proyectos verificados en catálogo',
        'Arquitectura modular *.noeramirez.dev',
        'Idiomas: Español e Inglés',
        'Cloudflare Edge, Chrome MV3 e IA',
      ],
      cta: 'Ver perfil en GitHub',
      card: {
        domainLabel: 'Dominio principal',
        emailLabel: 'Correo directo',
        githubLabel: 'Código y repositorios',
        languagesLabel: 'Idiomas',
        languagesValue: 'Español · Inglés',
      },
    },
    capabilities: {
      heading: 'Qué construyo',
      lead: 'Ingeniería orientada a producto, despliegue rápido en la nube y código sin complejidad innecesaria.',
      items: [
        {
          icon: 'extension',
          title: 'Extensiones de Chrome',
          detail:
            'Desarrollo en Manifest V3 con almacenamiento local-first, cero telemetría y publicación limpia en Chrome Web Store.',
        },
        {
          icon: 'cloud',
          title: 'Cloudflare Edge & Micro-SaaS',
          detail:
            'Plataformas y APIs sobre Cloudflare Pages, Workers, almacenamiento de objetos R2 y bases de datos distribuidas D1.',
        },
        {
          icon: 'ai',
          title: 'IA Aplicada & Audio Web',
          detail:
            'Integración con modelos generativos (Lyria 3.5), visualización en tiempo real con Web Audio API y servicios FastAPI en Cloud Run.',
        },
        {
          icon: 'code',
          title: 'Web Estática & Open Source',
          detail:
            'Sitios bilingües de carga instantánea en Astro + TypeScript y utilidades abiertas documentadas para la comunidad Noe+IA.',
        },
      ],
    },
    projects: {
      heading: 'Proyectos destacados',
      lead: 'Software real publicado en repositorios independientes. Filtra por categoría y abre directamente las demos o el código público.',
      verifiedCount: '6 obras verificadas',
      privateNote: 'Repo privado · MVP interno',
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
    ecosystem: {
      heading: 'Ecosistema independiente *.noeramirez.dev',
      lead: 'Un producto, un repositorio, un despliegue: así cada extensión, micro-SaaS o app escala sin acoplamientos ni riesgos cruzados.',
      colDomain: 'Ruta / Dominio',
      colRole: 'Propósito',
      colInfra: 'Infraestructura',
      colStatus: 'Estado',
    },
    contact: {
      heading: 'Trabajemos juntos',
      lead: '¿Tienes una propuesta técnica, buscas soporte sobre alguna extensión o quieres colaborar en un producto? Escríbeme directo.',
      emailAction: 'Escribir a hola@noeramirez.dev',
      copyAction: 'Copiar correo',
      copiedFeedback: 'Correo copiado',
      githubAction: 'github.com/noeramirezcortes',
      footnote: 'Atención en Español e Inglés · Proyectos independientes y guías Noe+IA.',
    },
    footer: {
      rights: 'Noé Ramírez Cortés',
      architectureNote: 'Astro + Cloudflare Pages · noeramirez.dev',
    },
  },
  en: {
    metaTitle: 'Noé Ramírez Cortés — Independent Software, Cloud Edge & AI | noeramirez.dev',
    metaDescription:
      'Technical portfolio and independent software hub of Noé Ramírez Cortés: Chrome extensions, Cloudflare Edge micro-SaaS, AI audio platforms, and open-source tools.',
    skipToContent: 'Skip to main content',
    brandSubtitle: 'NOERAMIREZ.DEV',
    nav: {
      home: 'Home',
      about: 'About',
      capabilities: 'Capabilities',
      projects: 'Projects',
      ecosystem: 'Ecosystem',
      contact: 'Contact',
      cta: 'Contact',
      switchLangHref: '/',
    },
    hero: {
      name: 'Noé Ramírez Cortés',
      role: 'Independent Software & Cloud Edge',
      lead: 'I build Chrome extensions, Cloudflare Edge micro-SaaS platforms, applied AI tools, and open-source utilities—each shipped cleanly in its own repo under *.noeramirez.dev.',
      primaryCta: 'View Projects',
      secondaryCta: 'Contact Me',
      stackHeading: 'Production stack',
      stackItems: [
        'Cloudflare Pages & Workers',
        'R2 & D1 SQLite',
        'Chrome Manifest V3',
        'Astro & TypeScript',
        'FastAPI & Cloud Run',
        'DeepMind Lyria 3.5',
      ],
    },
    about: {
      heading: 'Building software that ships cleanly',
      body1:
        'I am an independent software developer focused on taking technical ideas from architecture all the way to live production: sub-second static sites, edge APIs, lightweight browser extensions, and AI audio labs.',
      body2:
        'Every product lives in its own isolated repository and cloud deployment so new launches stay clean, maintainable, and cleanly indexed from this home hub.',
      highlights: [
        '6 verified works in catalog',
        'Decoupled *.noeramirez.dev architecture',
        'Languages: Spanish & English',
        'Cloudflare Edge, Chrome MV3 & AI',
      ],
      cta: 'Explore GitHub Profile',
      card: {
        domainLabel: 'Primary Domain',
        emailLabel: 'Direct Email',
        githubLabel: 'Code & Repositories',
        languagesLabel: 'Languages',
        languagesValue: 'Spanish · English',
      },
    },
    capabilities: {
      heading: 'What I Build',
      lead: 'Product-focused engineering, resilient edge deployment, and fast interfaces without unnecessary bloat.',
      items: [
        {
          icon: 'extension',
          title: 'Chrome Extensions',
          detail:
            'Manifest V3 browser tools with local-first storage, zero telemetry, and clean Chrome Web Store delivery.',
        },
        {
          icon: 'cloud',
          title: 'Cloudflare Edge & Micro-SaaS',
          detail:
            'Full-stack apps and APIs powered by Cloudflare Pages, Workers, isolated R2 storage, and distributed D1 SQLite.',
        },
        {
          icon: 'ai',
          title: 'Applied AI & Web Audio',
          detail:
            'Generative music synthesis with Lyria 3.5, real-time Web Audio API visualization, and FastAPI services on Cloud Run.',
        },
        {
          icon: 'code',
          title: 'Static Web & Open Source',
          detail:
            'Bilingual static sites built in Astro + TypeScript and well-documented open-source utilities for Noe+IA.',
        },
      ],
    },
    projects: {
      heading: 'Featured Projects',
      lead: 'Real shipped software running from independent repositories. Filter by category and launch live tools or public source directly.',
      verifiedCount: '6 verified works',
      privateNote: 'Private repo · Internal MVP',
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
    ecosystem: {
      heading: 'Independent *.noeramirez.dev ecosystem',
      lead: 'One product, one repository, one isolated deployment—so every extension, web app, or micro-SaaS scales cleanly without cross-project coupling.',
      colDomain: 'Route / Domain',
      colRole: 'Role',
      colInfra: 'Infrastructure',
      colStatus: 'Status',
    },
    contact: {
      heading: "Let's Work Together",
      lead: 'Have a project in mind, need support for an extension, or want to collaborate on a product? Reach out directly.',
      emailAction: 'Email hola@noeramirez.dev',
      copyAction: 'Copy email',
      copiedFeedback: 'Email copied',
      githubAction: 'github.com/noeramirezcortes',
      footnote: 'Working languages: Spanish & English · Independent software & Noe+IA guides.',
    },
    footer: {
      rights: 'Noé Ramírez Cortés',
      architectureNote: 'Astro + Cloudflare Pages · noeramirez.dev',
    },
  },
};
