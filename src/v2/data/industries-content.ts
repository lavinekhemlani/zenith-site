import type { IndustrySlug } from "./types";
import { industries as industriesJson, type IndustryRecord } from "@/content";

/**
 * Industries are content, not code. The records live in
 * /src/content/industries.json; this module only supplies imagery and the
 * lookups the templates use.
 */
export const INDUSTRY_IMAGE: Record<IndustrySlug, string> = {
  "lending-and-fintech":
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
  "infrastructure-and-energy":
    "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1600&q=80",
  "life-sciences-and-medtech":
    "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1600&q=80",
  "real-assets-and-shipping":
    "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=80",
  "asset-managers-and-funds":
    "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1600&q=80",
  "industrials-and-materials":
    "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=80",
  "ecommerce-and-dtc":
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80",
  "consumer-and-cpg":
    "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1600&q=80",
};

export const INDUSTRY_CONTENT: IndustryRecord[] = industriesJson;

export const industryContentBySlug = (slug: string) =>
  INDUSTRY_CONTENT.find((i) => i.slug === slug);
