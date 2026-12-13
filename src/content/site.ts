import type { L10n } from './types';

export const site = {
  name: 'Serge Duval Sop Nghontamia',
  shortName: 'Serge Duval',
  initials: 'SD',
  /**
   * URL publique du site (canonical, hreflang, sitemap, Open Graph).
   * Domaine Vercel ; à remplacer si un nom de domaine est acheté (cf. TODO_CONTENU.md).
   */
  url: 'https://serge-duval-portfolio.vercel.app',
  title: {
    fr: 'Étudiant en Intelligence Artificielle — Machine Learning & Data Science',
    en: 'AI Student — Machine Learning & Data Science',
  } satisfies L10n,
  pitch: {
    fr: 'Étudiant en Bachelor 3 Intelligence Artificielle à ECE Paris, je conçois des modèles de Machine Learning et des applications qui les rendent utiles. De la détection de fraude bancaire à l’écriture d’un interpréteur pour mon propre langage, j’aime comprendre un problème en profondeur avant de le résoudre.',
    en: 'A third-year Bachelor student in Artificial Intelligence at ECE Paris, I design Machine Learning models and the applications that make them useful. From bank fraud detection to writing an interpreter for my own language, I like to understand a problem in depth before solving it.',
  } satisfies L10n,
  availability: {
    internship: {
      fr: 'Stage de Bachelor 3 — à partir d’avril 2027, 4 à 5 mois',
      en: 'Bachelor 3 internship — from April 2027, 4 to 5 months',
    } satisfies L10n,
    apprenticeship: {
      fr: 'Alternance 2027–2028 — rythme 1 mois entreprise / 1 mois ECE Paris',
      en: 'Work-study 2027–2028 — 1 month in the company / 1 month at ECE Paris',
    } satisfies L10n,
    focus: {
      fr: 'IA · Machine Learning · Data Science · Python / Back-end — Île-de-France et régions voisines',
      en: 'AI · Machine Learning · Data Science · Python / Back-end — Île-de-France and neighbouring regions',
    } satisfies L10n,
  },
  /** Adresse école confirmée par Serge (prévoir une adresse personnelle pro avant la fin du cursus). */
  email: 'sergeduval.sopnghontamia@edu.ece.fr',
  links: {
    github: 'https://github.com/SERGE-DUVAL',
    /** Confirmée par Serge. */
    linkedin: 'https://www.linkedin.com/in/serge-duval-sop-nghontamia-400263342/',
    /** Dépôt public de ce portfolio (null tant qu'il n'est pas publié : le lien du footer est alors masqué). */
    sourceCode: null as string | null,
  },
  location: { fr: 'Paris, France', en: 'Paris, France' } satisfies L10n,
  /** Photo pro (.webp, fond neutre). null = cadre avec initiales. */
  photo: '/images/profile.webp' as string | null,
  cv: {
    internship: '/documents/CV_Serge_Duval_Sop_Nghontamia_Stage.pdf',
    apprenticeship: '/documents/CV_Serge_Duval_Sop_Nghontamia_Alternance.pdf',
  },
  languages: [
    { name: { fr: 'Français', en: 'French' }, level: { fr: 'Courant', en: 'Fluent' } },
    { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'A2', en: 'A2' } },
  ] satisfies { name: L10n; level: L10n }[],
  interests: { fr: 'Basketball, échecs', en: 'Basketball, chess' } satisfies L10n,
  school: 'ECE Paris',
  jobTarget: { fr: 'Machine Learning Engineer', en: 'Machine Learning Engineer' } satisfies L10n,
} as const;
