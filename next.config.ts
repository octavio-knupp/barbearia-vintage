import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { isValidWhatsAppNumber } from "./lib/whatsapp";

export default function configureNext(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD && !isValidWhatsAppNumber(process.env.NEXT_PUBLIC_BARBER_WHATSAPP)) {
    throw new Error("Configure NEXT_PUBLIC_BARBER_WHATSAPP com 55 + DDD + número (somente dígitos) antes da build de produção.");
  }

  return { poweredByHeader: false };
}