import { ArrowUpRight } from 'lucide-react';
import {
  SERVICES,
  buildWhatsAppUrl,
  type ServiceItem,
} from '../data/nkData';
import { ServiceIcon, WhatsAppIcon } from './Icons';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onOpenDetail: (service: ServiceItem) => void;
  compactHeader?: boolean;
}

export function ServicesSection({
  onOpenDetail,
  compactHeader = false,
}: ServicesSectionProps) {
  return (
    <section
      id="servicos"
      className="border-t border-nk-border bg-nk-surface/55 py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-nk-blue uppercase">
            Áreas de atuação
          </p>
          {compactHeader ? (
            <h2
              className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-nk-navy sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Os nossos serviços principais
            </h2>
          ) : (
            <h1
              className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-nk-navy sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Os nossos serviços principais
            </h1>
          )}
          <p className="mt-3 text-base leading-relaxed text-nk-muted">
            Escolha a categoria pretendida para consultar os detalhes técnicos e
            solicitar atendimento diretamente pelo WhatsApp.
          </p>
        </div>

        <div className="mt-8 space-y-6 md:mt-10 md:space-y-8">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            const whatsappUrl = buildWhatsAppUrl(service.whatsappMessage);

            return (
              <article
                key={service.id}
                className="overflow-hidden rounded-2xl border border-nk-border bg-white"
              >
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  {/* Photographic Column */}
                  <div
                    className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenDetail(service)}
                      className="group relative block h-full w-full overflow-hidden bg-nk-surface text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-nk-blue"
                      aria-label={`Ver detalhes de ${service.title}`}
                    >
                      <SafeImage
                        src={service.image}
                        alt={service.imageAlt}
                        fallbackTitle={service.title}
                        className={`aspect-[4/5] max-h-[420px] w-full object-cover ${service.imagePosition} transition-transform duration-300 group-hover:scale-[1.02] lg:aspect-auto lg:h-full lg:max-h-[400px] lg:min-h-[360px]`}
                      />
                    </button>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-nk-navy text-white">
                        <ServiceIcon id={service.id} className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-medium text-nk-muted tabular-nums">
                        Serviço {service.index}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-nk-navy sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-nk-muted">
                      {service.description}
                    </p>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-nk-orange px-5 py-3 text-center text-xs font-bold tracking-wide text-white transition-colors duration-150 hover:bg-nk-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-orange focus-visible:ring-offset-2 sm:text-sm"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{service.buttonLabel}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onOpenDetail(service)}
                        className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-nk-border bg-white px-4 py-3 text-sm font-semibold text-nk-navy whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-nk-navy/30 hover:bg-nk-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue focus-visible:ring-offset-2"
                      >
                        <span>Detalhes</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
