import type { Metadata } from "next";

export const SITE_PATHS = ["/", "/agendar", "/servicos", "/perfil"] as const;
type SitePath = (typeof SITE_PATHS)[number];

export function getSiteOrigin(): URL | undefined {
  const configured = process.env.SITE_URL?.trim();
  if (!configured) return;

  try {
    const url = new URL(configured);
    if (
      (url.protocol === "https:" || url.protocol === "http:") &&
      !url.username &&
      !url.password &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash
    ) {
      return new URL(url.origin);
    }
  } catch {
    return;
  }
}

export function pageMetadata(
  path: SitePath,
  title: Metadata["title"],
  description: string
): Metadata {
  const origin = getSiteOrigin();
  return {
    title,
    description,
    alternates: origin ? { canonical: new URL(path, origin) } : undefined,
  };
}
