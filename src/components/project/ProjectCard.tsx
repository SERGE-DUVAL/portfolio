import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { Link } from 'react-router';
import { hasRealClient, type Project } from '~/content/projects';
import { useI18n } from '~/i18n/useLocale';
import { projectPath } from '~/lib/routes';
import { GithubIcon } from '../ui/BrandIcons';
import { Badge } from '../ui/Badge';
import { CodeBlock } from './CodeBlock';
import { StackList } from './StackBadge';

export function ProjectCard({ project }: { project: Project }) {
  const { locale, t } = useI18n();
  const titleId = `projet-${project.slug}-titre`;

  const linkClass =
    'inline-flex items-center gap-1.5 text-sm font-medium text-accent-text hover:underline underline-offset-4';

  const demoLink = project.links.demo ? (
    <a
      key="demo"
      href={project.links.demo}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      <ExternalLink aria-hidden="true" className="size-4" />
      {t.projects.demo}
      <span className="sr-only">
        — {project.title[locale]} {t.a11y.externalLink}
      </span>
    </a>
  ) : null;
  const githubLink = project.links.github ? (
    <a
      key="github"
      href={project.links.github}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      <GithubIcon className="size-4" />
      {t.projects.github}
      <span className="sr-only">
        — {project.title[locale]} {t.a11y.externalLink}
      </span>
    </a>
  ) : null;
  const externalLinks = project.demoFirst ? [demoLink, githubLink] : [githubLink, demoLink];

  return (
    <article
      id={`projet-${project.slug}`}
      aria-labelledby={titleId}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-lg hover:shadow-black/30 motion-reduce:hover:translate-y-0"
    >
      <Cover project={project} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <ul className="flex flex-wrap gap-1.5">
          {project.featured ? (
            <li>
              <Badge tone="accent">
                <Star aria-hidden="true" className="size-3" />
                {t.projects.featured}
              </Badge>
            </li>
          ) : null}
          <li>
            <Badge tone={hasRealClient(project) ? 'accent' : 'neutral'}>
              {project.context[locale]}
            </Badge>
          </li>
          {project.notes?.map((note) => (
            <li key={note.en}>
              <Badge tone="success">{note[locale]}</Badge>
            </li>
          ))}
        </ul>

        <h3 id={titleId} className="mt-4 text-xl font-semibold tracking-tight">
          {project.title[locale]}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text/85">{project.tagline[locale]}</p>

        {!project.links.caseStudy ? (
          <p className="mt-3 text-sm text-muted">
            <span className="font-semibold text-text/90">{t.projects.myRole} : </span>
            {project.role[locale]}
          </p>
        ) : null}

        <div className="mt-4">
          <h4 className="sr-only">{t.projects.stack}</h4>
          <StackList stack={project.stack} locale={locale} />
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
          {project.links.caseStudy ? (
            <Link to={projectPath(locale, project.slug)} className={linkClass}>
              {t.projects.caseStudy}
              <ArrowRight aria-hidden="true" className="size-4" />
              <span className="sr-only">— {project.title[locale]}</span>
            </Link>
          ) : null}
          {externalLinks}
        </div>
      </div>
    </article>
  );
}

function Cover({ project }: { project: Project }) {
  const { locale, t } = useI18n();

  if (project.codeSample) {
    return (
      <div className="border-b border-border bg-surface-2 p-4">
        <CodeBlock
          code={project.codeSample.code}
          output={project.codeSample.output}
          language={project.codeSample.language}
          outputLabel={t.projects.output}
        />
      </div>
    );
  }
  if (project.cover.src) {
    return (
      <img
        src={project.cover.src}
        alt={project.cover.alt[locale]}
        width={1200}
        height={675}
        loading="lazy"
        decoding="async"
        className="aspect-video w-full border-b border-border object-cover"
      />
    );
  }
  return (
    <div className="bg-dots flex aspect-video w-full flex-col items-center justify-center gap-2 border-b border-border bg-surface-2 px-6 text-center">
      <span className="font-mono text-lg font-semibold text-text/80">{project.title[locale]}</span>
      <span className="font-mono text-xs text-muted">
        [À COMPLÉTER] {t.projects.noScreenshot.toLowerCase()}
      </span>
    </div>
  );
}
