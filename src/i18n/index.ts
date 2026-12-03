import type { L10n, Locale } from '~/content/types';
import { en } from './en';
import { fr, type Dictionary } from './fr';

export const locales: readonly Locale[] = ['fr', 'en'];

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Choisit la bonne langue d'un texte de contenu (string = identique dans les deux langues). */
export function tr(value: string | L10n, locale: Locale): string {
  return typeof value === 'string' ? value : value[locale];
}

export function localeFromPath(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fr';
}

export type { Dictionary };
