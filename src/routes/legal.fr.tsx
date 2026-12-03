import { LegalContent } from '~/components/pages/LegalContent';
import { fr } from '~/i18n/fr';
import { buildMeta } from '~/lib/seo';

export const meta = () =>
  buildMeta({
    title: fr.meta.legalTitle,
    description: fr.meta.legalDescription,
    locale: 'fr',
    path: '/mentions-legales',
  });

export default function LegalFr() {
  return <LegalContent />;
}
