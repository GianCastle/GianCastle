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
        name: 'shape',
        type: "'square' | 'pill'",
        description: 'Square by default. Pill for a softer, rounder action.',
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
    props: [
      { name: 'href', type: 'string', description: 'Makes the tag a link.' },
      {
        name: 'variant',
        type: "'soft' | 'solid'",
        description: 'Soft sits back in a list. Solid is for the one label that names a group.',
      },
    ],
  },
  [FOIL.card]: {
    title: 'Card',
    lede: 'A bordered surface that can carry its own name on the top edge.',
    source: 'react/Card.tsx',
    notes: [
      {
        heading: 'Why it exists',
        body: 'Related content needs a frame that says these things belong together. The legend sits on the border, the way a fieldset names a group of inputs, so the title costs no extra row.',
      },
      {
        heading: 'Where it is used',
        body: 'The toolbox under the two offers on giancastle.com is a Card with a legend and a description list inside.',
      },
      {
        heading: 'Leave it out when',
        body: 'There is only one block on the page. A frame around the only thing there is just a border.',
      },
    ],
    props: [
      {
        name: 'legend',
        type: 'ReactNode',
        description: 'The name of the group, mounted on the top border.',
      },
    ],
  },
  [FOIL.descriptionList]: {
    title: 'Description list',
    lede: 'Terms and their details in ruled rows, on a real dl.',
    source: 'react/DescriptionList.tsx',
    notes: [
      {
        heading: 'Why it exists',
        body: 'Label and value pairs show up in every product, from an order summary to a profile. A table is too heavy for them and loose paragraphs lose the pairing.',
      },
      {
        heading: 'It adapts by itself',
        body: 'The rows are two columns until the list itself gets narrow, then the term moves above the detail. It reads its own width with a container query, so it works the same in a sidebar and in a full page.',
      },
      {
        heading: 'Display type',
        body: 'Terms use the --foil-font-display token, which falls back to the body face. A brand points it at its own display font and the piece stays generic.',
      },
    ],
    props: [
      {
        name: 'items',
        type: 'ReadonlyArray<{ term: ReactNode; detail: ReactNode }>',
        required: true,
        description: 'One row each. The detail can be text or another piece.',
      },
    ],
  },
  [FOIL.inlineList]: {
    title: 'Inline list',
    lede: 'A list that reads as a line, with a mark between items.',
    source: 'react/InlineList.tsx',
    notes: [
      {
        heading: 'Why it exists',
        body: 'Ten short items as tags are ten boxes fighting for attention. Joined with commas they stop being a list for a screen reader. This keeps the ul and li and draws the separator in CSS.',
      },
      {
        heading: 'Use it for',
        body: 'Short, equal items where none is more important than the rest, such as tools, formats or locations.',
      },
    ],
    props: [
      {
        name: 'items',
        type: 'ReadonlyArray<ReactNode>',
        required: true,
        description: 'The entries, in order.',
      },
    ],
  },
  [FOIL.section]: {
    title: 'Section',
    lede: 'A band of the page that sets its own tone and breathing room.',
    source: 'react/Section.tsx',
    notes: [
      {
        heading: 'Why it exists',
        body: 'Every page here is a stack of bands that alternate plain and contrast. The band used to live in the brand kit. It moved to Foil because tone and rhythm are not brand, and now Band in the brand kit is a thin wrapper over this piece.',
      },
      {
        heading: 'Tone',
        body: 'The contrast tone stays dark in both themes, so a page keeps its rhythm when the theme flips. Everything inside reads the tone tokens and adapts without knowing where it sits.',
      },
      {
        heading: 'Landmarks',
        body: 'The as prop picks the element, so the same band can be the header, the main or the footer of a page.',
      },
    ],
    props: [
      { name: 'tone', type: "'plain' | 'contrast'", description: 'Plain by default.' },
      { name: 'size', type: "'regular' | 'compact'", description: 'How much air above and below.' },
      {
        name: 'as',
        type: "'section' | 'div' | 'header' | 'footer' | 'main' | 'article' | 'aside'",
        description: 'The element to render.',
      },
    ],
  },
  [FOIL.eyebrow]: {
    title: 'Eyebrow',
    lede: 'The small label that sits above a title and says what kind of thing follows.',
    source: 'react/Eyebrow.tsx',
    notes: [
      {
        heading: 'Why it exists',
        body: 'It is the Kicker of the brand kit without the brand. The three color chips are passed in through the marker slot, so Foil keeps the label and the brand keeps its mark.',
      },
      {
        heading: 'Headings',
        body: 'When the eyebrow is the only heading of a section, render it as the heading with the as prop. Small type can still be the h2.',
      },
    ],
    props: [
      { name: 'marker', type: 'ReactNode', description: 'Anything to show before the text.' },
      { name: 'as', type: "'p' | 'span' | 'h1' to 'h6'", description: 'The element to render.' },
    ],
  },
  [FOIL.themeToggle]: {
    title: 'Theme toggle',
    lede: 'One button that flips light and dark and remembers the choice.',
    source: 'core/theme.ts',
    notes: [
      {
        heading: 'Why it exists',
        body: 'Foil reads data-theme everywhere but had no way to set it. The logic now lives in a small controller with no framework in it. It writes the attribute, saves the choice and tells every listener.',
      },
      {
        heading: 'Two ways in',
        body: 'The button in the sidebar of this site is plain markup wired to the controller from a script. The one in the demo above is the React piece, hydrated on this page only. Both share one controller contract, so they stay in sync.',
      },
      {
        heading: 'No flash',
        body: 'themeInitScript returns a tiny inline script for the head that applies the stored theme before the first paint.',
      },
    ],
    props: [
      {
        name: 'labels',
        type: 'Record<Theme, string>',
        required: true,
        description: 'The text shown for each theme.',
      },
      {
        name: 'switchLabel',
        type: '(next: Theme) => string',
        description: 'The accessible name, built from the theme it will switch to.',
      },
      {
        name: 'options',
        type: 'ThemeOptions',
        description: 'Storage key, attribute, event name and fallback theme.',
      },
    ],
  },
};
