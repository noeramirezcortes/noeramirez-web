import { PROJECTS, type Locale, type ProjectEntry } from './projects';
import { UI } from '../i18n/ui';

const SITE_URL = 'https://noeramirez.dev';
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type ProjectSchemaMeta =
  | {
      type: 'SoftwareApplication' | 'WebApplication';
      applicationCategory: string;
      operatingSystem: string;
    }
  | {
      type: 'SoftwareSourceCode';
      programmingLanguage: string;
    };

const PROJECT_SCHEMA_META: Record<string, ProjectSchemaMeta> = {
  lienzotab: {
    type: 'SoftwareApplication',
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Chrome',
  },
  'musivox-lab': {
    type: 'WebApplication',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Web',
  },
  yadale: {
    type: 'WebApplication',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
  },
  tareitas: {
    type: 'WebApplication',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
  },
  shotapi: {
    type: 'WebApplication',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
  },
  promptvault: {
    type: 'WebApplication',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
  },
  'rulet-online': {
    type: 'WebApplication',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
  },
  'wezterm-terminal-config': {
    type: 'SoftwareSourceCode',
    programmingLanguage: 'Lua',
  },
};

function buildProjectSchemaItem(
  project: ProjectEntry,
  locale: Locale,
  canonicalUrl: string
): Record<string, unknown> {
  const meta: ProjectSchemaMeta = PROJECT_SCHEMA_META[project.slug] ?? {
    type: 'WebApplication',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
  };

  const primaryUrl =
    project.links[0]?.url ??
    (project.domain ? `https://${project.domain}` : `${canonicalUrl}#proyectos`);
  const secondaryLinks = project.links.slice(1).map((link) => link.url);
  const githubLink = project.links.find((link) => link.kind === 'github')?.url;

  const base: Record<string, unknown> = {
    '@type': meta.type,
    name: project.name,
    description: project.summary[locale],
    url: primaryUrl,
    image: new URL(project.image, SITE_URL).toString(),
    author: { '@id': PERSON_ID },
    keywords: project.stack.join(', '),
  };

  if (meta.type === 'SoftwareSourceCode') {
    base.programmingLanguage = meta.programmingLanguage;
    base.codeRepository = githubLink ?? primaryUrl;
  } else {
    base.applicationCategory = meta.applicationCategory;
    base.operatingSystem = meta.operatingSystem;
    if (secondaryLinks.length > 0) {
      base.sameAs = secondaryLinks;
    }
  }

  return base;
}

export interface StructuredDataOptions {
  locale: Locale;
  title: string;
  description: string;
  canonicalUrl: string;
  includePortfolioSchema?: boolean;
}

export function buildStructuredData({
  locale,
  title,
  description,
  canonicalUrl,
  includePortfolioSchema = false,
}: StructuredDataOptions): Record<string, unknown> {
  const bundle = UI[locale];
  const servicesId = `${canonicalUrl}#services`;
  const projectsId = `${canonicalUrl}#projects`;

  const person: Record<string, unknown> = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Noé Ramírez Cortés',
    alternateName: 'noeramirezcortes',
    url: `${SITE_URL}/`,
    email: 'mailto:hola@noeramirez.dev',
    jobTitle:
      locale === 'es'
        ? 'Desarrollador de Software Independiente'
        : 'Independent Software Developer',
    description: bundle.about.body1,
    sameAs: ['https://github.com/noeramirezcortes'],
    knowsLanguage: ['es', 'en'],
    knowsAbout: [
      'Cloudflare Pages',
      'Cloudflare Workers',
      'Cloudflare R2',
      'Cloudflare D1',
      'Supabase PostgreSQL RLS',
      'React',
      'Astro',
      'TypeScript',
      'Chrome Manifest V3 Extensions',
      'FastAPI',
      'Google Cloud Run',
      'Stripe',
      'Web Audio API',
      'Applied AI',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'inquiries',
      email: 'mailto:hola@noeramirez.dev',
      availableLanguage: ['Spanish', 'English'],
      url: `${canonicalUrl}#contacto`,
    },
  };

  const website: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'noeramirez.dev',
    description: bundle.metaDescription,
    inLanguage: ['es', 'en'],
    publisher: { '@id': PERSON_ID },
  };

  const graph: Record<string, unknown>[] = [website, person];

  if (includePortfolioSchema) {
    person.hasOfferCatalog = { '@id': servicesId };

    const profilePage: Record<string, unknown> = {
      '@type': 'ProfilePage',
      '@id': `${canonicalUrl}#profilepage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: locale === 'es' ? 'es-MX' : 'en-US',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': PERSON_ID },
      about: { '@id': PERSON_ID },
      hasPart: [{ '@id': projectsId }, { '@id': servicesId }],
    };

    const offerCatalog: Record<string, unknown> = {
      '@type': 'OfferCatalog',
      '@id': servicesId,
      name: bundle.capabilities.heading,
      description: bundle.capabilities.lead,
      itemListElement: bundle.capabilities.items.map((cap) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: cap.title,
          description: cap.detail,
          serviceType: cap.title,
          provider: { '@id': PERSON_ID },
          url: `${canonicalUrl}#capacidades`,
        },
      })),
    };

    const projectsList: Record<string, unknown> = {
      '@type': 'ItemList',
      '@id': projectsId,
      name: bundle.projects.heading,
      description: bundle.projects.lead,
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: buildProjectSchemaItem(project, locale, canonicalUrl),
      })),
    };

    graph.push(profilePage, offerCatalog, projectsList);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
