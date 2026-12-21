import { PageMotion } from "@/components/page-motion";
import { alternates } from "@/lib/metadata";
import type { Metadata } from "next";
import { FormSection } from "@/components/form-section";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHeader } from "@/components/page-header";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { formLabels } from "@/lib/form-labels";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return {
    alternates: alternates(await getLocale(), "/first-responders"),
    title: t.responders.title,
    description: t.responders.lead,
  };
}

export default async function FirstRespondersPage() {
  const locale = await getLocale();
  const t = await getDictionary();
  const r = t.responders;

  return (
    <PageMotion>
      <PageHeader
        photo={{ src: "/images/responder-support.webp", alt: r.photoAlt, reveal: "sweep" }}
        eyebrow={r.eyebrow}
        title={r.title}
        lead={r.lead}
      >
        <a href="#request" className="btn-primary mt-8">
          {r.formTitle}
        </a>
      </PageHeader>

      <section className="border-b border-line">
        <div className="container-page py-16 sm:py-20">
          <h2 data-reveal="title" className="text-3xl sm:text-4xl">{r.modulesTitle}</h2>
          <ol className="mt-10 divide-y divide-line border-y border-line">
            {r.modules.map((m, i) => (
              <li data-reveal="number" key={m.title} className="grid gap-2 py-6 md:grid-cols-[4rem_1fr_1.6fr] md:gap-8">
                <span className="font-serif text-2xl text-clay">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl sm:text-2xl">{m.title}</h3>
                <p className="text-ink-soft">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="container-page grid gap-12 py-16 sm:py-20 md:grid-cols-2">
          <div>
            <h2 data-reveal="title" className="text-2xl sm:text-3xl">{r.whoTitle}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {r.who.map((w) => (
                <li data-reveal="tag" key={w} className="border border-ink/20 px-3 py-1.5 font-semibold">
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="heading">
            <h2 className="text-2xl sm:text-3xl">{r.formatTitle}</h2>
            <p className="mt-6 text-lg text-ink-soft">{r.formatBody}</p>
          </div>
        </div>
      </section>

      <FormSection id="request" title={r.formTitle} lead={r.formLead}>
        <InquiryForm
          type="training"
          locale={locale}
          labels={formLabels(t)}
          submitLabel={t.form.submitRequest}
        />
      </FormSection>
    </PageMotion>
  );
}
