import { LOCALE } from '@giancastle/ui/locale';
import { REPOSITORY_URL, SITE, SITES, siteHref } from '@giancastle/ui/sites';
import { FOIL_LIBRARY } from '@/features/foil/foil.library';
import { SITE_COPY } from '@/site.labels';
import { ENTRY_KINDS } from './catalog.entries';
import { listEntriesByKind } from './catalog.query';
import type { Entry } from './catalog.types';

const LLMS_COPY = {
  install: 'Install with',
  repository: 'Foil on GitHub',
  package: 'Foil on npm',
  kitSource: 'Brand kit source',
  optional: 'Optional',
  web: 'giancastle.com',
  webNote: 'the site this design language was built for',
  blog: 'Blog',
  blogNote: 'posts about how the design language came together',
} as const;

const absolute = (path: string) => new URL(path, SITES.ui).href;

const section = (title: string, lines: string[]) => [`## ${title}`, '', ...lines, ''];

const entryLine = (entry: Entry) => `- [${entry.title}](${absolute(entry.href)}): ${entry.lede}`;

export const buildLlmsTxt = () =>
  [
    `# ${SITE_COPY.name}`,
    '',
    `> ${SITE_COPY.description}`,
    '',
    ...ENTRY_KINDS.flatMap(kind =>
      section(SITE_COPY.kinds[kind], listEntriesByKind(kind).map(entryLine)),
    ),
    ...section(SITE_COPY.library.legend, [
      `${SITE_COPY.library.body} ${LLMS_COPY.install} \`${FOIL_LIBRARY.install}\`.`,
      '',
      `- [${LLMS_COPY.repository}](${FOIL_LIBRARY.repositoryHref})`,
      `- [${LLMS_COPY.package}](${FOIL_LIBRARY.packageHref})`,
      `- [${LLMS_COPY.kitSource}](${REPOSITORY_URL}/tree/master/packages/ui)`,
    ]),
    ...section(LLMS_COPY.optional, [
      `- [${LLMS_COPY.web}](${siteHref(SITE.web, LOCALE.en)}): ${LLMS_COPY.webNote}`,
      `- [${LLMS_COPY.blog}](${siteHref(SITE.blog, LOCALE.en)}): ${LLMS_COPY.blogNote}`,
    ]),
  ].join('\n');
