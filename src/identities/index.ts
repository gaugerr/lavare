/**
 * Presets de identidade: só tokens. Forma, tipografia e movimento mudam por preset;
 * a estrutura dos componentes é a mesma. Ajustes finos por site vão em `site.theme`.
 * `fonts.files`: WOFF2 em public/fonts/ (copiar de templates/fonts/ só os usados pelo site). Vazio = pilha do sistema.
 */
export interface Colors {
  brand: string; brandInk: string; ink: string; muted: string;
  surface: string; alt: string; line: string; dark: string; darkInk: string;
}
export interface Fonts {
  display: string;
  body: string;
  /** Opcionais: caligrafia para uma palavra de destaque (`*assim*` em títulos) e sans pesada para selos. */
  script?: string;
  heavy?: string;
  /** `fallback`: face local com size-adjust (medido contra Arial/Times) para a troca de fonte não deslocar o layout. */
  files: { family: string; file: string; weight: string; preload?: boolean; fallback?: { local: string[]; sizeAdjust: string; weight?: string } }[];
}
export interface Identity {
  colors: Colors;
  fonts: Fonts;
  radius: string;
  shape: 'square' | 'soft' | 'arch'; // máscara das imagens
  motion: 'none' | 'subtle' | 'expressive';
  caps: boolean; // títulos em caixa-alta
  gradient?: [string, string]; // degradê da marca (selos e faixa de CTA), só onde o texto branco passa AA
  eyebrow?: 'line' | 'badge'; // rótulo acima do título: filete ou selo em degradê
}

const sans = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

export const identities = {
  neutral: {
    colors: { brand: '#9c3d22', brandInk: '#ffffff', ink: '#1c1a17', muted: '#5c564d', surface: '#f7f2ea', alt: '#ede5d8', line: '#d9cfbf', dark: '#1c1a17', darkInk: '#f7f2ea' },
    fonts: { display: "ui-serif, Georgia, Cambria, 'Times New Roman', serif", body: sans, files: [] },
    radius: '2px', shape: 'square', motion: 'subtle', caps: false,
  },
  'editorial-dark': {
    colors: { brand: '#c9955a', brandInk: '#0e0d0b', ink: '#f2ece1', muted: '#a69d8f', surface: '#0e0d0b', alt: '#181612', line: '#2d2924', dark: '#070706', darkInk: '#f2ece1' },
    fonts: {
      display: "'Barlow Condensed', 'Barlow Condensed Fallback', 'Arial Narrow', sans-serif",
      body: "'Inter', 'Inter Fallback', " + sans,
      files: [
        { family: 'Barlow Condensed', file: '/fonts/barlow-condensed-700.woff2', weight: '700', preload: true, fallback: { local: ['Arial Bold', 'Arial-BoldMT', 'Helvetica Bold', 'Helvetica-Bold'], sizeAdjust: '75.9%', weight: '700' } },
        { family: 'Inter', file: '/fonts/inter-var.woff2', weight: '400 700', preload: true, fallback: { local: ['Arial', 'Helvetica'], sizeAdjust: '105.6%' } },
      ],
    },
    radius: '0px', shape: 'square', motion: 'expressive', caps: true,
  },
  'clinic-soft': {
    colors: { brand: '#2f7a6a', brandInk: '#ffffff', ink: '#16302b', muted: '#4f635e', surface: '#fbfaf7', alt: '#eef3ef', line: '#d5e0da', dark: '#16302b', darkInk: '#f3f7f4' },
    fonts: {
      display: "'Fraunces', 'Fraunces Fallback', ui-serif, Georgia, serif",
      body: "'DM Sans', 'DM Sans Fallback', " + sans,
      files: [
        { family: 'Fraunces', file: '/fonts/fraunces-var.woff2', weight: '400 700', preload: true, fallback: { local: ['Times New Roman', 'TimesNewRomanPSMT'], sizeAdjust: '94.5%' } },
        { family: 'DM Sans', file: '/fonts/dm-sans-var.woff2', weight: '400 700', preload: true, fallback: { local: ['Arial', 'Helvetica'], sizeAdjust: '103.3%' } },
      ],
    },
    radius: '1.25rem', shape: 'arch', motion: 'subtle', caps: false,
  },
  lavare: {
    // Perfumaria fina: creme e lavanda de base, roxo de contraste, serifa clássica e molduras em arco.
    colors: { brand: '#49316f', brandInk: '#ffffff', ink: '#29252e', muted: '#3f3548', surface: '#f8f5ef', alt: '#b9a0d5', line: '#cdbde3', dark: '#3a2760', darkInk: '#f8f5ef' },
    fonts: {
      display: "'Cormorant Garamond', 'Cormorant Garamond Fallback', ui-serif, Georgia, serif",
      body: "'DM Sans', 'DM Sans Fallback', " + sans,
      script: "'Sacramento', 'Brush Script MT', cursive",
      heavy: "'Montserrat', 'Montserrat Fallback', Arial, sans-serif",
      files: [
        { family: 'Sacramento', file: '/fonts/sacramento.woff2', weight: '400', preload: true },
        { family: 'Montserrat', file: '/fonts/montserrat-var.woff2', weight: '600 800', fallback: { local: ['Arial', 'Helvetica'], sizeAdjust: '112%' } },
        { family: 'Cormorant Garamond', file: '/fonts/cormorant-garamond-var.woff2', weight: '300 700', preload: true, fallback: { local: ['Times New Roman', 'TimesNewRomanPSMT'], sizeAdjust: '88%' } },
        { family: 'DM Sans', file: '/fonts/dm-sans-var.woff2', weight: '400 700', preload: true, fallback: { local: ['Arial', 'Helvetica'], sizeAdjust: '103.3%' } },
      ],
    },
    radius: '1.5rem', shape: 'arch', motion: 'subtle', caps: false,
    gradient: ['#1f7f9b', '#5b3d9a'], eyebrow: 'badge',
  },
} satisfies Record<string, Identity>;

export type IdentityName = keyof typeof identities;
