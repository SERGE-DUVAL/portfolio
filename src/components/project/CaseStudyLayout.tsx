import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import type { ComponentType, ReactElement } from 'react';
import { Link } from 'react-router';
import { caseStudyProjects, getProject, hasRealClient } from '~/content/projects';
import { TODO } from '~/content/types';
import { useI18n } from '~/i18n/useLocale';
import { projectPath, sectionIds, sectionPath } from '~/lib/routes';
import { NotFoundContent } from '../pages/NotFoundContent';
import { Badge } from '../ui/Badge';
import { GithubIcon } from '../ui/BrandIcons';
import { ExternalButton } from '../ui/Button';
import { Container } from '../ui/Container';
import { MetricGrid } from './MetricCard';
import { StackList } from './StackBadge';

const contents = import.meta.glob<{ default: ComponentType }>('../../content/case-studies/*.mdx', {
  eager: true,
});

/** Contenu MDX par clé « slug.locale », créé une seule fois au chargement du module. */
const contentByKey = new Map<string, ReactElement>(
  Object.entries(contents).map(([path, mod]) => {
    const Content = mod.default;
    return [path.replace(/^.*\/([^/]+)\.mdx$/, '$1'), <Content key={path} />];
  }),
);

export function CaseStudyLayout({ slug }: { slug: string | undefined }) {
  const { locale, t } = useI18n();
  const project = getProject(slug);
  if (!project || !project.links.caseStudy) return <NotFoundContent />;

  const all = caseStudyProjects();
  const index = all.findIndex((p) => p.slug === project.slug);
  const prev = index > 0 ? all[index - 1] : undefined;
  const next = index < all.length - 1 ? all[index + 1] : undefined;

  return (
    <article>
      <header className="bg-dots border-b border-border/60">
        <Container className="py-12 sm:py-16">
          <Link
            to={sectionPath(locale, sectionIds.projects)}
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-text"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {t.caseStudy.back}
          </Link>

          <ul className="mt-6 flex flex-wrap gap-1.5">
            <li>
              <Badge tone="accent">{project.category[locale]}</Badge>
            </li>
            <li>
              <Badge tone={hasRealClient(project) ? 'accent' : 'neutral'}>
                {project.context[locale]}
              </Badge>
            </li>
            {project.notes?.map((n) => (
              <li key={n.en}>
                <Badge tone="success">{n[locale]}</Badge>
              </li>
            ))}
          </ul>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {project.title[locale]}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-text/85">{project.tagline[locale]}</p>

          <div className="mt-6">
            <StackList stack={project.stack} locale={locale} />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.github ? (
              <ExternalButton href={project.links.github} srHint={t.a11y.externalLink}>
                <GithubIcon className="size-4" />
                {t.projects.github}
              </ExternalButton>
            ) : null}
            {project.links.demo ? (
              <ExternalButton href={project.links.demo} srHint={t.a11y.externalLink}>
                <ExternalLink aria-hidden="true" className="size-4" />
                {t.projects.demo}
              </ExternalButton>
            ) : null}
          </div>

          <dl className="mt-8 grid max-w-3xl gap-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="font-mono text-xs tracking-wider text-muted uppercase">
                {t.caseStudy.context}
              </dt>
              <dd className="mt-1">{project.context[locale]}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-xs tracking-wider text-muted uppercase">
                {t.caseStudy.role}
              </dt>
              <dd className="mt-1">{project.role[locale]}</dd>
            </div>
            {project.period ? (
              <div>
                <dt className="font-mono text-xs tracking-wider text-muted uppercase">
                  {t.caseStudy.period}
                </dt>
                <dd className="mt-1">{project.period}</dd>
              </div>
            ) : null}
          </dl>
        </Container>
      </header>

      <Container className="py-12 sm:py-16">
        {project.metrics?.length ? (
          <section aria-labelledby="resultats-cles">
            <h2 id="resultats-cles" className="text-2xl font-semibold tracking-tight">
              {t.caseStudy.keyResults}
            </h2>
            <div className="mt-5">
              <MetricGrid
                metrics={project.metrics}
                locale={locale}
                label={t.caseStudy.keyResults}
              />
            </div>
          </section>
        ) : null}

        <div className="prose-case mt-4 max-w-3xl">
          <CaseStudyContent contentKey={`${project.slug}.${locale}`} />
        </div>

        <nav
          aria-label={`${t.caseStudy.previous} / ${t.caseStudy.next}`}
          className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              to={projectPath(locale, prev.slug)}
              className="rounded-xl border border-border p-4 hover:border-accent/70"
            >
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                <ArrowLeft aria-hidden="true" className="size-3.5" />
                {t.caseStudy.previous}
              </span>
              <span className="mt-1 block font-semibold">{prev.title[locale]}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to={projectPath(locale, next.slug)}
              className="rounded-xl border border-border p-4 text-right hover:border-accent/70"
            >
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                {t.caseStudy.next}
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
              <span className="mt-1 block font-semibold">{next.title[locale]}</span>
            </Link>
          ) : null}
        </nav>
      </Container>
    </article>
  );
}

function CaseStudyContent({ contentKey }: { contentKey: string }) {
  return contentByKey.get(contentKey) ?? <p>{TODO}</p>;
}
