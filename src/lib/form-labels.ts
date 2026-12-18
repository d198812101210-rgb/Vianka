import type { Dictionary } from "@/i18n/dictionaries/en";

/** The subset of the dictionary that client-side forms need. */
export const formLabels = (t: Dictionary) => ({
  form: t.form,
  categories: t.categories,
  countries: t.countries,
});
