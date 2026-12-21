import type { Locale } from "@/i18n/config";
import { localePath } from "./paths";

export const siteUrl = new URL(process.env.SITE_URL || "https://vianka.vercel.app");

export function alternates(locale: Locale, path = "") {
  return {
    canonical: localePath(locale, path),
    languages: { en: localePath("en", path), es: localePath("es", path) },
  };
}
