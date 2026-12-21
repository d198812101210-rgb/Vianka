import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { plans } from "@/lib/plans";
import { localePath } from "@/lib/paths";
import { showExamples } from "@/lib/preview";
import { Icon } from "./icons";

export async function PlanSection() {
  if (!showExamples) return null;
  const locale = await getLocale();
  const t = (await getDictionary()).plans;
  return (
    <section id="plans" className="bg-paper-deep py-16 sm:py-20" aria-labelledby="plan-title">
      <div className="container-page">
        <div data-reveal="heading" className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{t.label}</p>
          <h2 className="section-title" id="plan-title">
            {t.title}
          </h2>
          <p className="mt-4 text-ink-soft">{t.note}</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => {
            const info = t[plan.id];
            const featured = plan.id === "venue";
            return (
              <article
                data-reveal="plan"
                key={plan.id}
                className={`flex min-w-0 flex-col rounded-3xl p-6 ${featured ? "border border-teal-deep bg-teal-deep text-paper" : "border border-line bg-paper"}`}
              >
                <span
                  className={`grid size-12 place-items-center rounded-full ${featured ? "bg-[#ffda98] text-ink" : "bg-teal-wash text-teal"}`}
                >
                  <Icon name={plan.icon} size={25} />
                </span>
                <h3 className="mt-5 text-2xl leading-tight sm:min-h-[2.5em]">{info.title}</h3>
                <div className="mt-5">
                  <p className="flex items-baseline gap-2 text-sm">
                    {plan.id !== "professional" && t.from}
                    <strong className="font-serif text-[2.6rem] leading-none tracking-tight">
                      ${plan.amount.toLocaleString("en-US")}
                    </strong>
                  </p>
                  <p className="mt-2 text-sm">{info.unit}</p>
                </div>
                <ul className="mt-6 mb-8 space-y-3 border-t border-current/20 pt-6 text-[.94rem] leading-snug">
                  {info.features.map((item) => (
                    <li className="flex gap-2" key={item}>
                      <Icon name="check" size={18} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={localePath(locale, `/${plan.page}?plan=${plan.id}#${plan.anchor}`)}
                  aria-label={t.ask + " · " + info.title}
                  className={`btn-outline mt-auto px-3 text-sm ${featured ? "border-paper bg-paper" : ""}`}
                >
                  {t.ask}
                  <Icon name="arrow" size={17} />
                </Link>
              </article>
            );
          })}
        </div>
        <p className="mt-8 text-center">
          {t.city}{" "}
          <Link className="link-arrow" href={localePath(locale, "/about#contact")}>
            {t.cityLink}
            <Icon name="arrow" size={17} />
          </Link>
        </p>
      </div>
    </section>
  );
}
