import { makeWhatsAppLink } from "./whatsapp";

export const BRAND = {
  name: "LG Barber",
  barber: "Luan Guilherme",
  subtitle: "Tradição e estilo em cada corte.",
  footerSlogan: "Um bom corte. Um novo estilo.",
  logo: "/lg-barber-logo.png",
  portrait: "/images/luan-guilherme.jpg",
  biography: "Na LG Barber, cada atendimento é pensado para valorizar o seu estilo. Conheça o profissional e encontre o melhor horário para seu próximo corte.",
  address: "",
  instagramUrl: "",
  catalogConfirmed: false,
};

/** Valores e durações EXEMPLO. Ajustar com o barbeiro antes de publicar. */
export const SERVICES = [
  { id: "corte", name: "Corte masculino", price: 35, minutes: 40, description: "Um corte do seu jeito, com atenção aos detalhes." },
  { id: "barba", name: "Barba", price: 25, minutes: 30, description: "Contorno, acabamento e cuidado com a barba." },
  { id: "combo", name: "Corte + barba", price: 55, minutes: 70, description: "A experiência completa para renovar o visual." }
] as const;

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_BARBER_WHATSAPP || "";
export const formatBRL = (value: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
export function formatDateBR(date: string) {
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
}
export function formatServicePrice(value: number) {
  return BRAND.catalogConfirmed ? formatBRL(value) : `${formatBRL(value)} (exemplo)`;
}

export function getWhatsAppLink(message: string) {
  return makeWhatsAppLink(WHATSAPP_NUMBER, message);
}