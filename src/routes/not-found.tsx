import { NotFoundContent } from '~/components/pages/NotFoundContent';

export const meta = () => [
  { title: 'Page introuvable · Page not found — Serge Duval Sop Nghontamia' },
  { name: 'robots', content: 'noindex' },
];

export default function NotFound() {
  return <NotFoundContent />;
}
