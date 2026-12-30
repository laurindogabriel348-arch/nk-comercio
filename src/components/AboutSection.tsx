import { ArrowRight } from 'lucide-react';
import {
  COMPANY_INFO,
  SERVICES,
  type NavTab,
  type ServiceId,
} from '../data/nkData';
import { BrandLogoImage, ServiceIcon } from './Icons';

interface AboutSectionProps {
  onSelectTab: (tab: NavTab) => void;
  onSelectService: (id: ServiceId) => void;
  compactHeader?: boolean;
}

export function AboutSection({
  onSelectTab,
  onSelectService,
  compactHeader = false,
}: AboutSectionProps) {
  return (
    <section
      id="sobre"
      className="border-t border-nk-border bg-nk-surface/55 py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Official logo presentation panel */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-nk-border bg-white p-8 sm:p-10">
              <BrandLogoImage className="max-h-[260px] w-full max-w-[300px] object-contain mix-blend-multiply" />
            </div>
          </div>

          {/* Mission & Pillars */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-nk-blue uppercase">
              Sobre a empresa
            </p>
            {compactHeader ? (
              <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-nk-navy sm:text-3xl">
                {COMPANY_INFO.aboutTitle}
              </h2>
            ) : (
              <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-nk-navy sm:text-4xl">
                {COMPANY_INFO.aboutTitle}
              </h1>
            )}

            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-nk-muted sm:text-lg">
              {COMPANY_INFO.aboutText}
            </p>

            {/* The three official brand values from the logo */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-nk-border pt-6 sm:grid-cols-3">
              {COMPANY_INFO.values.map((value, idx) => (
                <div key={value.title}>
                  <p className="text-xs font-semibold text-nk-orange tabular-nums">
                    0{idx + 1}.
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-nk-navy">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-nk-muted">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct links to the 3 service areas */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-nk-border bg-white px-3.5 py-2 text-xs font-semibold text-nk-navy whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-nk-blue/40 hover:bg-nk-blue-soft/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue sm:text-sm"
                >
                  <ServiceIcon id={service.id} className="h-4 w-4 text-nk-blue" />
                  <span>{service.title}</span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => onSelectTab('contactos')}
                className="inline-flex min-h-[42px] items-center gap-1.5 px-2 py-2 text-sm font-semibold text-nk-orange whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-nk-orange-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-orange rounded-md"
              >
                <span>Falar connosco</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
