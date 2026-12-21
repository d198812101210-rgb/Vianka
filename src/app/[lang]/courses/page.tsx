import { PageMotion } from "@/components/page-motion";
import { CourseList } from "@/components/course-list";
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
    <PageMotion>
      <PageHeader icon="book" eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <section>
        <div className="container-page py-16 sm:py-20">
          <CourseList />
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
    </PageMotion>
  );
}
