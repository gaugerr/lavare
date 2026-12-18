import img_logo_redondo_0 from '../assets/logo-redondo.png';
import img_pexels_17350298_1 from '../assets/pexels-17350298.jpg';
import img_pexels_932577_2 from '../assets/pexels-932577.jpg';
import img_pexels_4984537_3 from '../assets/pexels-4984537.jpg';
import img_pexels_6461392_4 from '../assets/pexels-6461392.jpg';
import img_pexels_7691101_5 from '../assets/pexels-7691101.jpg';
import img_pexels_5969414_6 from '../assets/pexels-5969414.jpg';
/**
 * Única fonte de dados do site. Preencher SOMENTE com informações reais do cliente.
 * - Obrigatórios vazios (nome, WhatsApp, headline/subheadline do hero, SEO title/description,
 *   alt de imagens, texto de privacidade, url se `indexable`) viram "TODO: ..." no HTML e o
 *   `npm run check` bloqueia a publicação.
 * - Opcionais vazios (listas, textos de seção, redes, e-mail...) simplesmente omitem o bloco,
 *   inclusive do menu e do sumário do rodapé.
 * Imagens: `import foto from '../assets/foto.jpg'` (otimizada pelo Astro) ou URL de public/.
 */
import type { Colors, Fonts, Identity, IdentityName } from '../identities';

export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
export type SectionName = 'hero' | 'about' | 'services' | 'benefits' | 'gallery' | 'video' | 'testimonials' | 'universes' | 'team' | 'lead' | 'cta' | 'cta2' | 'faq' | 'contact';
/** Faixa comercial entre seções. `title` vazio = faixa omitida. */
export interface CtaConfig { variant: 'solid' | 'photo' | 'split' | 'bar'; title: string; text?: string; label?: string; image?: MediaImage | null }
/** `alt` obrigatório (descreva a foto real). `focal`: ponto focal do recorte, ex. '50% 30%'. `width/height` só para URL de public/. */
export interface MediaImage { src: ImageMetadata | string; alt: string; width?: number; height?: number; focal?: string }

/**
 * Vídeo. Arquivos em public/videos/ (MP4/H.264 recomendado; WebM opcional). `poster` é obrigatório:
 * é a imagem de fallback (LCP, movimento reduzido, falha ou economia de dados). `width/height` definem a proporção.
 * `mobile`: arquivo/enquadramento alternativo para telas ≤ 767px. `label`: descrição acessível.
 */
export interface VideoSource {
  src: string; webm?: string; mobile?: { src: string; webm?: string };
  poster: MediaImage; width: number; height: number; label: string; captions?: string;
}

