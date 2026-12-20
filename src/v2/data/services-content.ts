import type { Service } from "./types";
import servicesJson from "@/content/services.json";

export const SERVICE_CONTENT = servicesJson as unknown as Service[];
export const serviceContentBySlug = (slug: string) => SERVICE_CONTENT.find((s) => s.slug === slug);
