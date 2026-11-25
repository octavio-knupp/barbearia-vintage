import { BarberApp } from "@/components/barber-app";
import { SERVICES } from "@/lib/config";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/agendar",
  "Agendar horário",
  "Escolha o serviço e o horário desejado, envie sua solicitação pelo WhatsApp e aguarde a confirmação do barbeiro."
);

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ servico?: string | string[] }>;
}) {
  const { servico } = await searchParams;
  const initialServiceId = typeof servico === "string" && SERVICES.some(({ id }) => id === servico) ? servico : undefined;
  return <BarberApp key={initialServiceId} initialServiceId={initialServiceId} />;
}
