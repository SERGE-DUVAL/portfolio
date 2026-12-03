import { getSkill, type SkillId } from '~/content/skills';
import type { Locale } from '~/content/types';
import { tr } from '~/i18n';
import { Badge } from '../ui/Badge';

export function StackList({ stack, locale }: { stack: SkillId[]; locale: Locale }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {stack.map((id) => (
        <li key={id}>
          <Badge mono tone="outline">
            {tr(getSkill(id).name, locale)}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
