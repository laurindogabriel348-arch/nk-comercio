import { useEffect, useState } from 'react';
import { ServiceReviewCard } from './components/ServiceReviewCard';
import { WhatsAppSubmitSection } from './components/WhatsAppSubmitSection';
import {
  countRatedServices,
  INITIAL_REVIEWS,
  SERVICES_TO_REVIEW,
  type ReviewsState,
  type ServiceKey,
} from './data/services';

const STORAGE_KEY = 'avalie-nossos-servicos-rascunho-v1';

function loadSavedReviews(): ReviewsState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_REVIEWS;
    const parsed = JSON.parse(raw) as Partial<ReviewsState>;

    const sanitizeEntry = (entry: unknown) => {
      if (!entry || typeof entry !== 'object') {
        return { rating: 0, comment: '' };
      }
      const record = entry as { rating?: unknown; comment?: unknown };
      const rating =
        typeof record.rating === 'number' && record.rating >= 0 && record.rating <= 5
          ? Math.round(record.rating)
          : 0;
      const comment = typeof record.comment === 'string' ? record.comment : '';
      return { rating, comment };
    };

    return {
      tioLau: sanitizeEntry(parsed.tioLau),
      nkComercio: sanitizeEntry(parsed.nkComercio),
    };
  } catch {
    return INITIAL_REVIEWS;
  }
}

export default function App() {
  const [reviews, setReviews] = useState<ReviewsState>(() => loadSavedReviews());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota or privacy-mode errors.
    }
  }, [reviews]);

  const handleRatingChange = (serviceId: ServiceKey, rating: number) => {
    setReviews((prev) => ({
      ...prev,
      [serviceId]: { ...prev[serviceId], rating },
    }));
  };

  const handleCommentChange = (serviceId: ServiceKey, comment: string) => {
    setReviews((prev) => ({
      ...prev,
      [serviceId]: { ...prev[serviceId], comment },
    }));
  };

  const handleResetAll = () => {
    setReviews(INITIAL_REVIEWS);
  };

  const completedCount = countRatedServices(reviews);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#topo"
            className="whitespace-nowrap shrink-0 font-display text-base font-semibold tracking-tight text-ink"
          >
            Avalie os Nossos Serviços
          </a>
          <span className="whitespace-nowrap shrink-0 text-xs font-medium tabular-nums text-ink-muted">
            {completedCount}/{SERVICES_TO_REVIEW.length} avaliados
          </span>
        </div>
      </header>

      <main
        id="topo"
        className="mx-auto max-w-5xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8"
      >
        <section className="mb-8 max-w-2xl space-y-2.5 sm:mb-10">
          <h1 className="headline-balance font-display text-[32px] font-semibold leading-[1.12] tracking-tight text-ink sm:text-[40px]">
            Avalie os Nossos Serviços
          </h1>
          <p className="text-base leading-relaxed text-ink-secondary">
            Visite cada página, atribua até 5 estrelas e deixe o seu comentário. No fim, envie as duas avaliações juntas numa única mensagem pelo WhatsApp.
          </p>
        </section>

        <section
          aria-label="Serviços disponíveis para avaliação"
          className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8"
        >
          {SERVICES_TO_REVIEW.map((service) => (
            <ServiceReviewCard
              key={service.id}
              service={service}
              review={reviews[service.id]}
              onRatingChange={(rating) => handleRatingChange(service.id, rating)}
              onCommentChange={(comment) => handleCommentChange(service.id, comment)}
            />
          ))}
        </section>

        <div className="mt-6 lg:mt-8">
          <WhatsAppSubmitSection reviews={reviews} onResetAll={handleResetAll} />
        </div>
      </main>

      <footer className="border-t border-line/80 py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-xs text-ink-muted sm:flex-row sm:px-6 lg:px-8">
          <span>Avalie os Nossos Serviços</span>
          <span>As suas avaliações ficam guardadas neste dispositivo até enviar.</span>
        </div>
      </footer>
    </div>
  );
}
