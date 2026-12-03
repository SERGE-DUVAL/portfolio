import { Check, Copy, FileText, Mail } from 'lucide-react';
import { useState } from 'react';
import { site } from '~/content/site';
import { useI18n } from '~/i18n/useLocale';
import { sectionIds } from '~/lib/routes';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { ContactForm } from './ContactForm';

export function Contact() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  const rowLink = 'inline-flex items-center gap-2 text-sm text-text hover:text-accent-text';

  return (
    <Section id={sectionIds.contact} title={t.contact.title} intro={t.contact.intro}>
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal className="space-y-8">
          <div>
            <h3 className="font-mono text-xs tracking-wider text-muted uppercase">
              {t.contact.direct}
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex flex-wrap items-center gap-2">
                <a href={`mailto:${site.email}`} className={`${rowLink} break-all`}>
                  <Mail aria-hidden="true" className="size-4 shrink-0" />
                  {site.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs text-muted hover:text-text"
                >
                  {copied ? (
                    <Check aria-hidden="true" className="size-3.5" />
                  ) : (
                    <Copy aria-hidden="true" className="size-3.5" />
                  )}
                  {copied ? t.contact.copied : t.contact.copyEmail}
                </button>
                <span role="status" className="sr-only">
                  {copied ? t.contact.copied : ''}
                </span>
              </li>
              <li>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={rowLink}
                >
                  <LinkedinIcon className="size-4" />
                  LinkedIn
                  <span className="sr-only">{t.a11y.externalLink}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={rowLink}
                >
                  <GithubIcon className="size-4" />
                  GitHub
                  <span className="sr-only">{t.a11y.externalLink}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-wider text-muted uppercase">
              {t.contact.cvReminder}
            </h3>
            <ul className="mt-4 space-y-3">
              {[
                { label: t.cv.internship, href: site.cv.internship },
                { label: t.cv.apprenticeship, href: site.cv.apprenticeship },
              ].map((cv) => (
                <li key={cv.href} className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-2 text-text">
                    <FileText aria-hidden="true" className="size-4" />
                    {cv.label} {t.cv.frenchOnly}
                  </span>
                  <a
                    href={cv.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-text hover:underline"
                  >
                    {t.cv.view}
                    <span className="sr-only">
                      {' '}
                      {cv.label} {t.a11y.externalLink}
                    </span>
                  </a>
                  <a href={cv.href} download className="text-accent-text hover:underline">
                    {t.cv.download}
                    <span className="sr-only"> {cv.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
