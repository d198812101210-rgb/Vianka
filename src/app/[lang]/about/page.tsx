import { PageMotion } from "@/components/page-motion";
import { StoryRoute } from "@/components/icons";
import { alternates } from "@/lib/metadata";
import type { Metadata } from "next";
import { FormSection } from "@/components/form-section";
import { InquiryForm } from "@/components/inquiry-form";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { formLabels } from "@/lib/form-labels";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return {
    alternates: alternates(await getLocale(), "/about"),
    title: t.about.eyebrow,
    description: t.about.missionBody,
  };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const t = await getDictionary();
  const a = t.about;

  return (
    <PageMotion>
      <article className="border-b border-line">
        <div className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.5fr]">
          <header className="page-intro">
            <p className="eyebrow">{a.eyebrow}</p>
            <h1 className="mt-3 text-4xl sm:text-5xl">{a.title}</h1>
            <StoryRoute />
          </header>
          <div className="space-y-6 text-lg sm:text-xl">
            {a.story.map((para, i) => (
              <p
                data-reveal="text"
                key={para}
                className={i === 0 ? "font-serif text-2xl leading-snug sm:text-[1.75rem]" : "text-ink-soft"}
              >
                {para}
              </p>
            ))}
            <p data-reveal="signature" className="font-serif italic">— {a.signature}</p>
          </div>
        </div>
      </article>

      <section className="bg-teal text-paper">
        <div data-reveal="heading" className="container-page py-16 sm:py-20">
          <h2 className="text-[0.8125rem] font-sans font-semibold uppercase tracking-[0.14em] text-clay-wash">
            {a.missionTitle}
          </h2>
          <p className="mt-5 max-w-4xl font-serif text-3xl leading-snug sm:text-4xl">{a.missionBody}</p>
        </div>
      </section>

      <FormSection id="contact" title={a.contactTitle} lead={a.contactLead}>
        <InquiryForm type="contact" locale={locale} labels={formLabels(t)} submitLabel={t.form.submit} />
      </FormSection>
    </PageMotion>
  );
}
