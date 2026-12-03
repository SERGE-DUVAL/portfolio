import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  index('routes/home.fr.tsx'),
  route('en', 'routes/home.en.tsx'),
  route('projets/:slug', 'routes/project.fr.tsx'),
  route('en/projects/:slug', 'routes/project.en.tsx'),
  route('mentions-legales', 'routes/legal.fr.tsx'),
  route('en/legal', 'routes/legal.en.tsx'),
  route('sitemap.xml', 'routes/sitemap.ts'),
  route('robots.txt', 'routes/robots.ts'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
