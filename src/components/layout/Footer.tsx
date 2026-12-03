import { Mail } from 'lucide-react';
import { Link } from 'react-router';
import { site } from '~/content/site';
import { TODO } from '~/content/types';
import { useI18n } from '~/i18n/useLocale';
import { legalPath } from '~/lib/routes';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { Container } from '../ui/Container';

export function Footer() {
  const { locale, t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 py-10 text-sm text-muted">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}. {t.footer.rights}
        </p>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <li>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text"
            >
              <GithubIcon className="size-5" />
              <span className="sr-only">GitHub {t.a11y.externalLink}</span>
            </a>
          </li>
          <li>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text"
            >
              <LinkedinIcon className="size-5" />
              <span className="sr-only">LinkedIn {t.a11y.externalLink}</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="hover:text-text">
              <Mail aria-hidden="true" className="size-5" />
              <span className="sr-only">E-mail</span>
            </a>
          </li>
          <li>
            {site.links.sourceCode ? (
              <a
                href={site.links.sourceCode}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-text hover:underline"
              >
                {t.footer.sourceCode}
                <span className="sr-only"> {t.a11y.externalLink}</span>
              </a>
            ) : (
              <span>
                {t.footer.sourceCode} {TODO}
              </span>
            )}
          </li>
          <li>
            <Link
              to={legalPath(locale)}
              className="underline-offset-4 hover:text-text hover:underline"
            >
              {t.footer.legal}
            </Link>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
