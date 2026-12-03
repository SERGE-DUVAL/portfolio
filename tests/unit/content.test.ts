import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { caseStudyProjects, projects, publishedProjects } from '~/content/projects';
import { skills } from '~/content/skills';
import { usedIn } from '~/lib/skillUsage';

describe('projects.ts', () => {
  it('a des slugs et des ordres uniques', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    expect(new Set(projects.map((p) => p.order)).size).toBe(projects.length);
  });

  it('trie les projets publiés par ordre', () => {
    const orders = publishedProjects().map((p) => p.order);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });

  it('a exactement 4 projets phares, en tête de liste', () => {
    const featured = projects.filter((p) => p.featured);
    expect(featured).toHaveLength(4);
    expect(featured.every((p) => p.order <= 4)).toBe(true);
  });

  it('fournit une étude de cas FR et EN pour chaque projet qui en annonce une', () => {
    for (const p of projects.filter((p) => p.links.caseStudy)) {
      for (const locale of ['fr', 'en']) {
        expect(
          existsSync(`src/content/case-studies/${p.slug}.${locale}.mdx`),
          `${p.slug}.${locale}`,
        ).toBe(true);
      }
    }
  });

  it('ne pointe que vers des liens https', () => {
    for (const p of projects) {
      for (const url of [p.links.github, p.links.demo].filter(Boolean)) {
        expect(url).toMatch(/^https:\/\//);
      }
    }
  });

  it('a au moins une étude de cas publiée', () => {
    expect(caseStudyProjects().length).toBeGreaterThan(0);
  });
});

describe('skills.ts', () => {
  const ids = new Set<string>(skills.map((s) => s.id));

  it('a des ids uniques', () => {
    expect(ids.size).toBe(skills.length);
  });

  it('ne référence que des compétences existantes dans `related`', () => {
    for (const s of skills)
      for (const r of s.related ?? []) expect(ids.has(r), `${s.id} → ${r}`).toBe(true);
  });

  it("n'affiche aucune compétence « Maîtrisé » sans projet qui la prouve (sauf Git)", () => {
    const unproven = skills.filter(
      (s) => s.level === 'mastered' && s.id !== 'git' && usedIn(s).length === 0,
    );
    expect(unproven.map((s) => s.id)).toEqual([]);
  });

  it('affiche « En apprentissage » pour toute compétence à confirmer', () => {
    for (const s of skills.filter((s) => s.toConfirm)) expect(s.level).toBe('learning');
  });
});
