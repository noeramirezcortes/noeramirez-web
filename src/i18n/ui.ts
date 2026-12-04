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
    prodHeading: string;
    prodBadge: string;
    sandboxHeading: string;
    sandboxBadge: string;
    sandboxLead: string;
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
      'Portafolio técnico y hub de productos independientes de Noé Ramírez Cortés: extensiones de Chrome, SaaS en Cloudflare Workers, audio con IA en musivoxlab.click y herramientas web en producción.',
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
      lead: 'Construyo extensiones de navegador, plataformas SaaS en Cloudflare Workers, audio con inteligencia artificial y herramientas web abiertas desplegadas en producción con dominios propios.',
      primaryCta: 'Ver proyectos',
      secondaryCta: 'Contactar',
      stackHeading: 'Tecnologías en producción',
      stackItems: [
        'Cloudflare Pages & Workers',
        'R2, D1 & Supabase RLS',
        'React 19 & Astro',
        'Chrome Manifest V3',
        'FastAPI & Cloud Run',
        'Stripe & Lyria 3.5',
      ],
    },
    about: {
      heading: 'Construyendo soluciones de software reales',
      body1:
        'Soy desarrollador y creador independiente enfocado en llevar ideas desde la arquitectura inicial hasta producción real: sitios ultrarrápidos, plataformas SaaS multi-tenant, extensiones ligeras y audio con IA.',
      body2:
        'Cada producto que publico vive en su propio repositorio y despliegue independiente —desde *.noeramirez.dev hasta dominios dedicados como musivoxlab.click, yadale.click y tareitas.online— para mantenerse limpio y escalable.',
      highlights: [
        '8 proyectos verificados en catálogo',
        '5 dominios en Cloudflare y Cloud Run',
        'Idiomas: Español e Inglés',
        'Workers, Supabase RLS, MV3 e IA',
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
          title: 'Extensiones & Herramientas Web',
          detail:
            'Extensiones Chrome Manifest V3 sin telemetría y micro-herramientas rápidas en navegador como LienzoTab y el ecosistema YaDale.',
        },
        {
          icon: 'cloud',
          title: 'Cloudflare Edge & Micro-SaaS',
          detail:
            'Aplicaciones y APIs en Cloudflare Pages, Workers, R2, D1, Supabase PostgreSQL con RLS y facturación integrada con Stripe.',
        },
        {
          icon: 'ai',
          title: 'IA Aplicada & Audio Web',
          detail:
            'Síntesis musical generativa con Lyria 3.5, visualización espectral 3D con Web Audio API y servicios FastAPI en Google Cloud Run.',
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
      lead: 'Software real publicado en repositorios independientes y dominios verificados. Filtra por categoría y abre directamente las apps o el código público.',
      verifiedCount: '8 obras verificadas',
      privateNote: 'Repo privado · MVP interno',
      filters: [
        { id: 'all', label: 'Todos (8)' },
        { id: 'micro-saas', label: 'Micro-SaaS' },
        { id: 'web-tools', label: 'Web & Extensión' },
        { id: 'ai-audio', label: 'IA & Audio' },
        { id: 'open-source', label: 'Open Source' },
      ],
    },
    statusLabels: {
      live: 'En producción',
      lab: 'Laboratorio',
      'open-source': 'Open Source',
      practice: 'Práctica',
      'private-mvp': 'MVP privado',
    },
    ecosystem: {
      heading: 'Ecosistema en producción y prácticas',
      lead: 'Un producto, un repositorio, un despliegue: así cada dominio propio opera aislado en producción, separado del laboratorio de prácticas en appdeejemplo.site.',
      prodHeading: 'Dominios en producción',
      prodBadge: '6 rutas activas',
      sandboxHeading: 'Laboratorio y prácticas · *.appdeejemplo.site',
      sandboxBadge: '5 Workers activos',
      sandboxLead:
        'Subdominios dedicados a demos técnicas, APIs experimentales y prácticas de diseño web desplegadas en Cloudflare Workers.',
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
      'Technical portfolio and independent software hub of Noé Ramírez Cortés: Chrome extensions, Cloudflare Workers SaaS, AI audio at musivoxlab.click, and live web tools.',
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
      lead: 'I build Chrome extensions, Cloudflare Workers SaaS platforms, AI audio apps, and fast web tools—each shipped cleanly in its own repo on dedicated production domains.',
      primaryCta: 'View Projects',
      secondaryCta: 'Contact Me',
      stackHeading: 'Production stack',
      stackItems: [
        'Cloudflare Pages & Workers',
        'R2, D1 & Supabase RLS',
        'React 19 & Astro',
        'Chrome Manifest V3',
        'FastAPI & Cloud Run',
        'Stripe & Lyria 3.5',
      ],
    },
    about: {
      heading: 'Building software that ships cleanly',
      body1:
        'I am an independent software developer focused on taking technical ideas from architecture all the way to live production: sub-second static sites, multi-tenant SaaS apps, browser extensions, and AI audio tools.',
      body2:
        'Every product runs from its own isolated repository and cloud deployment—spanning *.noeramirez.dev and dedicated domains like musivoxlab.click, yadale.click, and tareitas.online—so launches stay clean and maintainable.',
      highlights: [
        '8 verified projects in catalog',
        '5 domains on Cloudflare & GCP',
        'Languages: Spanish & English',
        'Workers, Supabase RLS, MV3 & AI',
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
          title: 'Extensions & Web Tools',
          detail:
            'Manifest V3 Chrome extensions with zero telemetry and instant browser-native utilities such as LienzoTab and the YaDale hub.',
        },
        {
          icon: 'cloud',
          title: 'Cloudflare Edge & Micro-SaaS',
          detail:
            'Full-stack apps and APIs powered by Cloudflare Pages, Workers, R2, D1, Supabase PostgreSQL RLS, and Stripe billing.',
        },
        {
          icon: 'ai',
          title: 'Applied AI & Web Audio',
          detail:
            'Generative music synthesis with Lyria 3.5, real-time 3D Web Audio API visualization, and FastAPI services on Google Cloud Run.',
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
      lead: 'Real shipped software running from independent repositories and verified domains. Filter by category and launch live tools or public source directly.',
      verifiedCount: '8 verified works',
      privateNote: 'Private repo · Internal MVP',
      filters: [
        { id: 'all', label: 'All (8)' },
        { id: 'micro-saas', label: 'Micro-SaaS' },
        { id: 'web-tools', label: 'Web & Extension' },
        { id: 'ai-audio', label: 'AI & Audio' },
        { id: 'open-source', label: 'Open Source' },
      ],
    },
    statusLabels: {
      live: 'Live',
      lab: 'Live Lab',
      'open-source': 'Open Source',
      practice: 'Practice',
      'private-mvp': 'Private MVP',
    },
    ecosystem: {
      heading: 'Production ecosystem & practice sandbox',
      lead: 'One product, one repository, one isolated deployment—keeping production domains cleanly separated from the experimental sandbox at appdeejemplo.site.',
      prodHeading: 'Production domains',
      prodBadge: '6 live routes',
      sandboxHeading: 'Practice & Demo Sandbox · *.appdeejemplo.site',
      sandboxBadge: '5 active Workers',
      sandboxLead:
        'Dedicated subdomains for edge API demos, technical experiments, and frontend design practice deployed on Cloudflare Workers.',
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
