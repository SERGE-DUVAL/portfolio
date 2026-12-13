// Imports relatifs : ce fichier est aussi chargé par react-router.config.ts.
import { caseStudyProjects } from '../content/projects';
import type { Locale } from '../content/types';

export function homePath(locale: Locale): string {
  return locale === 'fr' ? '/' : '/en';
}

export function sectionPath(locale: Locale, sectionId: string): string {
  return `${homePath(locale)}#${sectionId}`;
}

export function projectPath(locale: Locale, slug: string): string {
  return locale === 'fr' ? `/projets/${slug}` : `/en/projects/${slug}`;
}

export function legalPath(locale: Locale): string {
  return locale === 'fr' ? '/mentions-legales' : '/en/legal';
}

/** Équivalent d'une page dans l'autre langue (sélecteur FR | EN, hreflang). */
export function alternatePath(pathname: string, target: Locale): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  const frProject = path.match(/^\/projets\/([^/]+)$/);
  const enProject = path.match(/^\/en\/projects\/([^/]+)$/);
  const slug = frProject?.[1] ?? enProject?.[1];
  if (slug) return projectPath(target, slug);

  if (path === '/mentions-legales' || path === '/en/legal') return legalPath(target);
  return homePath(target);
}

/** Pages pré-rendues en HTML statique au build. Les projets non publiés en sont exclus. */
export function prerenderPaths(): string[] {
  const pages = ['/', '/en', '/mentions-legales', '/en/legal'];
  for (const project of caseStudyProjects()) {
    pages.push(projectPath('fr', project.slug), projectPath('en', project.slug));
  }
  return [...pages, '/sitemap.xml', '/robots.txt'];
}

/** Ids des sections de l'accueil (ancres). */
export const sectionIds = {
  projects: 'projets',
  skills: 'competences',
  timeline: 'parcours',
  certifications: 'certifications',
  about: 'a-propos',
  contact: 'contact',
} as const;
