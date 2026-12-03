import { CaseStudyLayout } from '~/components/project/CaseStudyLayout';
import { projectMeta } from '~/lib/projectMeta';
import type { Route } from './+types/project.en';

export const meta = ({ params }: Route.MetaArgs) => projectMeta(params.slug, 'en');

export default function ProjectEn({ params }: Route.ComponentProps) {
  return <CaseStudyLayout slug={params.slug} />;
}
