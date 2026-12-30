import {
  Grid3X3,
  Home,
  Info,
  MessageCircle,
  Wrench,
} from 'lucide-react';
import {
  COMPANY_INFO,
  GENERAL_WHATSAPP_MESSAGE,
  NAV_ITEMS,
  buildWhatsAppUrl,
  type NavTab,
} from '../data/nkData';
import { BrandLogoImage, WhatsAppIcon } from './Icons';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const MOBILE_ICONS: Record<NavTab, typeof Home> = {
  inicio: Home,
  servicos: Wrench,
  galeria: Grid3X3,
  sobre: Info,
  contactos: MessageCircle,
};

export function Header({ activeTab, onSelectTab }: HeaderProps) {
  const whatsappUrl = buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-nk-border/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-16 md:gap-8 lg:px-8">
          {/* Zone 1: Brand lockup */}
          <button
            type="button"
            onClick={() => onSelectTab('inicio')}
            className="flex shrink-0 items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue focus-visible:ring-offset-2 rounded-md cursor-pointer"
            aria-label={COMPANY_INFO.fullName}
          >
            <BrandLogoImage className="h-9 w-9 rounded object-contain mix-blend-multiply md:h-10 md:w-10" />
            <span className="font-display text-base font-extrabold tracking-tight text-nk-navy whitespace-nowrap shrink-0 md:text-lg">
              {COMPANY_INFO.shortName}
            </span>
          </button>

          {/* Zone 2: Desktop single-line navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue focus-visible:ring-offset-4 rounded-sm ${
                    isActive
                      ? 'text-nk-navy font-semibold'
                      : 'text-nk-muted hover:text-nk-navy'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-nk-orange"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary WhatsApp action */}
          <div className="flex shrink-0 items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-nk-orange px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-nk-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-orange focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Android-first thumb-friendly bottom app navigation bar */}
      <nav
        aria-label="Navegação móvel"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-nk-border bg-white/95 backdrop-blur-md md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="grid h-[58px] grid-cols-5 items-stretch">
          {NAV_ITEMS.map((item) => {
            const Icon = MOBILE_ICONS[item.id];
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:bg-nk-surface ${
                  isActive ? 'text-nk-orange font-semibold' : 'text-nk-muted'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 right-3 left-3 h-0.5 rounded-b-full bg-nk-orange"
                  />
                )}
                <Icon
                  className={`h-5 w-5 ${isActive ? 'text-nk-orange' : 'text-nk-navy/65'}`}
                  aria-hidden="true"
                />
                <span className="truncate max-w-full leading-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
