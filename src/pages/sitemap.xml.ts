import { site } from '../config/site';
import { todo } from '../lib/utils';

// shortcut: site de uma página só; listar novas rotas aqui se o template crescer.
const base = todo(site.url, 'url');
const urls = ['/', ...(site.privacyUrl === '/privacidade' ? ['/privacidade'] : [])];

export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${base}${u}</loc></url>`).join('')}</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
