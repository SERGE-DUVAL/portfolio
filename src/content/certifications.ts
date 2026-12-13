import type { SkillId } from './skills';
import type { L10n } from './types';

export interface Certification {
  id: string;
  name: L10n;
  issuer: string;
  /** Date de délivrance, format ISO (AAAA-MM-JJ), telle qu'imprimée sur le certificat. */
  date: string;
  /** Date de fin de validité, si le certificat en a une. */
  validUntil?: string;
  /** Numéro imprimé sur le certificat. */
  credentialId: string;
  /** PDF du certificat dans public/. */
  file: string;
  /** Page de vérification publique de l'organisme, si elle existe. */
  verifyUrl?: string;
  /** Compétences (skills.ts) que cette certification atteste. */
  skills: SkillId[];
}

/**
 * Uniquement des certifications réellement obtenues : chaque entrée correspond à un PDF
 * de public/certifications/ et reprend mot pour mot ce qui y est imprimé.
 * La section n'est rendue que si ce tableau contient au moins une entrée.
 */
export const certifications: Certification[] = [
  {
    id: 'oracle-agentic-ai-foundations',
    name: {
      fr: 'Oracle Certified Foundations Associate — Agentic AI',
      en: 'Oracle Certified Foundations Associate — Agentic AI',
    },
    issuer: 'Oracle University',
    date: '2026-12-07',
    validUntil: '2028-12-07',
    credentialId: '334017906AAI26OFA',
    file: '/certifications/oracle-agentic-ai-foundations-associate.pdf',
    skills: ['ai-agents'],
  },
  {
    id: 'liora-data-analyst-3',
    name: {
      fr: 'Examen Data Analyst — Niveau 3',
      en: 'Data Analyst Exam — Level 3',
    },
    issuer: 'Liora',
    date: '2026-12-11',
    credentialId: '556ef65b-04f0-4f04-8310-c281f26a840b',
    file: '/certifications/liora-data-analyst-niveau-3.pdf',
    skills: ['data-analysis'],
  },
  {
    id: 'openclassrooms-agent-ia',
    name: { fr: 'Créez votre Agent IA', en: 'Build your AI Agent (in French)' },
    issuer: 'OpenClassrooms',
    date: '2026-12-07',
    credentialId: '8599238984',
    file: '/certifications/openclassrooms-creez-votre-agent-ia.pdf',
    skills: ['ai-agents'],
  },
  {
    id: 'openclassrooms-git-github',
    name: {
      fr: 'Gérez du code avec Git et GitHub',
      en: 'Manage code with Git and GitHub (in French)',
    },
    issuer: 'OpenClassrooms',
    date: '2026-12-07',
    credentialId: '4901712611',
    file: '/certifications/openclassrooms-git-github.pdf',
    skills: ['git'],
  },
];
