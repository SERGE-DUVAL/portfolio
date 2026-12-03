# Cahier des charges — Portfolio de Serge Duval Sop Nghontamia

> **À destination de Claude Code.** Ce document est la source de vérité du projet. Le copier à la racine du dépôt sous le nom `CLAUDE.md` (ou le référencer depuis `CLAUDE.md`).
> Toute information marquée `⚠️ À FOURNIR` ne doit **jamais être inventée** : utiliser un placeholder visible (`[À COMPLÉTER]`) et la lister dans `TODO_CONTENU.md`.

---

## 0. Règles absolues (à lire avant toute ligne de code)

1. **Zéro contenu inventé.** Aucun chiffre, aucune certification, aucune expérience, aucun témoignage, aucun lien, aucune métrique qui ne figure pas dans ce document ou dans `src/content/`. En cas de doute → placeholder + entrée dans `TODO_CONTENU.md`.
2. **Tout le contenu vit dans des fichiers de données typés** (`src/content/*.ts`), jamais en dur dans les composants. Serge doit pouvoir mettre à jour un projet sans toucher au JSX.
3. **Aucun secret dans le frontend.** Les clés (Resend, Turnstile secret…) vivent uniquement dans les variables d'environnement Vercel et ne sont lues que côté serveur (`/api`).
4. **Sobriété visuelle.** Pas de robot, pas de cerveau lumineux, pas de particules, pas de curseur custom, pas de barres de pourcentage de compétences, pas de compteur de visiteurs.
5. **Le site doit lui-même être une preuve de compétence** : code propre, typé, testé, accessible, rapide. Un recruteur technique ouvrira le dépôt GitHub.
6. Travailler **par phases** (§12). À la fin de chaque phase : `npm run build`, `npm run lint`, `npm run test` doivent passer, puis commit.

---

## 1. Objectif et cibles

### Objectif
Permettre à un recruteur de comprendre **en moins de 10 secondes** :
- qui est Serge (étudiant Bachelor 3 IA, ECE Paris) ;
- ce qu'il cherche (stage + alternance) et **quand il est disponible** ;
- ce qu'il sait faire, **prouvé par des projets expliqués**.

### Cibles (par ordre de priorité)
| Cible | Ce qu'elle regarde | Temps passé |
|---|---|---|
| Chargé(e) de recrutement / RH | Titre, disponibilité, formation, CV PDF, contact | 10–30 s |
| Manager technique Data/ML | 2–3 projets phares, méthodologie, résultats, limites | 2–5 min |
| Développeur·se qui fait passer l'entretien | Dépôt GitHub du portfolio, qualité du code, README des projets | 5–10 min |

**Conséquence de design :** la recherche (stage / alternance + dates) doit être visible **dès le hero**, pas cachée en bas de page.

---

## 2. Positionnement et contenu identitaire

### Titre (hero)
- Nom affiché : **Serge Duval Sop Nghontamia** (nom complet sur le site et le CV pour cohérence avec LinkedIn ; `SERGE DUVAL` acceptable dans la navbar).
- Sous-titre FR : **Étudiant en Intelligence Artificielle — Machine Learning & Data Science**
- Sous-titre EN : **AI Student — Machine Learning & Data Science**

> Ne pas utiliser « Data Engineering » : aucun projet actuel ne démontre de pipeline, d'orchestration ou d'entrepôt de données. Un recruteur data le relèverait.

### Bandeau de recherche (hero, juste sous le sous-titre)
Deux badges visibles (contenu dans `site.ts`) :
- `Stage de Bachelor 3 — [⚠️ À FOURNIR : période exacte, ex. « avril à août 2027, 4 mois »]`
- `Alternance 2027–2028 — rythme 1 mois entreprise / 1 mois ECE Paris`
- Ligne secondaire : `IA · Machine Learning · Data Science · Python / Back-end — Île-de-France et régions voisines`

### Pitch (FR)
> Étudiant en Bachelor 3 Intelligence Artificielle à ECE Paris, je conçois des modèles de Machine Learning et des applications qui les rendent utiles. De la détection de fraude bancaire à l'écriture d'un interpréteur pour mon propre langage, j'aime comprendre un problème en profondeur avant de le résoudre.

(Version EN à traduire fidèlement, sans en rajouter.)

### Éléments distinctifs à mettre en avant (section À propos)
- Major de promotion en Bachelor 2 à Keyce Informatique et Intelligence Artificielle (16,77/20) ; 16,16/20 en Bachelor 1.
- Parcours Douala (Cameroun) → Paris.
- **Un projet avec une entreprise** (Geominnov → CasaScore) et **deux applications réalisées pour de vraies associations** : Parchemin Réussite (association TEPOMO, déployée en production) et une application d'analyse de données (association HELLO COMMERCE). C'est l'argument « je livre pour de vrais utilisateurs » : à mettre en avant.
- Objectif : Machine Learning Engineer, via un cycle ingénieur en IA.

