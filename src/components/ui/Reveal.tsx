import { useInView } from 'motion/react';
import { animate } from 'motion/mini';
import { useEffect, useRef, type ReactNode } from 'react';
import { prefersReducedMotion } from '~/lib/motion';

/**
 * Apparition en fondu + léger décalage vertical, une seule fois au scroll.
 * - Le HTML pré-rendu reste visible (rien n'est masqué sans JavaScript).
 * - Seuls les blocs encore sous la ligne de flottaison au chargement sont animés.
 * - Rien ne bouge si prefers-reduced-motion: reduce.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const armed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    armed.current = true;
  }, []);

  useEffect(() => {
    if (!inView || !armed.current || !ref.current) return;
    armed.current = false;
    animate(
      ref.current,
      { opacity: 1, transform: 'translateY(0)' },
      { duration: 0.45, ease: 'easeOut' },
    );
  }, [inView]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
