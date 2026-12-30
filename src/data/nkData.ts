export type NavTab = 'inicio' | 'servicos' | 'galeria' | 'sobre' | 'contactos';

export type ServiceId = 'montagem' | 'reparacao' | 'manutencao' | 'instalacao';

export type RequestPurpose = 'visita' | 'orcamento' | 'contrato' | 'informacao';

export const COMPANY_INFO = {
  shortName: 'NK-COMÉRCIO',
  fullName: 'NK-COMÉRCIO E PRESTAÇÃO DE SERVIÇOS',
  slogan: 'SOLUÇÕES QUE GERAM CONFORTO',
  heroDescription:
    'Oferecemos serviços profissionais de montagem, reparação, manutenção e instalação, com qualidade, confiança e compromisso.',
  aboutTitle: 'QUEM SOMOS',
  aboutText:
    'A NK-COMÉRCIO E PRESTAÇÃO DE SERVIÇOS dedica-se à prestação de serviços de montagem, reparação, manutenção e instalação, procurando oferecer soluções de qualidade, confiança e compromisso aos seus clientes.',
  whatsappDisplay: '924 206 282',
  whatsappNumber: '244924206282',
  location: 'Calemba 2, Sapu, Estrada Partida, Luanda, Angola',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Calemba+2,+Sapu,+Estrada+Partida,+Luanda,+Angola&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Calemba+2,+Sapu,+Estrada+Partida,+Luanda,+Angola',
  hoursOpen: '08h00',
  hoursClose: '17h00',
  hoursSummary: '08h00 – 17h00',
  logoPath: '/assets/aistudio/IMG-20261228-WA0015_d06615f1.jpg',
  heroImagePath: '/assets/aistudio/IMG-20261228-WA0050_a1163702.jpg',
  heroImageAlt:
    'Técnico real da NK-COMÉRCIO a executar serviços técnicos de climatização em unidade exterior com ferramentas de medição',
  values: [
    {
      title: 'Qualidade',
      description:
        'Execução técnica cuidadosa em cada equipamento, respeitando padrões rigorosos de acabamento e desempenho.',
    },
    {
      title: 'Confiança',
      description:
        'Atendimento direto e transparente, construído para garantir tranquilidade em cada solicitação de serviço.',
    },
    {
      title: 'Compromisso',
      description:
        'Dedicação total ao bom funcionamento e conforto dos espaços dos nossos clientes.',
    },
  ],
} as const;

export const MAINTENANCE_CONTRACT_INFO = {
  title: 'Contratos de Manutenção',
  subtitle: 'Acompanhamento contínuo para residências, escritórios e espaços comerciais',
  description:
    'Garanta o bom funcionamento dos seus equipamentos através de planos de montagem, reparação, manutenção e instalação ajustados à necessidade do seu espaço.',
  benefits: [
    'Visitas técnicas periódicas para verificação preventiva',
    'Limpeza e higienização técnica de unidades interiores e exteriores',
    'Acompanhamento corretivo com prioridade no atendimento',
    'Controlo de eficiência operacional para prolongar a vida útil dos aparelhos',
  ],
  whatsappMessage:
    'Olá! Gostaria de solicitar uma proposta de contrato de manutenção da NK-COMÉRCIO E PRESTAÇÃO DE SERVIÇOS.',
} as const;

