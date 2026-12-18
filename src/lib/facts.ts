import { site } from '../config/site';

const b = site.business;
const place = [b.address.district, b.address.city].filter(Boolean).join(', ');
const h = b.hours[0];

/** Fatos reais para faixas de prova; só entra o que existe em site.ts. */
export const facts = [
  place && ['Onde', place],
  h && ['Horário', `${h.label}: ${h.opens}–${h.closes}`],
  b.phone && ['Telefone', b.phone],
].filter(Boolean) as [string, string][];
