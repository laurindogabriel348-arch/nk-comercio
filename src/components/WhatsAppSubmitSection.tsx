import { useState, type MouseEvent } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, RotateCcw } from 'lucide-react';
import {
  buildCombinedWhatsAppMessage,
  buildWhatsAppShareUrl,
  countRatedServices,
  hasAnyReviewContent,
  SERVICES_TO_REVIEW,
  type ReviewsState,
} from '../data/services';

interface WhatsAppSubmitSectionProps {
  reviews: ReviewsState;
  onResetAll: () => void;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.11-.23-.17-.48-.29z" />
    </svg>
  );
}

export function WhatsAppSubmitSection({
  reviews,
  onResetAll,
}: WhatsAppSubmitSectionProps) {
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [validationError, setValidationError] = useState(false);

  const totalServices = SERVICES_TO_REVIEW.length;
  const completedCount = countRatedServices(reviews);
  const canSend = hasAnyReviewContent(reviews);
  const message = buildCombinedWhatsAppMessage(reviews);
  const whatsappUrl = buildWhatsAppShareUrl(message);

  const handleSendClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!canSend) {
      event.preventDefault();
      setValidationError(true);
      return;
    }
    setValidationError(false);
  };

  const handleCopy = async () => {
    if (!canSend) {
      setValidationError(true);
      return;
    }
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setValidationError(false);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setShowPreview(true);
    }
  };

  const handleReset = () => {
    onResetAll();
    setValidationError(false);
    setCopied(false);
  };

  return (
    <section
      aria-labelledby="submit-whatsapp-heading"
      className="rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-7"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-ink-muted">
            <span className="tabular-nums">
              {completedCount} de {totalServices}{' '}
              {completedCount === 1 ? 'serviço preenchido' : 'serviços preenchidos'}
            </span>
            <span aria-hidden="true">·</span>
            <span>Mensagem única</span>
          </div>
          <h2
            id="submit-whatsapp-heading"
            className="font-display text-xl font-semibold tracking-tight text-ink"
          >
            Pronto para enviar?
          </h2>
          <p className="text-sm text-ink-secondary">
            As duas avaliações serão reunidas numa só mensagem pronta a enviar pelo WhatsApp.
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleSendClick}
          className="inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 ease-out hover:bg-whatsapp-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 active:scale-[0.99] sm:w-auto sm:text-base"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span>Enviar Avaliação no WhatsApp</span>
        </a>
      </div>

      {validationError && !canSend && (
        <p
          role="alert"
          className="mt-4 text-sm font-medium text-amber-800"
        >
          Classifique pelo menos um serviço ou escreva um comentário antes de enviar pelo WhatsApp.
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
        <button
          type="button"
          onClick={() => setShowPreview((prev) => !prev)}
          aria-expanded={showPreview}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded-md"
        >
          <span>{showPreview ? 'Ocultar mensagem' : 'Ver pré-visualização da mensagem'}</span>
          {showPreview ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded-md"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-whatsapp" aria-hidden="true" />
              <span className="text-whatsapp">Mensagem copiada</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copiar mensagem</span>
            </>
          )}
        </button>

        {canSend && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink sm:ml-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 rounded-md"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Limpar tudo</span>
          </button>
        )}
      </div>

      {showPreview && (
        <div className="mt-4 animate-gentle-in rounded-xl bg-canvas p-4">
          <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-ink-secondary">
            {message}
          </pre>
        </div>
      )}
    </section>
  );
}
