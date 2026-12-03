import type { ReactNode } from 'react';

type Tone = 'neutral' | 'accent' | 'outline' | 'success';

const tones: Record<Tone, string> = {
  neutral: 'border-border bg-surface-2 text-text/90',
  accent: 'border-accent/50 bg-accent/10 text-accent-text',
  outline: 'border-border text-muted',
  success: 'border-success/40 bg-success/10 text-success',
};

export function Badge({
  children,
  tone = 'neutral',
  mono = false,
  className = '',
}: {
  children: ReactNode;
  tone?: Tone;
  mono?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs leading-5 ${
        mono ? 'font-mono' : 'font-medium'
      } ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
