import { site } from '~/content/site';
import { useI18n } from '~/i18n/useLocale';
import { sectionIds } from '~/lib/routes';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function About() {
  const { locale, t } = useI18n();

  return (
    <Section id={sectionIds.about} title={t.about.title} alt>
      <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
        <Reveal className="max-w-2xl space-y-4 leading-relaxed text-text/90">
          {t.about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
        <Reveal>
          <dl className="space-y-5 rounded-2xl border border-border bg-bg/60 p-5 text-sm">
            <div>
              <dt className="font-mono text-xs tracking-wider text-muted uppercase">
                {t.about.location}
              </dt>
              <dd className="mt-1">{site.location[locale]}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs tracking-wider text-muted uppercase">
                {t.about.languages}
              </dt>
              <dd className="mt-1">
                <ul>
                  {site.languages.map((l) => (
                    <li key={l.name.en}>
                      {l.name[locale]} — {l.level[locale]}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs tracking-wider text-muted uppercase">
                {t.about.interests}
              </dt>
              <dd className="mt-1">{site.interests[locale]}</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
