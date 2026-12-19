/** Campo obrigatório ausente vira marcador visível; `npm run check` falha se sobrar algum. */
export const todo = (v: string | undefined, label: string) => v?.trim() || `TODO: ${label}`;

export const digits = (s: string) => s.replace(/\D/g, '');

export const waLink = (number: string, message: string) =>
  number
    ? `https://wa.me/${digits(number)}?text=${encodeURIComponent(message)}`
    : '#TODO:whatsapp';

/** Divide `texto com *destaque*`: índices ímpares são o trecho em caligrafia. */
export const parts = (s: string) => s.split('*');

/** Telefone brasileiro em formato internacional: `tel:+555435224470` (para o link) e `+55 54 3522-4470` (para dados estruturados). */
export const telLink = (phone: string) => { const d = digits(phone); return `tel:+${d.startsWith('55') && d.length >= 12 ? d : '55' + d}`; };
export const phoneIntl = (phone: string) => {
  const d = digits(phone), n = d.startsWith('55') && d.length >= 12 ? d.slice(2) : d;
  return `+55 ${n.slice(0, 2)} ${n.slice(2, -4)}-${n.slice(-4)}`;
};
