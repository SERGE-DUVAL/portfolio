import { describe, expect, it } from 'vitest';
import { en } from '~/i18n/en';
import { fr } from '~/i18n/fr';
import { localeFromPath } from '~/i18n';
import { alternatePath, prerenderPaths } from '~/lib/routes';
import { projects } from '~/content/projects';

function keys(obj: unknown, prefix = ''): string[] {
  if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) return [prefix];
  return Object.entries(obj).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

describe('i18n', () => {
  it('a les mêmes clés en français et en anglais', () => {
    expect(keys(en).sort()).toEqual(keys(fr).sort());
  });

  it('a le même nombre de paragraphes « À propos »', () => {
    expect(en.about.paragraphs).toHaveLength(fr.about.paragraphs.length);
  });

  it('déduit la langue du chemin', () => {
    expect(localeFromPath('/')).toBe('fr');
    expect(localeFromPath('/projets/x')).toBe('fr');
    expect(localeFromPath('/en')).toBe('en');
    expect(localeFromPath('/en/projects/x')).toBe('en');
    expect(localeFromPath('/english')).toBe('fr');
  });

  it('trouve la page équivalente dans l’autre langue', () => {
    expect(alternatePath('/', 'en')).toBe('/en');
    expect(alternatePath('/en', 'fr')).toBe('/');
    expect(alternatePath('/projets/crous-monitor', 'en')).toBe('/en/projects/crous-monitor');
    expect(alternatePath('/en/projects/crous-monitor/', 'fr')).toBe('/projets/crous-monitor');
    expect(alternatePath('/mentions-legales', 'en')).toBe('/en/legal');
    expect(alternatePath('/inconnu', 'en')).toBe('/en');
  });

  it('pré-rend les études de cas publiées dans les deux langues, pas les autres', () => {
    const paths = prerenderPaths();
    expect(paths).toContain('/projets/financial-fraud-detection');
    expect(paths).toContain('/en/projects/financial-fraud-detection');
    for (const p of projects.filter((p) => !p.published || !p.links.caseStudy)) {
      expect(paths).not.toContain(`/projets/${p.slug}`);
    }
  });
});
