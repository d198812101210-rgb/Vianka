import { PageMotion } from "@/components/page-motion";
import { PlanSection } from "@/components/plan-section";
import { showExamples } from "@/lib/preview";
import { alternates } from "@/lib/metadata";
import type { Metadata } from "next";
import { FormSection } from "@/components/form-section";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHeader } from "@/components/page-header";
import { Seal } from "@/components/seal";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { formLabels } from "@/lib/form-labels";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return {
    alternates: alternates(await getLocale(), "/certification"),
    title: t.certification.title,
    description: t.certification.lead,
  };
}

export default async function CertificationPage() {
  const locale = await getLocale();
  const t = await getDictionary();
  const c = t.certification;

  return (
    <PageMotion>
      <PageHeader
        photo={{ src: "/images/hotel-team.webp", alt: c.photoAlt, reveal: "window" }}
        eyebrow={c.eyebrow}
        title={c.title}
        lead={c.lead}
      >
        {showExamples && (
          <a href="#plans" className="btn-outline mt-8 mr-3">
            {t.plans.label}
          </a>
        )}
        <a href="#apply" className="btn-primary mt-8">
          {c.formTitle}
        </a>
      </PageHeader>

      <section className="border-b border-line">
        <div className="container-page py-16 sm:py-20">
          <h2 data-reveal="title" className="text-3xl sm:text-4xl">{c.includedTitle}</h2>
          <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {c.included.map((item, i) => (
              <li data-reveal="number" key={item.title} className="grid grid-cols-[auto_1fr] gap-5">
                <span className="font-serif text-3xl leading-none text-clay">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl">{item.title}</h3>
                  <p className="mt-2 text-ink-soft">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line bg-teal-wash/60">
        <div className="container-page grid items-center gap-12 py-16 sm:py-20 md:grid-cols-[auto_1fr]">
          <div data-reveal="seal" className="relative mx-auto w-48 sm:w-56">
            <Seal id="cert" ringText={c.ring} title={`${t.brand.name} ${t.brand.suffix}`} />
          </div>
          <div data-reveal="heading" className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl">{c.badgeTitle}</h2>
            <p className="mt-4 text-lg text-ink-soft">{c.badgeBody}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container-page grid gap-12 py-16 sm:py-20 md:grid-cols-2">
          <div>
            <h2 data-reveal="title" className="text-2xl sm:text-3xl">{c.whoTitle}</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {c.who.map((w) => (
                <li data-reveal="question" key={w} className="py-3 text-lg">
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="heading">
            <h2 className="text-2xl sm:text-3xl">{c.pricingTitle}</h2>
            <p className="mt-6 text-lg text-ink-soft">{c.pricingBody}</p>
          </div>
        </div>
      </section>

      <PlanSection />
      <FormSection id="apply" title={c.formTitle} lead={c.formLead}>
        <InquiryForm
          type="certification"
          locale={locale}
          labels={formLabels(t)}
          submitLabel={t.form.submitApply}
        />
      </FormSection>
    </PageMotion>
  );
}
