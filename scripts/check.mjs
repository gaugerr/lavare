// Trava pré-publicação. Erros (exit 1): "TODO:" pendente, fonte ausente, JSON-LD inválido,
// WhatsApp com número inválido, <img> sem alt, página indexável sem canonical, vídeo mal configurado
// (sem poster/controles, autoplay, fundo sem muted/loop/playsinline, arquivo ausente).
// Avisos (não bloqueiam): site ainda noindex, sem JSON-LD de negócio, sem og:image, title/description longos.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const errors = [];
const warns = [];

for (const f of walk('dist').filter((f) => /\.(html|xml|txt)$/.test(f))) {
  const s = readFileSync(f, 'utf8');
  if (s.includes('TODO:')) errors.push(`TODO: pendente em ${f}`);
  for (const m of s.matchAll(/url\((\/fonts\/[^)]+)\)/g)) if (!existsSync('dist' + m[1])) errors.push(`fonte ausente: ${m[1]}`);
  if (!f.endsWith('.html')) continue;

  // vídeos: arquivo existente, poster, acessibilidade e reprodução silenciosa
  for (const m of s.matchAll(/<video\b[^>]*>/g)) {
    const t = m[0]; const has = (a) => new RegExp(`\\b${a}\\b`).test(t);
    if (/\sautoplay\b/.test(t)) errors.push(`vídeo com autoplay em ${f} (o fundo é iniciado por script, com fallback)`);
    if (/preload="auto"/.test(t)) errors.push(`vídeo com preload="auto" em ${f} (atrasa a página)`);
    if (/data-bg-video/.test(t)) { for (const a of ['muted', 'loop', 'playsinline']) if (!has(a)) errors.push(`vídeo de fundo sem ${a} em ${f}`); if (!/aria-hidden="true"/.test(t)) errors.push(`vídeo de fundo sem aria-hidden em ${f}`); }
    else { if (!/\sposter=/.test(t)) errors.push(`vídeo sem poster em ${f}`); if (!has('controls')) errors.push(`vídeo sem controles em ${f}`); if (!/aria-label="[^"]+"/.test(t)) errors.push(`vídeo sem descrição acessível (aria-label) em ${f}`); }
  }
  for (const m of s.matchAll(/data-vbg(?![-\w])[\s\S]*?<\/video>/g)) if (!/<img\b/.test(m[0])) errors.push(`vídeo de fundo sem imagem de fallback em ${f}`);
  for (const m of s.matchAll(/(?:data-src|data-webm|data-msrc|data-mwebm|src|href|poster)="(\/videos\/[^"?#]+)"/g)) {
    const file = 'dist' + m[1]; if (!existsSync(file)) errors.push(`arquivo de vídeo ausente: ${m[1]} (referenciado em ${f})`); else if (statSync(file).size > 20 * 1024 * 1024) warns.push(`vídeo pesado (${(statSync(file).size / 1048576).toFixed(0)} MB): ${m[1]}`);
  }
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(s);
  const is404 = f.endsWith('404.html');
  for (const m of s.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(m[1]); } catch { errors.push(`JSON-LD inválido em ${f}`); }
  }
  for (const m of s.matchAll(/wa\.me\/(\d+)/g)) if (m[1].length < 10 || m[1].length > 15) errors.push(`WhatsApp com número inválido (${m[1]}) em ${f}`);
  for (const m of s.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) errors.push(`<img> sem alt em ${f}`);
  if (!noindex && !/<link rel="canonical"/.test(s)) errors.push(`página indexável sem canonical em ${f} (defina site.url)`);
  if (noindex && !is404) warns.push(`${f} está noindex (site.indexable = false): ok para preview, remova antes de publicar`);
  const title = s.match(/<title>(.*?)<\/title>/)?.[1] ?? '';
  const desc = s.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (title.length > 60) warns.push(`title com ${title.length} caracteres em ${f} (ideal ≤ 60)`);
  if (desc.length > 160) warns.push(`description com ${desc.length} caracteres em ${f} (ideal ≤ 160)`);
  if (f.endsWith('dist/index.html') || f === join('dist', 'index.html')) {
    if (!/"@type":"(?!FAQPage)[A-Za-z]+"/.test(s)) warns.push('sem JSON-LD de negócio (precisa de business.name e address.city)');
    if (!/property="og:image"/.test(s)) warns.push('sem og:image (seo.ogImage): o compartilhamento sai sem imagem');
  }
}

[...new Set(warns)].forEach((w) => console.warn('aviso:', w));
errors.forEach((e) => console.error('erro:', e));
process.exit(errors.length ? 1 : 0);
