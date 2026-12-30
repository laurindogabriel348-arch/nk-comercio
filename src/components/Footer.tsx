import {
  COMPANY_INFO,
  GENERAL_WHATSAPP_MESSAGE,
  NAV_ITEMS,
  buildWhatsAppUrl,
  type NavTab,
} from '../data/nkData';
import { BrandLogoImage, WhatsAppIcon } from './Icons';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
}

export function Footer({ onSelectTab }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE);

  return (
    <footer className="border-t border-nk-border bg-nk-surface/70 pb-20 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3.5">
            <BrandLogoImage className="h-12 w-12 shrink-0 rounded-lg object-contain mix-blend-multiply" />
            <div>
              <p className="font-display text-sm font-extrabold tracking-tight text-nk-navy sm:text-base">
                {COMPANY_INFO.fullName}
              </p>
              <p className="mt-0.5 text-xs text-nk-muted">
                {COMPANY_INFO.slogan}
              </p>
            </div>
          </div>

          <nav
            aria-label="Links do rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className="text-sm font-medium text-nk-muted transition-colors duration-150 hover:text-nk-navy cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg bg-nk-navy px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-nk-blue tabular-nums md:self-auto"
          >
            <WhatsAppIcon className="h-4 w-4 text-nk-orange shrink-0" />
            <span>{COMPANY_INFO.whatsappDisplay}</span>
          </a>
        </div>

        <div className="mt-8 border-t border-nk-border pt-6 text-xs text-nk-muted flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.fullName}. Todos os
            direitos reservados.
          </p>
          <p className="tabular-nums">
            {COMPANY_INFO.location} <span aria-hidden="true">·</span>{' '}
            {COMPANY_INFO.hoursOpen} – {COMPANY_INFO.hoursClose}
          </p>
        </div>
      </div>
    </footer>
  );
}
