import { FOIL, type FoilId } from './catalog.entries';
import type { EntryDoc } from './catalog.types';

export const FOIL_DOCS: Record<FoilId, EntryDoc> = {
  [FOIL.button]: {
    title: 'Button',
    lede: 'The one way to ask for an action, as a real button or a real link.',
    source: 'react/Button.tsx',
    notes: [
      {
        heading: 'Why it exists',
        body: 'The brand kit only had Pill, which is a link dressed for a poster. Software needs a control that submits, disables and reports that it is busy. Button comes from Foil, the product kit, installed here from npm like any other app would.',
      },
      {
        heading: 'Button or LinkButton',
        body: 'Button always renders a button and LinkButton always renders an anchor. They share the look, never the element, so navigation keeps middle click and copy link, and actions keep the keyboard behavior of a button.',
      },
      {
        heading: 'Busy',
        body: 'While busy the button is disabled and announces aria-busy. The label should change with it, Saving in place of Save, so the state is not carried by the cursor alone.',
      },
    ],
    props: [
      {
        name: 'variant',
        type: "'solid' | 'outline' | 'ghost'",
        description:
          'Solid for the main action of a view, outline for the rest, ghost inside toolbars.',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        description: 'Medium unless the context is dense or a hero.',
      },
      {
        name: 'busy',
        type: 'boolean',
        description: 'Button only. Disables it and sets aria-busy.',
      },
      {
        name: 'href',
        type: 'string',
        required: true,
        description: 'LinkButton only. Where it goes.',
      },
    ],
  },
  [FOIL.iconButton]: {
    title: 'Icon button',
    lede: 'A square button for a glyph, that cannot be built without a name.',
    source: 'react/IconButton.tsx',
    notes: [
      {
        heading: 'Why it exists',
        body: 'An icon alone says nothing to a screen reader. The label prop is required by the type, so the unnamed version does not compile.',
      },
      {
        heading: 'Use it for',
        body: 'Actions whose glyph is already a convention, such as close, back to top or open menu. Anything less obvious deserves a Button with words.',
      },
    ],
    props: [
      {
        name: 'label',
        type: 'string',
        required: true,
        description: 'The accessible name, set as aria-label.',
      },
      {
        name: 'variant',
        type: "'solid' | 'outline' | 'ghost'",
        description: 'Outline by default.',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        description: 'Scales the square with the type size.',
      },
    ],
  },
  [FOIL.textLink]: {
    title: 'Text link',
    lede: 'A link inside a sentence, underlined in the accent so it reads without color.',
    source: 'react/TextLink.tsx',
    notes: [
      {
        heading: 'Why it exists',
        body: 'Inline links were styled page by page. This one keeps the underline always on, because a link that only changes color disappears for part of the audience.',
      },
      {
        heading: 'External',
        body: 'The external prop opens a new tab with noopener and noreferrer and adds an arrow, so leaving the site is never a surprise.',
      },
    ],
    props: [
      { name: 'href', type: 'string', required: true, description: 'Where it goes.' },
      { name: 'external', type: 'boolean', description: 'New tab, safe rel and the arrow mark.' },
    ],
  },
  [FOIL.badge]: {
    title: 'Badge',
    lede: 'A state in one word, with a shape next to the color.',
    source: 'react/Badge.tsx',
    notes: [
      {
        heading: 'Why it exists',
        body: 'States borrow the three decals instead of adding colors. Teal is success, orange is warning and pink is danger. Each one also carries its own glyph, so the state survives in grayscale.',
      },
      {
        heading: 'Leave it out when',
        body: 'The thing is a category and not a state. That is a Tag.',
      },
    ],
    props: [
      {
        name: 'status',
        type: "'neutral' | 'success' | 'warning' | 'danger'",
        description: 'Picks the color and the glyph together. Neutral by default.',
      },
    ],
  },
  [FOIL.tag]: {
    title: 'Tag',
    lede: 'A quiet label for a category, that turns into a link when it has somewhere to go.',
    source: 'react/Tag.tsx',
    notes: [
      {
        heading: 'Why it exists',
        body: 'The brand kit has stickers and chips, which are loud on purpose. A list of ten skills or topics needs something that sits back and lets the content lead.',
      },
      {
        heading: 'Label or link',
        body: 'Without href it renders a span. With href it renders an anchor and gains hover and focus styles. The type makes it one or the other.',
      },
    ],
    props: [{ name: 'href', type: 'string', description: 'Makes the tag a link.' }],
  },
};
