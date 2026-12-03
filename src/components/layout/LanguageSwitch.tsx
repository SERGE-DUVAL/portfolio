import { Link, useLocation } from 'react-router';
import type { Locale } from '~/content/types';
import { locales } from '~/i18n';
import { useI18n } from '~/i18n/useLocale';
import { alternatePath } from '~/lib/routes';

export function LanguageSwitch() {
  const { locale, t } = useI18n();
  const { pathname } = useLocation();

  return (
    <nav aria-label={t.a11y.languageSwitch} className="flex items-center font-mono text-xs">
      {locales.map((target: Locale, i) => (
        <span key={target} className="flex items-center">
          {i > 0 ? (
            <span aria-hidden="true" className="px-1.5 text-border">
              |
            </span>
          ) : null}
          <Link
            to={alternatePath(pathname, target)}
            hrefLang={target}
            lang={target}
            aria-current={target === locale ? 'true' : undefined}
            className={`rounded px-1 py-0.5 uppercase ${
              target === locale ? 'font-semibold text-text' : 'text-muted hover:text-text'
            }`}
          >
            {target}
          </Link>
        </span>
      ))}
    </nav>
  );
}
