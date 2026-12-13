import { Medal } from 'lucide-react';
import { education } from '~/content/education';
import { useI18n } from '~/i18n/useLocale';
import { sectionIds } from '~/lib/routes';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Timeline() {
  const { locale, t } = useI18n();

  return (
    <Section id={sectionIds.timeline} title={t.timeline.title}>
      <ol className="relative max-w-3xl border-l border-border pl-8">
        {education.map((entry) => (
          <li key={entry.period} className="relative pb-10 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-[2.4rem] size-3 rounded-full border-2 ${
                entry.status === 'goal'
                  ? 'border-dashed border-muted bg-bg'
                  : entry.status === 'current'
                    ? 'border-accent bg-accent'
                    : 'border-border bg-surface-2'
              }`}
            />
            <Reveal>
              <p className="font-mono text-xs text-muted">{entry.period}</p>
              <h3 className="mt-1 font-semibold text-text">
                {entry.title[locale]}
                {entry.status === 'current' ? (
                  <Badge tone="accent" className="ml-2 align-middle">
                    {t.timeline.current}
                  </Badge>
                ) : null}
              </h3>
              {entry.school || entry.place ? (
                <p className="mt-0.5 text-sm text-muted">
                  {[entry.school, entry.place].filter(Boolean).join(' · ')}
                </p>
              ) : null}
              {entry.distinction ? (
                <p
                  className={`mt-2 inline-flex items-center gap-1.5 text-sm ${
                    entry.highlight ? 'font-semibold text-accent-text' : 'text-text/85'
                  }`}
                >
                  {entry.highlight ? <Medal aria-hidden="true" className="size-4" /> : null}
                  {entry.distinction[locale]}
                </p>
              ) : null}
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
