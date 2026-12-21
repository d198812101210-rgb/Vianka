import { plans } from "./plans";
import { showExamples } from "./preview";
import type { Dictionary } from "@/i18n/dictionaries/en";

/** The subset of the dictionary that client-side forms need. */
export const formLabels = (t: Dictionary) => ({
  form: t.form,
  messages: showExamples
    ? plans.map((plan) => ({
        id: plan.id,
        type: plan.id === "responders" ? "training" : "certification",
        text: t.plans.intro + " · " + t.plans[plan.id].title,
      }))
    : [],
  categories: t.categories,
  countries: t.countries,
});
