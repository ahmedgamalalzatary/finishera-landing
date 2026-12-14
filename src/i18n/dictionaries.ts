import { ar } from "./ar";
import type { Locale } from "./config";
import { en, type Dict } from "./en";

const dictionaries: Record<Locale, Dict> = { ar, en };

export const getDictionary = (locale: Locale) => dictionaries[locale];
