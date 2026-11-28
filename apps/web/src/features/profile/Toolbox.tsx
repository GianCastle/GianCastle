import { Card, DescriptionList, InlineList } from '@gco.c/foil';
import type { ProfileContent } from './profile.types';

interface ToolboxProps {
  legend: string;
  groups: ProfileContent['toolbox']['groups'];
}

export function Toolbox({ legend, groups }: ToolboxProps) {
  const items = groups.map(group => ({
    term: group.name,
    detail: <InlineList items={group.items} />,
  }));

  return (
    <Card legend={legend}>
      <DescriptionList items={items} />
    </Card>
  );
}
