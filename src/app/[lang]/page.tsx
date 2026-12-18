import Link from "next/link";
import { Seal } from "@/components/seal";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { getPosts } from "@/lib/data";
import { localePath } from "@/lib/paths";
import { PostList } from "@/components/post-list";

export default async function HomePage() {
  const locale = await getLocale();
  const t = await getDictionary();
  const h = t.home;
  const p = (path: string) => localePath(locale, path);
  const posts = await getPosts(3);

  const audienceLinks: Record<string, string> = {
    families: p("/directory"),
    business: p("/certification"),
    responders: p("/first-responders"),
  };

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="eyebrow">{h.eyebrow}</p>
            <h1 className="mt-4 text-[2.5rem] leading-[1.08] sm:text-6xl">{h.title}</h1>
            <p className="mt-6 max-w-xl text-lg text-ink-soft sm:text-xl">{h.lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={p("/directory")} className="btn-primary">
                {h.ctaFind}
              </Link>
              <Link href={p("/certification")} className="btn-outline">
                {h.ctaCertify}
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink-soft">
              {h.conditions.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-clay" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div aria-hidden className="absolute inset-6 -z-10 translate-x-5 translate-y-5 bg-clay-wash" />
            <div className="border border-line bg-paper p-8 sm:p-10">
              <Seal id="hero" ringText="TRAVEL KIND · SENSORY INCLUSIVE · CERTIFIED ·" className="mx-auto w-full max-w-[260px]" title={`${t.brand.name} ${t.brand.suffix}`} />
            </div>
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section className="border-b border-line">
        <div className="container-page py-16 sm:py-20">
          <h2 className="max-w-2xl text-3xl sm:text-4xl">{h.audiencesTitle}</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {h.audiences.map((a, i) => (
              <li key={a.key} className="flex flex-col border-t-2 border-ink pt-5">
                <span className="font-serif text-sm text-clay">0{i + 1}</span>
                <h3 className="mt-2 text-2xl">{a.title}</h3>
                <p className="mt-3 flex-1 text-ink-soft">{a.body}</p>
                <Link href={audienceLinks[a.key]} className="link-arrow mt-5">
                  {a.link} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Founder story */}
      <section className="border-b border-line bg-teal text-paper">
        <div className="container-page grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-clay-wash">{h.storyEyebrow}</p>
            <h2 className="mt-4 text-3xl sm:text-[2.6rem]">{h.storyTitle}</h2>
          </div>
          <div className="space-y-5 text-lg text-paper/90">
            {h.story.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <p className="pt-2 font-serif italic text-paper">— {h.storySignature}</p>
            <Link href={p("/about")} className="inline-block pt-2 font-semibold text-paper underline decoration-paper/40 underline-offset-4 hover:decoration-paper">
              {h.storyLink} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Certification process */}
      <section className="border-b border-line">
        <div className="container-page py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="text-3xl sm:text-4xl">{h.processTitle}</h2>
            <Link href={p("/certification#apply")} className="btn-outline self-start sm:self-auto">
              {h.processCta}
            </Link>
          </div>
          <ol className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {h.process.map((step, i) => (
              <li key={step.title} className="bg-paper p-6">
                <span className="font-serif text-4xl text-teal">{i + 1}</span>
                <h3 className="mt-4 text-xl">{step.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Directory + Courses */}
      <section className="border-b border-line">
        <div className="container-page grid md:grid-cols-2 md:divide-x md:divide-line">
          <div className="py-16 md:pr-12">
            <p className="eyebrow">{t.nav.directory}</p>
            <h2 className="mt-3 text-3xl">{h.directoryTitle}</h2>
            <p className="mt-4 text-ink-soft">{h.directoryBody}</p>
            <Link href={p("/directory")} className="link-arrow mt-6">
              {h.directoryCta} <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="border-t border-line py-16 md:border-t-0 md:pl-12">
            <p className="eyebrow">{t.courses.soon}</p>
            <h2 className="mt-3 text-3xl">{h.coursesTitle}</h2>
            <p className="mt-4 text-ink-soft">{h.coursesBody}</p>
            <Link href={p("/courses")} className="link-arrow mt-6">
              {h.coursesCta} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* First responders */}
      <section className="border-b border-line bg-paper-deep">
        <div className="container-page grid gap-8 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">{h.respondersEyebrow}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">{h.respondersTitle}</h2>
          </div>
          <div>
            <p className="text-lg text-ink-soft">{h.respondersBody}</p>
            <Link href={p("/first-responders#request")} className="btn-primary mt-7">
              {h.respondersCta}
            </Link>
          </div>
        </div>
      </section>

      {/* Journal */}
      {posts.length > 0 && (
        <section>
          <div className="container-page py-16 sm:py-20">
            <div className="flex items-end justify-between gap-6">
              <h2 className="text-3xl sm:text-4xl">{h.journalTitle}</h2>
              <Link href={p("/blog")} className="link-arrow">
                {h.journalAll} <span aria-hidden>→</span>
              </Link>
            </div>
            <PostList posts={posts} locale={locale} readLabel={t.blog.read} className="mt-10" />
          </div>
        </section>
      )}
    </>
  );
}