export interface SiteConfig {
  identity: IdentityName; // preset visual em src/identities
  theme?: Partial<Omit<Identity, 'colors' | 'fonts'>> & { colors?: Partial<Colors>; fonts?: Partial<Fonts> };
  sections: SectionName[]; // ordem e presença das seções
  /** Variantes de layout; novas variantes entram nas uniões abaixo. */
  layout: {
    hero: 'fullbleed' | 'split' | 'editorial';
    services: 'bento' | 'cards' | 'editorial';
    benefits: 'sticky' | 'mosaic' | 'bold';
    testimonials: 'featured' | 'cards' | 'columns';
    gallery: 'mosaic' | 'strip';
    about: 'story' | 'banner' | 'editorial';
    header?: 'bar' | 'pill'; // pill = cabeçalho flutuante em cápsula, sobre o hero
  };
  mobileBar: boolean; // barra fixa mobile: WhatsApp + ligar
  motion: { progress: boolean }; // barra de progresso de scroll
  indexable: boolean; // false = noindex (manter até o domínio definitivo)
  url: string; // https://dominio.com.br (sem barra final)
  lang: string;
  business: {
    name: string;
    legalName: string;
    schemaType: string; // subtipo schema.org: Restaurant, AutoRepair, BarberShop, Dentist...
    description: string; // JSON-LD; se vazio usa seo.description
    phone: string; // formato livre, exibido e usado em tel:
    whatsapp: string; // DDI+DDD+número, ex.: 5511999999999
    email: string;
    address: { street: string; district: string; city: string; state: string; zip: string };
    geo: { lat: number; lng: number } | null;
    mapsUrl: string;
    hours: { label: string; days: Day[]; opens: string; closes: string }[]; // opens/closes 'HH:MM'; label é o texto exibido
    social: { instagram: string; facebook: string };
    cnpj: string;
  };
  whatsappMessage: string; // mensagem pré-preenchida
  seo: { title: string; description: string; ogImage: string }; // title ≤ 60, description ≤ 160; ogImage 1200×630 em public/ (ex. '/og.jpg')
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    ctaLabel: string;
    image: MediaImage | null;
    images?: MediaImage[]; // extras para a colagem do hero 'editorial' (até 2)
    video?: VideoSource | null; // vídeo de fundo (só no hero 'fullbleed'): mudo, em loop, sob demanda

  };
  services: { title: string; description: string; price?: string; image?: MediaImage; kind?: string }[];
  /** Seção `universes`: duas ou mais frentes do negócio; cada item lista os `services` com o mesmo `kind`. */
  universes: { eyebrow: string; title: string; lede?: string; items: { kind: string; title: string; text: string; image?: MediaImage | null }[] };
  /** Seção `team`: pessoas reais (atendimento, donos). Sem `image`, mostra a moldura reservada se `photoSlots`. */
  team: { eyebrow: string; title: string; people: { role: string; name: string; text?: string; image?: MediaImage | null }[] };
  /** Seção `lead`: formulário que abre o WhatsApp com a escolha do visitante (nada é enviado ou guardado). */
  lead: { eyebrow: string; title: string; text: string };
  leadInterests: string[];
  /** true = onde falta foto real aparece uma moldura marcada "TODO: foto" (bloqueia o `check`, só para preview). */
  photoSlots: boolean;
  benefits: { title: string; text: string }[];
  testimonials: { quote: string; author: string; detail?: string; image?: MediaImage; rating?: number /* 1–5 */; source?: string }[]; // SÓ depoimentos/notas reais
  /** Seção de vídeo ("O espaço"): player com poster, controles nativos e sem autoplay. Omitida sem `source` e `title`. */
  video: { eyebrow: string; title: string; text: string; source: VideoSource | null; navLabel: string };
  logo: MediaImage | null; // logotipo do cliente (cabeçalho); null = nome em texto
  benefitsImage: MediaImage | null;
  gallery: MediaImage[]; // fotos reais do negócio; vazio omite a seção
  about: { eyebrow: string; title: string; text: string[]; tone?: 'base' | 'alt'; image: MediaImage | null; image2?: MediaImage | null; stats?: { value: string; label: string }[] }; // title vazio omite
  cta: CtaConfig;
  cta2: CtaConfig;
  faq: { question: string; answer: string }[];
  privacyUrl: string; // '' esconde o botão; padrão = página interna /privacidade
  privacyUpdated: string; // AAAA-MM-DD; '' esconde a data
  privacyPolicy: string[]; // parágrafos da página /privacidade (texto real do cliente/jurídico)
  /** Crédito do desenvolvedor no rodapé. `{empresa}` na mensagem vira business.name. enabled:false remove. */
  credit: { enabled: boolean; label: string; name: string; whatsapp: string; message: string };
}

