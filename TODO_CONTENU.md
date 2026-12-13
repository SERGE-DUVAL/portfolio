# TODO contenu — à fournir ou à décider par Serge

Ce qui manque s'affiche sur le site en `[À COMPLÉTER]` (ou est masqué).
`npm run build && npm run check:content` liste tout ce qui bloque encore.

## Reçu le 04/12/2026

- Stage de B3 : à partir d'avril 2027, 4 à 5 mois ✅
- E-mail (adresse ECE) et URL LinkedIn confirmés ✅
- Les 2 CV en PDF ✅ (`public/documents/`)
- Photo : extraite du CV ✅ (`public/images/profile.webp`)
- Rôles : « je faisais tout, sauf dans certains projets ; le CV dit ce que je faisais » ✅
- Français : « courant » (repris du CV) ✅

## Vérifié sur GitHub le 04/12/2026

- **Fraud Detection** : équipe de 3 (notebook) ; 15 algorithmes comparés (et pas 12) ; chiffres, tableaux et graphiques repris du notebook. Les chiffres du CV (« Extra Trees + GridSearchCV, F1 84,95 %, AP 81,66 % ») **n'existent nulle part dans le dépôt** : le site affiche ceux du dépôt.
- **E-commerce Sport** : équipe de 6 (README), projet Keyce.
- **CROUS Monitor** : 71 tests backend + 15 tests frontend. ⚠️ **La démo ne fonctionne plus** (« Connexion à l'API impossible » : le backend Oracle Cloud ne répond pas). Lien démo retiré du site.
- **Parchemin Réussite** : ⚠️ le site et le README disent « **Famille** Tepomo », le CV dit « **association** TEPOMO ». À clarifier : c'est l'argument « je livre pour de vrais clients ».
- **Analyse HELLO COMMERCE** : le README décrit l'analyse de commandes de restaurants (JSON), avec CRUD et exports CSV/Excel/JSON.
- **Démos** CasaScore et Parchemin : en ligne.

## Reçu le 13/12/2026

- 4 certifications (PDF dans `public/certifications/`) ✅ → section « Certifications » de l'accueil :
  Oracle « Agentic AI Certified Foundations Associate » (valide jusqu'au 07/12/2028), Liora « Data Analyst — Niveau 3 », OpenClassrooms « Créez votre Agent IA » et « Gérez du code avec Git et GitHub ».
- Compétences ajoutées d'après ces certifications : « Agents IA — fondamentaux de l'IA agentique » et « Analyse de données » (Pratiqué). Git / GitHub est désormais aussi « Certifié par OpenClassrooms ».
- Langages : Java, C, C# et C++ passent en « Pratiqué » ✅ (décision de Serge).
- Formulaire de contact vérifié en production : API, Resend et Turnstile configurés ✅ (reste l'envoi d'un vrai message, cf. tableau).

## Encore à fournir ou décider

| Quoi | Où |
|---|---|
| **SOP** : lancer `python runner.py test.sop` et copier la sortie des lignes affichées | `codeSample.output` dans `projects.ts` |
| **CROUS Monitor** : relancer le backend (ou garder sans démo) ; captures d'écran avec des logements ; « Pistes d'amélioration » et « Ce que j'ai appris » | `projects.ts`, `case-studies/crous-monitor.*.mdx` |
| Captures pour E-commerce, SOP, Analyse, Restaurant | `public/images/projects/{slug}/cover.webp` |
| Nom de domaine définitif (sinon l'URL Vercel) | `url` dans `site.ts` |
| URL du dépôt GitHub de ce portfolio | `links.sourceCode` dans `site.ts` |
| Variables Vercel du formulaire de contact | voir README, section Déploiement |
| Niveau des compétences `toConfirm: true` encore « En apprentissage » : régression/clustering, NestJS, MySQL, PostgreSQL, Oracle PL/SQL, méthodes (Agile, UML, Merise, analyse des besoins, design thinking) | `skills.ts` |
| **Formulaire** : envoyer un vrai message depuis le site en production et confirmer sa réception sur l'adresse ECE | — |
| **Certificat Oracle** : le nom imprimé est « Serge Duval duval sop sop nghontamia » (doublons). Corriger le nom dans le profil Oracle (CertView), retélécharger le PDF et remplacer le fichier | `public/certifications/oracle-agentic-ai-foundations-associate.pdf` |
| Certifications : liens de vérification publics (Oracle CertView, Liora — QR code sur les PDF) ; programme exact du Data Analyst niveau 3 et du cours Agent IA, pour préciser les compétences (SQL ? visualisation ? outils d'agents ?) | `verifyUrl`, `skills` dans `certifications.ts` |

## À corriger dans les CV (ils sont téléchargeables sur le site)

- Fraud Detection : remplacer « Extra Trees + GridSearchCV, F1 84,95 %, AP 81,66 % » par les chiffres du dépôt (Random Forest + SMOTE, recall 79,7 %, PR-AUC 0,815), et préciser « équipe de 3 ».
- **CV Stage** : le profil parle d'« alternance dès la rentrée 2027 » ; la disponibilité dit « à définir » alors que c'est avril 2027, 4 à 5 mois.
- Retirer « Assistant IA » (projet trop léger à côté des autres), et Angular / Spring Boot du CV Stage s'ils ne sont prouvés par aucun projet.
- « Français B2 » → « Français courant ».
- Les CV affichent ton numéro de téléphone : c'est voulu (le site, lui, ne l'affiche pas).

## Nettoyage GitHub (avant de diffuser le lien)

Voir `CLAUDE.md` §16 : conflit Git (`<<<<<<< HEAD`) en tête du README de Financial_Fraud_detection, `TEAM_CONTRIBUTION.md` vide, `node_modules_old` dans e-commerce_sport, `.exe`/`build`/`dist` dans mon_language, fichiers de dépannage dans restaurant-management-system, `.env` dans Analyse_de_donne_complete, dépôts vides à archiver, bio et dépôts épinglés.
