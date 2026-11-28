import { TONE, type Tone } from '@giancastle/ui/theme';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { COMPONENT, FOIL, FOUNDATION, type EntryId } from './catalog.entries';
import FoilBadgeDemo from './demos/FoilBadgeDemo.astro';
import FoilButtonDemo from './demos/FoilButtonDemo.astro';
import FoilCardDemo from './demos/FoilCardDemo.astro';
import FoilDescriptionListDemo from './demos/FoilDescriptionListDemo.astro';
import FoilEyebrowDemo from './demos/FoilEyebrowDemo.astro';
import FoilIconButtonDemo from './demos/FoilIconButtonDemo.astro';
import FoilInlineListDemo from './demos/FoilInlineListDemo.astro';
import FoilSectionDemo from './demos/FoilSectionDemo.astro';
import FoilTagDemo from './demos/FoilTagDemo.astro';
import FoilTextLinkDemo from './demos/FoilTextLinkDemo.astro';
import FoilThemeToggleDemo from './demos/FoilThemeToggleDemo.astro';
import CastleMarkDemo from './demos/CastleMarkDemo.astro';
import ColorDemo from './demos/ColorDemo.astro';
import DecalDemo from './demos/DecalDemo.astro';
import FooterNavDemo from './demos/FooterNavDemo.astro';
import MastheadDemo from './demos/MastheadDemo.astro';
import MotionDemo from './demos/MotionDemo.astro';
import PatternStripDemo from './demos/PatternStripDemo.astro';
import PosterDemo from './demos/PosterDemo.astro';
import RaceNumbersDemo from './demos/RaceNumbersDemo.astro';
import SectionPlateDemo from './demos/SectionPlateDemo.astro';
import ShapesDemo from './demos/ShapesDemo.astro';
import SlantBarsDemo from './demos/SlantBarsDemo.astro';
import StageProfileDemo from './demos/StageProfileDemo.astro';
import StickerDemo from './demos/StickerDemo.astro';
import TypeDemo from './demos/TypeDemo.astro';
import VerbListDemo from './demos/VerbListDemo.astro';

type EntryDemo = {
  Demo: AstroComponentFactory;
  tone: Tone;
  bleed?: boolean;
  showsSections?: boolean;
};

export const ENTRY_DEMOS: Record<EntryId, EntryDemo> = {
  [FOUNDATION.color]: { Demo: ColorDemo, tone: TONE.contrast },
  [FOUNDATION.type]: { Demo: TypeDemo, tone: TONE.plain },
  [FOUNDATION.shapes]: { Demo: ShapesDemo, tone: TONE.contrast },
  [FOUNDATION.motion]: { Demo: MotionDemo, tone: TONE.contrast },
  [COMPONENT.raceNumbers]: { Demo: RaceNumbersDemo, tone: TONE.contrast },
  [COMPONENT.sectionPlate]: {
    Demo: SectionPlateDemo,
    tone: TONE.contrast,
    showsSections: true,
  },
  [COMPONENT.slantBars]: { Demo: SlantBarsDemo, tone: TONE.contrast },
  [COMPONENT.poster]: { Demo: PosterDemo, tone: TONE.plain, bleed: true },
  [COMPONENT.masthead]: { Demo: MastheadDemo, tone: TONE.contrast, bleed: true },
  [COMPONENT.decal]: { Demo: DecalDemo, tone: TONE.plain },
  [COMPONENT.patternStrip]: { Demo: PatternStripDemo, tone: TONE.contrast, bleed: true },
  [COMPONENT.stageProfile]: { Demo: StageProfileDemo, tone: TONE.contrast },
  [COMPONENT.verbList]: { Demo: VerbListDemo, tone: TONE.plain },
  [COMPONENT.sticker]: { Demo: StickerDemo, tone: TONE.plain },
  [COMPONENT.castleMark]: { Demo: CastleMarkDemo, tone: TONE.contrast },
  [COMPONENT.footerNav]: { Demo: FooterNavDemo, tone: TONE.contrast },
  [FOIL.button]: { Demo: FoilButtonDemo, tone: TONE.plain },
  [FOIL.iconButton]: { Demo: FoilIconButtonDemo, tone: TONE.contrast },
  [FOIL.textLink]: { Demo: FoilTextLinkDemo, tone: TONE.plain },
  [FOIL.badge]: { Demo: FoilBadgeDemo, tone: TONE.contrast },
  [FOIL.tag]: { Demo: FoilTagDemo, tone: TONE.plain },
  [FOIL.card]: { Demo: FoilCardDemo, tone: TONE.plain },
  [FOIL.descriptionList]: { Demo: FoilDescriptionListDemo, tone: TONE.plain },
  [FOIL.inlineList]: { Demo: FoilInlineListDemo, tone: TONE.contrast },
  [FOIL.section]: { Demo: FoilSectionDemo, tone: TONE.plain, bleed: true },
  [FOIL.eyebrow]: { Demo: FoilEyebrowDemo, tone: TONE.contrast },
  [FOIL.themeToggle]: { Demo: FoilThemeToggleDemo, tone: TONE.plain },
};
