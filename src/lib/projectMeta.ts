import type { MetaDescriptor } from 'react-router';
import { getProject } from '../content/projects';
import type { Locale } from '../content/types';
import { getDictionary } from '../i18n';
import { projectPath } from './routes';
import { buildMeta } from './seo';

export function projectMeta(slug: string | undefined, locale: Locale): MetaDescriptor[] {
  const project = getProject(slug);
  const t = getDictionary(locale);
  if (!project || !project.links.caseStudy) {
    return [{ title: t.meta.notFoundTitle }, { name: 'robots', content: 'noindex' }];
  }
  return buildMeta({
    title: `${project.title[locale]} — ${project.category[locale]} · Serge Duval Sop Nghontamia`,
    description: project.tagline[locale],
    locale,
    path: projectPath(locale, project.slug),
    image: `/images/og/${project.slug}.png`,
    type: 'article',
  });
}
