import { DECAL_COLOR } from '@giancastle/ui/decals';
import { LOCALE } from '@giancastle/ui/locale';
import { STAGE_OWNER } from '@giancastle/ui/stages';
import { AUTHOR, SITE, siteHref } from '@giancastle/ui/sites';
import { CV_PDF_PATH, CV_PUBLISHED, SECTION_ID } from '@/routes';
import { CONTACT_HREF } from './home.shared';
import type { HomeContent } from './home.types';

const locale = LOCALE.es;

export const HOME_ES: HomeContent = {
  meta: {
    title: `${AUTHOR.name} · Software para empresas en crecimiento`,
    description:
      'Diseño y construyo software para empresas, desde la primera idea hasta el lanzamiento. Proyectos a precio fijo o liderazgo técnico por mes, desde Santo Domingo.',
  },
  hero: {
    heading: `${AUTHOR.name}, software para empresas en crecimiento`,
    role: 'Software hecho para tu negocio',
    tagline:
      'Convierto metas de negocio en productos que funcionan, desde la primera idea hasta el lanzamiento.',
    highlights: [
      { text: 'metas de negocio', color: DECAL_COLOR.orange },
      { text: 'productos que funcionan', color: DECAL_COLOR.teal },
    ],
    cta: { label: 'Agenda una llamada', href: CONTACT_HREF },
  },
  nav: {
    labels: {
      nav: 'Secciones',
      position: (current, total) => `Sección ${current} de ${total}`,
      contact: { label: 'Agenda una llamada', href: CONTACT_HREF },
    },
    sectionLabels: {
      [SECTION_ID.proof]: 'Trabajo',
      [SECTION_ID.value]: 'Servicios',
      [SECTION_ID.process]: 'Proceso',
      [SECTION_ID.ways]: 'Empezar',
    },
  },
  proof: {
    label: 'Entregado para clientes',
    labels: { turnOver: 'Voltear', turnBack: 'Volver al número' },
    items: [
      {
        sector: 'Salud',
        number: '1',
        caption: 'grabación entra, nota clínica sale',
        title: 'Notas de sesión sin teclear',
        body: 'Una empresa de salud quería que las notas clínicas salieran de la propia sesión. El servicio que construí convierte una sesión grabada en audio o video en una nota clínica, dentro de un producto para pacientes y clínicos que cumple con HIPAA.',
        color: DECAL_COLOR.teal,
      },
      {
        sector: 'Salud',
        number: '72',
        caption: 'horas para mover 19 servicios',
        title: 'Una migración en tres días',
        body: 'Una plataforma de salud tenía que mover 19 servicios a una base nueva sin dejar de operar. Se hizo en 72 horas, con lo viejo y lo nuevo comportándose exactamente igual.',
        color: DECAL_COLOR.orange,
      },
      {
        sector: 'Streaming',
        number: '2',
        caption: 'productos lanzados a la par',
        title: 'La app de TV y el sistema que la alimenta',
        body: 'Una empresa de streaming necesitaba una app para la sala y las herramientas para operarla. Se construyeron juntas: la pantalla de inicio y sus herramientas de programación, la reproducción con seguimiento de lo que se ve y la moderación con registro de auditoría.',
        color: DECAL_COLOR.pink,
      },
      {
        sector: 'Streaming',
        number: '5',
        caption: 'categorías de riesgo revisadas en cada video',
        title: 'Derechos revisados antes de distribuir',
        body: 'Una plataforma de video no podía arriesgarse a distribuir contenido sin tener los derechos. Hoy cada video se revisa en busca de música y material protegido, un resultado marcado detiene la distribución y cada decisión queda registrada.',
        color: DECAL_COLOR.teal,
      },
    ],
  },
  value: {
    label: 'Servicios',
    statement: ['De la primera idea', 'a un producto en uso.'],
    items: [
      {
        verb: 'Lanza',
        rest: 'tu idea',
        color: DECAL_COLOR.orange,
        body: 'La primera versión de un producto nuevo, planificada, construida y puesta frente a usuarios reales. Empieza pequeña a propósito y se apoya en una base que puede crecer con el negocio.',
      },
      {
        verb: 'Entrega',
        rest: 'lo que tienes pendiente',
        color: DECAL_COLOR.teal,
        body: 'Una pieza importante de trabajo llevada del plan al lanzamiento mientras el equipo mantiene su ritmo. Puede ser una funcionalidad nueva, la salida de un sistema viejo o la conexión entre dos herramientas.',
      },
      {
        verb: 'Dirige',
        rest: 'tu equipo técnico',
        color: DECAL_COLOR.pink,
        body: 'Supervisión senior por mes para empresas que ya trabajan con desarrolladores o con una agencia. El trabajo se revisa, el plan se mantiene realista y lo que sale es lo que se pidió.',
      },
    ],
  },
  process: {
    label: 'Proceso',
    headline: { lead: 'Cuatro pasos,', accent: 'de la idea al lanzamiento.' },
    finish: 'En vivo',
    items: [
      {
        title: 'Alcance',
        body: 'Acordamos qué significa terminado, el precio y la fecha antes de construir nada.',
        tag: 'KM 0 · Tú y yo',
        owner: STAGE_OWNER.shared,
      },
      {
        title: 'Construcción',
        body: 'El avance se ve cada semana en una versión que funciona y se puede probar.',
        tag: 'KM 25 · Yo',
        owner: STAGE_OWNER.person,
      },
      {
        title: 'Pruebas',
        body: 'Todo se prueba en el ambiente real antes de llegar a un solo usuario.',
        tag: 'KM 50 · Yo',
        owner: STAGE_OWNER.person,
      },
      {
        title: 'Lanzamiento',
        body: 'El producto terminado sale en vivo, funcionando y listo para sus usuarios.',
        tag: 'KM 75 · Tú y yo',
        owner: STAGE_OWNER.shared,
      },
    ],
  },
  ways: {
    label: 'Dos formas de empezar',
    items: [
      {
        tag: 'Alcance y precio fijos',
        featured: true,
        title: 'Un proyecto',
        body: 'Un producto o una funcionalidad con principio y fin claros. El alcance y el precio se acuerdan en una primera llamada, y el trabajo termina con el producto en vivo.',
        cta: { label: 'Agenda una llamada', href: CONTACT_HREF },
      },
      {
        tag: 'Por mes',
        title: 'Un senior de tu lado',
        body: 'Un día a la semana junto a tu equipo o tu proveedor, como líder técnico. Se factura por mes, sin contrato largo.',
        cta: { label: 'Agenda una llamada', href: CONTACT_HREF },
      },
    ],
  },
  closer: {
    title: 'A rodar',
    tagline: 'Cuéntame qué necesitas construir.',
    blog: { label: 'Blog', href: siteHref(SITE.blog, locale) },
    cv: CV_PUBLISHED
      ? { label: 'Descargar CV', href: CV_PDF_PATH[locale], download: true }
      : undefined,
    note: 'Desde Santo Domingo. Casi todas las mañanas ya voy rodando antes del amanecer.',
    colophon: 'Cuadro: Astro. Grupo: TypeScript. Pintura: de una Scott Foil RC.',
  },
};
