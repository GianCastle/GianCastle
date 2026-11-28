import { REPOSITORY_URL } from '@giancastle/ui/sites';
import { ENTRY_KIND, type EntryId, type EntryKind } from '@/features/catalog/catalog.entries';

export const HOME_PATH = '/';

export const entryPath = (id: EntryId) => `/${id}/`;

export const ENTRY_ANCHOR = {
  demo: 'demo',
  notes: 'notes',
  props: 'props',
} as const;

export type EntryAnchor = (typeof ENTRY_ANCHOR)[keyof typeof ENTRY_ANCHOR];

const KIT_SOURCE = {
  root: `${REPOSITORY_URL}/blob/master/packages/ui/src`,
  prefix: 'packages/ui/src',
};
const FOIL_SOURCE = {
  root: 'https://github.com/GianCastle/foil/blob/main/src',
  prefix: 'foil/src',
};

const SOURCE_BY_KIND: Record<EntryKind, { root: string; prefix: string }> = {
  [ENTRY_KIND.foundation]: KIT_SOURCE,
  [ENTRY_KIND.component]: KIT_SOURCE,
  [ENTRY_KIND.foil]: FOIL_SOURCE,
};

export const sourceHref = (kind: EntryKind, file: string) => `${SOURCE_BY_KIND[kind].root}/${file}`;

export const sourcePath = (kind: EntryKind, file: string) =>
  `${SOURCE_BY_KIND[kind].prefix}/${file}`;
