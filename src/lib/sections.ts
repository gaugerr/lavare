import { u } from './base';
import { site, type SectionName } from '../config/site';

const nav: Partial<Record<SectionName, { label: string; id: string; count: number }>> = {
  about: { label: 'Sobre', id: 'sobre', count: site.about.title ? 1 : 0 },
  gallery: { label: 'Galeria', id: 'galeria', count: site.gallery.length },
  video: { label: site.video.navLabel || 'Vídeo', id: 'video', count: site.video.source && site.video.title ? 1 : 0 },
  services: { label: 'Serviços', id: 'servicos', count: site.services.length },
  frente1: { label: site.frentes[0]?.nav ?? '', id: site.frentes[0]?.id ?? '', count: site.frentes[0] ? 1 : 0 },
  frente2: { label: site.frentes[1]?.nav ?? '', id: site.frentes[1]?.id ?? '', count: site.frentes[1] ? 1 : 0 },
  founder: { label: 'Quem somos', id: 'quemsomos', count: site.founder.title ? 1 : 0 },
  universes: { label: 'Serviços', id: 'servicos', count: site.universes.items.length },
  team: { label: 'Pessoas', id: 'equipe', count: site.team.people.length },
  benefits: { label: 'Diferenciais', id: 'diferenciais', count: site.benefits.length },
  testimonials: { label: 'Depoimentos', id: 'depoimentos', count: site.testimonials.length },
  faq: { label: 'Dúvidas', id: 'duvidas', count: site.faq.length },
  audience: { label: 'Quem atendemos', id: 'atendemos', count: site.audience.items.length },
};

/** Links do menu, na ordem de `site.sections`, só de seções com conteúdo. */
export const navLinks = site.sections
  .map((n) => nav[n])
  .filter((m): m is NonNullable<typeof m> => !!m && m.count > 0)
  .map((m) => [m.label, u(`/#${m.id}`)] as [string, string]);

