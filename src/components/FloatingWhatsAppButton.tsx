import {
  COMPANY_INFO,
  GENERAL_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
} from '../data/nkData';
import { WhatsAppIcon } from './Icons';

export function FloatingWhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar no WhatsApp: ${COMPANY_INFO.whatsappDisplay}`}
      title={`WhatsApp: ${COMPANY_INFO.whatsappDisplay}`}
      className="fixed right-4 bottom-20 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-nk-orange text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-nk-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-navy focus-visible:ring-offset-2 md:right-6 md:bottom-6 md:h-14 md:w-14"
    >
      <WhatsAppIcon className="h-6 w-6 md:h-7 md:w-7" />
    </a>
  );
}
