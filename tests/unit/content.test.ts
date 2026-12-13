import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { certifications } from '~/content/certifications';
import { caseStudyProjects, projects, publishedProjects } from '~/content/projects';
import { skills } from '~/content/skills';
import { certifiedBy, usedIn } from '~/lib/skillUsage';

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

describe('certifications.ts', () => {
  const skillIds = new Set<string>(skills.map((s) => s.id));

  it('a des ids uniques', () => {
    expect(new Set(certifications.map((c) => c.id)).size).toBe(certifications.length);
  });

  it('pointe chaque certification vers un PDF présent dans public/', () => {
    for (const c of certifications) {
      expect(c.file, c.id).toMatch(/^\/certifications\/[a-z0-9-]+\.pdf$/);
      expect(existsSync(`public${c.file}`), c.file).toBe(true);
    }
  });

  it('utilise des dates ISO valides', () => {
    for (const c of certifications) {
      for (const d of [c.date, c.validUntil].filter(Boolean) as string[]) {
        expect(d, c.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(Number.isNaN(Date.parse(d)), c.id).toBe(false);
      }
    }
  });

  it('n’atteste que des compétences existantes et affichées', () => {
    for (const c of certifications) {
      expect(c.skills.length, c.id).toBeGreaterThan(0);
      for (const id of c.skills) {
        expect(skillIds.has(id), `${c.id} → ${id}`).toBe(true);
        expect(skills.find((s) => s.id === id)?.listed, `${c.id} → ${id}`).toBe(true);
      }
    }
  });

  it('relie chaque compétence attestée à sa certification', () => {
    for (const c of certifications)
      for (const id of c.skills) {
        const skill = skills.find((s) => s.id === id)!;
        expect(certifiedBy(skill).map((x) => x.id)).toContain(c.id);
      }
  });

  it('n’affiche aucun langage « En apprentissage » (décision de Serge, 13/12/2026)', () => {
    const learning = skills.filter((s) => s.category === 'languages' && s.level === 'learning');
    expect(learning.map((s) => s.id)).toEqual([]);
  });
});
