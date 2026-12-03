import { HomePage } from '~/components/pages/HomePage';
import { en } from '~/i18n/en';
import { buildMeta, personJsonLd } from '~/lib/seo';

export const meta = () => [
  ...buildMeta({
    title: en.meta.homeTitle,
    description: en.meta.homeDescription,
    locale: 'en',
    path: '/en',
    type: 'profile',
  }),
  personJsonLd('en'),
];

export default function HomeEn() {
  return <HomePage />;
}
