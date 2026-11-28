import { LOCALE, type Locale } from '@giancastle/ui/locale';

type PostsCopy = {
  latest: string;
  taggedWith: string;
  backHome: string;
  translatedNote: string;
  readOriginal: string;
  translated: string;
  filedUnder: string;
  copyLink: string;
  linkCopied: string;
  backToTop: string;
  readPosts: string;
  readingTime: (minutes: number) => string;
};

export const POSTS_COPY: Record<Locale, PostsCopy> = {
  [LOCALE.es]: {
    latest: 'Últimas entradas',
    taggedWith: 'Entradas en',
    backHome: 'Todas las entradas',
    translatedNote: 'Traducido del inglés.',
    readOriginal: 'Leer el original',
    translated: 'Traducción',
    filedUnder: 'Archivado en',
    copyLink: 'Copiar enlace',
    linkCopied: 'Enlace copiado',
    backToTop: 'Volver arriba',
    readPosts: 'Leer',
    readingTime: minutes => `${minutes} min de lectura`,
  },
  [LOCALE.en]: {
    latest: 'Latest posts',
    taggedWith: 'Posts in',
    backHome: 'All posts',
    translatedNote: 'Translated from Spanish.',
    readOriginal: 'Read the original',
    translated: 'Translation',
    filedUnder: 'Filed under',
    copyLink: 'Copy link',
    linkCopied: 'Link copied',
    backToTop: 'Back to top',
    readPosts: 'Read',
    readingTime: minutes => `${minutes} min read`,
  },
};
