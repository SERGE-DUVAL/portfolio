import type { L10n } from './types';

export interface Certification {
  name: L10n;
  issuer: string;
  date: string;
  url?: string;
}

/**
 * Uniquement des certifications réellement obtenues.
 * La section n'est rendue que si ce tableau contient au moins une entrée.
 */
export const certifications: Certification[] = [];
