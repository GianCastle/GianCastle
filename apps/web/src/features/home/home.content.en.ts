import { DECAL_COLOR } from '@giancastle/ui/decals';
import { LOCALE } from '@giancastle/ui/locale';
import { STAGE_OWNER } from '@giancastle/ui/stages';
import { AUTHOR, SITE, siteHref } from '@giancastle/ui/sites';
import { CV_PDF_PATH, CV_PUBLISHED, PAGE, SECTION_ID, pagePath, sectionHref } from '@/routes';
import { CONTACT_HREF } from './home.shared';
import type { HomeContent } from './home.types';

const locale = LOCALE.en;

export const HOME_EN: HomeContent = {
  hero: {
    heading: `${AUTHOR.name}, senior product engineer`,
    sticker: AUTHOR.name,
    role: 'Senior Product/Software Engineer',
    tagline: '10+ years taking products to production, now with AI agents.',
    cv: CV_PUBLISHED ? { label: 'CV', href: pagePath(PAGE.cv, locale) } : undefined,
    cta: { label: 'See the work', href: sectionHref(SECTION_ID.proof, locale) },
  },
  nav: {
    labels: {
      nav: 'Sections',
      position: (current, total) => `Section ${current} of ${total}`,
      contact: { label: 'Email me', href: CONTACT_HREF },
    },
    sectionLabels: {
      [SECTION_ID.proof]: 'Results',
      [SECTION_ID.value]: 'What I bring',
      [SECTION_ID.process]: 'How I work',
      [SECTION_ID.ways]: 'Working together',
    },
  },
  proof: {
    label: 'Work I’ve shipped, in numbers',
    labels: { turnOver: 'Turn over', turnBack: 'Back to the number' },
    items: [
      {
        sector: 'Healthtech',
        number: '8',
        caption: 'weeks, not 12 months',
        title: 'A year of roadmap in 8 weeks',
        body: 'I led the technical redesign of a back-office system planned for a year. We shipped it in about 8 weeks, with AI-assisted delivery and a custom UI library.',
        color: DECAL_COLOR.teal,
      },
      {
        sector: 'Healthtech',
        number: '72',
        caption: 'hours, 19 microservices',
        title: 'A migration in three days',
        body: 'I migrated 19 microservices and overhauled their endpoints in 72 hours, with autonomous agents working from specs I wrote and strict parity between old and new.',
        color: DECAL_COLOR.orange,
      },
      {
        sector: 'Healthtech',
        number: '1',
        caption: 'recording in, one clinical note out',
        title: 'An AI harness for clinical notes',
        body: 'I built the AI service harness that turns a recorded audio or video session into clinical notes, inside a HIPAA-compliant product for patients and clinicians.',
        color: DECAL_COLOR.pink,
      },
      {
        sector: 'Streaming',
        number: '3',
        caption: 'feeds that learn',
        title: 'A recommendation system',
        body: 'I designed a ranking engine that feeds three product surfaces and scores each video on affinity signals (who you follow) and watch signals (start, progress, completion, abandonment). An exploration layer on top, with a boost for underexposed content and bandit strategies such as Thompson sampling, balances relevance and discovery.',
        color: DECAL_COLOR.orange,
      },
      {
        sector: 'Streaming',
        number: '2',
        caption: 'products, one platform',
        title: 'Two systems that work as one',
        body: 'A streaming app for the living room and the publishing system behind it: the home screen and its editorial programming tools, playback with watch tracking, and a moderation pipeline from the viewer to a review queue with an audit trail.',
        color: DECAL_COLOR.pink,
      },
      {
        sector: 'Streaming',
        number: '24',
        caption: 'alerts, an AI on call',
        title: 'An observability system',
        body: 'Every error is classified, 24 alert rules route to the team chat, and an AI agent triages each one in its thread, reading the trace and naming the likely owner before a person opens it.',
        color: DECAL_COLOR.orange,
      },
      {
        sector: 'Streaming',
        number: '4',
        caption: 'ways in, one ingest',
        title: 'A media ingest system',
        body: 'Multipart uploads that retry, re-sign expired parts and resume after you leave the page, imports from cloud drives and pasted links, and background workflows that transcode and publish.',
        color: DECAL_COLOR.teal,
      },
      {
        sector: 'Streaming',
        number: '5',
        caption: 'risk categories, every upload audited',
        title: 'A rights clearance system',
        body: 'I integrated clearinghouses that scan each video once ingest finishes, looking for music and copyrighted material. Findings land on a timeline by category, a flagged verdict holds distribution, and every decision, automatic or human, goes to an audit trail.',
        color: DECAL_COLOR.teal,
      },
      {
        sector: 'Community',
        number: '200+',
        caption: 'developers, one meetup',
        title: 'A community, built from zero',
        body: 'Outside client work I cofounded a React community of more than 200 developers and led a local developer circle, organizing talks and mentoring engineers.',
        color: DECAL_COLOR.pink,
      },
    ],
  },
  value: {
    label: 'What I bring',
    statement: ['Agents bring the speed.', 'I answer for the result.'],
    items: [
      {
        verb: 'Build',
        rest: 'products',
        color: DECAL_COLOR.orange,
        body: 'I’ve spent ten years building products with React, TypeScript, Node and AWS, with .NET and PHP along the way and Python lately. I own a feature from the spec to production.',
      },
      {
        verb: 'Speed up',
        rest: 'delivery with AI',
        color: DECAL_COLOR.teal,
        body: 'I run coding agents on real work every day. Specs, parallel tasks and review gates keep the speed from lowering the bar.',
      },
      {
        verb: 'Leave',
        rest: 'a workflow behind',
        color: DECAL_COLOR.pink,
        body: 'I build the harness around Claude Code, Cursor, Codex, Devin, Amp, OpenCode, you name it: project rules, skills, MCP servers. Your engineers keep working this way after I leave.',
      },
    ],
  },
  process: {
    label: 'How I work',
    headline: { lead: 'People decide.', accent: 'Agents do the work.' },
    finish: 'We made it',
    items: [
      {
        title: 'Spec',
        body: 'We agree on what done means before anything runs.',
        tag: 'KM 0 · You and me',
        owner: STAGE_OWNER.shared,
      },
      {
        title: 'Harness',
        body: 'Our standards go in the repo once. Every agent starts from them.',
        tag: 'KM 20 · Me',
        owner: STAGE_OWNER.person,
      },
      {
        title: 'Build',
        body: 'They do the heavy lifting in parallel, in any environment.',
        tag: 'KM 40 · Agents',
        owner: STAGE_OWNER.agents,
      },
      {
        title: 'Verify',
        body: 'Agents run the checks. I confirm it works in the real environment.',
        tag: 'KM 60 · Agents and me',
        owner: STAGE_OWNER.mixed,
      },
      {
        title: 'Review',
        body: 'I read the decisions and how they fit your system. Not the boilerplate.',
        tag: 'KM 80 · Me',
        owner: STAGE_OWNER.person,
      },
    ],
  },
  ways: {
    label: 'Two ways to work together, one toolbox',
    toolboxLegend: 'Either way, this comes with me',
    items: [
      {
        tag: 'Open for freelance',
        featured: true,
        title: 'Book me',
        body: 'A project with a start and an end. I build the feature or set up the agent workflow in your codebase, then hand it over to your team.',
        cta: { label: 'Email me', href: CONTACT_HREF },
      },
      {
        tag: 'Full-time role',
        title: 'Hire me',
        body: 'A permanent seat on your team. I join as a senior or staff engineer and work alongside your team.',
        cta: CV_PUBLISHED
          ? { label: 'Download CV', href: CV_PDF_PATH[locale], download: true }
          : { label: 'Email me', href: CONTACT_HREF },
      },
    ],
  },
  closer: {
    title: 'Let’s ship',
    tagline: 'I’m open. Tell me what’s on your roadmap.',
    blog: { label: 'Blog', href: siteHref(SITE.blog, locale) },
    cv: CV_PUBLISHED
      ? { label: 'Download CV', href: CV_PDF_PATH[locale], download: true }
      : undefined,
    note: 'Santo Domingo, working remote. Most mornings I’m on the bike before the sun’s up.',
    colophon: 'Frame: Astro. Groupset: TypeScript. Paint: off a Scott Foil RC.',
  },
};
