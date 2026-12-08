import { BarberApp } from "@/components/barber-app";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/servicos",
  "Serviços",
  "Conheça os serviços de corte masculino, barba e corte com barba da barbearia."
);

export default function Page() {
  return <BarberApp />;
}
