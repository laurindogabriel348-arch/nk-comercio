import { ArrowRight, Clock, MapPin } from 'lucide-react';
import {
  COMPANY_INFO,
  GENERAL_WHATSAPP_MESSAGE,
  SERVICES,
  buildWhatsAppUrl,
  type NavTab,
  type ServiceId,
} from '../data/nkData';
import { BrandLogoImage, ServiceIcon, WhatsAppIcon } from './Icons';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onSelectTab: (tab: NavTab) => void;
  onSelectService: (id: ServiceId) => void;
}

export function HeroSection({
  onSelectTab,
  onSelectService,
}: HeroSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 md:pt-12 md:pb-14 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Official identity, headline, description, primary CTA */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-5 flex items-center gap-4 sm:mb-6">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-nk-border bg-white p-1.5 sm:h-24 sm:w-24">
                <BrandLogoImage className="h-full w-full object-contain mix-blend-multiply" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold leading-snug tracking-tight text-nk-navy sm:text-base">
                  {COMPANY_INFO.fullName}
                </p>
                <p className="mt-1 text-xs text-nk-muted sm:text-sm">
                  Qualidade <span aria-hidden="true">·</span> Confiança{' '}
                  <span aria-hidden="true">·</span> Compromisso
                </p>
              </div>
            </div>

            <h1
              className="font-display font-extrabold leading-[1.06] tracking-tight text-nk-navy"
              style={{
                fontSize: 'clamp(2.125rem, 4.4vw, 3.5rem)',
                textWrap: 'balance',
              }}
            >
              Soluções que geram{' '}
              <span className="text-nk-orange">conforto</span>
            </h1>

            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-nk-muted sm:mt-5 sm:text-lg">
              {COMPANY_INFO.heroDescription}
            </p>

            {/* Location & operating hours clean unboxed metadata */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-nk-muted sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-nk-blue shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.location}</span>
              </span>
              <span aria-hidden="true" className="hidden text-nk-border sm:inline">
                |
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="h-4 w-4 text-nk-orange shrink-0" aria-hidden="true" />
                <span>
                  {COMPANY_INFO.hoursOpen} – {COMPANY_INFO.hoursClose}
                </span>
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-nk-orange px-6 py-3.5 text-center text-sm font-bold tracking-wide text-white transition-colors duration-150 hover:bg-nk-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-orange focus-visible:ring-offset-2 sm:text-sm"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>SOLICITAR SERVIÇO PELO WHATSAPP</span>
              </a>

              <button
                type="button"
                onClick={() => onSelectTab('servicos')}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-nk-border bg-white px-5 py-3 text-sm font-semibold text-nk-navy whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-nk-navy/30 hover:bg-nk-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue focus-visible:ring-offset-2"
              >
                <span>Ver serviços</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right column: Full-height real NK-COMÉRCIO photograph */}
          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-2xl border border-nk-border bg-nk-surface">
              <SafeImage
                src={COMPANY_INFO.heroImagePath}
                alt={COMPANY_INFO.heroImageAlt}
                loading="eager"
                fallbackTitle={COMPANY_INFO.fullName}
                className="aspect-[4/5] max-h-[520px] w-full object-cover object-[center_20%] lg:aspect-auto lg:h-full lg:max-h-[500px]"
              />
            </div>
          </div>
        </div>

        {/* Specializations organized in 4 clear cards: Montagem, Reparação, Manutenção, Instalação */}
        <div className="mt-8 border-t border-nk-border pt-6 md:mt-12 md:pt-8">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-xs font-semibold tracking-wider text-nk-blue uppercase">
              Especializações
            </p>
            <p className="text-xs text-nk-muted">
              Residencial <span aria-hidden="true">·</span> Comercial{' '}
              <span aria-hidden="true">·</span> Industrial
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.id)}
                className="group flex flex-col justify-between gap-3 rounded-xl border border-nk-border bg-nk-surface/60 p-4 text-left transition-colors duration-150 hover:border-nk-blue/40 hover:bg-nk-blue-soft/45 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue focus-visible:ring-offset-2 sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-nk-navy text-white transition-colors duration-150 group-hover:bg-nk-blue">
                    <ServiceIcon id={service.id} className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-semibold text-nk-orange tabular-nums">
                    {service.index}
                  </span>
                </div>
                <div>
                  <p className="font-display text-base font-bold text-nk-navy">
                    {service.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-nk-muted sm:text-sm">
                    {service.specializationSummary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-nk-navy group-hover:text-nk-blue">
                  <span>Ver detalhes e solicitar</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
