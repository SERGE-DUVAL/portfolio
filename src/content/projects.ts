import type { SkillId } from './skills';
import { TODO, type ContextKind, type L10n, type Locale, type ProjectFilter } from './types';

export interface ProjectMetric {
  label: L10n;
  value: L10n;
}

export interface Project {
  slug: string;
  /** false = jamais rendu, ni dans le sitemap. */
  published: boolean;
  /** true = badge « Projet phare ». */
  featured: boolean;
  order: number;
  title: L10n;
  tagline: L10n;
  category: L10n;
  /** Badge de contexte court : « Projet académique », « Pour l'association X »… */
  context: L10n;
  contextKind: ContextKind;
  filters: Exclude<ProjectFilter, 'real-client'>[];
  /** Ce que Serge a fait, précisément. */
  role: L10n;
  problem: L10n;
  features: Record<Locale, string[]>;
  /** Ids de skills.ts : une faute de frappe est une erreur TypeScript. */
  stack: SkillId[];
  metrics?: ProjectMetric[];
  links: { github?: string; demo?: string; caseStudy?: boolean };
  /** Capture réelle en .webp dans public/images/projects/{slug}/. Absente = cadre neutre. */
  cover: { src?: string; alt: L10n };
  period?: string;
  /** Badges supplémentaires (« En production », « Démo — chiffres indicatifs »…). */
  notes?: L10n[];
  /** Démo en premier (projet testable en un clic). */
  demoFirst?: boolean;
  /** Bloc de code affiché sur la carte (projet SOP). */
  codeSample?: { language: string; code: string; output: string };
}

const GITHUB = 'https://github.com/SERGE-DUVAL';

