import { CaseStudyLayout } from '~/components/project/CaseStudyLayout';
import { projectMeta } from '~/lib/projectMeta';
import type { Route } from './+types/project.fr';

export const meta = ({ params }: Route.MetaArgs) => projectMeta(params.slug, 'fr');

export default function ProjectFr({ params }: Route.ComponentProps) {
  return <CaseStudyLayout slug={params.slug} />;
}
