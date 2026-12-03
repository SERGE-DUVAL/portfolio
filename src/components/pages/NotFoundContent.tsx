import { ArrowLeft } from 'lucide-react';
import { getDictionary } from '~/i18n';
import { useI18n } from '~/i18n/useLocale';
import { homePath } from '~/lib/routes';
import { ButtonLink } from '../ui/Button';
import { Container } from '../ui/Container';

/** 404 bilingue : la langue de l'URL d'abord, l'autre en dessous. */
export function NotFoundContent() {
  const { locale } = useI18n();
  const other = locale === 'fr' ? 'en' : 'fr';
  const t = getDictionary(locale);
  const t2 = getDictionary(other);

  return (
    <Container className="py-28">
      <p className="font-mono text-sm text-accent-text">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">{t.notFound.title}</h1>
      <p className="mt-4 text-muted">{t.notFound.text}</p>
      <p lang={other} className="mt-1 text-muted">
        {t2.notFound.title} — {t2.notFound.text}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to={homePath(locale)}>
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t.notFound.back}
        </ButtonLink>
        <ButtonLink to={homePath(other)} variant="secondary">
          <span lang={other}>{t2.notFound.back}</span>
        </ButtonLink>
      </div>
    </Container>
  );
}
