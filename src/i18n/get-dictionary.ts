import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import en from "./dictionaries/en";
import es from "./dictionaries/es";

const dictionaries = { en, es };

/** Current locale from the `[lang]` root segment. Server-only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

export async function getDictionary() {
  return dictionaries[await getLocale()];
}
