import { site, type SectionName } from '../config/site';

const nav: Partial<Record<SectionName, { label: string; id: string; count: number }>> = {
  about: { label: 'Sobre', id: 'sobre', count: site.about.title ? 1 : 0 },
  gallery: { label: 'Galeria', id: 'galeria', count: site.gallery.length },
  video: { label: site.video.navLabel || 'Vídeo', id: 'video', count: site.video.source && site.video.title ? 1 : 0 },
  services: { label: 'Serviços', id: 'servicos', count: site.services.length },
  universes: { label: 'Serviços', id: 'servicos', count: site.universes.items.length },
  team: { label: 'Pessoas', id: 'equipe', count: site.team.people.length },
  benefits: { label: 'Diferenciais', id: 'diferenciais', count: site.benefits.length },
  testimonials: { label: 'Depoimentos', id: 'depoimentos', count: site.testimonials.length },
  faq: { label: 'Dúvidas', id: 'duvidas', count: site.faq.length },
  contact: { label: 'Contato', id: 'contato', count: 1 },
};

/** Links do menu, na ordem de `site.sections`, só de seções com conteúdo. */
export const navLinks = site.sections
  .map((n) => nav[n])
  .filter((m): m is NonNullable<typeof m> => !!m && m.count > 0)
  .map((m) => [m.label, `/#${m.id}`] as [string, string]);
