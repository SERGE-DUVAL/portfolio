import type { ReactNode } from 'react';
import { Container } from './Container';
import { Reveal } from './Reveal';

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
  alt?: boolean;
}

/** Section de l'accueil : titre h2 relié à la région par aria-labelledby. */
export function Section({ id, title, intro, children, alt = false }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`py-20 sm:py-24 ${alt ? 'border-y border-border/60 bg-surface' : ''}`}
    >
      <Container>
        <Reveal>
          <h2 id={headingId} className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {intro ? <p className="mt-3 max-w-2xl text-muted">{intro}</p> : null}
        </Reveal>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
