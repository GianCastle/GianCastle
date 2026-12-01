import { LOCALE, type Locale } from '@giancastle/ui/locale';
import { AUTHOR, SITE, SITES, siteHref } from '@giancastle/ui/sites';
import { routesFor } from '@/routes';
import { SITE_COPY } from '@/site.labels';
import { CATEGORY_LABEL } from './posts.categories';
import { getPublishedPosts, type Post } from './posts.query';

const SUMMARY_LOCALE = LOCALE.en;

const LLMS_COPY = {
  intro: `Personal blog of ${AUTHOR.name} (${AUTHOR.handle}). Posts are published in Spanish and in English. Topics: verses, essays, opinion, body and mind, engineering, stories and coffee.`,
  posts: { [LOCALE.es]: 'Posts in Spanish', [LOCALE.en]: 'Posts in English' } satisfies Record<
    Locale,
    string
  >,
  feed: { [LOCALE.es]: 'RSS feed in Spanish', [LOCALE.en]: 'RSS feed in English' } satisfies Record<
    Locale,
    string
  >,
  feeds: 'Feeds',
  optional: 'Optional',
  web: 'giancastle.com',
  webNote: 'who the author is and the work he has shipped',
  ui: 'Design language',
  uiNote: 'the design language and UI kit behind these sites',
} as const;

const LISTED_LOCALES = [LOCALE.es, LOCALE.en] as const;

const absolute = (path: string) => new URL(path, SITES.blog).href;

const isoDay = (date: Date) => date.toISOString().slice(0, 10);

const section = (title: string, lines: string[]) => [`## ${title}`, '', ...lines, ''];

const postLine = (post: Post) =>
  `- [${post.data.title}](${absolute(post.href)}): ${CATEGORY_LABEL[post.locale][post.data.category]}, ${isoDay(post.data.date)}. ${post.excerpt}`;

export const buildLlmsTxt = async () => {
  const postSections = await Promise.all(
    LISTED_LOCALES.map(async locale =>
      section(LLMS_COPY.posts[locale], (await getPublishedPosts(locale)).map(postLine)),
    ),
  );

  return [
    `# ${SITE_COPY[SUMMARY_LOCALE].title}`,
    '',
    `> ${SITE_COPY[SUMMARY_LOCALE].description}`,
    '',
    LLMS_COPY.intro,
    '',
    ...postSections.flat(),
    ...section(
      LLMS_COPY.feeds,
      LISTED_LOCALES.map(
        locale => `- [${LLMS_COPY.feed[locale]}](${absolute(routesFor(locale).rss)})`,
      ),
    ),
    ...section(LLMS_COPY.optional, [
      `- [${LLMS_COPY.web}](${siteHref(SITE.web, SUMMARY_LOCALE)}): ${LLMS_COPY.webNote}`,
      `- [${LLMS_COPY.ui}](${siteHref(SITE.ui, SUMMARY_LOCALE)}): ${LLMS_COPY.uiNote}`,
    ]),
  ].join('\n');
};
