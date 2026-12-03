import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { site } from '~/content/site';
import { useI18n } from '~/i18n/useLocale';
import { homePath, sectionIds, sectionPath } from '~/lib/routes';
import { Container } from '../ui/Container';
import { CvMenu } from './CvMenu';
import { LanguageSwitch } from './LanguageSwitch';

export function Navbar() {
  const { locale, t } = useI18n();
  const location = useLocation();
  // Le menu mobile n'est ouvert que pour l'URL où il a été ouvert : toute navigation le referme.
  const locationKey = `${location.pathname}${location.search}${location.hash}`;
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === locationKey;
  const setOpen = (value: boolean | ((v: boolean) => boolean)) =>
    setOpenAt((current) => {
      const wasOpen = current === locationKey;
      const next = typeof value === 'function' ? value(wasOpen) : value;
      return next ? locationKey : null;
    });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenAt(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { id: sectionIds.about, label: t.nav.about },
    { id: sectionIds.projects, label: t.nav.projects },
    { id: sectionIds.skills, label: t.nav.skills },
    { id: sectionIds.timeline, label: t.nav.timeline },
    { id: sectionIds.contact, label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          to={homePath(locale)}
          className="font-mono text-sm font-semibold tracking-wide uppercase"
        >
          {site.shortName}
        </Link>

        <nav aria-label={t.a11y.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm">
            {links.map((l) => (
              <li key={l.id}>
                <Link
                  to={sectionPath(locale, l.id)}
                  className="text-muted transition-colors hover:text-text"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitch />
          <div className="hidden md:block">
            <CvMenu label={t.nav.cv} compact />
          </div>
          <button
            type="button"
            className="rounded-lg p-2 text-muted hover:text-text md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
            <span className="sr-only">{open ? t.a11y.closeMenu : t.a11y.openMenu}</span>
          </button>
        </div>
      </Container>

      <div id="menu-mobile" hidden={!open} className="border-t border-border/60 bg-bg md:hidden">
        <Container className="py-4">
          <nav aria-label={t.a11y.mainNav}>
            <ul className="space-y-1">
              {links.map((l) => (
                <li key={l.id}>
                  <Link
                    to={sectionPath(locale, l.id)}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-2 py-2.5 text-text hover:bg-surface-2"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-3 border-t border-border/60 pt-4">
            <CvMenu label={t.nav.cv} align="left" />
          </div>
        </Container>
      </div>
    </header>
  );
}
