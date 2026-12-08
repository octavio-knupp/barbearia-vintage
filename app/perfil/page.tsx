import { BarberApp } from "@/components/barber-app";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/perfil",
  "Área do cliente",
  "Saiba como solicitar, consultar ou alterar um pedido de agendamento com a barbearia pelo WhatsApp."
);

export default function Page() {
  return <BarberApp />;
}
