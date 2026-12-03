import type { L10n } from './types';

export interface EducationEntry {
  period: string;
  title: L10n;
  school?: string;
  place?: string;
  status: 'goal' | 'current' | 'done';
  distinction?: L10n;
  /** true = distinction mise en avant (médaille). */
  highlight?: boolean;
}

export const education: EducationEntry[] = [
  {
    period: '2027 – …',
    title: {
      fr: 'Objectif : cycle ingénieur IA en alternance (rythme 1 mois / 1 mois)',
      en: 'Goal: AI engineering degree as a work-study programme (1 month / 1 month)',
    },
    status: 'goal',
  },
  {
    period: '2026 – 2027',
    title: {
      fr: 'Bachelor 3 Intelligence Artificielle',
      en: 'Bachelor 3 in Artificial Intelligence',
    },
    school: 'ECE Paris (OMNES Education)',
    place: 'Paris',
    status: 'current',
  },
  {
    period: '2025 – 2026',
    title: {
      fr: 'Bachelor 2 Informatique et IA',
      en: 'Bachelor 2 in Computer Science and AI',
    },
    school: 'Keyce Informatique et Intelligence Artificielle',
    place: 'Douala',
    status: 'done',
    distinction: { fr: 'Major de promotion — 16,77/20', en: 'Top of the class — 16.77/20' },
    highlight: true,
  },
  {
    period: '2024 – 2025',
    title: {
      fr: 'Bachelor 1 Informatique et IA',
      en: 'Bachelor 1 in Computer Science and AI',
    },
    school: 'Keyce Informatique et Intelligence Artificielle',
    place: 'Douala',
    status: 'done',
    distinction: { fr: 'Moyenne 16,16/20', en: 'Average 16.16/20' },
  },
  {
    period: '2023 – 2024',
    title: {
      fr: 'Baccalauréat série C (Mathématiques et Sciences physiques)',
      en: 'Baccalauréat, série C (Mathematics and Physical Sciences)',
    },
    place: 'Douala',
    status: 'done',
    distinction: { fr: 'Mention Bien', en: 'With honours (Mention Bien)' },
  },
];
