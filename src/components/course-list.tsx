import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { localePath } from "@/lib/paths";
import { showExamples } from "@/lib/preview";
import { Icon } from "./icons";

export async function CourseList({ home = false }: { home?: boolean }) {
  const locale = await getLocale();
  const { courses, highlights } = await getDictionary();
  const Heading = home ? "h3" : "h2";
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {courses.items.map((course, index) => (
        <article
          data-reveal={home ? "course" : undefined}
          key={course.title}
          className={`flex min-w-0 flex-col rounded-3xl p-6 sm:p-9 ${index ? "bg-[#fff0d9]" : "bg-teal-wash"}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="eyebrow">{course.audience}</p>
            <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold">{courses.soon}</span>
          </div>
          <Heading className="mt-6 max-w-md text-3xl">{course.title}</Heading>
          <p className="mt-3 mb-6 text-ink-soft">{course.body}</p>
          {showExamples && (
            <div className="mt-auto border-t border-ink/15 pt-4">
              <p className="text-sm text-ink-soft">{highlights.courseNote}</p>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                <span>{index ? highlights.teamTime : highlights.familyTime}</span>
                <strong className="text-lg">{index ? "US$89" : "US$49"}</strong>
              </div>
            </div>
          )}
          <Link className="link-arrow mt-5 self-start" href={localePath(locale, "/courses#waitlist")}>
            {courses.formTitle}
            <Icon name="arrow" size={18} />
          </Link>
        </article>
      ))}
    </div>
  );
}
