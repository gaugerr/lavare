/** Campo obrigatório ausente vira marcador visível; `npm run check` falha se sobrar algum. */
export const todo = (v: string | undefined, label: string) => v?.trim() || `TODO: ${label}`;

export const digits = (s: string) => s.replace(/\D/g, '');

export const waLink = (number: string, message: string) =>
  number
    ? `https://wa.me/${digits(number)}?text=${encodeURIComponent(message)}`
    : '#TODO:whatsapp';

/** Divide `texto com *destaque*`: índices ímpares são o trecho em caligrafia. */
export const parts = (s: string) => s.split('*');
