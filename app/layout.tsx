import type { Metadata, Viewport } from "next";
import { BRAND } from "@/lib/config";
import { getSiteOrigin } from "@/lib/site";
import "./globals.css";

const origin = getSiteOrigin();

export const metadata: Metadata = {
  metadataBase: origin,
  title: {
    default: `${BRAND.name} | Cortes e agendamento`,
    template: `%s | ${BRAND.name}`,
  },
  description: `Conheça a ${BRAND.name}, escolha seu serviço e solicite um horário pelo WhatsApp.`,
  robots: origin ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b1933",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
