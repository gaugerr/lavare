// Caminho absoluto do site com o subcaminho do GitHub Pages (base do Astro). Local = '/'.
export const u = (p: string) => (p.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/$/, '') + p : p);
