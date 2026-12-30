import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  SERVICES,
  buildWhatsAppUrl,
  type GalleryItem,
} from '../data/nkData';
import { WhatsAppIcon } from './Icons';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const currentItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onClose, onChangeIndex]);

  if (!currentItem || currentIndex === null) return null;

  const matchingService = SERVICES.find((s) => s.id === currentItem.category);
  const whatsappUrl = buildWhatsAppUrl(matchingService?.whatsappMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-nk-navy-deep/90 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-nk-border px-4 py-3 sm:px-6">
          <div className="min-w-0 pr-4">
            <p className="text-xs font-medium text-nk-blue">
              {currentItem.categoryLabel}{' '}
              <span aria-hidden="true" className="text-nk-muted">
                ·
              </span>{' '}
              <span className="text-nk-muted tabular-nums">
                {currentIndex + 1} / {items.length}
              </span>
            </p>
            <h3 className="truncate font-display text-base font-bold text-nk-navy sm:text-lg">
              {currentItem.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar imagem"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-nk-border bg-white text-nk-navy transition-colors duration-150 hover:bg-nk-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative bg-nk-navy-deep">
          <SafeImage
            src={currentItem.image}
            alt={currentItem.imageAlt}
            fallbackTitle={currentItem.title}
            className="max-h-[58vh] w-full object-contain sm:max-h-[64vh]"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((currentIndex - 1 + items.length) % items.length)
                }
                aria-label="Imagem anterior"
                className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-nk-navy shadow-md transition-colors duration-150 hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-orange"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((currentIndex + 1) % items.length)
                }
                aria-label="Próxima imagem"
                className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-nk-navy shadow-md transition-colors duration-150 hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-orange"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col gap-4 border-t border-nk-border p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
          <p className="max-w-[54ch] text-sm leading-relaxed text-nk-muted">
            {currentItem.description}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-nk-orange px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap transition-colors duration-150 hover:bg-nk-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-orange sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Solicitar {currentItem.categoryLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
