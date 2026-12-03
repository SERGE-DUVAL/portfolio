import { ChevronDown, Download, ExternalLink, FileText } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { site } from '~/content/site';
import { useI18n } from '~/i18n/useLocale';
import { buttonClass } from '../ui/Button';

interface CvMenuProps {
  label: string;
  variant?: 'primary' | 'secondary';
  align?: 'left' | 'right';
  compact?: boolean;
}

/** Bouton CV : petit menu (disclosure) avec CV Stage / CV Alternance, chacun « Voir » et « Télécharger ». */
export function CvMenu({
  label,
  variant = 'secondary',
  align = 'right',
  compact = false,
}: CvMenuProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onFocus = (e: FocusEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('focusin', onFocus);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('focusin', onFocus);
    };
  }, [open]);

  const items = [
    { key: 'internship', label: t.cv.internship, href: site.cv.internship },
    { key: 'apprenticeship', label: t.cv.apprenticeship, href: site.cv.apprenticeship },
  ];

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={buttonClass(variant, compact ? 'px-3 py-1.5' : '')}
      >
        <FileText aria-hidden="true" className="size-4" />
        {label}
        <ChevronDown
          aria-hidden="true"
          className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className={`absolute top-full z-50 mt-2 w-72 rounded-xl border border-border bg-surface p-2 shadow-xl shadow-black/40 ${
          align === 'right' ? 'right-0' : 'left-0'
        }`}
      >
        <ul className="space-y-1">
          {items.map((item) => (
            <li key={item.key} className="rounded-lg px-3 py-2">
              <p className="text-sm font-semibold text-text">
                {item.label}{' '}
                {t.cv.frenchOnly ? <span className="text-muted">{t.cv.frenchOnly}</span> : null}
              </p>
              <div className="mt-1.5 flex gap-4 text-sm">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent-text hover:underline"
                >
                  <ExternalLink aria-hidden="true" className="size-3.5" />
                  {t.cv.view}
                  <span className="sr-only">
                    {item.label} {t.a11y.externalLink}
                  </span>
                </a>
                <a
                  href={item.href}
                  download
                  className="inline-flex items-center gap-1 text-accent-text hover:underline"
                >
                  <Download aria-hidden="true" className="size-3.5" />
                  {t.cv.download}
                  <span className="sr-only">{item.label}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
