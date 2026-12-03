import { useLocation } from 'react-router';
import type { Locale } from '~/content/types';
import { getDictionary, localeFromPath, type Dictionary } from './index';

export function useLocale(): Locale {
  return localeFromPath(useLocation().pathname);
}

export function useI18n(): { locale: Locale; t: Dictionary } {
  const locale = useLocale();
  return { locale, t: getDictionary(locale) };
}
