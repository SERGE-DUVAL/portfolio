import type { MetaDescriptor } from 'react-router';
import { site } from '../content/site';
import type { Locale } from '../content/types';
import { alternatePath } from './routes';

interface SeoInput {
  title: string;
  description: string;
  locale: Locale;
  /** Chemin de la page dans sa langue, ex. '/projets/financial-fraud-detection'. */
  path: string;
  /** Image Open Graph 1200×630 (chemin public). */
  image?: string;
  type?: 'website' | 'article' | 'profile';
  noindex?: boolean;
}

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}

/** title, description, canonical, hreflang FR/EN, Open Graph et Twitter Card. */
export function buildMeta({
  title,
  description,
  locale,
  path,
  image = '/images/og/home.png',
  type = 'website',
  noindex = false,
}: SeoInput): MetaDescriptor[] {
  const url = absoluteUrl(path);
  const frUrl = absoluteUrl(alternatePath(path, 'fr'));
  const enUrl = absoluteUrl(alternatePath(path, 'en'));
  const imageUrl = absoluteUrl(image);

  const tags: MetaDescriptor[] = [
    { title },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { tagName: 'link', rel: 'alternate', hrefLang: 'fr', href: frUrl },
    { tagName: 'link', rel: 'alternate', hrefLang: 'en', href: enUrl },
    { tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: frUrl },
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: site.name },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: imageUrl },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:locale', content: locale === 'fr' ? 'fr_FR' : 'en_US' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: imageUrl },
  ];
  if (noindex) tags.push({ name: 'robots', content: 'noindex' });
  return tags;
}

/** JSON-LD Person (accueil). */
export function personJsonLd(locale: Locale): MetaDescriptor {
  return {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.name,
      jobTitle: site.title[locale],
      description: site.pitch[locale],
      url: absoluteUrl(locale === 'fr' ? '/' : '/en'),
      address: { '@type': 'PostalAddress', addressLocality: 'Paris', addressCountry: 'FR' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: site.school },
      sameAs: [site.links.linkedin, site.links.github],
      knowsLanguage: ['fr', 'en'],
    },
  };
}
