
"use client";

import Link from "next/link";
import { BarberEmblem } from "./barber-emblem";
import { useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  House,
  MapPin,
  MessageCircle,
  Scissors,
  ShieldCheck,
  UserRound,
  Instagram,
} from "lucide-react";

import {
  BRAND,
  IS_DEMO,
  SERVICES,
  formatServicePrice,
  formatDateBR,
  getWhatsAppLink,
} from "@/lib/config";
import { getAvailableBookingSlots, getBookingWindow, isBookableSlot } from "@/lib/booking";

type Tab = "inicio" | "agendar" | "servicos" | "perfil";

const PATHS: Record<Tab, string> = {
  inicio: "/",
  agendar: "/agendar",
  servicos: "/servicos",
  perfil: "/perfil",
};

const tabs = [
  { id: "inicio", label: "Início", Icon: House },
  { id: "agendar", label: "Agendar", Icon: CalendarDays },
  { id: "servicos", label: "Serviços", Icon: Scissors },
  { id: "perfil", label: "Perfil", Icon: UserRound },
] as const;

const minuteInMs = 60_000;

function subscribeToClock(onChange: () => void) {
  const interval = window.setInterval(onChange, 1000);
  return () => window.clearInterval(interval);
}

function getClockMinute() {
  return Math.floor(Date.now() / minuteInMs) * minuteInMs;
}

function getServerClock() {
  return null;
}

