import type { Locale } from "@/i18n/config";

export function localePath(locale: Locale, path = "") {
  return `/${locale}${path}`;
}
