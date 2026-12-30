import { Check, FileCheck2 } from 'lucide-react';
import {
  MAINTENANCE_CONTRACT_INFO,
  buildWhatsAppUrl,
} from '../data/nkData';
import { WhatsAppIcon } from './Icons';

export function MaintenanceContractsSection() {
  const whatsappUrl = buildWhatsAppUrl(
    MAINTENANCE_CONTRACT_INFO.whatsappMessage,
  );

  return (
    <section
      id="contratos"
      className="border-t border-nk-border bg-white py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-nk-border bg-nk-navy text-white">
          <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-nk-orange uppercase">
                <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Acompanhamento técnico</span>
              </div>
              <h2
                className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {MAINTENANCE_CONTRACT_INFO.title}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-white/90 sm:text-base">
                {MAINTENANCE_CONTRACT_INFO.subtitle}
              </p>
              <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-white/75 sm:text-base">
                {MAINTENANCE_CONTRACT_INFO.description}
              </p>

              <div className="mt-7">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-nk-orange px-6 py-3.5 text-center text-sm font-bold tracking-wide text-white transition-colors duration-150 hover:bg-nk-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-nk-navy"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Solicitar proposta de contrato</span>
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/5 p-5 sm:p-6 lg:col-span-5">
              <h3 className="font-display text-base font-bold text-white">
                O que contemplam os planos
              </h3>
              <ul className="mt-4 space-y-3">
                {MAINTENANCE_CONTRACT_INFO.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-nk-orange"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
