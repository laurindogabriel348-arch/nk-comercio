import { useState } from 'react';
import { Camera, Maximize2 } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GENERAL_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
  type GalleryItem,
  type ServiceId,
} from '../data/nkData';
import { WhatsAppIcon } from './Icons';
import { SafeImage } from './SafeImage';

type FilterOption = 'todos' | ServiceId;

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'montagem', label: 'Montagem' },
  { id: 'reparacao', label: 'Reparação' },
  { id: 'manutencao', label: 'Manutenção' },
  { id: 'instalacao', label: 'Instalação' },
];

interface GallerySectionProps {
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
  compactHeader?: boolean;
}

export function GallerySection({
  onOpenLightbox,
  compactHeader = false,
}: GallerySectionProps) {
  const [filter, setFilter] = useState<FilterOption>('todos');

  const filteredItems =
    filter === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const showReservedSlot = filter === 'todos' || filteredItems.length % 3 !== 0;

  return (
    <section
      id="galeria"
      className="border-t border-nk-border bg-white py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-nk-blue uppercase">
              Portfólio real
            </p>
            {compactHeader ? (
              <h2
                className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-nk-navy sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                OS NOSSOS SERVIÇOS EM AÇÃO
              </h2>
            ) : (
              <h1
                className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-nk-navy sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                OS NOSSOS SERVIÇOS EM AÇÃO
              </h1>
            )}
            <p className="mt-2.5 text-base text-nk-muted">
              Registos fotográficos reais da equipa técnica da NK-COMÉRCIO em
              serviços de montagem, reparação, manutenção e instalação.
            </p>
          </div>

          {/* Interactive filter segmented tabs */}
          <div
            role="tablist"
            aria-label="Filtrar galeria por serviço"
            className="flex items-center gap-1 overflow-x-auto rounded-xl bg-nk-surface p-1 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue sm:text-sm ${
                    isActive
                      ? 'bg-nk-navy text-white'
                      : 'text-nk-muted hover:text-nk-navy'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(filteredItems, idx)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-nk-border bg-white text-left transition-colors duration-150 hover:border-nk-blue/45 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue focus-visible:ring-offset-2"
            >
              <div className="relative overflow-hidden bg-nk-surface">
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className={`aspect-[4/5] w-full object-cover ${item.imagePosition} transition-transform duration-300 group-hover:scale-[1.03]`}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-nk-navy/85 text-white opacity-90 transition-opacity duration-150 group-hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="text-xs font-medium text-nk-blue">
                  {item.categoryLabel}
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-nk-navy sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-nk-muted">
                  {item.description}
                </p>
              </div>
            </button>
          ))}

          {/* Intentional slot reserved for upcoming real work photography */}
          {showReservedSlot && (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-nk-blue/35 bg-nk-surface/55 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-nk-blue-soft text-nk-blue">
                <Camera className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-nk-navy sm:text-lg">
                Espaço para novos registos reais
              </h3>
              <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-nk-muted">
                Área preparada para receber fotografias reais de novos trabalhos
                e equipamentos acompanhados pela NK-COMÉRCIO.
              </p>
              <a
                href={buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-nk-navy px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-nk-blue"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Agendar visita técnica</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