export const site: SiteConfig = {
  "identity": "lavare",
  "sections": [
    "hero",
    "universes",
    "about",
    "team",
    "lead",
    "cta",
    "contact"
  ],
  "layout": {
    "hero": "editorial",
    "services": "editorial",
    "benefits": "bold",
    "testimonials": "cards",
    "gallery": "strip",
    "about": "story",
    "header": "pill"
  },
  "mobileBar": true,
  "motion": {
    "progress": true
  },
  "indexable": false,
  "url": "",
  "lang": "pt-BR",
  "business": {
    "name": "Lavanderia Lavare",
    "legalName": "",
    "schemaType": "DryCleaningOrLaundry",
    "description": "",
    "phone": "(54) 3522-4470",
    "whatsapp": "5554992453185",
    "email": "",
    "address": {
      "street": "R. João Dal Toé, 96",
      "district": "Bela Vista",
      "city": "Erechim",
      "state": "RS",
      "zip": "99704-082"
    },
    "geo": null,
    "mapsUrl": "https://maps.app.goo.gl/ZoWfc5qzoCWWW3Ta7",
    "hours": [
      {
        "label": "Seg–Sex",
        "days": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "08:00",
        "closes": "18:30"
      },
      {
        "label": "Sáb",
        "days": [
          "Saturday"
        ],
        "opens": "08:00",
        "closes": "12:00"
      }
    ],
    "social": {
      "instagram": "https://www.instagram.com/lavare.erechim/",
      "facebook": ""
    },
    "cnpj": ""
  },
  "whatsappMessage": "Olá! Vim pelo site da Lavare e gostaria de saber mais sobre os serviços.",
  "seo": {
    "title": "Lavanderia e perfumaria em Erechim | Lavare",
    "description": "Lavanderia e perfumaria para casa em Erechim/RS. Desde 2006 cuidando de roupas e ambientes. Fale com a Lavare pelo WhatsApp.",
    "ogImage": ""
  },
  "hero": {
    "eyebrow": "Lavanderia e perfumaria em Erechim",
    "headline": "Há cuidados que se *sentem.*",
    "subheadline": "Da delicadeza de uma roupa bem cuidada ao perfume que transforma sua casa. Há quase duas décadas, a Lavare faz parte desses pequenos momentos.",
    "ctaLabel": "Chamar no WhatsApp",
    "image": {
      "src": img_pexels_17350298_1,
      "alt": "Buquê de lavanda sobre papel kraft, ao lado de uma revista",
      "focal": "65% 40%"
    },
    "images": [
      {
        "src": img_pexels_932577_2,
        "alt": "Frasco de vidro com rolha e flores secas de lavanda sobre superfície cinza"
      },
      {
        "src": img_pexels_4984537_3,
        "alt": "Flores de lavanda em close, sobre superfície clara"
      }
    ]
  },
  "services": [
    {
      "title": "Lavagem de roupas do dia a dia",
      "description": "Cuidado com as peças do cotidiano.",
      "kind": "lavanderia",
      "image": {
        "src": img_pexels_7691101_5,
        "alt": "Toalhas brancas dobradas e empilhadas"
      }
    },
    {
      "title": "Peças delicadas",
      "description": "Atenção extra a tecidos sensíveis.",
      "kind": "lavanderia"
    },
    {
      "title": "Edredons e cobertores",
      "description": "Para a cama ficar macia e perfumada.",
      "kind": "lavanderia"
    },
    {
      "title": "Passadoria",
      "description": "Peças prontas para vestir.",
      "kind": "lavanderia"
    },
    {
      "title": "Aromatizadores de ambiente",
      "description": "Perfumaria para casa.",
      "kind": "perfumaria",
      "image": {
        "src": img_pexels_5969414_6,
        "alt": "Difusor de ambiente com varetas de madeira em frasco de vidro"
      }
    },
    {
      "title": "Home sprays e difusores",
      "description": "Fragrâncias para os ambientes.",
      "kind": "perfumaria"
    }
  ],
  "universes": {
    "eyebrow": "",
    "title": "Roupas bem cuidadas, *casas com aroma*",
    "items": [
      {
        "kind": "lavanderia",
        "title": "Lavanderia",
        "text": "Cuidado com roupas e tecidos."
      },
      {
        "kind": "perfumaria",
        "title": "Perfumaria",
        "text": "Fragrâncias para a casa."
      }
    ]
  },
  "team": {
    "eyebrow": "",
    "title": "Quem cuida da Lavare",
    "people": [
      {
        "role": "Atendimento",
        "name": "",
        "text": ""
      },
      {
        "role": "Donos da Lavare",
        "name": "",
        "text": ""
      }
    ]
  },
  "lead": {
    "eyebrow": "",
    "title": "Conte o que você precisa",
    "text": "Escolha o que procura e abrimos uma conversa no WhatsApp da Lavare, com a mensagem pronta para você revisar e enviar."
  },
  "leadInterests": [
    "Lavagem de roupas do dia a dia",
    "Peças delicadas",
    "Edredons e cobertores",
    "Passadoria",
    "Aromatizadores de ambiente",
    "Home sprays e difusores"
  ],
  "photoSlots": true,
  "benefits": [],
  "testimonials": [],
  "video": {
    "eyebrow": "",
    "title": "",
    "text": "",
    "source": null,
    "navLabel": ""
  },
  "logo": {
    "src": img_logo_redondo_0,
    "alt": "Lavanderia Lavare"
  },
  "benefitsImage": null,
  "gallery": [],
  "about": {
    "eyebrow": "Desde 2006",
    "title": "O cuidado tem aroma",
    "text": [
      "A Lavare é lavanderia e perfumaria em Erechim, no Rio Grande do Sul, presente no mercado desde 2006.",
      "TODO: história da Lavare contada pelos donos (origem, valores, rosto da marca)."
    ],
    "image": {
      "src": img_pexels_6461392_4,
      "alt": "Roupas de linho dobradas sobre uma mesa, com espigas secas ao fundo"
    },
    "tone": "alt"
  },
  "cta": {
    "variant": "bar",
    "title": "*Fale* com a Lavare",
    "text": "Chame no WhatsApp e conte o que você precisa.",
    "label": "Chamar no WhatsApp"
  },
  "cta2": {
    "variant": "photo",
    "title": ""
  },
  "faq": [],
  "privacyUrl": "/privacidade",
  "privacyUpdated": "",
  "privacyPolicy": [],
  "credit": {
    "enabled": true,
    "label": "Desenvolvido por",
    "name": "Gustavo Gauger",
    "whatsapp": "5551980614158",
    "message": "Olá! Vi seu crédito no site da {empresa} e gostaria de conversar sobre a criação de um site profissional."
  }
};
