import { Award, FileText } from 'lucide-react';
import { certifications } from '~/content/certifications';
import { getSkill } from '~/content/skills';
import type { Locale } from '~/content/types';
import { tr } from '~/i18n';
import { useI18n } from '~/i18n/useLocale';
import { sectionIds } from '~/lib/routes';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

/** Date ISO → « 7 décembre 2026 » / « 7 December 2026 » (UTC : identique au pré-rendu et au navigateur). */
export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}

/** Rendue uniquement si certifications.ts contient au moins une entrée (CLAUDE.md §6). */
export function Certifications() {
  const { locale, t } = useI18n();
  if (certifications.length === 0) return null;

  return (
    <Section
      id={sectionIds.certifications}
      title={t.certifications.title}
      intro={t.certifications.intro}
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {certifications.map((c) => {
          const titleId = `certification-${c.id}-titre`;
          return (
            <li key={c.id}>
              <Reveal className="h-full">
                <article
                  aria-labelledby={titleId}
                  className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 sm:p-6"
                >
                  <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wide text-muted uppercase">
                    <Award aria-hidden="true" className="size-4 text-accent-text" />
                    {c.issuer}
                  </p>
                  <h3 id={titleId} className="mt-3 text-lg font-semibold text-text">
                    {c.name[locale]}
                  </h3>

                  <dl className="mt-3 space-y-1 text-sm text-muted">
                    <div>
                      <dt className="inline">{t.certifications.issued} </dt>
                      <dd className="inline text-text/90">{formatDate(c.date, locale)}</dd>
                    </div>
                    {c.validUntil ? (
                      <div>
                        <dt className="inline">{t.certifications.validUntil} </dt>
                        <dd className="inline text-text/90">{formatDate(c.validUntil, locale)}</dd>
                      </div>
                    ) : null}
                    <div>
                      <dt className="inline">{t.certifications.credentialId} </dt>
                      <dd className="inline font-mono text-xs break-all">{c.credentialId}</dd>
                    </div>
                  </dl>

                  <div className="mt-4">
                    <p className="text-xs text-muted">{t.certifications.skills}</p>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">
                      {c.skills.map((id) => (
                        <li key={id}>
                          <Badge tone="accent">{tr(getSkill(id).name, locale)}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-5">
                    <a
                      href={c.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text underline-offset-4 hover:underline"
                    >
                      <FileText aria-hidden="true" className="size-4" />
                      {t.certifications.view} ({t.certifications.pdf})
                      <span className="sr-only">
                        — {c.name[locale]} {t.a11y.externalLink}
                      </span>
                    </a>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
