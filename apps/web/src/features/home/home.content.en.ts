import { DECAL_COLOR } from '@giancastle/ui/decals';
import { LOCALE } from '@giancastle/ui/locale';
import { STAGE_OWNER } from '@giancastle/ui/stages';
import { AUTHOR, SITE, siteHref } from '@giancastle/ui/sites';
import { CV_PDF_PATH, CV_PUBLISHED, SECTION_ID } from '@/routes';
import { CONTACT_HREF } from './home.shared';
import type { HomeContent } from './home.types';

const locale = LOCALE.en;

export const HOME_EN: HomeContent = {
  meta: {
    title: `${AUTHOR.name} · Software for growing companies`,
    description:
      'I design and build software for companies, from the first idea to launch. Fixed-price projects or a tech lead by the month, based in Santo Domingo.',
  },
  hero: {
    heading: `${AUTHOR.name}, software for growing companies`,
    role: 'Software built for your business',
    tagline: 'I turn business goals into working products, from the first idea to launch.',
    highlights: [
      { text: 'business goals', color: DECAL_COLOR.orange },
      { text: 'working products', color: DECAL_COLOR.teal },
    ],
    cta: { label: 'Book a call', href: CONTACT_HREF },
  },
  nav: {
    labels: {
      nav: 'Sections',
      position: (current, total) => `Section ${current} of ${total}`,
      contact: { label: 'Book a call', href: CONTACT_HREF },
    },
    sectionLabels: {
      [SECTION_ID.proof]: 'Work',
      [SECTION_ID.value]: 'Services',
      [SECTION_ID.process]: 'Process',
      [SECTION_ID.ways]: 'Start',
    },
  },
  proof: {
    label: 'Delivered for clients',
    labels: { turnOver: 'Turn over', turnBack: 'Back to the number' },
    items: [
      {
        sector: 'Healthcare',
        number: '1',
        caption: 'recording in, clinical note out',
        title: 'Session notes without the typing',
        body: 'A healthcare company wanted clinical notes written from the session itself. The service I built turns a recorded audio or video session into a clinical note, inside a HIPAA-compliant product for patients and clinicians.',
        color: DECAL_COLOR.teal,
      },
      {
        sector: 'Healthcare',
        number: '72',
        caption: 'hours to move 19 services',
        title: 'A migration in three days',
        body: 'A healthcare platform had to move 19 services to a new foundation while staying live. It was done in 72 hours, with the old and the new behaving exactly the same.',
        color: DECAL_COLOR.orange,
      },
      {
        sector: 'Streaming',
        number: '2',
        caption: 'products launched side by side',
        title: 'The TV app and the system behind it',
        body: 'A streaming company needed a living room app and the tools to run it. Both were built together: the home screen and its programming tools, playback with watch tracking, and moderation with an audit trail.',
        color: DECAL_COLOR.pink,
      },
      {
        sector: 'Streaming',
        number: '5',
        caption: 'risk categories checked on every upload',
        title: 'Rights checked before distribution',
        body: 'A video platform could not risk distributing content it had no rights to. Every upload is now scanned for music and copyrighted material, a flagged result holds distribution, and each decision is recorded.',
        color: DECAL_COLOR.teal,
      },
    ],
  },
  value: {
    label: 'Services',
    statement: ['From a first idea', 'to a product in use.'],
    items: [
      {
        verb: 'Launch',
        rest: 'your idea',
        color: DECAL_COLOR.orange,
        body: 'The first version of a new product, planned, built and put in front of real users. It starts small on purpose and sits on a foundation that can grow with the business.',
      },
      {
        verb: 'Deliver',
        rest: 'your roadmap',
        color: DECAL_COLOR.teal,
        body: 'One important piece of work carried from plan to launch while the team keeps its pace. It can be a new feature, a move off an old system or a connection between two tools.',
      },
      {
        verb: 'Lead',
        rest: 'your engineering',
        color: DECAL_COLOR.pink,
        body: 'Senior oversight by the month for companies that already work with developers or an agency. The work gets reviewed, the plan stays realistic and what ships matches what was asked for.',
      },
    ],
  },
  process: {
    label: 'Process',
    headline: { lead: 'Four steps,', accent: 'from idea to launch.' },
    finish: 'Live',
    items: [
      {
        title: 'Scope',
        body: 'We agree on what done means, the price and the date before anything is built.',
        tag: 'KM 0 · You and me',
        owner: STAGE_OWNER.shared,
      },
      {
        title: 'Build',
        body: 'Progress shows up every week as a working version that can be tried.',
        tag: 'KM 25 · Me',
        owner: STAGE_OWNER.person,
      },
      {
        title: 'Test',
        body: 'Everything is tried in the real environment before it reaches a single user.',
        tag: 'KM 50 · Me',
        owner: STAGE_OWNER.person,
      },
      {
        title: 'Launch',
        body: 'The finished product goes live, working and ready for its users.',
        tag: 'KM 75 · You and me',
        owner: STAGE_OWNER.shared,
      },
    ],
  },
  ways: {
    label: 'Two ways to start',
    items: [
      {
        tag: 'Fixed scope and price',
        featured: true,
        title: 'A project',
        body: 'A product or a feature with a clear start and end. Scope and price are agreed on a first call, and the work ends with the product live.',
        cta: { label: 'Book a call', href: CONTACT_HREF },
      },
      {
        tag: 'By the month',
        title: 'A senior on your side',
        body: 'A day a week alongside the team or the vendor, acting as tech lead. Billed monthly, with no long contract.',
        cta: { label: 'Book a call', href: CONTACT_HREF },
      },
    ],
  },
  closer: {
    title: 'Let’s ship',
    tagline: 'Tell me what you need built.',
    blog: { label: 'Blog', href: siteHref(SITE.blog, locale) },
    cv: CV_PUBLISHED
      ? { label: 'Download CV', href: CV_PDF_PATH[locale], download: true }
      : undefined,
    note: 'Based in Santo Domingo. Most mornings I’m on the bike before the sun’s up.',
    colophon: 'Frame: Astro. Groupset: TypeScript. Paint: off a Scott Foil RC.',
  },
};
