import { LegalContent } from '~/components/pages/LegalContent';
import { en } from '~/i18n/en';
import { buildMeta } from '~/lib/seo';

export const meta = () =>
  buildMeta({
    title: en.meta.legalTitle,
    description: en.meta.legalDescription,
    locale: 'en',
    path: '/en/legal',
  });

export default function LegalEn() {
  return <LegalContent />;
}
