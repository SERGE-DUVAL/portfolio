import { certifications, type Certification } from '../content/certifications';
import { publishedProjects, type Project } from '../content/projects';
import { skillCategoryOrder, skills, type Skill } from '../content/skills';
import type { SkillCategory } from '../content/types';

/** Projets publiés qui prouvent une compétence (calculé depuis projects.ts, jamais saisi à la main). */
export function usedIn(skill: Skill): Project[] {
  const ids = new Set<string>([skill.id, ...(skill.related ?? [])]);
  return publishedProjects().filter((p) => p.stack.some((id) => ids.has(id)));
}

/** Certifications qui attestent une compétence (calculé depuis certifications.ts). */
export function certifiedBy(skill: Skill): Certification[] {
  return certifications.filter((c) => c.skills.includes(skill.id));
}

const levelRank = { mastered: 0, practiced: 1, learning: 2 } as const;

/** Compétences affichées, groupées par catégorie, triées par niveau. */
export function listedSkillsByCategory(): { category: SkillCategory; skills: Skill[] }[] {
  return skillCategoryOrder
    .map((category) => ({
      category,
      skills: skills
        .filter((s) => s.listed && s.category === category)
        .sort((a, b) => levelRank[a.level] - levelRank[b.level]),
    }))
    .filter((group) => group.skills.length > 0);
}
