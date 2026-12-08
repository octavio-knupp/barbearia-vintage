import { BarberApp } from "@/components/barber-app";
import { BRAND } from "@/lib/config";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/",
  { absolute: `${BRAND.name} | Cortes e agendamento` },
  "Consulte os serviços e escolha um horário para seu próximo corte."
);

export default function HomePage() {
  return <BarberApp />;
}
