import { makeWhatsAppLink } from "./whatsapp";

export const BRAND = {
  name: "Barbearia",
  history: "A tradição da barbearia começa na cadeira: uma boa conversa, um corte feito com cuidado e atenção aos detalhes. É esse jeito de atender que inspira nosso trabalho, do corte clássico ao acabamento da barba.",
  address: "",
  mapEmbedUrl: "",
  mapCoordinates: "",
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
export const IS_DEMO = !WHATSAPP_NUMBER;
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