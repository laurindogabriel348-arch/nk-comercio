import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { buildWhatsAppUrl, type ServiceItem } from '../data/nkData';
import { ServiceIcon, WhatsAppIcon } from './Icons';
import { SafeImage } from './SafeImage';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceDetailModal({
  service,
  onClose,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const whatsappUrl = buildWhatsAppUrl(service.whatsappMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes do serviço ${service.title}`}
      className="fixed inset-0 z-50 flex items-end justify-center bg-nk-navy-deep/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative shrink-0 overflow-hidden bg-nk-surface">
          <SafeImage
            src={service.image}
            alt={service.imageAlt}
            fallbackTitle={service.title}
            className={`max-h-[300px] w-full object-cover ${service.imagePosition} bg-nk-navy-deep sm:max-h-[340px]`}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-nk-navy shadow-md transition-colors duration-150 hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-orange"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-nk-navy text-white">
              <ServiceIcon id={service.id} className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-nk-blue tabular-nums">
                Serviço {service.index}
              </p>
              <h3 className="font-display text-2xl font-extrabold text-nk-navy">
                {service.title}
              </h3>
            </div>
          </div>

          <p className="mt-4 text-base leading-relaxed text-nk-muted">
            {service.description}
          </p>

          <div className="mt-6 border-t border-nk-border pt-5">
            <h4 className="font-display text-sm font-bold text-nk-navy">
              O que inclui este serviço
            </h4>
            <ul className="mt-3 space-y-2.5">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-nk-muted"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-nk-orange"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl bg-nk-orange px-5 py-3 text-center text-sm font-bold text-white transition-colors duration-150 hover:bg-nk-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-orange focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{service.buttonLabel}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[50px] rounded-xl border border-nk-border bg-white px-5 py-3 text-sm font-semibold text-nk-navy transition-colors duration-150 hover:bg-nk-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
