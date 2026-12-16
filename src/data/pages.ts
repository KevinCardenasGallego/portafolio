import type { IconName } from '../components/Icon';

export const PAGES = [
  { id: 'inicio', label: 'Inicio', icon: 'home' },
  { id: 'sobre-mi', label: 'Sobre Mí', icon: 'user' },
  { id: 'proyectos', label: 'Proyectos', icon: 'briefcase' },
  { id: 'habilidades', label: 'Habilidades', icon: 'code' },
  { id: 'experiencia', label: 'Experiencia', icon: 'timeline' },
  { id: 'contacto', label: 'Contacto', icon: 'mail' },
] as const satisfies readonly { id: string; label: string; icon: IconName }[];

export type PageId = (typeof PAGES)[number]['id'];

export const DEFAULT_PAGE: PageId = 'inicio';

export function isPageId(value: string): value is PageId {
  return PAGES.some((page) => page.id === value);
}

export const pageHref = (id: PageId) => `#${id}`;
