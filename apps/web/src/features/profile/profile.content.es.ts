import { TOOLBOX_ITEMS } from './profile.shared';
import type { ProfileContent } from './profile.types';

export const PROFILE_ES: ProfileContent = {
  profile: {
    role: 'Ingeniero de software senior',
    focus: 'Software a la medida para empresas, desde la primera idea hasta el lanzamiento',
    description:
      'Giancarlos Castillo es un ingeniero de software senior con más de 10 años de experiencia que diseña y construye software para empresas, desde la primera idea hasta el lanzamiento, en proyectos a precio fijo o como líder técnico por mes.',
    knowsAbout: [
      'Desarrollo de software a la medida',
      'Ingeniería de producto',
      'Aplicaciones web',
      'Liderazgo técnico',
      'Migración de sistemas',
      'React',
      'Next.js',
      'TypeScript',
      'Node.js',
      'AWS',
    ],
  },
  toolbox: {
    label: 'Herramientas',
    groups: [
      {
        name: 'Desarrollo aumentado con IA',
        items: [...TOOLBOX_ITEMS.ai, 'Desarrollo guiado por specs', 'Desarrollo de harnesses'],
      },
      { name: 'Frontend y full-stack', items: TOOLBOX_ITEMS.frontend },
      { name: 'Backend y datos', items: TOOLBOX_ITEMS.backend },
      { name: 'Cloud y entrega', items: TOOLBOX_ITEMS.cloud },
    ],
  },
};
