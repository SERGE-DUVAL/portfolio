import { animate } from 'motion/mini';
import { useEffect, useRef, type ReactNode } from 'react';
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  type LinksFunction,
} from 'react-router';
import type { Route } from './+types/root';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { SkipLink } from './components/layout/SkipLink';
import { NotFoundContent } from './components/pages/NotFoundContent';
import { localeFromPath } from './i18n';
import { prefersReducedMotion } from './lib/motion';
import stylesheet from './styles/app.css?url';

export const links: LinksFunction = () => [
  { rel: 'stylesheet', href: stylesheet },
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
];

export function Layout({ children }: { children: ReactNode }) {
  const locale = localeFromPath(useLocation().pathname);
  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b1120" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="contenu" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const scope = useRef<HTMLDivElement>(null);
  const previous = useRef(pathname);

  // Transition de page douce (fondu) — jamais au premier affichage, ni si prefers-reduced-motion.
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (scope.current && !prefersReducedMotion()) {
      animate(scope.current, { opacity: [0, 1] }, { duration: 0.25, ease: 'easeOut' });
    }
  }, [pathname]);

  return (
    <Shell>
      <div ref={scope}>
        <Outlet />
      </div>
    </Shell>
  );
}

export function HydrateFallback() {
  return <div className="min-h-screen bg-bg" />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <Shell>
        <NotFoundContent />
      </Shell>
    );
  }
  const message = error instanceof Error ? error.message : 'Erreur inattendue / Unexpected error';
  return (
    <Shell>
      <div className="mx-auto max-w-2xl px-5 py-24">
        <h1 className="text-3xl font-semibold">Erreur / Error</h1>
        <p className="mt-4 text-muted">{message}</p>
      </div>
    </Shell>
  );
}
