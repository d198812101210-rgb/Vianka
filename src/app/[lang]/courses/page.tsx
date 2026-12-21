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
    alternates: alternates(await getLocale(), "/courses"),
    title: t.courses.title,
    description: t.courses.lead,
  };
}

export default async function CoursesPage() {
  const locale = await getLocale();
  const t = await getDictionary();
  const c = t.courses;

  return (
    <>
      <PageHeader icon="book" eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <section>
        <div className="container-page grid gap-8 py-16 sm:py-20 md:grid-cols-2">
          {c.items.map((course) => (
            <article
              key={course.title}
              className="flex min-w-0 flex-col rounded-3xl bg-paper-deep p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="eyebrow">{course.audience}</p>
                <span className="rounded-full bg-clay-wash px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-clay">
                  {c.soon}
                </span>
              </div>
              <h2 className="mt-5 text-3xl">{course.title}</h2>
              <p className="mt-3 text-ink-soft">{course.body}</p>
            </article>
          ))}
        </div>
      </section>
      <FormSection id="waitlist" title={c.formTitle} lead={c.formLead}>
        <InquiryForm
          type="course_waitlist"
          locale={locale}
          labels={formLabels(t)}
          submitLabel={t.form.submitWaitlist}
        />
      </FormSection>
    </>
  );
}
