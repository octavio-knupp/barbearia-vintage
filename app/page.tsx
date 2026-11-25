import { BarberApp } from "@/components/barber-app";
import { BRAND } from "@/lib/config";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/",
  { absolute: `${BRAND.name} | ${BRAND.barber}` },
  `Conheça a barbearia de ${BRAND.barber}, consulte os serviços e solicite um horário pelo WhatsApp.`
);

export default function HomePage() {
  return <BarberApp />;
}
