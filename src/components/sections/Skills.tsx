import { Link } from 'react-router';
import type { SkillLevel } from '~/content/types';
import { tr } from '~/i18n';
import { useI18n } from '~/i18n/useLocale';
import { projectPath, sectionIds, sectionPath } from '~/lib/routes';
import { certifiedBy, listedSkillsByCategory, usedIn } from '~/lib/skillUsage';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

const levelStyles: Record<SkillLevel, string> = {
  mastered: 'border-accent/60 bg-accent/15 text-accent-text',
  practiced: 'border-border bg-surface-2 text-text/90',
  learning: 'border-dashed border-border text-muted',
};

const levels: SkillLevel[] = ['mastered', 'practiced', 'learning'];

export function Skills() {
  const { locale, t } = useI18n();
  const groups = listedSkillsByCategory();

  return (
    <Section id={sectionIds.skills} title={t.skills.title} intro={t.skills.intro} alt>
      <dl className="flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-6">
        {levels.map((level) => (
          <div key={level} className="flex items-center gap-2">
            <dt>
              <span
                className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${levelStyles[level]}`}
              >
                {t.skills.levels[level]}
              </span>
            </dt>
            <dd className="text-muted">{t.skills.levelHints[level]}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <Reveal key={group.category} className="rounded-2xl border border-border bg-bg/60 p-5">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">
              {t.skills.categories[group.category]}
            </h3>
            <ul className="mt-4 space-y-3">
              {group.skills.map((skill) => {
                const projects = usedIn(skill);
                const certs = certifiedBy(skill);
                return (
                  <li key={skill.id}>
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-sm text-text">{tr(skill.name, locale)}</span>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${levelStyles[skill.level]}`}
                      >
                        {t.skills.levels[skill.level]}
                      </span>
                    </div>
                    {projects.length > 0 ? (
                      <p className="mt-1 text-xs text-muted">
                        {t.skills.usedIn}{' '}
                        {projects.map((p, i) => (
                          <span key={p.slug}>
                            {i > 0 ? ', ' : null}
                            <Link
                              to={
                                p.links.caseStudy
                                  ? projectPath(locale, p.slug)
                                  : `${locale === 'fr' ? '/' : '/en'}#projet-${p.slug}`
                              }
                              className="text-accent-text underline-offset-2 hover:underline"
                            >
                              {p.title[locale]}
                            </Link>
                          </span>
                        ))}
                      </p>
                    ) : null}
                    {certs.length > 0 ? (
                      <p className="mt-1 text-xs text-muted">
                        {t.skills.certifiedBy}{' '}
                        <Link
                          to={sectionPath(locale, sectionIds.certifications)}
                          className="text-accent-text underline-offset-2 hover:underline"
                        >
                          {[...new Set(certs.map((c) => c.issuer))].join(', ')}
                        </Link>
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
