import { HomePage } from '~/components/pages/HomePage';
import { fr } from '~/i18n/fr';
import { buildMeta, personJsonLd } from '~/lib/seo';

export const meta = () => [
  ...buildMeta({
    title: fr.meta.homeTitle,
    description: fr.meta.homeDescription,
    locale: 'fr',
    path: '/',
    type: 'profile',
  }),
  personJsonLd('fr'),
];

export default function HomeFr() {
  return <HomePage />;
}
