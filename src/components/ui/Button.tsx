import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';

type Variant = 'primary' | 'secondary' | 'ghost';

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary: 'bg-accent-strong text-white hover:bg-accent-strong/90',
  secondary: 'border border-border bg-surface-2 text-text hover:border-accent',
  ghost: 'text-muted hover:text-text',
};

export function buttonClass(variant: Variant = 'primary', extra = ''): string {
  return `${base} ${variants[variant]} ${extra}`;
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={buttonClass(variant, className)} {...props} />;
}

/** Lien interne (React Router) stylé en bouton. */
export function ButtonLink({
  to,
  variant = 'primary',
  className = '',
  children,
}: {
  to: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link to={to} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}

/** Lien externe stylé en bouton, ouvert dans un nouvel onglet. */
export function ExternalButton({
  variant = 'secondary',
  className = '',
  children,
  srHint,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; srHint: string }) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass(variant, className)}
      {...props}
    >
      {children}
      <span className="sr-only"> {srHint}</span>
    </a>
  );
}
