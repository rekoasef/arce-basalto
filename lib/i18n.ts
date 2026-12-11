/* Locale config shared by the proxy, server components and the language switcher. */

export const locales = ["es", "en", "it"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/* Each language named in itself, for the switcher. */
export const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
  it: "Italiano",
};

/* BCP 47 tags for <html lang> and Open Graph. */
export const localeTags: Record<Locale, string> = {
  es: "es-AR",
  en: "en",
  it: "it",
};
