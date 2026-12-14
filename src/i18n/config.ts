export const LOCALES = ["ar", "en"] as const;
export const DEFAULT_LOCALE = "ar";

export type Locale = (typeof LOCALES)[number];

export const hasLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
