import { useI18n } from '~/i18n/useLocale';

export function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#contenu"
      className="sr-only z-[100] rounded-lg bg-accent-strong px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {t.a11y.skipLink}
    </a>
  );
}