export const REQUEST_PURPOSES: { id: RequestPurpose; label: string }[] = [
  { id: 'visita', label: 'Visita técnica' },
  { id: 'orcamento', label: 'Orçamento' },
  { id: 'contrato', label: 'Contrato de manutenção' },
  { id: 'informacao', label: 'Informações' },
];

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${COMPANY_INFO.whatsappNumber}`;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export const GENERAL_WHATSAPP_MESSAGE =
  'Olá! Gostaria de solicitar um serviço da NK-COMÉRCIO E PRESTAÇÃO DE SERVIÇOS e obter mais informações.';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  shortLabel: string;
  specializationSummary: string;
  description: string;
  buttonLabel: string;
  whatsappMessage: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  accentColor: 'blue' | 'orange' | 'navy';
  highlights: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'montagem',
    index: '01',
    title: 'Montagem',
    shortLabel: 'Montagem',
    specializationSummary:
      'Montagem estrutural e preparação técnica de equipamentos.',
    description:
      'Serviços de montagem profissional para garantir fixação segura, alinhamento correto e funcionamento fiável dos seus equipamentos.',
    buttonLabel: 'SOLICITAR MONTAGEM PELO WHATSAPP',
    whatsappMessage:
      'Olá! Tenho interesse nos serviços de montagem da NK-COMÉRCIO. Gostaria de obter mais informações.',
    image: '/assets/aistudio/IMG-20261228-WA0049_aaf79954.jpg',
    imageAlt:
      'Técnico real da NK-COMÉRCIO a efetuar a montagem e fixação de unidade exterior em suportes metálicos',
    imagePosition: 'object-center',
    accentColor: 'blue',
    highlights: [
      'Montagem cuidada de unidades interiores e exteriores',
      'Fixação e nivelamento seguro em suportes adequados',
      'Organização e preparação técnica antes da ligação final',
      'Atendimento residencial, comercial e industrial',
    ],
  },
  {
    id: 'reparacao',
    index: '02',
    title: 'Reparação',
    shortLabel: 'Reparação',
    specializationSummary:
      'Diagnóstico de avarias e reparação técnica especializada.',
    description:
      'Realizamos diagnóstico e reparação técnica de avarias para restabelecer o desempenho e a segurança dos seus equipamentos.',
    buttonLabel: 'SOLICITAR REPARAÇÃO PELO WHATSAPP',
    whatsappMessage:
      'Olá! Tenho interesse nos serviços de reparação da NK-COMÉRCIO. Gostaria de obter mais informações.',
    image: '/assets/aistudio/IMG-20261228-WA0050_a1163702.jpg',
    imageAlt:
      'Técnico real da NK-COMÉRCIO a diagnosticar e reparar unidade exterior com ferramentas de medição',
    imagePosition: 'object-[center_20%]',
    accentColor: 'orange',
    highlights: [
      'Diagnóstico preciso de falhas mecânicas e elétricas',
      'Reparação com ferramentas e equipamentos adequados',
      'Verificação completa de funcionamento após intervenção',
      'Recuperação da eficiência operacional dos aparelhos',
    ],
  },
  {
    id: 'manutencao',
    index: '03',
    title: 'Manutenção',
    shortLabel: 'Manutenção',
    specializationSummary:
      'Preventiva, corretiva, limpeza técnica e revisão elétrica.',
    description:
      'Realizamos serviços de manutenção preventiva e corretiva para melhorar o desempenho e prolongar a vida útil dos equipamentos.',
    buttonLabel: 'SOLICITAR MANUTENÇÃO PELO WHATSAPP',
    whatsappMessage:
      'Olá! Tenho interesse nos serviços de manutenção da NK-COMÉRCIO. Gostaria de solicitar informações.',
    image: '/assets/aistudio/IMG-20261228-WA0040_9b9e0bef.jpg',
    imageAlt:
      'Técnico real da NK-COMÉRCIO a inspecionar ventilador, compressor e componentes internos de unidade exterior',
    imagePosition: 'object-[center_18%]',
    accentColor: 'navy',
    highlights: [
      'Manutenção preventiva programada para evitar paragens inesperadas',
      'Manutenção corretiva com intervenção técnica segura',
      'Limpeza técnica de condensadores e unidades interiores',
      'Otimização do funcionamento para prolongar a vida útil dos aparelhos',
    ],
  },
  {
    id: 'instalacao',
    index: '04',
    title: 'Instalação',
    shortLabel: 'Instalação',
    specializationSummary:
      'Instalação segura e acabamento profissional em qualquer espaço.',
    description:
      'Serviços de instalação profissional, com atenção à segurança, qualidade e eficiência.',
    buttonLabel: 'SOLICITAR INSTALAÇÃO PELO WHATSAPP',
    whatsappMessage:
      'Olá! Tenho interesse nos serviços de instalação da NK-COMÉRCIO. Gostaria de obter mais informações.',
    image: '/assets/aistudio/IMG-20261228-WA0042_b2c20630.jpg',
    imageAlt:
      'Técnico real da NK-COMÉRCIO a efetuar instalação e ajuste de unidade interior de ar condicionado',
    imagePosition: 'object-[center_20%]',
    accentColor: 'blue',
    highlights: [
      'Instalação técnica em espaços residenciais e comerciais',
      'Atenção rigorosa às normas de segurança na instalação',
      'Acabamento limpo e organização no local de trabalho',
      'Verificação final de eficiência operacional após instalação',
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: ServiceId;
  categoryLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-montagem-real',
    title: 'Montagem de unidade exterior split',
    category: 'montagem',
    categoryLabel: 'Montagem',
    description:
      'Fixação e alinhamento preciso de unidade nova sobre suportes metálicos com preparação técnica.',
    image: '/assets/aistudio/IMG-20261228-WA0049_aaf79954.jpg',
    imageAlt:
      'Técnico a ajustar parafusos de suporte numa unidade exterior',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-reparacao-real',
    title: 'Reparação e assistência em unidade exterior',
    category: 'reparacao',
    categoryLabel: 'Reparação',
    description:
      'Intervenção real da equipa técnica NK-COMÉRCIO com ferramentas de diagnóstico em edifício comercial.',
    image: '/assets/aistudio/IMG-20261228-WA0050_a1163702.jpg',
    imageAlt:
      'Técnico da NK-COMÉRCIO em escadote a trabalhar com manómetro em unidade exterior',
    imagePosition: 'object-[center_18%]',
  },
  {
    id: 'gal-limpeza-real',
    title: 'Higienização e limpeza de condensador',
    category: 'manutencao',
    categoryLabel: 'Manutenção',
    description:
      'Equipa da NK-COMÉRCIO a executar limpeza técnica de equipamento exterior com máquina de lavagem.',
    image: '/assets/aistudio/IMG-20261228-WA0053_03493e36.jpg',
    imageAlt:
      'Dois técnicos da NK-COMÉRCIO a realizar limpeza técnica de condensador exterior',
    imagePosition: 'object-[center_22%]',
  },
  {
    id: 'gal-revisao-real',
    title: 'Inspeção de compressor e ventilação',
    category: 'manutencao',
    categoryLabel: 'Manutenção',
    description:
      'Abertura e avaliação direta dos componentes mecânicos e elétricos de unidade de ar condicionado.',
    image: '/assets/aistudio/IMG-20261228-WA0040_9b9e0bef.jpg',
    imageAlt:
      'Técnico a inspecionar internamente o motor ventilador e o compressor de um ar condicionado exterior',
    imagePosition: 'object-[center_15%]',
  },
  {
    id: 'gal-instalacao-real',
    title: 'Instalação e ajuste de unidade interior',
    category: 'instalacao',
    categoryLabel: 'Instalação',
    description:
      'Técnico NK-COMÉRCIO a realizar instalação e verificação técnica numa unidade de parede.',
    image: '/assets/aistudio/IMG-20261228-WA0042_b2c20630.jpg',
    imageAlt:
      'Técnico com farda NK-COMÉRCIO a fazer intervenção numa unidade interior de ar condicionado',
    imagePosition: 'object-[center_20%]',
  },
];

export const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'sobre', label: 'Sobre nós' },
  { id: 'contactos', label: 'Contactos' },
];