### Informations de contact
- E-mail : `sergeduval.sopnghontamia@edu.ece.fr` (⚠️ à remplacer ou compléter par une adresse personnelle pro : l'adresse école expire à la fin du cursus, le portfolio doit lui survivre)
- **Téléphone : NE PAS afficher sur le site** (scraping / spam). Il reste uniquement dans le CV PDF.
- LinkedIn : `https://www.linkedin.com/in/serge-duval-sop-nghontamia-400263342` (⚠️ URL reconstituée depuis le CV, à vérifier)
- GitHub : https://github.com/SERGE-DUVAL
- Localisation affichée : Paris, France (ville uniquement, jamais d'adresse)
- Langues : Français — ⚠️ niveau à confirmer (voir note) ; Anglais — A2
- Centres d'intérêt (À propos, une ligne) : basketball, échecs

> Note langues : le CV indique « Français B2 ». Si le français est ta langue d'études et de vie, écris « Français : courant / langue maternelle ». En France, « B2 » fait croire à un recruteur que tu n'es pas à l'aise en français, ce qui pénalise inutilement.

---

## 3. Architecture de l'information

Site **one-page** pour l'accueil + **pages dédiées** pour les études de cas.

### Routes
| Route | Contenu |
|---|---|
| `/` | Accueil FR (one-page) |
| `/en` | Accueil EN |
| `/projets/:slug` | Étude de cas FR |
| `/en/projects/:slug` | Étude de cas EN |
| `/mentions-legales` · `/en/legal` | Mentions légales + confidentialité (formulaire) |
| `*` | Page 404 (bilingue, lien retour accueil) |

### Ordre des sections de l'accueil
1. **Navbar** (sticky) : `Serge Duval` · À propos · Projets · Compétences · Parcours · Contact · `FR | EN` · bouton **CV**
2. **Hero** : nom, sous-titre, badges de recherche, pitch, CTA `Voir mes projets` (primaire), `Mon CV` (secondaire → menu à 2 choix : CV Stage / CV Alternance, cf. §7), icônes GitHub/LinkedIn/E-mail ; photo pro à droite (en dessous sur mobile).
3. **Projets phares** (placés AVANT les compétences : les projets prouvent, les compétences affirment).
4. **Compétences** (par catégorie + niveau honnête).
5. **Parcours** (frise formation + distinctions).
6. **À propos** (court : 3 paragraphes max).
7. **Contact** (formulaire + liens directs).
8. **Footer** : © année, liens, « Code source de ce site » → dépôt GitHub du portfolio, mentions légales.

---

## 4. Section Projets

### 4.1 Hiérarchie
Classement établi après revue des 14 dépôts publics de github.com/SERGE-DUVAL (décembre 2026). Afficher **8 projets**, tous avec une carte complète (capture, tagline, contexte, stack, liens), dans l'ordre du tableau :
- grille 2 colonnes sur desktop, 1 colonne sur mobile ;
- les 4 premiers ont en plus un badge « Projet phare » et une page étude de cas ;
- **filtres** au-dessus de la grille : `Tous` · `IA & Data` · `Web & Backend` · `Avec un vrai commanditaire` (filtrage côté client, état reflété dans l'URL `?filtre=`, accessible au clavier). Un recruteur ML doit pouvoir ne voir que les projets IA en un clic.
- L'ordre compte plus que le nombre : un recruteur lit les 2–3 premiers, les meilleurs restent donc en haut.

Chaque carte affiche un badge de contexte : `Projet académique`, `Projet personnel`, **`Pour l'association X`** ou **`Avec l'entreprise X`** (ces deux derniers en couleur accent : vrai commanditaire).

Catégories pour les filtres : Fraud → IA & Data ; CasaScore → IA & Data + Web ; CROUS → Web & Backend ; Parchemin → Web & Backend ; E-commerce → Web & Backend + IA (chatbot) ; SOP → Web & Backend (catégorie « Logiciel » acceptable) ; Analyse HELLO COMMERCE → IA & Data ; Restaurant → Web & Backend.

| Rang | Projet (dépôt) | Contexte | Pourquoi ce rang | Page étude de cas |
|---|---|---|---|---|
| ⭐ 1 | Financial Fraud Detection (`Financial_Fraud_detection`) | Académique, ECE | Le cœur ML : 12 modèles comparés, 4 stratégies de déséquilibre, recherche d'hyperparamètres, seuils métier, intervalles de confiance, API Django testée | **Oui (prioritaire)** |
| ⭐ 2 | CasaScore — ex-BatiScore (`batiscore`) | Avec l'entreprise Geominnov (programme Shift) | Seul projet pour une vraie entreprise ; données publiques réelles, datamining, IA (API Claude côté serveur), jumeau 3D, tests, déployé | Oui |
| ⭐ 3 | CROUS Monitor (`crous-monitor`) | Personnel | Meilleur projet d'ingénierie : TypeScript strict, pipeline découplé, SQLite, Zod, Web Push, serveur 24/7, 12 fichiers de tests ; répond à un vrai problème d'étudiant | Oui |
| ⭐ 4 | Parchemin Réussite (`parchemin-reussite`) | Pour l'association TEPOMO — **en production** | Vrais utilisateurs, testable en un clic | Non (fiche + lien démo) |
| 5 | E-commerce Sport (`e-commerce_sport`) | Académique, équipe de 6 | Backend + chatbot IA (Cohere) + paiement mobile ; mais projet de groupe | Non |
| 6 | SOP — mon langage (`mon_language`) | Personnel | Idée originale (lexer, parser, AST, REPL) ; dépôt à nettoyer avant de le remonter | Non (bloc de code SOP) |
| 7 | Analyse de données commerciales (`Analyse_de_donne_complete`) | Pour l'association HELLO COMMERCE | Vrai commanditaire mais projet simple | Non |
| 8 | Restaurant Management API (`restaurant-management-system`) | ⚠️ contexte à préciser | API Laravel/Sanctum avec rôles ; affiché, mais **le dépôt doit être nettoyé avant la mise en ligne** (§16) | Non |

**Non affichés** (trop légers ou vides) : `IA` (assistant vocal), `ECEGRIA`, `sop1`, `VIDE`, `git_tuto1`, `Restaurant-management-system-sans-framework`.

Le champ `featured` et `order` dans les données pilotent cet affichage (pas de logique en dur).

### 4.2 Modèle de données d'un projet (`src/content/projects.ts`)
```ts
type Locale = 'fr' | 'en';
type L10n = Record<Locale, string>;

interface Project {
  slug: string;                 // 'financial-fraud-detection'
  published: boolean;           // false = jamais rendu, ni dans le sitemap
  featured: boolean;
  order: number;
  title: L10n;
  tagline: L10n;                // 1 phrase, problème + résultat
  category: L10n;               // 'Machine Learning', ...
  context: L10n;                // 'Projet académique — ECE Paris', 'Projet personnel', 'Projet de groupe (4 pers.)'
  role: L10n;                   // ce que SERGE a fait, précisément
  problem: L10n;
  features: Record<Locale, string[]>;
  stack: string[];              // ids de skills.ts (cohérence garantie)
  metrics?: { label: L10n; value: string }[];
  links: { github?: string; demo?: string; caseStudy?: boolean };
  cover: { src: string; alt: L10n }; // capture réelle, .webp
  period?: string;              // '2026'
  caseStudy?: CaseStudy;        // voir 4.4
}
```

### 4.3 Contenu des projets

#### ⭐ Financial Fraud Detection
- GitHub : https://github.com/SERGE-DUVAL/Financial_Fraud_detection
- Nom affiché : **Financial Fraud Intelligence**
- Contexte : projet académique, cours de Data Mining, ECE Paris (⚠️ individuel ou groupe ? rôle exact à préciser)
- Stack : Python, Pandas, NumPy, Scikit-learn, imbalanced-learn (SMOTE), XGBoost, LightGBM, Matplotlib, Seaborn, Django (API de prédiction), Tkinter (interface locale)
- Méthode : CRISP-DM
- Données : Kaggle *Credit Card Fraud Detection* — 284 807 transactions, 492 fraudes (**0,172 %**), variables V1–V28 issues d'une ACP + montant.
- Démarche (d'après le notebook `Financial_Fraud_Intelligence.ipynb`) :
  - baselines : règle simple (`V14 < -4,33`) et modèle naïf ;
  - **12 modèles comparés** en validation croisée stratifiée (régression logistique, KNN, arbres, Random Forest, Extra Trees, AdaBoost, Gradient Boosting, HistGB, LightGBM…) sur la métrique « Recall à Precision ≥ 50 % » et la PR-AUC ;
  - 4 stratégies de déséquilibre comparées : aucune, pondération des classes, sous-échantillonnage 1:10, SMOTE 1:10 ;
  - recherche d'hyperparamètres (10 combinaisons × 3 plis, ~58 min) ;
  - **deux seuils métier** : seuil d'alerte (vérification humaine) et seuil de blocage, fixés à partir d'hypothèses de coût (5 € par vérification, 500 alertes/jour) ;
  - intervalles de confiance à 95 % sur les métriques ;
  - modèle servi par une **API Django avec tests** + interface Tkinter.
- Modèle retenu : Random Forest + SMOTE 1:10
- Métriques test (fichier `models/fraud_detection_model_infos.json`, classe fraude, seuil d'alerte) :
  - PR-AUC : **81,5 %** (IC 95 % : 73,5–88,8 %) · ROC-AUC : 98,8 %
  - Recall : **79,7 %** (59 fraudes détectées sur 74) · Precision : 53,2 % · F1 : 63,8 %
  - Faux positifs : 52 sur 56 672 transactions normales (0,09 %)
- ⚠️ **CONFLIT À RÉSOUDRE AVANT AFFICHAGE** : le CV annonce « Extra Trees + GridSearchCV, F1 84,95 %, Average Precision 81,66 % ». Ces chiffres n'apparaissent dans **aucun** des deux notebooks du dépôt. Le portfolio affiche **uniquement les chiffres vérifiables dans le dépôt** (ci-dessus), sauf si Serge pousse la version Extra Trees correspondante. Le CV doit ensuite être aligné.
- Tagline proposée : « 4 fraudes sur 5 détectées dans 284 807 transactions dont 0,17 % de fraudes, avec deux seuils pensés pour le métier. »
- Section « Limites » : ~20 % des fraudes non détectées ; précision de 53 % au seuil d'alerte (une alerte sur deux est fausse, assumée car vérifiée par un humain) ; données de 2013 anonymisées par ACP (pas d'ingénierie de variables métier possible) ; seulement 74 fraudes dans le test, d'où des intervalles de confiance larges.

#### ⭐ CasaScore (ex-BatiScore)
- Contexte : **projet avec l'entreprise Geominnov**, programme Shift (design thinking), projet de groupe (⚠️ taille de l'équipe et rôle exact de Serge à préciser)
- GitHub : https://github.com/SERGE-DUVAL/batiscore · Démo : https://batiscore-demo1.vercel.app
- Ce que fait l'app : note climat A à E d'une copropriété (aujourd'hui, 2030, 2050) à partir de données publiques réelles (sols argileux, catastrophes naturelles, projections climatiques, bâtiment, prix) ; jumeau 3D multirisque avec vue éclatée ; aide à la décision collective (plan de travaux chiffré, argumentaire, vote, financement, kit d'assemblée générale) ; scanner de fissures par IA avec mode manuel de secours ; page « Données et analyses » issue d'un datamining.
- Stack : React, TypeScript, Vite, Tailwind CSS, fonctions serverless Vercel, API Claude (côté serveur, clé jamais exposée), Python (datamining), Vitest
- Points forts à mettre en avant : vraies données publiques avec cache et mode secours ; IA optionnelle (l'app marche sans clé) ; hypothèses de calcul documentées ; rapport de datamining.
- **Un seul nom partout** : le README dit « CasaScore », le dépôt et le CV « BatiScore ». Afficher « CasaScore » et mentionner « (nom de code BatiScore) » une fois.
- Statut : publié (`published: true`) **dès que** la démo est vérifiée à la main et que le rôle de Serge est précisé. Badge « Démo — chiffres indicatifs ».

#### ⭐ CROUS Monitor
- Contexte : projet personnel
- GitHub : https://github.com/SERGE-DUVAL/crous-monitor · Démo : https://frontend-eta-five-piqzfsqalc.vercel.app (⚠️ vérifier qu'elle fonctionne ; à défaut, afficher des captures)
- Ce que fait l'app : surveille 24 h/24 les logements CROUS via l'API JSON publique du site officiel, détecte les nouveaux logements, applique des filtres, stocke dans SQLite, expose une API REST et envoie une notification Web Push.
- Stack : Node 20, TypeScript strict, Express, better-sqlite3, Zod, web-push (VAPID), Winston, PM2 ; React 18, Vite, Tailwind CSS, React Router ; serveur Ubuntu (Oracle Cloud) + Vercel
- Points forts : pipeline découplé (récupération → parsing → normalisation → filtrage → persistance), sécurité (Helmet, CORS, rate-limit, auth Bearer), tests unitaires/intégration/API/concurrence, scripts d'endurance, scan modéré sans contourner de protection.
- Tagline proposée : « Un bot 24/7 qui m'alerte dès qu'un logement CROUS correspondant à mes critères apparaît. »

#### ⭐ Parchemin Réussite
- Contexte : réalisé **pour l'association TEPOMO**, développé et déployé par Serge
- Démo : https://parchemin-reussite.vercel.app/
- GitHub : https://github.com/SERGE-DUVAL/parchemin-reussite
- Stack : Node.js, Express.js, EJS, JavaScript, HTML/CSS, Bcrypt, Vercel, Vercel Blob
- Ce que fait l'app : génération automatisée de parchemins scolaires personnalisés ; gestion des parcours scolaires ; génération de documents ; authentification.
- Tagline proposée : « Une application en production qui génère automatiquement des parchemins scolaires personnalisés pour l'association TEPOMO. »
- ⚠️ À FOURNIR pour l'étude de cas : nombre de parchemins générés / d'utilisateurs (si connu), le besoin initial de l'association, captures d'écran.
- Bouton « Voir le site » en premier (c'est le seul projet testable en un clic).

#### E-commerce Sport (Sport-Equip)
- Contexte : projet académique, **équipe de 6** (Groupe 3, rendu le 29 mai 2026)
- GitHub : https://github.com/SERGE-DUVAL/e-commerce_sport
- Stack projet : React, Bootstrap, Node.js, Express.js, SQLite, Sequelize, JWT, Bcrypt, API Cohere, paiement mobile (API Switch : Orange Money, MTN MoMo)
- Fonctionnalités du projet : chatbot IA, paiement mobile, programme de fidélité, back-office avec exports PDF/CSV
- Rôle de Serge : **backend** — conception de l'API REST, sécurisation de l'authentification (JWT, Bcrypt), intégration d'un assistant conversationnel via l'API Cohere qui guide l'utilisateur dans le choix de produits.
- Bien séparer dans la fiche « stack du projet » et « ce que j'ai fait » : ne pas laisser croire que Serge a fait le front React s'il ne l'a pas fait.
- Message clé : « Je sais intégrer un modèle de langage dans un vrai produit, côté backend. »

#### SOP — mon propre langage de programmation
- Contexte : projet personnel
- GitHub : https://github.com/SERGE-DUVAL/mon_language (renommage conseillé : `sop-lang`)
- Stack : Python
- Réalisé : lexer, parser, AST, moteur d'exécution, éditeur de code intégré, REPL
- ⚠️ À FOURNIR : exemple de code SOP (10–15 lignes) + sa sortie, fonctionnalités du langage (variables, conditions, boucles, fonctions ?), tests existants.
- **Affichage spécial** : un bloc de code SOP avec coloration + sa sortie. C'est le projet le plus « développeur » du portfolio, il doit montrer du code.

#### Application d'analyse de données commerciales
- Contexte : **pour l'association HELLO COMMERCE**
- GitHub : https://github.com/SERGE-DUVAL/Analyse_de_donne_complete (renommage conseillé : `hello-commerce-data-analysis` — la faute « donne » est visible par les recruteurs)
- Stack : Python, Pandas, NumPy, JSON ; exports CSV et Excel
- Réalisé : modules de chargement, nettoyage, traitement statistique, export ; architecture modulaire, POO, gestion des exceptions.

#### Restaurant Management API
- GitHub : https://github.com/SERGE-DUVAL/restaurant-management-system
- Stack : Laravel, Laravel Sanctum, MySQL/PostgreSQL, API REST
- Fonctionnalités : authentification, rôles (admin, caissier, serveur, gestionnaire), menu, commandes, paiements et factures, stocks, commandes en ligne, notifications, tableau de bord.
- ⚠️ Contexte (académique ? groupe ?) à préciser. `published: true`, mais le nettoyage du dépôt (§16) fait partie de la checklist de mise en ligne.

#### Non affiché : assistant vocal (`IA`)
Projet de mai 2025, 4 fichiers, sans modèle d'apprentissage. Il affaiblit le portfolio à côté des autres : on ne l'affiche pas (et il faut le retirer du CV ou au moins le renommer « Assistant vocal »).

### 4.4 Étude de cas (page `/projets/:slug`)
Structure fixe, chaque partie optionnelle sauf indication :
1. En-tête : titre, tagline, badges stack, liens GitHub / démo, contexte, rôle, période.
2. **Résultats clés** (cartes de métriques) — en haut, pas en bas.
3. Contexte & problème
4. Données (source, taille, déséquilibre)
5. Approche (prétraitement, features, modèles comparés)
6. Optimisation (hyperparamètres, validation croisée, seuil)
7. Résultats détaillés (tableau de comparaison, matrice de confusion / courbe PR en **image ou SVG statique** générée depuis le notebook)
8. **Limites** (obligatoire) — ex. pour la fraude : ~23 % des fraudes non détectées (recall 76,5 %), compromis précision/rappel.
9. Pistes d'amélioration
10. Ce que j'ai appris
11. Navigation : projet précédent / suivant

Le contenu des études de cas est écrit en **MDX** (`src/content/case-studies/{slug}.{fr|en}.mdx`) pour être facile à rédiger.

---

## 5. Section Compétences

Pas de pourcentages, pas de jauges. Catégories + **3 niveaux honnêtes** :
- **Maîtrisé** — utilisé en autonomie sur plusieurs projets
- **Pratiqué** — utilisé sur au moins un projet concret
- **En apprentissage** — notions / cours en cours

Chaque compétence peut lier les projets qui la prouvent (`usedIn` calculé automatiquement à partir de `projects.ts`). Une compétence sans projet ni cours associé ne doit pas apparaître en « Maîtrisé ».

```ts
interface Skill {
  id: string;                  // 'python'
  name: string;
  category: 'languages' | 'ml' | 'data' | 'backend' | 'databases' | 'tools' | 'methods';
  level: 'mastered' | 'practiced' | 'learning';
}
```

Liste issue des CV. Niveau proposé d'après les projets ; **⚠️ tout ce qui est marqué « à confirmer » n'est prouvé par aucun projet visible** : Serge doit le classer lui-même (et par défaut on l'affiche en « En apprentissage »).

| Catégorie | Compétences (niveau proposé) |
|---|---|
| Langages | Python (maîtrisé), TypeScript (pratiqué — CROUS Monitor, CasaScore, ce portfolio), JavaScript (pratiqué), PHP (pratiqué — API Laravel), Java, C, C#, C++ (à confirmer) |
| Machine Learning | Scikit-learn (maîtrisé), classification sur données déséquilibrées — pondération, sous-échantillonnage, SMOTE (pratiqué), modèles d'ensemble — Random Forest, Extra Trees, XGBoost, LightGBM (pratiqué), validation croisée stratifiée et recherche d'hyperparamètres (pratiqué), choix de seuils et évaluation — PR-AUC, précision/rappel, intervalles de confiance (pratiqué), régression et clustering (à confirmer) |
| Data | Pandas (maîtrisé), NumPy (maîtrisé), Matplotlib, Seaborn (pratiqué), exploitation de données publiques ouvertes (pratiqué — CasaScore) |
| IA générative | Intégration d'API LLM côté serveur — Claude, Cohere (pratiqué) |
| Backend | Node.js, Express.js, API REST (pratiqué), validation Zod (pratiqué), JWT / Bcrypt, Sequelize, EJS (pratiqué), Django (pratiqué — API de prédiction), Laravel + Sanctum (pratiqué), NestJS (à confirmer) |
| Frontend | React, Vite, Tailwind CSS (pratiqué — CROUS Monitor, CasaScore), HTML/CSS |
| Bases de données | SQLite (pratiqué), MySQL, PostgreSQL, Oracle PL/SQL (à confirmer) |
| Outils & déploiement | Git/GitHub (maîtrisé), Vercel + fonctions serverless + Vercel Blob (pratiqué), serveur Linux + PM2 (pratiqué), Docker (pratiqué), tests — Vitest, Pytest, tests Django (pratiqué), Figma (pratiqué) |
| Méthodes & conception | Agile/Scrum, UML (classes, cas d'utilisation, séquences, activités), Merise (MCD, MLD, MPD), analyse des besoins, design thinking |

Ne pas afficher : « Microsoft Visual Basic (Excel, Word, PowerPoint) » (la bureautique n'est pas de la programmation ; si c'est du VBA, écrire « VBA » en « En apprentissage »), Angular et Spring Boot (présents sur le CV stage, retirés du CV alternance → incohérent), toute certification réseau non obtenue.
Soft skills : **ne pas les lister** en badges (« autonomie », « esprit d'équipe » ne prouvent rien) ; ils doivent ressortir des études de cas.

---

## 6. Section Parcours

Frise verticale (formation + distinctions), dates issues du CV :

```
2027 – …       Objectif : cycle ingénieur IA en alternance (rythme 1 mois / 1 mois)
2026 – 2027    Bachelor 3 Intelligence Artificielle — ECE Paris (OMNES Education) · Paris · en cours
2025 – 2026    Bachelor 2 Informatique et IA — Keyce Informatique et Intelligence Artificielle · Douala
               🏅 Major de promotion — 16,77/20
2024 – 2025    Bachelor 1 Informatique et IA — Keyce Informatique et Intelligence Artificielle · Douala
               Moyenne 16,16/20
2023 – 2024    Baccalauréat série C (Mathématiques et Sciences physiques) — Mention Bien · Douala
```

**Certifications** : section rendue **uniquement si** `certifications.ts` contient au moins une entrée. Pas de section vide, pas de certification « en cours » présentée comme obtenue.

---

## 7. CV

Serge a **deux CV** : un pour le stage, un pour l'alternance.
- Fichiers :
  - `public/documents/CV_Serge_Duval_Sop_Nghontamia_Stage.pdf`
  - `public/documents/CV_Serge_Duval_Sop_Nghontamia_Alternance.pdf`
  - (versions EN optionnelles plus tard ; si absentes, la version EN du site sert les PDF FR avec la mention « (French) »)
- Le bouton `CV` de la navbar et du hero ouvre un petit menu accessible (clavier + Échap) : **CV Stage** / **CV Alternance**, chacun avec **Voir** (`target="_blank" rel="noopener noreferrer"`) et **Télécharger** (`download`).
- Section Contact : rappeler les deux CV.
- Le chemin du CV est défini à un seul endroit (`src/content/site.ts`).
- Le CV ne contient ni date de naissance, ni adresse complète, ni numéro de pièce d'identité, ni photo d'identité administrative.
- Test e2e : le lien du CV renvoie un 200 et un `application/pdf`.

---

## 8. Contact

### Formulaire
Champs : Nom, E-mail, Objet (select : Stage · Alternance · Autre), Message. Validation côté client **et** serveur avec **Zod** (même schéma partagé).

### Backend
- Fonction serverless Vercel `api/contact.ts`.
- Envoi via **Resend** vers l'e-mail de Serge (clé `RESEND_API_KEY` en variable d'environnement).
- Anti-spam : **Cloudflare Turnstile** (vérification serveur avec `TURNSTILE_SECRET_KEY`) + champ honeypot caché.
- Limitation : refuser les messages > 5 000 caractères ; rate-limit simple par IP si possible.
- UX : états `envoi…`, succès, erreur explicite avec lien `mailto:` en secours.
- Aucune donnée stockée en base. Mention dans la page confidentialité : finalité (répondre au message), pas de conservation hors boîte mail.

### Liens directs
E-mail (bouton copier), LinkedIn, GitHub.

---

## 9. Stack technique

| Élément | Choix | Raison |
|---|---|---|
| Framework | **React 19 + TypeScript (strict)** | Montre composants, typage, état |
| Routage + rendu | **React Router v7 (mode framework) avec `prerender`** | Pages HTML statiques pré-rendues → SEO et partage LinkedIn corrects (une SPA pure affiche une page vide aux robots) |
| Build | Vite | |
| Styles | Tailwind CSS v4 | |
| Animations | **Motion** (`motion/react`, ex-Framer Motion) | Respecter `prefers-reduced-motion` |
| Icônes | Lucide React | |
| Contenu long | MDX | Études de cas |
| Validation | Zod | Formulaire |
| i18n | Dictionnaires typés maison (`src/i18n/fr.ts`, `en.ts`) — une clé manquante = erreur TypeScript | Pas de lib lourde |
| Tests | Vitest + Testing Library (unitaires), Playwright (e2e : navigation, CV, formulaire mocké, FR/EN, 404) | |
| Qualité | ESLint, Prettier, `tsc --noEmit` | |
| CI | GitHub Actions : lint + typecheck + tests + build sur chaque push/PR | |
| Hébergement | Vercel (preview par PR) | |
| Analytics (optionnel) | Vercel Web Analytics (sans cookie → pas de bandeau RGPD) | |

Polices : **Inter** (texte) + **JetBrains Mono** (code, badges techniques), auto-hébergées (`@fontsource`), `font-display: swap`.

### Arborescence cible
```
portfolio/
├── api/
│   └── contact.ts
├── public/
│   ├── documents/              # CV PDF
│   ├── images/
│   │   ├── profile.webp
│   │   ├── og/                 # images Open Graph 1200×630
│   │   └── projects/{slug}/    # captures .webp
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/   (Navbar, Footer, LanguageSwitch, SkipLink)
│   │   ├── sections/ (Hero, FeaturedProjects, OtherProjects, Skills, Timeline, About, Contact)
│   │   ├── project/  (ProjectCard, MetricCard, StackBadge, CaseStudyLayout, CodeBlock)
│   │   └── ui/       (Button, Badge, Section, Container)
│   ├── content/
│   │   ├── site.ts            # nom, e-mail, liens, chemins CV, disponibilité
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── education.ts
│   │   ├── certifications.ts
│   │   └── case-studies/*.mdx
│   ├── i18n/ (fr.ts, en.ts, index.ts)
│   ├── lib/  (seo.ts, contactSchema.ts)
│   ├── routes/
│   └── styles/
├── tests/ (unit/, e2e/)
├── TODO_CONTENU.md
├── README.md
└── package.json
```

---

## 10. Direction artistique

### Ambiance
Professionnel, sobre, éditorial. Référence d'esprit : documentation technique soignée, pas une vitrine d'agence.

### Palette (tokens Tailwind)
| Token | Valeur indicative | Usage |
|---|---|---|
| `bg` | `#0B1120` (bleu nuit) | fond principal |
| `surface` | `#111827` / `#1A2233` | cartes, sections alternées |
| `border` | `#243045` | bordures fines |
| `text` | `#E5E7EB` | texte principal |
| `muted` | `#94A3B8` | texte secondaire |
| `accent` | `#3B82F6` (bleu électrique, utilisé avec parcimonie) | CTA, liens, focus |

Contrastes **WCAG AA minimum** vérifiés (texte `muted` sur `surface` compris). Pas de mode clair obligatoire (optionnel en phase finale).

### Éléments graphiques
- Fond du hero : grille fine ou motif de points très discret (SVG, opacité < 8 %).
- Photo : cadrage buste, fond neutre, bord arrondi léger, pas de halo néon.
- Métriques : chiffres en JetBrains Mono, grande taille, libellé en dessous.

### Animations (liste exhaustive)
- Apparition en fondu + léger décalage vertical des sections au scroll (une seule fois).
- Survol des cartes projets : élévation légère + bordure accent.
- Transition de page douce.
- **Tout désactivé** si `prefers-reduced-motion: reduce`.

### Responsive
Breakpoints testés : 360, 390, 768, 1024, 1440 px. Aucun défilement horizontal. Navbar → menu burger accessible sous 768 px. Le badge de recherche et les CTA restent visibles sans scroll sur mobile.

---

## 11. SEO, partage, accessibilité, performance

### SEO / partage
- `<title>` et `meta description` uniques par page et par langue.
- `hreflang` FR/EN + `canonical`.
- Open Graph + Twitter Card : image 1200×630 (nom, titre, photo) pour l'accueil, une par étude de cas.
- JSON-LD `Person` (nom, poste visé, école, sameAs → LinkedIn/GitHub).
- `sitemap.xml` généré au build (exclut les projets `published: false`), `robots.txt`.
- Favicon SVG personnalisé (initiales « SD ») + apple-touch-icon.

### Accessibilité
- Navigation clavier complète, lien « Aller au contenu », focus visible (anneau accent).
- `lang` correct sur `<html>` selon la langue.
- Textes alternatifs pertinents sur toutes les images (bilingues).
- Hiérarchie de titres correcte (un seul `h1` par page).
- Formulaire : labels associés, erreurs annoncées (`aria-live`).

### Performance (objectifs bloquants)
- Lighthouse mobile : **Performance ≥ 90, Accessibilité ≥ 95, Bonnes pratiques ≥ 95, SEO ≥ 95**.
- Images en WebP/AVIF, dimensions explicites, `loading="lazy"` sauf photo du hero.
- JS initial < 150 Ko gzip pour l'accueil.

### Légal
Page mentions légales : éditeur (nom, e-mail de contact), hébergeur (Vercel Inc.), traitement des données du formulaire.

---

## 12. Phases de développement

| Phase | Travail | Critère de fin |
|---|---|---|
| 1 | Init projet (Vite, React Router v7 prerender, TS strict, Tailwind, ESLint/Prettier, Vitest, Playwright, CI GitHub Actions) | `build`, `lint`, `test` passent en CI |
| 2 | Design system : tokens, typographie, `Button`, `Badge`, `Section`, `Container`, Navbar, Footer, i18n | Page vide FR/EN avec navbar fonctionnelle |
| 3 | Sections accueil avec données de `src/content/` (placeholders là où il manque des infos) | Accueil complet FR/EN, responsive |
| 4 | Études de cas (MDX) — Fraud Detection d'abord | `/projets/financial-fraud-detection` complet |
| 5 | Contact (API Vercel + Resend + Turnstile), CV, 404, mentions légales | Tests e2e verts, formulaire testé en preview |
| 6 | SEO, OG images, sitemap, a11y, perf, audit Lighthouse | Objectifs §11 atteints |
| 7 | Déploiement Vercel + domaine + HTTPS | Checklist §13 entièrement cochée |

À chaque fin de phase : mettre à jour `TODO_CONTENU.md` et le `README.md`.

---

## 13. Checklist de mise en ligne (Definition of Done)

- [ ] Aucun `[À COMPLÉTER]` visible sur le site en production
- [ ] Toutes les dates du parcours vérifiées par Serge
- [ ] CV FR consultable et téléchargeable (et EN si fourni)
- [ ] Chaque lien GitHub / démo répond (test automatisé de liens au build)
- [ ] Chaque dépôt GitHub lié possède un README (description, captures, installation, résultats)
- [ ] Formulaire de contact testé en production (message reçu)
- [ ] Turnstile actif, aucune clé dans le bundle client (`grep` du dossier de build)
- [ ] Lighthouse mobile conforme au §11
- [ ] Aucun débordement horizontal sur 360 px
- [ ] Partage de l'URL sur LinkedIn : image OG et titre corrects (Post Inspector)
- [ ] 404 fonctionnelle, `sitemap.xml` et `robots.txt` accessibles
- [ ] README du portfolio : stack, choix techniques, lancement local, captures, score Lighthouse

---

## 14. Ce qui est explicitement interdit

- Barres ou pourcentages de compétences
- Statistiques ou compteurs de visiteurs affichés
- Certifications, expériences, témoignages ou métriques non fournis
- Phrases creuses : « passionné par les nouvelles technologies », « toujours à la recherche de nouveaux défis », etc.
- Images générées par IA de robots, cerveaux, circuits lumineux
- Projets non terminés présentés comme terminés (CasaScore porte le badge « Démo — chiffres indicatifs »)
- Des chiffres de résultats qu'on ne retrouve pas dans le dépôt GitHub lié
- Animations décoratives continues (particules, typing effect en boucle, curseur custom)

---

## 15. TODO_CONTENU.md (à créer en phase 1, à jour en permanence)

Déjà reçu : parcours et dates, rythme d'alternance, liens GitHub et démo, stacks, contextes des projets, langues.

Encore attendu de Serge :
1. Les 2 CV en PDF (versions corrigées)
2. Photo professionnelle (fond neutre, haute définition)
3. Période exacte du stage de B3 (début, durée)
4. Adresse e-mail personnelle pro (en plus de l'adresse ECE) ; confirmation de l'URL LinkedIn
5. Niveau de français à afficher
6. Classement des compétences « à confirmer » (§5)
7. Certifications réellement obtenues (s'il y en a)
8. Fraud Detection : **quels chiffres sont les bons** (ceux du CV ou ceux du dépôt, cf. §4.3) ; individuel ou groupe et rôle exact ; graphiques exportés du notebook (courbe PR, matrice de confusion)
8 bis. CasaScore : taille de l'équipe, rôle exact de Serge, captures
8 ter. CROUS Monitor : démo fonctionnelle ou captures
8 quater. Restaurant Management : contexte (académique ? groupe ?)
9. SOP : exemple de code + sortie, fonctionnalités du langage
10. E-commerce Sport : taille de l'équipe, front fait ou non par Serge, captures
11. Parchemin Réussite : besoin de l'association, usage réel (nombre de parchemins / utilisateurs), captures
12. Captures d'écran de tous les projets
13. Nom de domaine souhaité (ex. `sergeduval.dev` / `sergeduval.fr`)

---

## 16. Nettoyage GitHub (à faire par Serge AVANT la mise en ligne du portfolio)

Le portfolio envoie les recruteurs sur GitHub : chaque dépôt lié doit tenir la route. Constat de la revue :

| Dépôt | Problème | Action |
|---|---|---|
| `Financial_Fraud_detection` | Le README contient des **marqueurs de conflit Git** (`<<<<<<< HEAD`, `=======`, `>>>>>>>`) visibles en première ligne | Résoudre le conflit |
| `Financial_Fraud_detection` | La section « Résultats » du README donne d'anciens chiffres (précision ~12 %, F1 ~0,18, « Random Forest + Logistic Regression ») qui contredisent le notebook final | Réécrire avec les chiffres du `model_infos.json` |
| `Financial_Fraud_detection` | `TEAM_CONTRIBUTION.md` entièrement en « À compléter », avec une année académique fausse (2023-2024) | Le remplir ou le supprimer |
| `Financial_Fraud_detection` | Notebook `..._ancien.ipynb` à côté du notebook final | Le supprimer ou le déplacer dans `archive/` |
| `e-commerce_sport` | Dossier **`frontend/node_modules_old` commité** (~146 Mo) | Le supprimer et ajouter `node_modules*` au `.gitignore` |
| `mon_language` | Exécutables `.exe` et dossiers `build/`, `dist/` commités (~95 Mo) ; README nommé `Readdme.md` ; GitHub détecte le dépôt comme « HTML » | Retirer build/dist, publier les `.exe` dans une **GitHub Release**, renommer `README.md`, ajouter des exemples `.sop` et des tests |
| `restaurant-management-system` | ~20 fichiers de dépannage à la racine (`PROBLEME_PHP.md`, `FIX_DNS_SUPABASE.ps1`…) | Les supprimer ou les regrouper dans `docs/`, garder un seul README |
| `Analyse_de_donne_complete` | Fichier `.env` commité (contient un chemin local Windows, pas de secret) ; faute dans le nom ; pas de description | Retirer `.env` du dépôt, renommer, ajouter description |
| `batiscore` | Nom incohérent (CasaScore / BatiScore) | Ajouter « CasaScore » dans la description du dépôt |
| `IA`, `ECEGRIA`, `sop1`, `VIDE`, `git_tuto1`, `Restaurant-management-system-sans-framework` | Vides ou très légers | **Passer en privé ou archiver** |
| Profil | Pas de bio, aucun dépôt épinglé, la plupart des dépôts sans description | Ajouter une bio, un README de profil, **épingler les 6 meilleurs dépôts** (ordre du §4.1), une description + des topics sur chacun |
