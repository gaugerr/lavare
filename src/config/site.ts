import img_logo_redondo_0 from '../assets/logo-redondo.png';
import img_pexels_932577_1 from '../assets/pexels-932577.jpg';
import img_pexels_6461392_2 from '../assets/pexels-6461392.jpg';
import img_pexels_5969414_3 from '../assets/pexels-5969414.jpg';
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
export type SectionName = 'hero' | 'about' | 'services' | 'benefits' | 'gallery' | 'video' | 'testimonials' | 'universes' | 'frente1' | 'frente2' | 'audience' | 'founder' | 'team' | 'lead' | 'cta' | 'cta2' | 'faq' | 'contact';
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
    hero: 'fullbleed' | 'split' | 'editorial' | 'cinema'; // cinema: tela cheia (foto ou vídeo mudo), só selo, título e um botão
    services: 'bento' | 'cards' | 'editorial';
    benefits: 'sticky' | 'mosaic' | 'bold';
    testimonials: 'featured' | 'cards' | 'columns';
    gallery: 'mosaic' | 'strip';
    about: 'story' | 'banner' | 'editorial';
    header?: 'bar' | 'minimal'; // minimal = só logo, nome ao centro e botão de menu; transparente sobre o hero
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
  services: { title: string; description: string; price?: string; image?: MediaImage; kind?: string; icon?: string }[];
  /** Seção `universes`: duas ou mais frentes do negócio; cada item lista os `services` com o mesmo `kind`. */
  universes: { eyebrow: string; title: string; lede?: string; items: { kind: string; title: string; text: string; image?: MediaImage | null }[] };
  /** Seções `frente1`/`frente2`: uma frente do negócio cada (foto de um lado, lista de `services` com `kind` em `kind` do outro). */
  frentes: { id: string; nav: string; eyebrow?: string; title: string; text: string; kind: string[]; slot: string; image?: MediaImage | null; photo?: boolean; cta?: { label: string; message: string }; side?: 'left' | 'right'; tone?: 'base' | 'alt' | 'dark' }[];
  /** Seção `audience`: para quem o negócio atende. */
  audience: { title: string; text: string; items: { title: string; text: string; icon?: string }[] };
  /** Seção `founder`: foto redonda de quem está por trás e um parágrafo curto (só texto real). */
  founder: { title: string; role: string; name: string; text: string[]; image?: MediaImage | null };
  /** Seção `team`: pessoas reais (atendimento, donos). Sem `image`, mostra a moldura reservada se `photoSlots`. */
  team: { eyebrow: string; title: string; people: { role: string; name: string; text?: string; image?: MediaImage | null }[] };
  /** Seção `lead`: formulário que abre o WhatsApp com a escolha do visitante (nada é enviado ou guardado). */
  lead: { eyebrow: string; title: string; text: string; image?: MediaImage | null; slot?: string };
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
    "frente1",
    "audience",
    "frente2",
    "lead",
    "founder",
    "espaco",
    "location"
  ],
  "layout": {
    "hero": "editorial-split",
    "services": "editorial",
    "benefits": "bold",
    "testimonials": "cards",
    "gallery": "strip",
    "about": "story",
    "header": "minimal"
  },
  "mobileBar": true,
  "motion": {
    "progress": true
  },
  "indexable": false,
  "url": "https://gaugerr.github.io/lavare",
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
    "ogImage": "/og.jpg"
  },
  "hero": {
    "eyebrow": "Lavanderia e perfumaria · Erechim",
    "headline": "Há cuidados que se *sentem.*",
    "subheadline": "Da delicadeza de uma roupa bem cuidada ao perfume que transforma sua casa. Há quase duas décadas, a Lavare faz parte desses pequenos momentos.",
    "ctaLabel": "Chamar no WhatsApp",
    "image": {
      "src": "/img/hero.webp",
      "alt": "Toalhas brancas dobradas e empilhadas",
      "focal": "50% 62%",
      "width": 1400,
      "height": 2100
    },
    "secondaryLabel": "Ver serviços",
    "tone": "white"
  },
  "services": [
    {
      "title": "Roupas do dia a dia",
      "description": "Camisas, calças, camisetas e peças de uso diário.",
      "kind": "lavanderia",
      "icon": "shirt"
    },
    {
      "title": "Roupas sociais e ternos",
      "description": "Ternos e roupas de ocasião, com cuidado no acabamento.",
      "kind": "lavanderia",
      "icon": "suit"
    },
    {
      "title": "Peças delicadas",
      "description": "Tecidos sensíveis e peças que pedem atenção extra.",
      "kind": "lavanderia",
      "icon": "heart"
    },
    {
      "title": "Cobertores e edredons",
      "description": "Para a cama ficar macia e perfumada.",
      "kind": "lavanderia",
      "icon": "blanket"
    },
    {
      "title": "Tapetes",
      "description": "Lavagem de tapetes de diferentes tamanhos.",
      "kind": "lavanderia",
      "icon": "rug"
    },
    {
      "title": "Cortinas",
      "description": "Lavagem de cortinas de casas e estabelecimentos.",
      "kind": "lavanderia",
      "icon": "curtain"
    },
    {
      "title": "Toalhas e roupas de cama",
      "description": "Banho, mesa e cama.",
      "kind": "lavanderia",
      "icon": "towel"
    },
    {
      "title": "Remoção de manchas",
      "description": "Tratamento de manchas em certos casos, conforme o tecido e o tipo de mancha.",
      "kind": "lavanderia",
      "icon": "drop"
    },
    {
      "title": "Secagem",
      "description": "Secagem cuidadosa, no ponto certo para cada tecido.",
      "kind": "lavanderia",
      "icon": "dryer"
    },
    {
      "title": "Passadoria",
      "description": "Peças passadas e prontas para vestir.",
      "kind": "lavanderia",
      "icon": "iron"
    },
    {
      "title": "Aromatizadores de ambiente",
      "description": "Perfumaria para a casa.",
      "kind": "perfumaria",
      "icon": "home",
      "image": {
        "src": img_pexels_5969414_3,
        "alt": "Difusor de ambiente com varetas de madeira em frasco de vidro"
      }
    },
    {
      "title": "Home sprays",
      "description": "Fragrâncias para borrifar nos ambientes.",
      "kind": "perfumaria",
      "icon": "spray"
    },
    {
      "title": "Difusores de varetas",
      "description": "Aroma contínuo para a sala, o quarto e o escritório.",
      "kind": "perfumaria",
      "icon": "diffuser"
    }
  ],
  "universes": {
    "eyebrow": "",
    "title": "",
    "items": []
  },
  "frentes": [
    {
      "id": "servicos",
      "nav": "Serviços",
      "title": "Serviços",
      "text": "Lavamos roupas, cobertores, ternos, tapetes e muito mais. Valores sob consulta.",
      "kind": [
        "lavanderia"
      ],
      "slot": "lavanderia",
      "photo": false,
      "cta": {
        "label": "Consultar valores",
        "message": "Olá! Gostaria de consultar os valores dos serviços de lavanderia."
      },
      "side": "left",
      "tone": "base",
      "groups": [
        {
          "label": "Cuidados com roupas",
          "items": [
            "Roupas do dia a dia",
            "Roupas sociais e ternos",
            "Secagem",
            "Passadoria"
          ]
        },
        {
          "label": "Peças especiais",
          "items": [
            "Peças delicadas",
            "Remoção de manchas"
          ]
        },
        {
          "label": "Para a casa",
          "items": [
            "Cobertores e edredons",
            "Toalhas e roupas de cama",
            "Tapetes",
            "Cortinas"
          ]
        }
      ]
    },
    {
      "id": "perfumaria",
      "nav": "Perfumaria",
      "title": "Perfumaria *para a casa*",
      "text": "Fragrâncias para os ambientes da sua casa.",
      "kind": [
        "perfumaria"
      ],
      "slot": "perfumaria",
      "photo": true,
      "side": "right",
      "tone": "dark",
      "gallery": [
        {
          "file": "perfumaria/frasco-e-lavanda.jpg",
          "alt": "Frasco de vidro com rolha e flores secas de lavanda sobre superfície cinza",
          "focal": "50% 50%"
        },
        {
          "file": "perfumaria/lavanda-papel-kraft.jpg",
          "alt": "Ramo de lavanda sobre papel kraft",
          "focal": "50% 15%"
        },
        {
          "file": "perfumaria/lavanda-detalhe.jpg",
          "alt": "Flores de lavanda em detalhe sobre fundo claro",
          "focal": "15% 35%"
        },
        {
          "placeholder": "Aromatizadores de ambiente",
          "hint": "Aqui vai a foto dos aromatizadores"
        },
        {
          "placeholder": "Home sprays",
          "hint": "Aqui vai a foto dos home sprays"
        },
        {
          "placeholder": "Difusores de varetas",
          "hint": "Aqui vai a foto dos difusores de varetas"
        }
      ]
    }
  ],
  "audience": {
    "title": "Para quem",
    "text": "Atendemos pessoas e estabelecimentos em Erechim e região.",
    "items": [
      {
        "icon": "home",
        "title": "Pessoas e famílias",
        "text": "Roupas, cobertores, tapetes e peças delicadas de casa."
      },
      {
        "icon": "utensils",
        "title": "Restaurantes e bares",
        "text": "Toalhas de mesa, guardanapos e aventais."
      },
      {
        "icon": "bed",
        "title": "Hotéis e pousadas",
        "text": "Roupas de cama e toalhas de banho."
      },
      {
        "icon": "cross",
        "title": "Salões e clínicas",
        "text": "Toalhas e roupas de trabalho."
      },
      {
        "icon": "briefcase",
        "title": "Escritórios e comércios",
        "text": "Uniformes, cortinas e tapetes do estabelecimento."
      },
      {
        "icon": "cake",
        "title": "Festas e eventos",
        "text": "Toalhas e peças para celebrações."
      }
    ],
    "cta": {
      "label": "Conversar sobre o seu estabelecimento",
      "message": "Olá! Tenho um estabelecimento e gostaria de saber como a Lavare pode atender."
    }
  },
  "founder": {
    "title": "Quem somos",
    "role": "Desde 2006 · Erechim",
    "name": "",
    "text": [
      "A Lavare é uma lavanderia e perfumaria de Erechim. Desde 2006, cuida das roupas do dia a dia, das peças que pedem mais atenção e dos ambientes de casas e estabelecimentos da cidade e da região.",
      "Acreditamos que há cuidados que se sentem: na roupa que volta pronta, no tecido bem tratado, no perfume que acolhe quem chega em casa."
    ],
    "image": {
      "src": "/img/quem-somos.webp",
      "width": 900,
      "height": 601,
      "focal": "52% 55%",
      "alt": "Roupas dobradas e empilhadas sobre uma bancada de madeira, ao lado de um vaso com capim seco"
    },
    "tone": "white"
  },
  "team": {
    "eyebrow": "",
    "title": "",
    "people": []
  },
  "lead": {
    "eyebrow": "",
    "title": "Fale com a Lavare",
    "text": "Escolha o que procura e abrimos uma conversa no WhatsApp, com a mensagem pronta para você revisar e enviar.",
    "slot": "recepção",
    "image": {
      "src": "/img/atendimento.webp",
      "width": 1000,
      "height": 1382,
      "focal": "50% 55%",
      "alt": "Sala de espera clara e acolhedora, com sofá creme, mesa de madeira e plantas"
    }
  },
  "leadInterests": [
    "Roupas do dia a dia",
    "Roupas sociais e ternos",
    "Peças delicadas",
    "Cobertores e edredons",
    "Tapetes",
    "Cortinas",
    "Toalhas e roupas de cama",
    "Remoção de manchas",
    "Secagem",
    "Passadoria",
    "Aromatizadores de ambiente",
    "Home sprays",
    "Difusores de varetas"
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
    "src": "/img/logo.webp",
    "alt": "Lavanderia Lavare",
    "width": 168,
    "height": 168
  },
  "benefitsImage": null,
  "gallery": [],
  "about": {
    "eyebrow": "Desde 2006",
    "title": "O cuidado tem aroma",
    "text": [
      "A Lavare é lavanderia e perfumaria em Erechim, no Rio Grande do Sul, presente no mercado desde 2006."
    ],
    "image": {
      "src": img_pexels_6461392_2,
      "alt": "Roupas de linho dobradas sobre uma mesa, com espigas secas ao fundo"
    },
    "tone": "alt"
  },
  "cta": {
    "variant": "solid",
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
  "privacyUpdated": "2026-12-19",
  "privacyPolicy": [
    "Esta política explica, de forma simples, como o site da Lavanderia Lavare trata as informações de quem o visita e entra em contato por ele, conforme a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).",
    "## Quem é o responsável",
    "O responsável pelo tratamento é a Lavanderia Lavare, de Erechim/RS. O endereço, o telefone e o WhatsApp estão no rodapé deste site. Esta política vale para este site e para o contato feito por ele.",
    "## O que coletamos e quando",
    "Ao navegar: este site não usa cookies, não usa ferramentas de análise nem de publicidade e não guarda o que você digita. A empresa que hospeda o site (Cloudflare) pode registrar dados técnicos de acesso, como endereço IP, tipo de navegador e data e hora, para manter o site seguro e funcionando.",
    "Ao usar o formulário e os botões de WhatsApp: o formulário não envia nada para nós. Ele apenas abre o WhatsApp com uma mensagem pronta, com o nome e as opções que você escolheu, e quem decide enviar é você. Se você enviar, recebemos seu nome, o número do seu WhatsApp e o conteúdo da mensagem.",
    "Ao ligar: se você ligar para o telefone do site, recebemos o número da chamada.",
    "Mapa: o mapa do Google só é carregado se você clicar em “Carregar mapa”. Nesse caso, o Google passa a receber dados de acesso, como seu endereço IP e informações do navegador, e pode usar cookies, de acordo com a política de privacidade do próprio Google.",
    "Links externos: o site tem links para WhatsApp, Instagram e Google Maps. Ao abri-los, você passa a seguir as regras de privacidade desses serviços.",
    "## Para que usamos seus dados",
    "Usamos as informações para responder às suas mensagens e ligações, informar sobre serviços e valores, combinar o atendimento e cumprir obrigações legais. Não vendemos seus dados. A base legal é o atendimento do pedido que você faz (LGPD, art. 7º, V) e, quando for o caso, o cumprimento de obrigação legal (art. 7º, II).",
    "## Com quem compartilhamos",
    "Só compartilhamos informações quando isso é necessário para o atendimento ou exigido por lei: o WhatsApp (Meta), usado nas conversas; a Cloudflare, que hospeda o site; e o Google, se você carregar o mapa. Esses serviços têm políticas próprias.",
    "## Por quanto tempo guardamos",
    "Mantemos as conversas e os dados do atendimento pelo tempo necessário para atender o seu pedido e cumprir obrigações legais. Quando não forem mais necessários, podem ser apagados ou anonimizados. Você pode pedir a exclusão antes disso, nos casos em que a lei permitir.",
    "## Seus direitos",
    "Pela LGPD, você pode pedir a confirmação de que tratamos seus dados, o acesso a eles, a correção de dados incompletos ou errados, a anonimização, o bloqueio ou a eliminação de dados desnecessários, a portabilidade, informações sobre com quem compartilhamos e a revogação de um consentimento, quando for o caso. Para fazer um pedido, fale com a gente pelo WhatsApp ou pelo telefone do site. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).",
    "## Segurança",
    "Adotamos medidas razoáveis para proteger as informações, e o site usa conexão segura (HTTPS). Mesmo assim, nenhum sistema é totalmente imune a falhas. Por isso, evite enviar dados sensíveis, como documentos, informações de saúde ou senhas, pelo formulário ou pelo WhatsApp.",
    "## Alterações",
    "Podemos atualizar esta política. A data da última atualização aparece no topo desta página."
  ],
  "credit": {
    "enabled": true,
    "label": "Desenvolvido por",
    "name": "Gustavo Gauger",
    "whatsapp": "5551980614158",
    "message": "Olá! Vi seu crédito no site da {empresa} e gostaria de conversar sobre a criação de um site profissional."
  },
  "location": {
    "eyebrow": "Onde estamos",
    "title": "Estamos por perto.",
    "text": "Encontre a Lavare em Erechim. Será um prazer receber você.",
    "notice": "O mapa do Google será carregado somente quando você clicar.",
    "buttonLabel": "Carregar mapa",
    "linkLabel": "Abrir no Google Maps",
    "embed": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3534.265366061611!2d-52.26259219999999!3d-27.647260399999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94e313e454456011%3A0x31b73ec5ad21de87!2sLavanderia%20Lavare!5e0!3m2!1spt-BR!2sbr!4v1797698547194!5m2!1spt-BR!2sbr",
    "tone": "base"
  },
  "espaco": {
    "eyebrow": "Um pouco da Lavare",
    "title": "Um espaço pensado para acolher.",
    "images": [
      {
        "file": "espaco/fachada.jpg",
        "alt": "Fachada azul da Lavanderia Lavare, com a vitrine adesivada, a porta de vidro com o cartaz dos 20 anos e o número 96",
        "focal": "40% 50%",
        "caption": "Fachada"
      },
      {
        "file": "espaco/entrada-e-vitrine.jpg",
        "alt": "Entrada da Lavare vista da calçada, com a palmeira, a vitrine com o logo e a porta de vidro",
        "focal": "30% 50%",
        "caption": "Entrada"
      },
      {
        "file": "espaco/vitrine-detalhe.jpg",
        "alt": "Vitrine da Lavare com o logo, o telefone, o WhatsApp e o Instagram, e a porta com o cartaz “Conecte-se com a Lavare” dos 20 anos",
        "focal": "50% 50%",
        "caption": "Vitrine"
      },
      {
        "placeholder": "Recepção",
        "hint": "Aqui vai a foto da recepção"
      },
      {
        "placeholder": "Interior",
        "hint": "Aqui vai a foto do interior da Lavare"
      }
    ]
  }
};
