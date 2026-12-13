import type { SkillCategory, SkillDef } from './types';

/**
 * Compétences. Niveaux :
 * - mastered  : utilisé en autonomie sur plusieurs projets
 * - practiced : utilisé sur au moins un projet concret, ou validé par une certification (certifications.ts)
 * - learning  : notions / cours en cours
 * Une compétence `toConfirm` n'est prouvée par aucun projet visible : elle reste en « learning » jusqu'à confirmation.
 */
const skillList = [
  // Langages (niveaux confirmés par Serge le 13/12/2026)
  { id: 'python', name: 'Python', category: 'languages', level: 'mastered', listed: true },
  { id: 'typescript', name: 'TypeScript', category: 'languages', level: 'practiced', listed: true },
  { id: 'javascript', name: 'JavaScript', category: 'languages', level: 'practiced', listed: true },
  { id: 'php', name: 'PHP', category: 'languages', level: 'practiced', listed: true },
  { id: 'java', name: 'Java', category: 'languages', level: 'practiced', listed: true },
  { id: 'c', name: 'C', category: 'languages', level: 'practiced', listed: true },
  { id: 'csharp', name: 'C#', category: 'languages', level: 'practiced', listed: true },
  { id: 'cpp', name: 'C++', category: 'languages', level: 'practiced', listed: true },

  // Machine Learning
  { id: 'scikit-learn', name: 'Scikit-learn', category: 'ml', level: 'mastered', listed: true },
  {
    id: 'imbalanced-learning',
    name: {
      fr: 'Données déséquilibrées — pondération, sous-échantillonnage, SMOTE',
      en: 'Imbalanced data — class weighting, undersampling, SMOTE',
    },
    category: 'ml',
    level: 'practiced',
    listed: true,
    related: ['imbalanced-learn'],
  },
  {
    id: 'ensemble-models',
    name: {
      fr: "Modèles d'ensemble — Random Forest, Extra Trees, XGBoost, LightGBM",
      en: 'Ensemble models — Random Forest, Extra Trees, XGBoost, LightGBM',
    },
    category: 'ml',
    level: 'practiced',
    listed: true,
    related: ['xgboost', 'lightgbm'],
  },
  {
    id: 'model-selection',
    name: {
      fr: "Validation croisée stratifiée, recherche d'hyperparamètres",
      en: 'Stratified cross-validation, hyperparameter search',
    },
    category: 'ml',
    level: 'practiced',
    listed: true,
    related: ['scikit-learn'],
  },
  {
    id: 'model-evaluation',
    name: {
      fr: 'Choix de seuils et évaluation — PR-AUC, précision/rappel, intervalles de confiance',
      en: 'Threshold selection and evaluation — PR-AUC, precision/recall, confidence intervals',
    },
    category: 'ml',
    level: 'practiced',
    listed: true,
    related: ['scikit-learn'],
  },
  {
    id: 'regression-clustering',
    name: { fr: 'Régression et clustering', en: 'Regression and clustering' },
    category: 'ml',
    level: 'learning',
    listed: true,
    toConfirm: true,
  },
  {
    id: 'imbalanced-learn',
    name: 'imbalanced-learn',
    category: 'ml',
    level: 'practiced',
    listed: false,
  },
  { id: 'xgboost', name: 'XGBoost', category: 'ml', level: 'practiced', listed: false },
  { id: 'lightgbm', name: 'LightGBM', category: 'ml', level: 'practiced', listed: false },

  // Data
  { id: 'pandas', name: 'Pandas', category: 'data', level: 'mastered', listed: true },
  { id: 'numpy', name: 'NumPy', category: 'data', level: 'mastered', listed: true },
  { id: 'matplotlib', name: 'Matplotlib', category: 'data', level: 'practiced', listed: true },
  { id: 'seaborn', name: 'Seaborn', category: 'data', level: 'practiced', listed: true },
  {
    id: 'open-data',
    name: { fr: 'Exploitation de données publiques ouvertes', en: 'Working with public open data' },
    category: 'data',
    level: 'practiced',
    listed: true,
  },
  {
    id: 'data-analysis',
    name: { fr: 'Analyse de données', en: 'Data analysis' },
    category: 'data',
    level: 'practiced',
    listed: true,
  },

  // IA générative
  {
    id: 'llm-api',
    name: {
      fr: "Intégration d'API LLM côté serveur — Claude, Cohere",
      en: 'Server-side LLM API integration — Claude, Cohere',
    },
    category: 'genai',
    level: 'practiced',
    listed: true,
    related: ['claude-api', 'cohere'],
  },
  {
    id: 'ai-agents',
    name: {
      fr: 'Agents IA — fondamentaux de l’IA agentique',
      en: 'AI agents — agentic AI foundations',
    },
    category: 'genai',
    level: 'practiced',
    listed: true,
  },
  { id: 'claude-api', name: 'API Claude', category: 'genai', level: 'practiced', listed: false },
  { id: 'cohere', name: 'API Cohere', category: 'genai', level: 'practiced', listed: false },

  // Backend
  { id: 'nodejs', name: 'Node.js', category: 'backend', level: 'practiced', listed: true },
  { id: 'express', name: 'Express.js', category: 'backend', level: 'practiced', listed: true },
  { id: 'rest-api', name: 'API REST', category: 'backend', level: 'practiced', listed: true },
  { id: 'zod', name: 'Zod', category: 'backend', level: 'practiced', listed: true },
  { id: 'jwt', name: 'JWT', category: 'backend', level: 'practiced', listed: true },
  { id: 'bcrypt', name: 'Bcrypt', category: 'backend', level: 'practiced', listed: true },
  { id: 'sequelize', name: 'Sequelize', category: 'backend', level: 'practiced', listed: true },
  { id: 'ejs', name: 'EJS', category: 'backend', level: 'practiced', listed: true },
  { id: 'django', name: 'Django', category: 'backend', level: 'practiced', listed: true },
  {
    id: 'laravel',
    name: 'Laravel + Sanctum',
    category: 'backend',
    level: 'practiced',
    listed: true,
  },
  {
    id: 'nestjs',
    name: 'NestJS',
    category: 'backend',
    level: 'learning',
    listed: true,
    toConfirm: true,
  },
  {
    id: 'web-push',
    name: 'Web Push (VAPID)',
    category: 'backend',
    level: 'practiced',
    listed: false,
  },
  { id: 'winston', name: 'Winston', category: 'backend', level: 'practiced', listed: false },
  { id: 'tkinter', name: 'Tkinter', category: 'backend', level: 'practiced', listed: false },
  {
    id: 'mobile-money',
    name: { fr: 'Paiement mobile (API Switch)', en: 'Mobile payment (Switch API)' },
    category: 'backend',
    level: 'practiced',
    listed: false,
  },

  // Frontend
  { id: 'react', name: 'React', category: 'frontend', level: 'practiced', listed: true },
  { id: 'vite', name: 'Vite', category: 'frontend', level: 'practiced', listed: true },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', level: 'practiced', listed: true },
  { id: 'html-css', name: 'HTML / CSS', category: 'frontend', level: 'practiced', listed: true },
  {
    id: 'react-router',
    name: 'React Router',
    category: 'frontend',
    level: 'practiced',
    listed: false,
  },
  { id: 'bootstrap', name: 'Bootstrap', category: 'frontend', level: 'practiced', listed: false },

  // Bases de données
  { id: 'sqlite', name: 'SQLite', category: 'databases', level: 'practiced', listed: true },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'databases',
    level: 'learning',
    listed: true,
    toConfirm: true,
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'databases',
    level: 'learning',
    listed: true,
    toConfirm: true,
  },
  {
    id: 'oracle-plsql',
    name: 'Oracle PL/SQL',
    category: 'databases',
    level: 'learning',
    listed: true,
    toConfirm: true,
  },

  // Outils & déploiement
  { id: 'git', name: 'Git / GitHub', category: 'tools', level: 'mastered', listed: true },
  {
    id: 'vercel',
    name: {
      fr: 'Vercel — fonctions serverless, Vercel Blob',
      en: 'Vercel — serverless functions, Vercel Blob',
    },
    category: 'tools',
    level: 'practiced',
    listed: true,
  },
  {
    id: 'linux-server',
    name: { fr: 'Serveur Linux + PM2', en: 'Linux server + PM2' },
    category: 'tools',
    level: 'practiced',
    listed: true,
  },
  { id: 'docker', name: 'Docker', category: 'tools', level: 'practiced', listed: true },
  {
    id: 'testing',
    name: {
      fr: 'Tests — Vitest, Pytest, tests Django',
      en: 'Testing — Vitest, Pytest, Django tests',
    },
    category: 'tools',
    level: 'practiced',
    listed: true,
    related: ['vitest'],
  },
  { id: 'vitest', name: 'Vitest', category: 'tools', level: 'practiced', listed: false },
  { id: 'figma', name: 'Figma', category: 'tools', level: 'practiced', listed: true },

  // Méthodes & conception
  {
    id: 'agile',
    name: 'Agile / Scrum',
    category: 'methods',
    level: 'learning',
    listed: true,
    toConfirm: true,
  },
  {
    id: 'uml',
    name: {
      fr: 'UML — classes, cas d’utilisation, séquences, activités',
      en: 'UML — class, use case, sequence, activity diagrams',
    },
    category: 'methods',
    level: 'learning',
    listed: true,
    toConfirm: true,
  },
  {
    id: 'merise',
    name: 'Merise — MCD, MLD, MPD',
    category: 'methods',
    level: 'learning',
    listed: true,
    toConfirm: true,
  },
  {
    id: 'requirements',
    name: { fr: 'Analyse des besoins', en: 'Requirements analysis' },
    category: 'methods',
    level: 'learning',
    listed: true,
    toConfirm: true,
  },
  {
    id: 'design-thinking',
    name: 'Design thinking',
    category: 'methods',
    level: 'learning',
    listed: true,
    toConfirm: true,
  },
  { id: 'crisp-dm', name: 'CRISP-DM', category: 'methods', level: 'practiced', listed: false },
] as const satisfies readonly SkillDef[];

export type SkillId = (typeof skillList)[number]['id'];
export type Skill = SkillDef & { id: SkillId };

export const skills: readonly Skill[] = skillList;

export const skillCategoryOrder: readonly SkillCategory[] = [
  'languages',
  'ml',
  'data',
  'genai',
  'backend',
  'frontend',
  'databases',
  'tools',
  'methods',
];

const byId = new Map<string, Skill>(skills.map((s) => [s.id, s]));

export function getSkill(id: SkillId): Skill {
  const skill = byId.get(id);
  if (!skill) throw new Error(`Compétence inconnue : ${id}`);
  return skill;
}
