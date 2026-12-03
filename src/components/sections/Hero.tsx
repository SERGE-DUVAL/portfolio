import { ArrowDown, Briefcase, GraduationCap, Mail, MapPin } from 'lucide-react';
import { site } from '~/content/site';
import { useI18n } from '~/i18n/useLocale';
import { sectionIds, sectionPath } from '~/lib/routes';
import { CvMenu } from '../layout/CvMenu';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { ButtonLink } from '../ui/Button';
import { Container } from '../ui/Container';

export function Hero() {
  const { locale, t } = useI18n();

  return (
    <section aria-labelledby="hero-title" className="bg-dots relative overflow-hidden">
      <Container className="grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[1fr_auto] md:gap-14 lg:py-28">
        <div className="flex flex-col">
          <h1
            id="hero-title"
            className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
          >
            {site.name}
          </h1>
          <p className="mt-3 text-lg text-muted sm:text-xl">{site.title[locale]}</p>

          <div className="mt-6">
            <p className="sr-only">{t.hero.lookingFor}</p>
            <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <li className="inline-flex items-start gap-2 rounded-lg border border-accent/50 bg-accent/10 px-3 py-2 text-sm text-text">
                <GraduationCap
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-accent-text"
                />
                {site.availability.internship[locale]}
              </li>
              <li className="inline-flex items-start gap-2 rounded-lg border border-accent/50 bg-accent/10 px-3 py-2 text-sm text-text">
                <Briefcase aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-text" />
                {site.availability.apprenticeship[locale]}
              </li>
            </ul>
            <p className="mt-3 flex items-start gap-2 font-mono text-xs leading-5 text-muted">
              <MapPin aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              {site.availability.focus[locale]}
            </p>
          </div>

          <p className="order-last mt-6 max-w-2xl leading-relaxed text-text/90 sm:order-none">
            {site.pitch[locale]}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            <ButtonLink to={sectionPath(locale, sectionIds.projects)}>
              {t.hero.ctaProjects}
              <ArrowDown aria-hidden="true" className="size-4" />
            </ButtonLink>
            <CvMenu label={t.hero.ctaCv} align="left" />
            <ul className="ml-1 flex items-center gap-1">
              <li>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg p-2 text-muted hover:text-text"
                >
                  <GithubIcon />
                  <span className="sr-only">GitHub {t.a11y.externalLink}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg p-2 text-muted hover:text-text"
                >
                  <LinkedinIcon />
                  <span className="sr-only">LinkedIn {t.a11y.externalLink}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="block rounded-lg p-2 text-muted hover:text-text"
                >
                  <Mail aria-hidden="true" className="size-5" />
                  <span className="sr-only">E-mail</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <ProfilePhoto />
      </Container>
    </section>
  );
}

function ProfilePhoto() {
  const { t } = useI18n();
  const frame = 'size-48 rounded-2xl border border-border sm:size-60 lg:size-72';

  if (site.photo) {
    return (
      <img
        src={site.photo}
        alt={site.name}
        width={288}
        height={288}
        fetchPriority="high"
        className={`${frame} object-cover`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={t.a11y.photoPlaceholder}
      className={`${frame} flex flex-col items-center justify-center gap-2 bg-surface-2`}
    >
      <span aria-hidden="true" className="font-mono text-5xl font-semibold text-muted">
        {site.initials}
      </span>
      <span aria-hidden="true" className="font-mono text-xs text-muted">
        [À COMPLÉTER] photo
      </span>
    </div>
  );
}
