# TODO contenu — à fournir par Serge

Tout ce qui figure ici s'affiche aujourd'hui sur le site en `[À COMPLÉTER]` (ou est masqué).
`npm run build && npm run check:content` refuse la mise en ligne tant qu'il en reste.

## Bloquant pour la mise en ligne

| # | Quoi | Où le mettre |
|---|---|---|
| 1 | Les 2 CV en PDF (versions corrigées) | `public/documents/CV_Serge_Duval_Sop_Nghontamia_Stage.pdf` et `..._Alternance.pdf` |
| 2 | Photo professionnelle (fond neutre, HD, carrée) | `public/images/profile.webp`, puis `photo: '/images/profile.webp'` dans `src/content/site.ts` |
| 3 | Période exacte du stage de B3 (début, durée) | `availability.internship` dans `src/content/site.ts` |
| 4 | Adresse e-mail personnelle pro (l'adresse ECE expirera) ; confirmer l'URL LinkedIn | `email`, `links.linkedin` dans `site.ts` |
| 5 | Niveau de français à afficher (conseil : « courant » ou « langue maternelle ») | `languages` dans `site.ts` |
| 13 | Nom de domaine (ex. `sergeduval.dev`) | `url` dans `site.ts` (remplace `https://example.com`) |
| — | URL du dépôt GitHub public de ce portfolio | `links.sourceCode` dans `site.ts` |
| — | Images Open Graph 1200×630 + `apple-touch-icon.png` (180×180) | `public/images/og/home.png`, `public/images/og/{slug}.png`, `public/apple-touch-icon.png` |

## Compétences

6. Confirmer le niveau des compétences marquées `toConfirm: true` dans `src/content/skills.ts` (affichées « En apprentissage » d'ici là) : Java, C, C#, C++, régression et clustering, NestJS, MySQL, PostgreSQL, Oracle PL/SQL, Agile/Scrum, UML, Merise, analyse des besoins, design thinking.
7. Certifications réellement obtenues (s'il y en a) → `src/content/certifications.ts`.

## Projets

8. **Fraud Detection**
   - ⚠️ **Quels chiffres sont les bons ?** Le CV annonce « Extra Trees + GridSearchCV, F1 84,95 %, AP 81,66 % », introuvable dans le dépôt. Le site affiche pour l'instant les chiffres du dépôt (`models/fraud_detection_model_infos.json` : PR-AUC 81,5 %, Recall 79,7 %, Precision 53,2 %). Aligner le CV ensuite.
   - Individuel ou en groupe ? Rôle exact → `role` dans `src/content/projects.ts`.
   - Graphiques exportés du notebook (courbe PR) et tableau de comparaison des 12 modèles → `src/content/case-studies/financial-fraud-detection.*.mdx`.
   - Sections « Pistes d'amélioration » et « Ce que j'ai appris ».
   - Résultats au **seuil de blocage** (seuls ceux du seuil d'alerte sont connus).
8 bis. **CasaScore** — taille de l'équipe, rôle exact, captures, vérification manuelle de la démo. Le projet est en `published: false` : passer à `true` une fois ces points réglés.
8 ter. **CROUS Monitor** — vérifier que la démo fonctionne (sinon retirer `links.demo`), captures, sections « Limites », « Pistes d'amélioration », « Ce que j'ai appris ».
8 quater. **Restaurant Management** — contexte (académique ? groupe ?) et rôle.
9. **SOP** — exemple de code (10–15 lignes) + sa sortie → `codeSample` dans `projects.ts` ; fonctionnalités du langage ; tests existants.
10. **E-commerce Sport** — confirmer que le front React n'a pas été fait par Serge, captures.
11. **Parchemin Réussite** — besoin initial de l'association (`problem`), usage réel (nombre de parchemins / utilisateurs), captures.
—. **Analyse HELLO COMMERCE** — besoin de l'association (`problem`).
12. Captures d'écran de tous les projets → `public/images/projects/{slug}/cover.webp` puis `cover.src` dans `projects.ts`.

## Déjà reçu

Parcours et dates, rythme d'alternance, liens GitHub et démo, stacks, contextes des projets, anglais A2.

## Nettoyage GitHub (avant la mise en ligne)

Voir `CLAUDE.md` §16 : conflit Git dans le README de Fraud Detection, `node_modules_old` dans e-commerce_sport, `.exe`/`build`/`dist` dans mon_language, fichiers de dépannage dans restaurant-management-system, `.env` dans Analyse_de_donne_complete, dépôts vides à archiver, bio et dépôts épinglés.
