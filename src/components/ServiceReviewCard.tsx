import { useState } from 'react';
import { ExternalLink, UtensilsCrossed, Wrench } from 'lucide-react';
import type { ServiceConfig, ServiceReview } from '../data/services';
import { StarRating } from './StarRating';

interface ServiceReviewCardProps {
  service: ServiceConfig;
  review: ServiceReview;
  onRatingChange: (rating: number) => void;
  onCommentChange: (comment: string) => void;
}

export function ServiceReviewCard({
  service,
  review,
  onRatingChange,
  onCommentChange,
}: ServiceReviewCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const textareaId = `comment-${service.id}`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-shadow duration-200 hover:shadow-[0_6px_24px_rgba(15,23,42,0.06)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-subtle">
        {!imageFailed ? (
          <img
            src={service.imageSrc}
            alt={service.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className={`h-full w-full object-cover ${service.imagePosition} transition-transform duration-300 ease-out`}
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center ${
              service.fallbackTone === 'burger'
                ? 'bg-gradient-to-br from-amber-50 via-stone-100 to-orange-100 text-amber-900'
                : 'bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200 text-slate-800'
            }`}
          >
            {service.fallbackTone === 'burger' ? (
              <UtensilsCrossed className="h-10 w-10 opacity-70" aria-hidden="true" />
            ) : (
              <Wrench className="h-10 w-10 opacity-70" aria-hidden="true" />
            )}
            <span className="font-display text-base font-semibold">{service.name}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
            <span className="tabular-nums">{service.index}</span>
            <span aria-hidden="true">·</span>
            <span>{service.category}</span>
          </div>

          <h2 className="font-display text-[22px] font-semibold leading-snug tracking-tight text-ink">
            {service.name}
          </h2>

          <p className="text-sm leading-relaxed text-ink-secondary">
            {service.description}
          </p>
        </div>

        <div className="mt-5">
          <a
            href={service.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 active:scale-[0.99] sm:w-auto"
          >
            <span>{service.websiteLabel}</span>
            <ExternalLink className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
          </a>
        </div>

        <hr className="my-5 border-line" />

        <div className="flex flex-1 flex-col gap-5">
          <StarRating
            serviceId={service.id}
            serviceName={service.name}
            value={review.rating}
            onChange={onRatingChange}
          />

          <div className="mt-auto space-y-2">
            <label
              htmlFor={textareaId}
              className="block text-sm font-medium text-ink"
            >
              Comentário
            </label>
            <textarea
              id={textareaId}
              rows={3}
              value={review.comment}
              onChange={(event) => onCommentChange(event.target.value)}
              placeholder={service.commentPlaceholder}
              className="w-full resize-y rounded-xl border border-line bg-canvas px-3.5 py-3 text-base leading-relaxed text-ink placeholder:text-ink-muted/80 transition-colors duration-150 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 sm:text-sm"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
