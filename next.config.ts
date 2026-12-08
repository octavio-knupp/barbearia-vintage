import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";
import { isValidWhatsAppNumber } from "./lib/whatsapp";

export default function configureNext(phase: string): NextConfig {
  const whatsAppNumber = process.env.NEXT_PUBLIC_BARBER_WHATSAPP;
  if (phase === PHASE_PRODUCTION_BUILD && whatsAppNumber && !isValidWhatsAppNumber(whatsAppNumber)) {
    throw new Error("Configure NEXT_PUBLIC_BARBER_WHATSAPP com 55 + DDD + número (somente dígitos) antes da build de produção.");
  }

  const devOrigin = phase === PHASE_DEVELOPMENT_SERVER ? process.env.DEV_ALLOWED_ORIGIN?.trim() : undefined;
  return {
    poweredByHeader: false,
    allowedDevOrigins: devOrigin ? [devOrigin] : undefined,
  };
}