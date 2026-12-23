import type { DecalColor } from './decals';

export type Highlight = { text: string; color: DecalColor };
export type HighlightPart = { text: string; color?: DecalColor };

export const splitHighlights = (text: string, highlights: readonly Highlight[]): HighlightPart[] =>
  highlights.reduce<HighlightPart[]>(
    (acc, highlight) =>
      acc.flatMap(part => {
        if (part.color || !part.text.includes(highlight.text)) return [part];
        const [before, after] = part.text.split(highlight.text);
        return [{ text: before ?? '' }, highlight, { text: after ?? '' }];
      }),
    [{ text }],
  );
