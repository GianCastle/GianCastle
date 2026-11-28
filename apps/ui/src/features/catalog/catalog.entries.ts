import { DECAL_COLOR, type DecalColor } from '@giancastle/ui/decals';

export const FOUNDATION = {
  color: 'color',
  type: 'type',
  shapes: 'shapes',
  motion: 'motion',
} as const;

export const COMPONENT = {
  raceNumbers: 'race-numbers',
  sectionPlate: 'section-plate',
  slantBars: 'slant-bars',
  poster: 'poster',
  masthead: 'masthead',
  decal: 'decal',
  patternStrip: 'pattern-strip',
  stageProfile: 'stage-profile',
  verbList: 'verb-list',
  sticker: 'sticker',
  castleMark: 'castle-mark',
  footerNav: 'footer-nav',
} as const;

export const FOIL = {
  button: 'button',
  iconButton: 'icon-button',
  textLink: 'text-link',
  badge: 'badge',
  tag: 'tag',
  card: 'card',
  descriptionList: 'description-list',
  inlineList: 'inline-list',
  section: 'section',
  eyebrow: 'eyebrow',
  themeToggle: 'theme-toggle',
} as const;

export type FoundationId = (typeof FOUNDATION)[keyof typeof FOUNDATION];
export type ComponentId = (typeof COMPONENT)[keyof typeof COMPONENT];
export type FoilId = (typeof FOIL)[keyof typeof FOIL];
export type EntryId = FoundationId | ComponentId | FoilId;

export const ENTRY_KIND = {
  foundation: 'foundation',
  component: 'component',
  foil: 'foil',
} as const;

export type EntryKind = (typeof ENTRY_KIND)[keyof typeof ENTRY_KIND];

export const ENTRY_KINDS = [ENTRY_KIND.foundation, ENTRY_KIND.component, ENTRY_KIND.foil] as const;

export const ENTRY_KIND_COLOR: Record<EntryKind, DecalColor> = {
  [ENTRY_KIND.foundation]: DECAL_COLOR.orange,
  [ENTRY_KIND.component]: DECAL_COLOR.teal,
  [ENTRY_KIND.foil]: DECAL_COLOR.pink,
};

export const ENTRY_IDS_BY_KIND: Record<EntryKind, readonly EntryId[]> = {
  [ENTRY_KIND.foundation]: Object.values(FOUNDATION),
  [ENTRY_KIND.component]: Object.values(COMPONENT),
  [ENTRY_KIND.foil]: Object.values(FOIL),
};

export const ENTRY_NUMBER_WIDTH = 2;
