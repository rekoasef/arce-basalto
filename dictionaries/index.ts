import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "./es";

export type { Dictionary };

/* Server-only by use: imported from server components, so the three languages never reach the client bundle. */
const loaders: Record<Locale, () => Promise<Dictionary>> = {
  es: () => import("./es").then((m) => m.default),
  en: () => import("./en").then((m) => m.default),
  it: () => import("./it").then((m) => m.default),
};

export const getDictionary = (locale: Locale) => loaders[locale]();
