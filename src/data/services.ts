import burgerImage from '../assets/images/hamburguer_tio_lau_1798575480416.jpg';

export type ServiceKey = 'tioLau' | 'nkComercio';

export interface ServiceConfig {
  id: ServiceKey;
  index: string;
  category: string;
  name: string;
  description: string;
  websiteUrl: string;
  websiteLabel: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition: string;
  commentPlaceholder: string;
  fallbackTone: 'burger' | 'tech';
}

export interface ServiceReview {
  rating: number;
  comment: string;
}

export type ReviewsState = Record<ServiceKey, ServiceReview>;

export const RATING_LABELS: Record<number, string> = {
  1: 'Péssimo',
  2: 'Razoável',
  3: 'Bom',
  4: 'Muito bom',
  5: 'Excelente',
};

export const SERVICES_TO_REVIEW: ServiceConfig[] = [
  {
    id: 'tioLau',
    index: '01',
    category: 'Restauração',
    name: 'Hambúrguer do Tio Lau',
    description: 'Hambúrgueres artesanais, acompanhamentos crocantes e sabor caseiro.',
    websiteUrl: 'https://hamb-rguer-do-tio-lau.ai.studio/',
    websiteLabel: 'Visitar Website',
    imageSrc: burgerImage,
    imageAlt: 'Hambúrguer artesanal duplo com queijo derretido e batatas fritas do Hambúrguer do Tio Lau',
    imagePosition: 'object-center',
    commentPlaceholder: 'O que achou do atendimento, sabor ou apresentação?',
    fallbackTone: 'burger',
  },
  {
    id: 'nkComercio',
    index: '02',
    category: 'Serviços Técnicos',
    name: 'NK Comércio e Prestação de Serviços',
    description: 'Montagem, reparação, manutenção e instalação com rigor técnico.',
    websiteUrl: 'https://nk-com-rcio-e-presta-o-de-servi-os.ai.studio/',
    websiteLabel: 'Visitar Website',
    imageSrc: '/assets/aistudio/IMG-20261228-WA0042_b2c20630.jpg',
    imageAlt: 'Técnico da NK Comércio e Prestação de Serviços a realizar instalação de equipamento',
    imagePosition: 'object-[center_22%]',
    commentPlaceholder: 'Como avalia o profissionalismo, rapidez ou qualidade do serviço?',
    fallbackTone: 'tech',
  },
]slice(1);
export const INITIAL_REVIEWS: ReviewsState = {
  tioLau: { rating: 0, comment: '' },
  nkComercio: { rating: 0, comment: '' },
};

export function hasAnyReviewContent(reviews: ReviewsState): boolean {
  return SERVICES_TO_REVIEW.some((service) => {
    const entry = reviews[service.id];
    return entry.rating > 0 || entry.comment.trim().length > 0;
  });
}

export function countRatedServices(reviews: ReviewsState): number {
  return SERVICES_TO_REVIEW.filter((service) => {
    const entry = reviews[service.id];
    return entry.rating > 0 || entry.comment.trim().length > 0;
  }).length;
}

export function buildCombinedWhatsAppMessage(reviews: ReviewsState): string {
  const lines: string[] = ['Olá! Segue a minha avaliação dos serviços:', ''];

  SERVICES_TO_REVIEW.forEach((service) => {
    const { rating, comment } = reviews[service.id];
    const trimmedComment = comment.trim();
    const starsDisplay =
      rating > 0
        ? `${'★'.repeat(rating)}${'☆'.repeat(5 - rating)} (${rating}/5 - ${RATING_LABELS[rating]})`
        : 'Sem classificação';

    lines.push(`*${service.name}*`);
    lines.push(`Classificação: ${starsDisplay}`);
    lines.push(`Comentário: ${trimmedComment || 'Sem comentário'}`);
    lines.push('');
  });

  lines.push('Enviado através de Avalie os Nossos Serviços.');

  return lines.join('\n').trim();
}

export function buildWhatsAppShareUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
