import { TOOLBOX_ITEMS } from './profile.shared';
import type { ProfileContent } from './profile.types';

export const PROFILE_EN: ProfileContent = {
  profile: {
    role: 'Senior Software Engineer',
    focus: 'Custom software for companies, from the first idea to launch',
    description:
      'Giancarlos Castillo is a senior software engineer with 10+ years of experience who designs and builds software for companies, from the first idea to launch, as fixed-price projects or as a tech lead by the month.',
    knowsAbout: [
      'Custom software development',
      'Product engineering',
      'Web applications',
      'Technical leadership',
      'System migrations',
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'AWS',
    ],
  },
  toolbox: {
    label: 'Toolbox',
    groups: [
      {
        name: 'AI-augmented development',
        items: [...TOOLBOX_ITEMS.ai, 'Spec-driven development', 'Harness development'],
      },
      { name: 'Frontend and full-stack', items: TOOLBOX_ITEMS.frontend },
      { name: 'Backend and data', items: TOOLBOX_ITEMS.backend },
      { name: 'Cloud and delivery', items: TOOLBOX_ITEMS.cloud },
    ],
  },
};
