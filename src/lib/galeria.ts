import type { ImageMetadata } from 'astro';

// Fotos das galerias: arquivos em src/assets/galeria/<grupo>/ (passam pelo pipeline de imagens do Astro: WebP, srcset, lazy).
// Cadastro em conteudo.json:
//   foto real:     { file: 'perfumaria/foto.jpg', alt, focal?, caption? }  (sem arquivo ou sem alt, não é renderizada)
//   quadro de demonstração: { placeholder: 'Fachada', hint?: 'Aqui vai a foto da fachada da Lavare' }
const files = import.meta.glob<ImageMetadata>('/src/assets/galeria/**/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' });

export interface GaleriaItem { file?: string; alt?: string; focal?: string; caption?: string; placeholder?: string; hint?: string }
export type GaleriaEntrada =
  | { tipo: 'foto'; src: ImageMetadata; alt: string; focal?: string; caption?: string }
  | { tipo: 'indicada'; titulo: string; dica?: string };

export const resolveGaleria = (items?: GaleriaItem[]): GaleriaEntrada[] =>
  (items ?? []).flatMap((it): GaleriaEntrada[] => {
    if (it?.file) {
      const src = files[`/src/assets/galeria/${it.file}`];
      const alt = it.alt?.trim();
      return src && alt ? [{ tipo: 'foto', src, alt, focal: it.focal, caption: it.caption?.trim() || undefined }] : [];
    }
    const titulo = it?.placeholder?.trim();
    return titulo ? [{ tipo: 'indicada', titulo, dica: it.hint?.trim() || undefined }] : [];
  });
