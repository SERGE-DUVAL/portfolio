export type Locale = 'fr' | 'en';
export type L10n = Record<Locale, string>;

/** Texte affiché tant qu'une information n'a pas été fournie. Interdit en production (cf. scripts/check-content.mjs). */
export const TODO = '[À COMPLÉTER]';

export type SkillCategory =
  | 'languages'
  | 'ml'
  | 'data'
  | 'genai'
  | 'backend'
  | 'frontend'
  | 'databases'
  | 'tools'
  | 'methods';

export type SkillLevel = 'mastered' | 'practiced' | 'learning';

export interface SkillDef {
  id: string;
  name: string | L10n;
  category: SkillCategory;
  level: SkillLevel;
  /** false = n'apparaît que comme badge de stack d'un projet, pas dans la section Compétences. */
  listed: boolean;
  /** true = niveau non prouvé par un projet visible : Serge doit le confirmer (affiché « En apprentissage » d'ici là). */
  toConfirm?: boolean;
  /** Ids de stack qui prouvent aussi cette compétence (ex. 'llm-api' ← 'claude-api', 'cohere'). */
  related?: readonly string[];
}

export type ProjectFilter = 'ai-data' | 'web-backend' | 'real-client';

/** Pilote la couleur du badge de contexte : association / company = vrai commanditaire (accent). */
export type ContextKind = 'academic' | 'personal' | 'association' | 'company' | 'unknown';
