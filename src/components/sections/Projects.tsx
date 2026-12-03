import { useSearchParams } from 'react-router';
import { matchesFilter, publishedProjects } from '~/content/projects';
import type { ProjectFilter } from '~/content/types';
import { useI18n } from '~/i18n/useLocale';
import { sectionIds } from '~/lib/routes';
import { useHydrated } from '~/lib/useHydrated';
import { ProjectCard } from '../project/ProjectCard';
import { Section } from '../ui/Section';

type FilterKey = ProjectFilter | 'all';

/** Valeurs du paramètre d'URL ?filtre= */
const filterParams: Record<FilterKey, string | null> = {
  all: null,
  'ai-data': 'ia-data',
  'web-backend': 'web-backend',
  'real-client': 'commanditaire',
};

export function parseFilter(value: string | null): FilterKey {
  const entry = Object.entries(filterParams).find(([, param]) => param !== null && param === value);
  return (entry?.[0] as FilterKey | undefined) ?? 'all';
}

export function Projects() {
  const { t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const hydrated = useHydrated();
  // Le HTML pré-rendu montre toujours « Tous » ; le filtre de l'URL s'applique après hydratation.
  const active = hydrated ? parseFilter(searchParams.get('filtre')) : 'all';

  const visible = publishedProjects().filter((p) => matchesFilter(p, active));

  const select = (key: FilterKey) => {
    const next = new URLSearchParams(searchParams);
    const param = filterParams[key];
    if (param) next.set('filtre', param);
    else next.delete('filtre');
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <Section id={sectionIds.projects} title={t.projects.title} intro={t.projects.intro}>
      <div role="group" aria-label={t.projects.filtersLabel} className="flex flex-wrap gap-2">
        {(Object.keys(filterParams) as FilterKey[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={active === key}
            onClick={() => select(key)}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
              active === key
                ? 'border-accent bg-accent-strong font-semibold text-white'
                : 'border-border text-muted hover:border-accent/60 hover:text-text'
            }`}
          >
            {t.projects.filters[key]}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 font-mono text-xs text-muted">
        {t.projects.resultsCount(visible.length)}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <li key={project.slug} className="min-w-0">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-muted">{t.projects.empty}</p>
      )}
    </Section>
  );
}
