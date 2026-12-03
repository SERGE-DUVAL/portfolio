# Portfolio — Serge Duval Sop Nghontamia

Étudiant en Bachelor 3 Intelligence Artificielle à ECE Paris. Ce dépôt contient le code de mon portfolio, bilingue (FR / EN).

## Stack

| Élément          | Choix                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| Framework        | React 19 + TypeScript strict                                                                                    |
| Routage et rendu | React Router 7 (mode framework), **toutes les pages pré-rendues en HTML statique** (`ssr: false` + `prerender`) |
| Build            | Vite                                                                                                            |
| Styles           | Tailwind CSS 4                                                                                                  |
| Animations       | Motion (version mini, WAAPI), désactivées si `prefers-reduced-motion`                                           |
| Contenu long     | MDX (études de cas)                                                                                             |
| Validation       | Zod (`zod/mini`), schéma partagé entre le formulaire et l'API                                                   |
| Contact          | Fonction serverless Vercel + Resend + Cloudflare Turnstile + honeypot                                           |
| Tests            | Vitest + Testing Library (unitaires), Playwright (e2e, desktop + mobile)                                        |
| Qualité          | ESLint, Prettier, `tsc --noEmit`, CI GitHub Actions                                                             |

## Choix techniques

- **HTML pré-rendu** : une SPA pure affiche une page vide aux robots et à l'aperçu LinkedIn. Chaque page (FR et EN) est générée en HTML au build, puis hydratée.
- **Contenu séparé du code** : tout le texte vit dans `src/content/*.ts` (typé) et `src/content/case-studies/*.mdx`. Ajouter un projet ne touche aucun composant.
- **Cohérence garantie par le typage** : la stack d'un projet référence des ids de `skills.ts` (une faute de frappe est une erreur TypeScript) ; une clé de traduction manquante en anglais aussi.
- **« Utilisé dans » calculé** : chaque compétence liste automatiquement les projets qui la prouvent.
- **Aucun secret côté client** : les clés Resend et Turnstile ne sont lues que dans `api/contact.ts`. La CI vérifie qu'aucune n'apparaît dans le bundle.
- **Budget performance** : < 150 Ko de JS gzip sur l'accueil (≈ 147 Ko, dont ≈ 109 Ko pour React + React Router).

## Lancer en local

```bash
npm install
npm run dev          # serveur de développement
npm run build        # build statique dans build/client
npm run preview      # sert build/client comme Vercel (http://localhost:4173)
```

| Commande                | Rôle                                                                            |
| ----------------------- | ------------------------------------------------------------------------------- |
| `npm run lint`          | ESLint + Prettier                                                               |
| `npm run typecheck`     | Types React Router + `tsc --noEmit`                                             |
| `npm run test`          | Tests unitaires                                                                 |
| `npm run test:e2e`      | Tests Playwright (après `npm run build`)                                        |
| `npm run check:content` | Checklist de mise en ligne : aucun `[À COMPLÉTER]`, URL définitive, CV présents |

## Mettre à jour le contenu

| Je veux…                                               | Fichier                                                     |
| ------------------------------------------------------ | ----------------------------------------------------------- |
| Modifier un projet, son ordre, ses liens, ses chiffres | `src/content/projects.ts`                                   |
| Écrire une étude de cas                                | `src/content/case-studies/{slug}.{fr,en}.mdx`               |
| Changer un niveau de compétence                        | `src/content/skills.ts`                                     |
| Mettre à jour la disponibilité, l'e-mail, les CV       | `src/content/site.ts`                                       |
| Ajouter une formation ou une certification             | `src/content/education.ts`, `src/content/certifications.ts` |

Les informations encore manquantes sont listées dans [`TODO_CONTENU.md`](TODO_CONTENU.md).

## Déploiement (Vercel)

1. Importer le dépôt dans Vercel (la configuration est dans `vercel.json`).
2. Variables d'environnement (cf. `.env.example`) : `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (expéditeur vérifié dans Resend), `VITE_TURNSTILE_SITE_KEY`.
3. Renseigner le domaine définitif dans `src/content/site.ts` (`url`).

## Structure

```
api/contact.ts            fonction serverless (formulaire)
src/content/              tout le contenu (typé) + études de cas MDX
src/components/           layout, sections, project, ui, pages
src/i18n/                 dictionnaires FR / EN
src/lib/                  routes, SEO, schéma et logique du contact
src/routes/               routes React Router (FR, EN, sitemap, robots, 404)
tests/unit, tests/e2e     Vitest, Playwright
```