export function BarberApp({ initialServiceId }: { initialServiceId?: string } = {}) {
  const router = useRouter();
  const pathname = usePathname();

  const tab: Tab =
    pathname === "/agendar"
      ? "agendar"
      : pathname === "/servicos"
        ? "servicos"
        : pathname === "/perfil"
          ? "perfil"
          : "inicio";

  const [serviceId, setServiceId] = useState(initialServiceId ?? SERVICES[0].id);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [demoMessage, setDemoMessage] = useState("");
  const [fallbackLink, setFallbackLink] = useState<string | null>(null);
  const [validation, setValidation] = useState("");
  const clock = useSyncExternalStore(subscribeToClock, getClockMinute, getServerClock);
  const now = clock === null ? null : new Date(clock);
  const bookingWindow = now && getBookingWindow(now);
  const date = selectedDate ?? bookingWindow?.today ?? "";
  const availableSlots = tab === "agendar" && now ? getAvailableBookingSlots(date, now) : [];
  const service = SERVICES.find((item) => item.id === serviceId) ?? SERVICES[0];

  function updateBookingDate(event: React.FormEvent<HTMLInputElement>) {
    const nextDate = event.currentTarget.value;
    if (nextDate === date) return;
    setSelectedDate(nextDate);
    setTime("");
    clearFeedback();
  }

  function clearFeedback() {
    setDemoMessage("");
    setValidation("");
    setFallbackLink(null);
  }

  // NAVEGAÇÃO ENTRE PÁGINAS
  function navigate(to: Tab, selectedService?: string) {
    const path =
      PATHS[to] +
      (selectedService && to === "agendar"
        ? `?servico=${encodeURIComponent(selectedService)}`
        : "");

    router.push(path);
  }

  // ENVIO DO AGENDAMENTO PELO WHATSAPP
  function submitBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    clearFeedback();
    if (!name.trim()) {
      setValidation("Informe seu nome.");
      return;
    }

    if (!isBookableSlot(date, time, new Date())) {
      setTime("");
      setValidation("Escolha uma data e um horário futuro da lista de sugestões.");
      return;
    }

    const msg =
      `Olá! 💈 Gostaria de solicitar um agendamento na ${BRAND.name}.\n\n` +
      `👤 Nome: ${name.trim()}\n` +
      `✂️ Serviço: ${service.name}\n` +
      `💰 Valor informado: ${formatServicePrice(service.price)}\n` +
      `📅 Data: ${formatDateBR(date)}\n` +
      `🕒 Horário desejado: ${time}\n\n` +
      `Esse horário está disponível? Aguardo sua confirmação!`;

    if (IS_DEMO) {
      setDemoMessage(msg);
      return;
    }

    const link = getWhatsAppLink(msg);

    if (!link) {
      setValidation(
        "O WhatsApp da barbearia está indisponível no momento. Tente novamente mais tarde."
      );
      return;
    }

    setFallbackLink(link);

    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="site-shell">
      <main id="conteudo" className="main-content">

        {/* =========================
            PÁGINA INÍCIO
        ========================= */}

        {tab === "inicio" && (
          <>
            <section
              className="hero"
              aria-label="Apresentação da barbearia"
            >
              <div className="hero-light" />

              <div className="hero-inner">
                <BarberEmblem name={BRAND.name} />
                {IS_DEMO && <p className="tiny-info">Site demonstrativo</p>}

                <h1>
                  Tradição e estilo
                  <br />
                  <span>em cada corte.</span>
                </h1>

                <div className="ornament">
                  <span />
                  <Scissors size={20} />
                  <span />
                </div>

                <p className="hero-copy">
                  Seu próximo visual começa aqui. Escolha um
                  serviço e solicite seu horário de forma rápida
                  e prática.
                </p>

                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => navigate("agendar")}
                >
                  <CalendarDays size={20} />
                  AGENDAR HORÁRIO
                  <ArrowRight size={19} />
                </button>

                <p className="tiny-info">
                  <CheckCircle2 size={14} />
                  Atendimento com horário marcado
                </p>
              </div>
            </section>

            <section className="section history" aria-labelledby="history-title">
              <div className="section-top">
                <h2 id="history-title">Nossa <em>história</em></h2>
              </div>
              <p>{BRAND.history}</p>
            </section>

            {BRAND.address && (
              <section className="section location" aria-labelledby="location-title">
                <div className="section-top">
                  <h2 id="location-title">Como <em>chegar</em></h2>
                  <p className="location-address">
                    <MapPin size={18} aria-hidden="true" />
                    {BRAND.address}
                  </p>
                </div>
                {BRAND.mapEmbedUrl && (
                  <iframe
                    className="location-map"
                    src={BRAND.mapEmbedUrl}
                    title={`Mapa da ${BRAND.name}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    allowFullScreen
                  />
                )}
                <a
                  className="primary-btn location-directions"
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BRAND.mapCoordinates || BRAND.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Traçar rota no Google Maps (abre em nova aba)"
                >
                  <MapPin size={19} aria-hidden="true" />
                  TRAÇAR ROTA
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </section>
            )}

            <section className="section closing">
              <Scissors size={30} />

              <h2>
                Seu estilo merece
                <br />
                um novo capítulo.
              </h2>

              <p>
                {IS_DEMO ? "Experimente o formulário de agendamento." : "Escolha seu horário e converse com a barbearia pelo WhatsApp."}
              </p>

              <button
                type="button"
                className="primary-btn"
                onClick={() => navigate("agendar")}
              >
                ESCOLHER HORÁRIO
                <ArrowRight size={18} />
              </button>
            </section>
          </>
        )}

        {/* =========================
            PÁGINA AGENDAR
        ========================= */}

        {tab === "agendar" && (
          <section className="section booking-section">
            <div className="section-top">
              <span className="eyebrow section-eyebrow">
                SIMPLES E RÁPIDO
                <span className="section-ornament" aria-hidden="true">
                  <span className="section-pole" />
                </span>
              </span>

              <h1>
                Agende seu <em>horário</em>
              </h1>

              <p>
                Escolha o serviço, a data e o horário desejado.{" "}
                {IS_DEMO ? "Ao final, veja uma prévia da mensagem de agendamento." : "Ao final, abra o WhatsApp com sua mensagem pronta."}
              </p>
            </div>

            <form
              className="booking-form"
              onSubmit={submitBooking}
            >
              {/* 01 - SERVIÇO */}

              <label className="field-label" htmlFor="servico">
                01 / SERVIÇO
              </label>

              <select
                id="servico"
                value={serviceId}
                onChange={(e) => {
                  setServiceId(e.target.value);
                  clearFeedback();
                }}
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — {formatServicePrice(s.price)}
                  </option>
                ))}
              </select>

              {/* 02 - DATA */}

              <label className="field-label" htmlFor="data">
                02 / DATA
              </label>

              <input
                id="data"
                type="date"
                min={bookingWindow?.today}
                max={bookingWindow?.maxDate}
                value={date}
                disabled={!bookingWindow}
                onInput={updateBookingDate}
                onChange={updateBookingDate}
                required
              />

              {/* 03 - HORÁRIO */}

              <fieldset className="slot-fieldset" aria-describedby="booking-confirmation">
                <legend className="field-label">03 / HORÁRIO DE PREFERÊNCIA</legend>
                <div className="slot-grid">
                  {availableSlots.length ? (
                    availableSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        className={`time-slot ${
                          time === slot ? "selected" : ""
                        }`}
                        onClick={() => {
                          setTime(slot);
                          clearFeedback();
                        }}
                        aria-pressed={time === slot}
                      >
                        {slot}
                      </button>
                    ))
                  ) : (
                    <p className="slot-note">
                      {!bookingWindow && "Carregando horários…"}
                    {bookingWindow && (date ? "Sem horários sugeridos para esta data." : "Escolha uma data para ver os horários.")}
                      {date && " Selecione outro dia."}
                    </p>
                  )}
                </div>
              </fieldset>

              {/* 04 - NOME */}

              <label className="field-label" htmlFor="nome">
                04 / SEU NOME
              </label>

              <input
                id="nome"
                type="text"
                autoComplete="name"
                maxLength={80}
                placeholder="Como podemos te chamar?"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearFeedback();
                }}
                required
              />

              {/* RESUMO DO AGENDAMENTO */}

              <div className="booking-summary">
                <div>
                  <span>Serviço selecionado</span>
                  <strong>{service.name}</strong>
                </div>

                <strong>{formatServicePrice(service.price)}</strong>
              </div>

              {/* VALIDAÇÃO */}

              {validation && (
                <p className="form-error" role="alert">
                  {validation}
                </p>
              )}

              {/* BOTÃO WHATSAPP */}

              <button
                className="primary-btn submit-btn"
                type="submit"
              >
                <MessageCircle size={21} />
                {IS_DEMO ? "PRÉVIA DA MENSAGEM" : "CONTINUAR NO WHATSAPP"}
                <ArrowRight size={18} />
              </button>

              <div className="booking-status" role="status">
                {demoMessage && (
                  <div className="form-success">
                    <strong>Simulação de agendamento</strong>
                    <p className="booking-preview">{demoMessage}</p>
                  </div>
                )}
                {fallbackLink && (
                  <p className="form-success">
                    Mensagem pronta para envio. Envie pelo WhatsApp e aguarde a confirmação.
                    {" "}<a
                      href={fallbackLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => {
                        if (isBookableSlot(date, time, new Date())) return;
                        event.preventDefault();
                        setFallbackLink(null);
                        setTime("");
                        setValidation("Esse horário já passou. Escolha outro horário.");
                      }}
                    >
                      Abrir WhatsApp manualmente (nova aba)
                    </a>
                  </p>
                )}
              </div>

              <p className="small-disclaimer" id="booking-confirmation">
                <ShieldCheck size={16} />
                <span>
                  {IS_DEMO
                    ? "Modo demonstrativo. Nenhuma solicitação é enviada."
                    : "Envie a mensagem pelo WhatsApp e aguarde a confirmação da barbearia."}
                </span>
              </p>
            </form>

            <p className="editable-note">
              {IS_DEMO ? "Os horários exibidos são exemplos." : "Os horários são sugestões. Consulte a disponibilidade pelo WhatsApp."}
            </p>
          </section>
        )}

        {/* =========================
            PÁGINA SERVIÇOS
        ========================= */}

        {tab === "servicos" && (
          <section className="section services-page">
            <div className="section-top">
              <span className="eyebrow section-eyebrow">
                CUIDADO EM CADA DETALHE
                <span className="section-ornament section-ornament--scissors" aria-hidden="true">
                  <Scissors size={23} />
                </span>
              </span>

              <h1>
                Os nossos <em>serviços</em>
              </h1>

              <p>
                Escolha seu atendimento favorito e peça um
                horário com apenas alguns toques.
              </p>
            </div>

            {SERVICES.map((s, i) => (
              <article className="service-card" key={s.id}>
                <div className="service-head">
                  <span className="service-number">
                    0{i + 1}
                  </span>
                  <Scissors size={22} />
                </div>

                <h2>{s.name}</h2>

                <p>{s.description}</p>

                <div className="service-card-footer">
                  <div>
                    <strong>{formatServicePrice(s.price)}</strong>

                    <small>
                      <Clock3 size={13} />
                      {BRAND.catalogConfirmed ? `${s.minutes} minutos` : `${s.minutes} minutos · exemplo`}
                    </small>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate("agendar", s.id)}
                    aria-label={`Agendar ${s.name}`}
                  >
                    <ArrowRight size={22} />
                  </button>
                </div>
              </article>
            ))}

            <p className="editable-note">
              {IS_DEMO ? "Valores e durações ilustrativos." : "Consulte valores e durações pelo WhatsApp."}
            </p>
          </section>
        )}

        {/* =========================
            PÁGINA PERFIL
        ========================= */}

        {tab === "perfil" && (
          <section className="section profile-page">
            <div className="section-top">
              <span className="eyebrow">
                SEU ESPAÇO
              </span>

              <h1>
                Área do <em>cliente</em>
              </h1>

              <p>
                Na primeira versão, você pode solicitar
                agendamentos sem criar uma conta.
              </p>
            </div>

            <div className="profile-card">
              <div className="profile-icon">
                <UserRound size={34} />
              </div>

              <h2>
                Sem cadastro, sem complicação.
              </h2>

              <p>
                {IS_DEMO
                  ? "Escolha um serviço e simule um pedido de agendamento."
                  : "Envie a solicitação pelo WhatsApp da barbearia. Para consultar ou alterar um pedido, use a mesma conversa."}
              </p>

              <button
                type="button"
                className="primary-btn"
                onClick={() => navigate("agendar")}
              >
                FAZER AGENDAMENTO
                <ArrowRight size={18} />
              </button>
            </div>


          </section>
        )}

        {/* =========================
            RODAPÉ
        ========================= */}

        <footer className="footer">
          <strong>{BRAND.name.toUpperCase()}</strong>
          {BRAND.address && (
            <p className="footer-icons"><MapPin size={14} />{BRAND.address}</p>
          )}
          {BRAND.instagramUrl && (
            <div className="social-row">
              <Instagram size={17} />
              <a href={BRAND.instagramUrl}>Instagram</a>
            </div>
          )}

          <small>
            © {BRAND.name}
          </small>
        </footer>
      </main>

      {/* =========================
          MENU INFERIOR
      ========================= */}

      <nav
        className="bottom-nav"
        aria-label="Navegação principal"
      >
        {tabs.map(({ id, label, Icon }) => (
          <Link
            key={id}
            href={PATHS[id]}
            aria-current={tab === id ? "page" : undefined}
            className={`nav-tab ${
              tab === id ? "active" : ""
            }`}
          >
            <Icon
              size={23}
              strokeWidth={tab === id ? 2.3 : 1.9}
            />

            <span>{label}</span>
          </Link>
        ))}
      </nav>

    </div>
  );
}
