import seo from "@/content/seo.json";

/** Search title/description per path (src/content/seo.json). Head only: visible copy is untouched. */
export type SeoEntry = { title: string; description: string; service?: { name: string; serviceType: string[] } };
const SEO = seo as unknown as Record<string, SeoEntry>;

export const SITE_URL = "https://zenithglobal.io";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export function seoFor(pathname: string): SeoEntry | undefined {
  return SEO[pathname.replace(/\/$/, "") || "/"];
}

export function canonicalFor(pathname: string): string {
  const p = pathname.replace(/\/$/, "");
  return p ? `${SITE_URL}${p}` : SITE_URL;
}
