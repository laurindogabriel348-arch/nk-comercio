import { useState, type KeyboardEvent } from 'react';
import { Star } from 'lucide-react';
import { RATING_LABELS } from '../data/services';

interface StarRatingProps {
  serviceId: string;
  serviceName: string;
  value: number;
  onChange: (rating: number) => void;
}

const STARS = [1, 2, 3, 4, 5] as const;

export function StarRating({
  serviceId,
  serviceName,
  value,
  onChange,
}: StarRatingProps) {
  const [hovered, setHovered] = useState<number>(0);
  const displayValue = hovered || value;
  const labelText = displayValue > 0 ? RATING_LABELS[displayValue] : 'Toque para classificar';

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, star: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      onChange(Math.min(5, star + 1));
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      onChange(Math.max(1, star - 1));
    } else if (event.key === 'Escape') {
      setHovered(0);
    }
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3">
        <span
          id={`${serviceId}-rating-label`}
          className="text-sm font-medium text-ink"
        >
          A sua avaliação
        </span>
        <span
          className={`text-xs font-medium tabular-nums transition-colors duration-150 ${
            displayValue > 0 ? 'text-star' : 'text-ink-muted'
          }`}
          aria-live="polite"
        >
          {displayValue > 0 ? `${displayValue}/5 · ${labelText}` : labelText}
        </span>
      </div>

      <div
        role="radiogroup"
        aria-labelledby={`${serviceId}-rating-label`}
        className="flex items-center gap-1"
        onMouseLeave={() => setHovered(0)}
      >
        {STARS.map((star) => {
          const isFilled = star <= displayValue;
          const isSelected = star === value;

          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`${star} ${star === 1 ? 'estrela' : 'estrelas'} (${RATING_LABELS[star]}) para ${serviceName}`}
              onClick={() => onChange(isSelected ? 0 : star)}
              onMouseEnter={() => setHovered(star)}
              onFocus={() => setHovered(star)}
              onBlur={() => setHovered(0)}
              onKeyDown={(event) => handleKeyDown(event, star)}
              className="group -ml-1 flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-transform duration-150 ease-out first:ml-0 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 focus-visible:ring-offset-1 active:scale-95"
            >
              <Star
                className={`h-7 w-7 transition-all duration-150 ease-out ${
                  isFilled
                    ? 'fill-star-fill text-star-fill scale-105'
                    : 'fill-transparent text-slate-300 group-hover:text-amber-300'
                }`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          );
        })}

        {value > 0 && (
          <button
            type="button"
            onClick={() => onChange(0)}
            className="ml-auto min-h-[44px] shrink-0 cursor-pointer rounded-lg px-2 text-xs font-medium text-ink-muted underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            Limpar
          </button>
        )}
      </div>
    </div>
  );
}
