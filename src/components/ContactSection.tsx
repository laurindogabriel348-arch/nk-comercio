import { useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  COMPANY_INFO,
  GENERAL_WHATSAPP_MESSAGE,
  REQUEST_PURPOSES,
  SERVICES,
  buildWhatsAppUrl,
  type RequestPurpose,
  type ServiceId,
} from '../data/nkData';
import { ServiceIcon, WhatsAppIcon } from './Icons';

interface ContactSectionProps {
  onCopiedToast: (msg: string) => void;
  compactHeader?: boolean;
}

export function ContactSection({
  onCopiedToast,
  compactHeader = false,
}: ContactSectionProps) {
  const [selectedPurpose, setSelectedPurpose] =
    useState<RequestPurpose>('visita');
  const [selectedService, setSelectedService] =
    useState<ServiceId>('montagem');
  const [clientName, setClientName] = useState('');
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE);

  const selectedServiceObj =
    SERVICES.find((s) => s.id === selectedService) ?? SERVICES[0];
  const selectedPurposeObj =
    REQUEST_PURPOSES.find((p) => p.id === selectedPurpose) ??
    REQUEST_PURPOSES[0];

  const composedMessage = (() => {
    const trimmedName = clientName.trim();
    const trimmedDetails = details.trim();
    const parts: string[] = [
      trimmedName ? `Olá! O meu nome é ${trimmedName}.` : 'Olá!',
      `Gostaria de solicitar: ${selectedPurposeObj.label} (${selectedServiceObj.title}) na NK-COMÉRCIO.`,
    ];
    if (trimmedDetails) {
      parts.push(`Descrição: ${trimmedDetails}`);
    } else {
      parts.push('Aguardo retorno com mais informações.');
    }
    return parts.join(' ');
  })();

  const composedWhatsAppUrl = buildWhatsAppUrl(composedMessage);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.whatsappDisplay);
      setCopied(true);
      onCopiedToast('Número copiado para a área de transferência');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onCopiedToast(`WhatsApp: ${COMPANY_INFO.whatsappDisplay}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = composedWhatsAppUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="contactos"
      className="border-t border-nk-border bg-white py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Primary Contact Navy Panel */}
          <div className="flex flex-col justify-between rounded-2xl bg-nk-navy p-6 text-white sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-nk-orange uppercase">
                Atendimento direto
              </p>
              {compactHeader ? (
                <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Contactos
                </h2>
              ) : (
                <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Contactos
                </h1>
              )}
              <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-white/80">
                Entre em contacto diretamente pelo WhatsApp para visitas técnicas,
                orçamentos ou contratos de manutenção.
              </p>

              <dl className="mt-8 space-y-5 border-t border-white/15 pt-6">
                <div>
                  <dt className="text-xs font-medium text-white/65">Empresa</dt>
                  <dd className="mt-1 font-display text-lg font-bold text-white">
                    {COMPANY_INFO.fullName}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-white/65">WhatsApp</dt>
                  <dd className="mt-1.5 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 font-display text-2xl font-extrabold tracking-wide text-white tabular-nums sm:text-3xl">
                      <Phone className="h-5 w-5 text-nk-orange shrink-0" aria-hidden="true" />
                      {COMPANY_INFO.whatsappDisplay}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyNumber}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-orange"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-nk-orange" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-white/65">
                      Localização
                    </dt>
                    <dd className="mt-1 inline-flex items-start gap-2 text-sm font-medium text-white">
                      <MapPin className="mt-0.5 h-4 w-4 text-nk-orange shrink-0" aria-hidden="true" />
                      <span>{COMPANY_INFO.location}</span>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-white/65">
                      Horário de funcionamento
                    </dt>
                    <dd className="mt-1 inline-flex items-start gap-2 text-sm font-medium text-white tabular-nums">
                      <Clock className="mt-0.5 h-4 w-4 text-nk-orange shrink-0" aria-hidden="true" />
                      <span>
                        Abertura: {COMPANY_INFO.hoursOpen}
                        <br />
                        Encerramento: {COMPANY_INFO.hoursClose}
                      </span>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-4">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl bg-nk-orange px-6 py-4 text-center text-base font-extrabold tracking-wide text-white transition-colors duration-150 hover:bg-nk-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-nk-navy"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>FALE CONNOSCO AGORA</span>
              </a>
            </div>
          </div>

          {/* Interactive Technical Visit / Quote WhatsApp Request Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between rounded-2xl border border-nk-border bg-nk-surface/55 p-6 sm:p-8 lg:col-span-6 lg:p-10"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-nk-navy sm:text-2xl">
                Solicitar visita técnica ou orçamento
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-nk-muted">
                Escolha o objetivo e o serviço pretendido para abrir a conversa
                diretamente no WhatsApp com os dados preenchidos.
              </p>

              <div className="mt-5">
                <label className="block text-xs font-semibold text-nk-navy">
                  O que pretende solicitar?
                </label>
                <div
                  role="radiogroup"
                  aria-label="Selecionar tipo de pedido"
                  className="mt-2 grid grid-cols-2 gap-2"
                >
                  {REQUEST_PURPOSES.map((purpose) => {
                    const isSelected = selectedPurpose === purpose.id;
                    return (
                      <button
                        key={purpose.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedPurpose(purpose.id)}
                        className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue ${
                          isSelected
                            ? 'border-nk-orange bg-nk-orange-soft text-nk-navy'
                            : 'border-nk-border bg-white text-nk-muted hover:border-nk-blue/40 hover:text-nk-navy'
                        }`}
                      >
                        {purpose.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-xs font-semibold text-nk-navy">
                  Área de serviço
                </label>
                <div
                  role="radiogroup"
                  aria-label="Selecionar área de serviço"
                  className="mt-2 grid grid-cols-2 gap-2"
                >
                  {SERVICES.map((service) => {
                    const isSelected = selectedService === service.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedService(service.id)}
                        className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue sm:text-sm ${
                          isSelected
                            ? 'border-nk-navy bg-nk-navy text-white'
                            : 'border-nk-border bg-white text-nk-navy hover:border-nk-blue/40'
                        }`}
                      >
                        <ServiceIcon
                          id={service.id}
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? 'text-nk-orange' : 'text-nk-blue'
                          }`}
                        />
                        <span>{service.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="nk-client-name"
                  className="block text-xs font-semibold text-nk-navy"
                >
                  O seu nome (opcional)
                </label>
                <input
                  id="nk-client-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ex.: António Manuel"
                  className="mt-1.5 w-full min-h-[44px] rounded-xl border border-nk-border bg-white px-4 py-2.5 text-sm text-nk-navy placeholder:text-nk-muted/60 focus:border-nk-blue focus:outline-none focus:ring-2 focus:ring-nk-blue/20"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="nk-client-details"
                  className="block text-xs font-semibold text-nk-navy"
                >
                  Detalhes ou endereço (opcional)
                </label>
                <textarea
                  id="nk-client-details"
                  rows={2}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Descreva o equipamento, tipo de espaço ou necessidade..."
                  className="mt-1.5 w-full rounded-xl border border-nk-border bg-white px-4 py-2.5 text-sm text-nk-navy placeholder:text-nk-muted/60 focus:border-nk-blue focus:outline-none focus:ring-2 focus:ring-nk-blue/20 resize-none"
                />
              </div>

              <div className="mt-4 rounded-xl border border-nk-border bg-white p-3.5">
                <p className="text-[11px] font-semibold text-nk-muted">
                  Pré-visualização da mensagem
                </p>
                <p className="mt-1 text-sm leading-relaxed text-nk-navy">
                  {composedMessage}
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-nk-navy px-6 py-3.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-nk-blue cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nk-blue focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Enviar pedido pelo WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Location Map Card — Calemba 2, Sapu, Estrada Partida, Luanda, Angola */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-nk-border bg-nk-surface">
          <div className="flex flex-col gap-3 border-b border-nk-border bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-5 w-5 text-nk-orange shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-bold text-nk-navy">
                  Localização: {COMPANY_INFO.location}
                </h3>
                <p className="text-xs text-nk-muted tabular-nums">
                  Horário de atendimento: {COMPANY_INFO.hoursOpen} às{' '}
                  {COMPANY_INFO.hoursClose}
                </p>
              </div>
            </div>

            <a
              href={COMPANY_INFO.mapExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center gap-2 self-start rounded-lg border border-nk-border bg-white px-3.5 py-2 text-xs font-semibold text-nk-navy whitespace-nowrap transition-colors duration-150 hover:border-nk-blue/40 hover:bg-nk-blue-soft/40 sm:self-auto"
            >
              <span>Abrir no Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="h-[280px] w-full bg-nk-surface sm:h-[340px]">
            <iframe
              title="Mapa de localização da NK-COMÉRCIO em Calemba 2, Sapu, Estrada Partida, Luanda, Angola"
              src={COMPANY_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
