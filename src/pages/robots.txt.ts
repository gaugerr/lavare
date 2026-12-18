import { site } from '../config/site';
import { todo } from '../lib/utils';

export const GET = () =>
  new Response(
    site.indexable
      ? `User-agent: *\nAllow: /\nSitemap: ${todo(site.url, 'url')}/sitemap.xml\n`
      : 'User-agent: *\nDisallow: /\n',
  );
