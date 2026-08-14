export type FlavorId = "apple" | "lemon" | "passion" | "berry" | "cran";

export type EventType =
  | "casamento"
  | "aniversario"
  | "formatura"
  | "corporativo"
  | "cha-bebe"
  | "festa-infantil"
  | "outro";

export interface Flavor {
  id: FlavorId;
  name: string;
  tagline: string;
  color: string;
  straw: string;
  sodaImage: string;
  teaImage?: string;
}

export interface EventKit {
  id: string;
  title: string;
  subtitle: string;
  guests: string;
  priceFrom: string;
  highlights: string[];
  accent: "cyan" | "pink" | "lime" | "purple";
  eventTypes: EventType[];
}

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  eventType: EventType;
  eventDate: string;
  guests: number;
  city: string;
  products: string[];
  flavors: FlavorId[];
  ledCups: boolean;
  customLabel: boolean;
  message: string;
}

export const FLAVORS: Flavor[] = [
  {
    id: "apple",
    name: "Maçã Verde",
    tagline: "Doce, ácida e vibrante",
    color: "#39FF14",
    straw: "#00E5FF",
    sodaImage: "/images/drinks/soda-apple.png",
    teaImage: "/images/drinks/tea-apple.png",
  },
  {
    id: "lemon",
    name: "Limão",
    tagline: "Twist cítrico e limpo",
    color: "#FFD600",
    straw: "#FFD600",
    sodaImage: "/images/drinks/soda-lemon.png",
    teaImage: "/images/drinks/tea-lemon.png",
  },
  {
    id: "passion",
    name: "Maracujá",
    tagline: "Tropical e intenso",
    color: "#FF8A00",
    straw: "#FFD600",
    sodaImage: "/images/drinks/soda-passion.png",
    teaImage: "/images/drinks/tea-passion.png",
  },
  {
    id: "berry",
    name: "Morango",
    tagline: "Suave e vibrante",
    color: "#FF2095",
    straw: "#FF2095",
    sodaImage: "/images/drinks/soda-berry.png",
    teaImage: "/images/drinks/tea-berry.png",
  },
  {
    id: "cran",
    name: "Cranberry",
    tagline: "Azedinho e sofisticado",
    color: "#FF1A4D",
    straw: "#FF1A4D",
    sodaImage: "/images/drinks/soda-cran.png",
    teaImage: "/images/drinks/tea-cran.png",
  },
];

export const EVENT_TYPES: { value: EventType; label: string }[] = [
  { value: "casamento", label: "Casamento" },
  { value: "aniversario", label: "Aniversário" },
  { value: "formatura", label: "Formatura" },
  { value: "corporativo", label: "Evento corporativo" },
  { value: "cha-bebe", label: "Chá de bebê / revelação" },
  { value: "festa-infantil", label: "Festa infantil" },
  { value: "outro", label: "Outro" },
];

export const EVENT_KITS: EventKit[] = [
  {
    id: "casamento",
    title: "Kit Casamento Glow",
    subtitle: "Brinde memorável para os convidados",
    guests: "50–200 pessoas",
    priceFrom: "Sob consulta",
    highlights: [
      "Estação de sodas + bubble teas",
      "Copos LED com monograma",
      "Sabores combinando com o tema",
    ],
    accent: "pink",
    eventTypes: ["casamento"],
  },
  {
    id: "aniversario",
    title: "Kit Aniversário Pop",
    subtitle: "Festa colorida do começo ao fim",
    guests: "20–80 pessoas",
    priceFrom: "A partir de R$ 390",
    highlights: [
      "Mini bar S&B no local",
      "Opção copo LED piscante",
      "Cardápio com 3 sabores",
    ],
    accent: "cyan",
    eventTypes: ["aniversario", "festa-infantil"],
  },
  {
    id: "corporativo",
    title: "Kit Corporativo Fresh",
    subtitle: "Ativação de marca e happy hour",
    guests: "30–150 pessoas",
    priceFrom: "Sob consulta",
    highlights: [
      "Branding no ponto de serviço",
      "Volume sob demanda",
      "Timing alinhado à programação",
    ],
    accent: "purple",
    eventTypes: ["corporativo", "formatura"],
  },
  {
    id: "revelacao",
    title: "Kit Revelação / Chá",
    subtitle: "Surpresa com cor e bolhas",
    guests: "15–60 pessoas",
    priceFrom: "A partir de R$ 320",
    highlights: [
      "Cores rosa/azul ou arco-íris",
      "Etiquetas personalizadas",
      "Momento ‘pop’ na revelação",
    ],
    accent: "lime",
    eventTypes: ["cha-bebe"],
  },
];

export const FAQ_ITEMS = [
  {
    q: "Vocês atendem eventos fora do balcão?",
    a: "Sim! Montamos estação S&B ou entregamos kits prontos para casamentos, aniversários, formaturas e eventos corporativos. Peça orçamento pelo formulário.",
  },
  {
    q: "O que é o Copo LED?",
    a: "É a opção de copo que acende em cores vibrantes — perfeita para festas noturnas, fotos e aquele efeito ‘wow’ no brinde.",
  },
  {
    q: "Dá para personalizar com nome ou logo?",
    a: "Sim. Em kits de evento oferecemos etiquetas, wraps e, sob consulta, monograma no copo LED.",
  },
  {
    q: "Qual a antecedência ideal para reservar?",
    a: "Para eventos médios/grandes, recomendamos pelo menos 10–15 dias. Datas de fim de semana esgotam rápido — fale cedo!",
  },
  {
    q: "Bubble tea e soda italiana servem o mesmo público?",
    a: "Complementam! Sodas são leves e refrescantes; bubble teas trazem chá verde e bolhas. Nos eventos, misturamos os dois para agradar todo mundo.",
  },
];

export const QUIZ_STEPS = [
  {
    id: "vibe",
    question: "Qual a vibe do seu rolê?",
    options: [
      { label: "Pista e festa", scores: { berry: 2, cran: 2, passion: 1 } },
      { label: "Tarde de sol", scores: { lemon: 2, apple: 2, passion: 1 } },
      { label: "Brunch chic", scores: { cran: 2, lemon: 1, berry: 1 } },
      { label: "Festa kids", scores: { apple: 2, berry: 2, passion: 1 } },
    ],
  },
  {
    id: "taste",
    question: "Você prefere o sabor…",
    options: [
      { label: "Bem cítrico", scores: { lemon: 3, passion: 1 } },
      { label: "Doce na medida", scores: { berry: 3, apple: 1 } },
      { label: "Ácido e ousado", scores: { apple: 2, cran: 2 } },
      { label: "Tropical intenso", scores: { passion: 3, berry: 1 } },
    ],
  },
  {
    id: "extra",
    question: "E as bolhas?",
    options: [
      { label: "Quero bubble tea!", scores: { apple: 1, lemon: 1, passion: 1, berry: 1, cran: 1 } },
      { label: "Soda italiana limpa", scores: { lemon: 1, cran: 1 } },
      { label: "Os dois no evento", scores: { passion: 1, berry: 1, apple: 1 } },
    ],
  },
] as const;

export function estimateCups(guests: number): { sodas: number; teas: number; leds: number } {
  const safe = Math.max(0, Math.min(guests || 0, 500));
  return {
    sodas: Math.ceil(safe * 0.6),
    teas: Math.ceil(safe * 0.5),
    leds: Math.ceil(safe * 0.6),
  };
}