export const projects: Project[] = [
  {
    slug: 'financial-fraud-detection',
    published: true,
    featured: true,
    order: 1,
    title: { fr: 'Financial Fraud Intelligence', en: 'Financial Fraud Intelligence' },
    tagline: {
      fr: '4 fraudes sur 5 détectées dans 284 807 transactions dont 0,17 % de fraudes, avec deux seuils pensés pour le métier.',
      en: '4 out of 5 frauds detected among 284,807 transactions (0.17% fraud), with two thresholds designed for the business.',
    },
    category: { fr: 'Machine Learning', en: 'Machine Learning' },
    context: {
      fr: 'Projet académique — ECE Paris, équipe de 3',
      en: 'Academic project — ECE Paris, team of 3',
    },
    contextKind: 'academic',
    filters: ['ai-data'],
    role: {
      fr: 'Analyse exploratoire, comparaison des modèles de classification et optimisation du modèle retenu.',
      en: 'Exploratory analysis, comparison of classification models and tuning of the selected model.',
    },
    problem: {
      fr: 'Détecter les fraudes à la carte bancaire alors qu’elles ne représentent que 0,172 % des transactions : un modèle qui répond toujours « normal » serait exact à 99,8 % et totalement inutile.',
      en: 'Detect credit card fraud when it accounts for only 0.172% of transactions: a model that always answers “legitimate” would be 99.8% accurate and completely useless.',
    },
    features: {
      fr: [
        '15 algorithmes supervisés comparés en validation croisée stratifiée, face à une règle métier simple et un Isolation Forest',
        'Découpage temporel (le passé pour prédire le futur) et Pipeline sans fuite de données',
        '4 stratégies contre le déséquilibre comparées : aucune, pondération, sous-échantillonnage, SMOTE',
        'Seuils choisis par le coût : accepter, vérifier ou bloquer',
        'Intervalles de confiance (bootstrap), explication SHAP, analyse des erreurs',
        'Modèle servi par une API Django testée + interface Tkinter',
      ],
      en: [
        '15 supervised algorithms compared with stratified cross-validation, against a simple business rule and an Isolation Forest',
        'Time-based split (the past predicts the future) and a leak-free Pipeline',
        '4 imbalance strategies compared: none, class weighting, undersampling, SMOTE',
        'Cost-driven thresholds: accept, review or block',
        'Bootstrap confidence intervals, SHAP explanations, error analysis',
        'Model served by a tested Django API + Tkinter interface',
      ],
    },
    stack: [
      'python',
      'pandas',
      'numpy',
      'scikit-learn',
      'imbalanced-learn',
      'xgboost',
      'lightgbm',
      'matplotlib',
      'seaborn',
      'django',
      'tkinter',
    ],
    // Sources : models/fraud_detection_model_infos.json et section 5.1 du notebook (jeu de test, seuil d'alerte).
    metrics: [
      {
        label: { fr: 'Recall (59 fraudes sur 74)', en: 'Recall (59 of 74 frauds)' },
        value: { fr: '79,7 %', en: '79.7%' },
      },
      { label: { fr: 'PR-AUC', en: 'PR-AUC' }, value: { fr: '0,815', en: '0.815' } },
      {
        label: { fr: 'Fausses alertes (52 sur 56 672)', en: 'False alerts (52 of 56,672)' },
        value: { fr: '0,09 %', en: '0.09%' },
      },
      {
        label: {
          fr: 'Coût total vs sans modèle (hypothèses de coût)',
          en: 'Total cost vs no model (cost assumptions)',
        },
        value: { fr: '−62 %', en: '−62%' },
      },
    ],
    links: { github: `${GITHUB}/Financial_Fraud_detection`, caseStudy: true },
    cover: {
      src: '/images/projects/financial-fraud-detection/cover.webp',
      alt: {
        fr: 'Classement des modèles selon le recall à précision ≥ 50 % : Random Forest, Extra Trees et XGBoost en tête',
        en: 'Model ranking by recall at precision ≥ 50%: Random Forest, Extra Trees and XGBoost on top',
      },
    },
    period: '2026',
  },
  {
    slug: 'casascore',
    // Démo vérifiée le 04/12/2026 ; rôle confirmé par Serge : « presque tout seul ».
    published: true,
    featured: true,
    order: 2,
    title: { fr: 'CasaScore', en: 'CasaScore' },
    tagline: {
      fr: 'Une note climat de A à E pour une copropriété — aujourd’hui, en 2030 et en 2050 — calculée à partir de données publiques réelles.',
      en: 'A climate rating from A to E for a condominium — today, in 2030 and in 2050 — computed from real public data.',
    },
    category: { fr: 'IA & Data · Web', en: 'AI & Data · Web' },
    context: { fr: 'Avec l’entreprise Geominnov', en: 'With the company Geominnov' },
    contextKind: 'company',
    filters: ['ai-data', 'web-backend'],
    role: {
      fr: 'J’ai réalisé la quasi-totalité du développement de l’application.',
      en: 'I built almost all of the application myself.',
    },
    problem: {
      fr: 'Aider une copropriété à comprendre son exposition aux risques climatiques et à décider collectivement des travaux, dans le cadre du programme Shift (design thinking).',
      en: 'Help a condominium understand its exposure to climate risks and decide collectively on renovation work, as part of the Shift programme (design thinking).',
    },
    features: {
      fr: [
        'Données publiques réelles (sols argileux, catastrophes naturelles, projections climatiques, bâtiment, prix) avec cache et mode secours',
        'Jumeau 3D multirisque avec vue éclatée',
        'Aide à la décision collective : plan de travaux chiffré, argumentaire, vote, financement, kit d’assemblée générale',
        'Scanner de fissures par IA (API Claude côté serveur) avec mode manuel de secours ; l’app fonctionne sans clé',
        'Page « Données et analyses » issue d’un datamining, hypothèses de calcul documentées',
      ],
      en: [
        'Real public data (clay soils, natural disasters, climate projections, buildings, prices) with caching and fallback mode',
        'Multi-risk 3D digital twin with exploded view',
        'Collective decision support: costed works plan, arguments, vote, financing, general meeting kit',
        'AI crack scanner (server-side Claude API) with a manual fallback; the app works without a key',
        '“Data and analyses” page from a data-mining study, documented calculation assumptions',
      ],
    },
    stack: ['react', 'typescript', 'vite', 'tailwind', 'vercel', 'claude-api', 'python', 'vitest'],
    links: {
      github: `${GITHUB}/batiscore`,
      demo: 'https://batiscore-demo1.vercel.app',
      caseStudy: true,
    },
    cover: {
      src: '/images/projects/casascore/cover.webp',
      alt: {
        fr: 'Page d’accueil de CasaScore : score climat D aujourd’hui, E en 2050, et jumeau 3D de l’immeuble',
        en: 'CasaScore home page: climate score D today, E in 2050, and 3D twin of the building',
      },
    },
    notes: [
      { fr: 'Démo — chiffres indicatifs', en: 'Demo — indicative figures' },
      { fr: 'Nom de code : BatiScore', en: 'Codename: BatiScore' },
    ],
  },
  {
    slug: 'crous-monitor',
    published: true,
    featured: true,
    order: 3,
    title: { fr: 'CROUS Monitor', en: 'CROUS Monitor' },
    tagline: {
      fr: 'Un bot 24/7 qui m’alerte dès qu’un logement CROUS correspondant à mes critères apparaît.',
      en: 'A 24/7 bot that alerts me as soon as a CROUS student housing offer matching my criteria appears.',
    },
    category: { fr: 'Web & Backend', en: 'Web & Backend' },
    context: { fr: 'Projet personnel', en: 'Personal project' },
    contextKind: 'personal',
    filters: ['web-backend'],
    role: {
      fr: 'Conception, développement, tests et déploiement (backend, frontend, serveur).',
      en: 'Design, development, testing and deployment (backend, frontend, server).',
    },
    problem: {
      fr: 'Les logements étudiants CROUS partent en quelques minutes : il faut être prévenu dès qu’une offre apparaît.',
      en: 'CROUS student housing offers are gone within minutes: you need to be notified as soon as one appears.',
    },
    features: {
      fr: [
        'Surveillance 24 h/24 via l’API JSON publique du site officiel, scan modéré sans contourner de protection',
        'Pipeline découplé : récupération → parsing → normalisation → filtrage → persistance (SQLite)',
        'API REST sécurisée (Helmet, CORS, rate-limit, auth Bearer) et notifications Web Push',
        '86 tests automatisés (71 côté backend, 15 côté frontend) et un test d’endurance',
      ],
      en: [
        '24/7 monitoring through the official site’s public JSON API, with moderate polling and no protection bypass',
        'Decoupled pipeline: fetching → parsing → normalisation → filtering → persistence (SQLite)',
        'Secured REST API (Helmet, CORS, rate limiting, Bearer auth) and Web Push notifications',
        '86 automated tests (71 backend, 15 frontend) and an endurance test',
      ],
    },
    stack: [
      'nodejs',
      'typescript',
      'express',
      'sqlite',
      'zod',
      'web-push',
      'winston',
      'linux-server',
      'react',
      'vite',
      'tailwind',
      'react-router',
      'vercel',
      'testing',
    ],
    // Démo (https://frontend-eta-five-piqzfsqalc.vercel.app) retirée le 04/12/2026 : le backend ne répondait plus.
    links: { github: `${GITHUB}/crous-monitor`, caseStudy: true },
    cover: {
      alt: {
        fr: 'Capture de l’interface de CROUS Monitor',
        en: 'Screenshot of the CROUS Monitor interface',
      },
    },
  },
  {
    slug: 'parchemin-reussite',
    published: true,
    featured: true,
    order: 4,
    title: { fr: 'Parchemin Réussite', en: 'Parchemin Réussite' },
    tagline: {
      fr: 'Une application en production qui génère automatiquement des parchemins scolaires personnalisés pour l’association TEPOMO.',
      en: 'A production app that automatically generates personalised school certificates for the TEPOMO association.',
    },
    category: { fr: 'Web & Backend', en: 'Web & Backend' },
    context: { fr: 'Pour l’association TEPOMO', en: 'For the TEPOMO association' },
    contextKind: 'association',
    filters: ['web-backend'],
    role: {
      fr: 'Conception, développement et déploiement de l’application.',
      en: 'Designed, developed and deployed the application.',
    },
    problem: {
      fr: 'Féliciter chaque élève avec un parchemin de réussite personnalisé, partageable par un simple lien et prêt à imprimer.',
      en: 'Congratulate each pupil with a personalised certificate of achievement, shareable through a simple link and ready to print.',
    },
    features: {
      fr: [
        'Deux types de parchemin : diplôme obtenu ou passage en classe supérieure',
        'Un lien public unique par élève, consultable sans compte',
        'PDF recto verso généré dans le navigateur et partage natif sur téléphone',
        'Espace d’administration protégé (mot de passe haché avec bcrypt)',
        'Données stockées dans un Vercel Blob privé, lisibles uniquement via le serveur',
      ],
      en: [
        'Two certificate types: diploma obtained or moving up a year',
        'A unique public link per pupil, viewable without an account',
        'Two-sided PDF generated in the browser and native sharing on mobile',
        'Protected admin area (password hashed with bcrypt)',
        'Data stored in a private Vercel Blob, readable only through the server',
      ],
    },
    stack: ['nodejs', 'express', 'ejs', 'javascript', 'html-css', 'bcrypt', 'vercel'],
    links: {
      github: `${GITHUB}/parchemin-reussite`,
      demo: 'https://parchemin-reussite.vercel.app/',
    },
    cover: {
      src: '/images/projects/parchemin-reussite/cover.webp',
      alt: {
        fr: 'Page d’accueil de Parchemin Réussite, avec l’accès à l’administration',
        en: 'Parchemin Réussite home page, with access to the admin area',
      },
    },
    notes: [{ fr: 'En production', en: 'In production' }],
    demoFirst: true,
  },
  {
    slug: 'e-commerce-sport',
    published: true,
    featured: false,
    order: 5,
    title: { fr: 'Sport-Equip — e-commerce', en: 'Sport-Equip — e-commerce' },
    tagline: {
      fr: 'Une boutique de sport avec un assistant conversationnel IA et le paiement mobile ; j’ai réalisé le backend.',
      en: 'A sports shop with an AI conversational assistant and mobile payment; I built the backend.',
    },
    category: { fr: 'Web & Backend · IA', en: 'Web & Backend · AI' },
    context: {
      fr: 'Projet académique — Keyce, équipe de 6',
      en: 'Academic project — Keyce, team of 6',
    },
    contextKind: 'academic',
    filters: ['web-backend', 'ai-data'],
    role: {
      fr: 'Backend : conception de l’API REST, sécurisation de l’authentification (JWT, Bcrypt), intégration d’un assistant conversationnel via l’API Cohere qui guide l’utilisateur dans le choix de produits.',
      en: 'Backend: REST API design, authentication security (JWT, Bcrypt), integration of a conversational assistant through the Cohere API that helps users choose products.',
    },
    problem: {
      fr: 'Projet de groupe : une boutique en ligne complète, du catalogue au paiement mobile.',
      en: 'Team project: a complete online shop, from catalogue to mobile payment.',
    },
    features: {
      fr: [
        'Fonctionnalités du projet : chatbot IA, paiement mobile (Orange Money, MTN MoMo), programme de fidélité, back-office avec exports PDF/CSV',
      ],
      en: [
        'Project features: AI chatbot, mobile payment (Orange Money, MTN MoMo), loyalty programme, back office with PDF/CSV exports',
      ],
    },
    stack: [
      'nodejs',
      'express',
      'rest-api',
      'sqlite',
      'sequelize',
      'jwt',
      'bcrypt',
      'cohere',
      'mobile-money',
      'react',
      'bootstrap',
    ],
    links: { github: `${GITHUB}/e-commerce_sport` },
    cover: { alt: { fr: 'Capture de Sport-Equip', en: 'Screenshot of Sport-Equip' } },
    period: '2026',
  },
  {
    slug: 'sop-lang',
    published: true,
    featured: false,
    order: 6,
    title: { fr: 'SOP — mon langage de programmation', en: 'SOP — my own programming language' },
    tagline: {
      fr: 'Un langage de programmation écrit de zéro en Python : lexer, parser, AST, moteur d’exécution, REPL et éditeur intégré.',
      en: 'A programming language written from scratch in Python: lexer, parser, AST, interpreter, REPL and built-in editor.',
    },
    category: { fr: 'Logiciel', en: 'Software' },
    context: { fr: 'Projet personnel', en: 'Personal project' },
    contextKind: 'personal',
    filters: ['web-backend'],
    role: { fr: 'Conception et développement complets.', en: 'Full design and development.' },
    problem: {
      fr: 'Comprendre de l’intérieur comment un langage lit, analyse et exécute du code.',
      en: 'Understand from the inside how a language reads, parses and runs code.',
    },
    features: {
      fr: [
        'Lexer, parser, AST et moteur d’exécution',
        'Variables, fonctions, conditions, boucles while et for, opérateurs composés (+=, *=)',
        'Tableaux, objets, chaînes avec échappements ; fonctions natives (push, pop, len, keys, values…)',
        'Éditeur de code intégré et REPL, packagés en exécutables Windows',
      ],
      en: [
        'Lexer, parser, AST and interpreter',
        'Variables, functions, conditionals, while and for loops, compound operators (+=, *=)',
        'Arrays, objects, strings with escapes; built-in functions (push, pop, len, keys, values…)',
        'Built-in code editor and REPL, packaged as Windows executables',
      ],
    },
    stack: ['python'],
    links: { github: `${GITHUB}/mon_language` },
    cover: { alt: { fr: 'Exemple de code SOP', en: 'SOP code sample' } },
    codeSample: {
      language: 'sop',
      // Lignes extraites telles quelles de test.sop (dépôt mon_language), dans l'ordre du fichier.
      code: `let arr = [1,2,3];

function add(a,b) {
    return a+b;
}
let sum = add(5,7);

let i = 0;
while (i < 3) {
    sopwrite("While loop i:", i);
    i += 1;
}

push(arr, 4);
sopwrite("Array after push:", arr);
sopwrite("Array length:", len(arr));`,
      output: `${TODO} sortie du programme`,
    },
  },
  {
    slug: 'hello-commerce-data-analysis',
    published: true,
    featured: false,
    order: 7,
    title: { fr: 'Analyse de données commerciales', en: 'Sales data analysis' },
    tagline: {
      fr: 'Une application Python qui transforme des commandes brutes en indicateurs : chiffre d’affaires, performance par restaurant et par ville, meilleurs clients.',
      en: 'A Python application that turns raw orders into indicators: revenue, performance by restaurant and city, best customers.',
    },
    category: { fr: 'IA & Data', en: 'AI & Data' },
    context: { fr: 'Pour l’association HELLO COMMERCE', en: 'For the HELLO COMMERCE association' },
    contextKind: 'association',
    filters: ['ai-data'],
    role: { fr: 'Conception et développement.', en: 'Design and development.' },
    problem: {
      fr: 'Analyser des commandes de restaurants stockées en JSON pour en tirer des indicateurs utiles à la décision.',
      en: 'Analyse restaurant orders stored as JSON to extract indicators that support decisions.',
    },
    features: {
      fr: [
        'Chargement et nettoyage des données JSON, gestion des erreurs de fichier et des données invalides',
        'Analyses : chiffre d’affaires, panier moyen, commandes livrées et annulées, commissions, CA par restaurant et par ville, meilleur client',
        'Gestion des commandes en ligne de commande (ajout, recherche, modification, suppression)',
        'Exports CSV, Excel et JSON ; architecture modulaire et orientée objet',
      ],
      en: [
        'JSON loading and cleaning, handling of file errors and invalid data',
        'Analyses: revenue, average order, delivered and cancelled orders, commissions, revenue by restaurant and city, best customer',
        'Command-line order management (create, search, update, delete)',
        'CSV, Excel and JSON exports; modular, object-oriented architecture',
      ],
    },
    stack: ['python', 'pandas', 'numpy'],
    links: { github: `${GITHUB}/Analyse_de_donne_complete` },
    cover: {
      alt: { fr: 'Capture de l’analyse de données', en: 'Screenshot of the data analysis app' },
    },
  },
  {
    slug: 'restaurant-management-api',
    published: true,
    featured: false,
    order: 8,
    title: { fr: 'Restaurant Management API', en: 'Restaurant Management API' },
    tagline: {
      fr: 'Une API REST Laravel pour gérer un restaurant de bout en bout, avec des rôles et des droits par métier.',
      en: 'A Laravel REST API to run a restaurant end to end, with role-based permissions.',
    },
    category: { fr: 'Web & Backend', en: 'Web & Backend' },
    context: { fr: 'Projet de groupe', en: 'Group project' },
    contextKind: 'unknown',
    filters: ['web-backend'],
    role: {
      fr: 'J’étais en charge du back-end : l’API REST Laravel.',
      en: 'I was in charge of the back end: the Laravel REST API.',
    },
    problem: {
      fr: 'Gérer un restaurant de bout en bout (menu, commandes, paiements, stocks), avec des droits différents selon le métier de chacun.',
      en: 'Run a restaurant end to end (menu, orders, payments, stock), with different permissions for each job.',
    },
    features: {
      fr: [
        'Authentification et rôles : admin, caissier, serveur, gestionnaire',
        'Menu, commandes, paiements et factures, stocks',
        'Commandes en ligne, notifications, tableau de bord',
      ],
      en: [
        'Authentication and roles: admin, cashier, waiter, manager',
        'Menu, orders, payments and invoices, stock',
        'Online orders, notifications, dashboard',
      ],
    },
    stack: ['laravel', 'php', 'mysql', 'postgresql', 'rest-api'],
    links: { github: `${GITHUB}/restaurant-management-system` },
    cover: {
      alt: {
        fr: 'Capture de Restaurant Management API',
        en: 'Screenshot of Restaurant Management API',
      },
    },
  },
];

export function publishedProjects(): Project[] {
  return projects.filter((p) => p.published).sort((a, b) => a.order - b.order);
}

export function getProject(slug: string | undefined): Project | undefined {
  return publishedProjects().find((p) => p.slug === slug);
}

export function caseStudyProjects(): Project[] {
  return publishedProjects().filter((p) => p.links.caseStudy);
}

export function hasRealClient(project: Project): boolean {
  return project.contextKind === 'association' || project.contextKind === 'company';
}

export function matchesFilter(project: Project, filter: ProjectFilter | 'all'): boolean {
  if (filter === 'all') return true;
  if (filter === 'real-client') return hasRealClient(project);
  return project.filters.includes(filter);
}
