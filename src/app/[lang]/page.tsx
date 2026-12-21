import { PageMotion } from "@/components/page-motion";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { PlanSection } from "@/components/plan-section";
import { CourseList } from "@/components/course-list";
import { VenueList } from "@/components/venue-list";
import { showExamples } from "@/lib/preview";
import { sampleVenues } from "@/lib/sample-venues";
import Image from "next/image";
import Link from "next/link";
import { FlightPath, Icon, StoryRoute } from "@/components/icons";
import { Seal } from "@/components/seal";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { getPosts, getVenues } from "@/lib/data";
import { localePath } from "@/lib/paths";
import { PostList } from "@/components/post-list";

const audiences = {
  families: { path: "/directory", icon: "families" },
  business: { path: "/certification", icon: "business" },
  responders: { path: "/first-responders", icon: "responders" },
} as const;

export default async function HomePage() {
  const locale = await getLocale();
  const t = await getDictionary();
  const h = t.home;
  const p = (path: string) => localePath(locale, path);
  const [posts, venues] = await Promise.all([getPosts(3), getVenues(3)]);
  const demo = showExamples && venues?.length === 0;
  const featured = demo ? sampleVenues : venues;
  const copy = t.highlights;

  return (
    <PageMotion home>
      <section className="hero">
        <HeroSlideshow labels={h.slideshow} />
        <div className="container-page relative">
          <FlightPath />
          <div className="hero-copy">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#e49b39]" />
              {h.eyebrow}
            </p>
            <h1>
              {h.title}{" "}
              <em>
                {h.accent}
                <svg aria-hidden="true" viewBox="0 0 310 20" preserveAspectRatio="none">
                  <path d="M1 17C48 1 199-6 308 13Q313 17 300 16C173 6 79 11 8 20Z" fill="#efb34f" />
                </svg>
              </em>
            </h1>
            <p className="hero-lead">{h.lead}</p>
            <div className="flex flex-wrap gap-3">
              <Link href={p("/directory")} className="btn-primary">
                <Icon name="pin" />
                {h.ctaFind}
              </Link>
              <a href="#programs" className="btn-outline">
                {h.explore}
                <Icon name="down" size={18} />
              </a>
            </div>
          </div>
        </div>
        <svg className="hero-wave" aria-hidden="true" viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path fill="var(--color-paper)" d="M0 30C360 103 805 -18 1090 7Q1335 22 1440 49V70H0Z" />
        </svg>
      </section>

      <section
        id="programs"
        aria-label={h.explore}
        className="container-page scroll-mt-6 pt-6 pb-16 sm:pb-24"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {h.audiences.map((a) => {
            const item = audiences[a.key as keyof typeof audiences];
            return (
              <Link data-reveal="program" href={p(item.path)} key={a.key} className={`audience ${a.key}`}>
                <span className="audience-icon">
                  <Icon name={item.icon} size={29} />
                </span>
                <div>
                  <h2>{a.title}</h2>
                  <p>{a.body}</p>
                  <span className="inline-flex items-center gap-2 text-[.94rem] font-semibold">
                    {a.link} <Icon name="arrow" size={18} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {featured && featured.length > 0 && (
        <section id="places" className="border-y border-line bg-paper-deep/60 py-14 sm:py-20">
          <div className="container-page">
            <div data-reveal="heading" className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="eyebrow">{t.nav.directory}</p>
                <h2 className="section-title">{copy.places}</h2>
                {demo && <p className="mt-4 text-base text-ink-soft">{t.directory.demoNotice}</p>}
              </div>
              <Link className="link-arrow" href={p("/directory")}>
                {t.home.audiences[0].link}
                <Icon name="arrow" />
              </Link>
            </div>
            <VenueList venues={featured} labels={t} locale={locale} demo={demo} heading="h3" />
            {showExamples && (
              <details data-reveal="question" className="group mt-8 border-t border-line pt-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                  <span>
                    <span className="eyebrow block">{copy.cityLabel}</span>
                    <span className="mt-2 block font-serif text-2xl font-medium">{copy.cityTitle}</span>
                  </span>
                  <span className="group-open:rotate-45">
                    <Icon name="plus" size={25} />
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl text-ink-soft">{copy.cityBody}</p>
                <Link className="link-arrow mt-4" href={p("/about#contact")}>
                  {copy.cityLink}
                  <Icon name="arrow" size={18} />
                </Link>
              </details>
            )}
          </div>
        </section>
      )}

      <section className="container-page grid items-center gap-9 py-16 md:grid-cols-2 md:gap-16 sm:py-24">
        <div className="relative">
          <div data-reveal="window" className="overflow-hidden rounded-3xl">
            <Image
              src="/images/hotel-team.webp"
              width={1200}
              height={800}
              alt={t.certification.photoAlt}
              className="aspect-[1.4] object-cover"
              sizes="(min-width:768px) 46vw, 100vw"
            />
          </div>
          <div data-reveal="seal" className="home-seal absolute -bottom-5 right-4 w-[28%] rounded-full bg-paper p-1">
            <Seal id="home" ringText={t.certification.ring} />
          </div>
        </div>
        <div>
          <div data-reveal="heading">
            <p className="eyebrow">{t.certification.eyebrow}</p>
            <h2 className="section-title">{h.processTitle}</h2>
          </div>
          <ol className="my-7 grid gap-4">
            {h.process.map((step, index) => (
              <li data-reveal="step" key={step.title} className="relative flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-teal-wash text-sm font-bold text-teal-deep">
                  {index + 1}
                </span>
                <p className="text-ink-soft">
                  <strong className="text-ink">{step.title}</strong> {step.body}
                </p>
              </li>
            ))}
          </ol>
          {showExamples && (
            <details className="group mb-7 border-y border-line py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-teal">
                {copy.modules}
                <span className="group-open:rotate-45">
                  <Icon name="plus" />
                </span>
              </summary>
              <ol className="mt-4 grid list-inside list-decimal gap-2 text-base text-ink-soft marker:font-bold marker:text-teal sm:grid-cols-2">
                {copy.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ol>
            </details>
          )}
          <Link href={p("/certification")} className="btn-primary">
            {h.processCta}
            <Icon name="arrow" />
          </Link>
          {showExamples && (
            <a className="link-arrow mt-4 ml-4" href="#plans">
              {t.plans.label}
              <Icon name="down" size={16} />
            </a>
          )}
        </div>
      </section>

      <section className="bg-teal-wash">
        <div className="container-page grid items-center gap-9 py-16 md:grid-cols-2 md:gap-16 sm:py-24">
          <div data-reveal="heading">
            <p className="eyebrow">{h.respondersEyebrow}</p>
            <h2 className="section-title">{h.respondersTitle}</h2>
            <p className="mt-5 text-lg text-ink-soft">{h.respondersBody}</p>
            <Link href={p("/first-responders")} className="btn-primary mt-7">
              {h.respondersCta}
              <Icon name="arrow" />
            </Link>
          </div>
          <div data-reveal="sweep" className="relative overflow-hidden rounded-3xl">
            <Image
              src="/images/responder-support.webp"
              alt={t.responders.photoAlt}
              width={1200}
              height={800}
              sizes="(min-width:768px) 46vw, 100vw"
            />
          </div>
        </div>
      </section>

      <PlanSection />

      {showExamples && (
        <section
          id="kit"
          className="container-page grid items-center gap-10 py-16 md:grid-cols-2 md:gap-16 sm:py-24"
        >
          <div data-reveal="kit" className="overflow-hidden rounded-3xl">
            <Image
              src="/images/kit.webp"
              alt={copy.kitAlt}
              width={1200}
              height={800}
              sizes="(min-width:768px) 46vw, 100vw"
            />
          </div>
          <div data-reveal="heading">
            <p className="eyebrow">{copy.kitLabel}</p>
            <h2 className="section-title">{copy.kit}</h2>
            <p className="mt-5 text-lg text-ink-soft">{copy.kitText}</p>
            <p className="mt-4 text-ink-soft">{copy.kitMore}</p>
            <a className="link-arrow mt-6" href="#plans">
              {copy.kitLink}
              <Icon name="arrow" />
            </a>
          </div>
        </section>
      )}

      <section className="bg-teal-deep text-paper">
        <div className="container-page grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div data-reveal="heading">
            <p className="eyebrow text-[#ffcd80]">{h.storyEyebrow}</p>
            <h2 className="section-title">{h.storyTitle}</h2>
            <StoryRoute />
          </div>
          <div data-reveal="story" className="space-y-5 text-lg text-paper/95">
            {h.story.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <p className="font-serif text-xl italic">— {h.storySignature}</p>
            <Link
              href={p("/about")}
              className="inline-flex items-center gap-2 font-semibold underline underline-offset-4"
            >
              {h.storyLink}
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div data-reveal="heading" className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">{t.nav.courses}</p>
            <h2 className="section-title">{h.coursesTitle}</h2>
            <p className="mt-4 max-w-2xl text-ink-soft">{h.coursesBody}</p>
          </div>
          <Link href={p("/courses")} className="link-arrow">
            {h.coursesCta}
            <Icon name="arrow" />
          </Link>
        </div>
        <CourseList home />
      </section>

      <section className="bg-paper-deep py-14 sm:py-16">
        <div data-reveal="heading" className="container-page">
          <p className="eyebrow">{t.nav.blog}</p>
          {posts?.length ? (
            <>
              <h2 className="section-title">{h.journalTitle}</h2>
              <PostList posts={posts} locale={locale} readLabel={t.blog.read} className="mt-10" />
            </>
          ) : (
            <>
              <h2 className="section-title max-w-3xl">{t.blog.guideTitle}</h2>
              <p className="mt-4 max-w-2xl text-lg text-ink-soft">{t.blog.questions[0]}</p>
            </>
          )}
          <Link href={p("/blog")} className="link-arrow mt-5">
            {h.journalAll}
            <Icon name="arrow" />
          </Link>
        </div>
      </section>

      <section id="faq" className="container-page grid gap-8 py-16 sm:py-24 lg:grid-cols-[1fr_1.7fr]">
        <div data-reveal="heading">
          <p className="eyebrow">{copy.faqLabel}</p>
          <h2 className="section-title">{copy.faqTitle}</h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {copy.faqs.map((item) => (
            <details data-reveal="question" className="group" key={item.q}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-semibold">
                {item.q}
                <span className="text-teal group-open:rotate-45">
                  <Icon name="plus" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="bg-teal-wash py-12">
        <div data-reveal="contact" className="container-page flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-3xl sm:text-4xl">{copy.contact}</h2>
          <div className="flex flex-wrap gap-3">
            <Link href={p("/about#contact")} className="btn-outline">
              {copy.contactLink}
            </Link>
            <Link href={p("/certification#apply")} className="btn-primary">
              {copy.apply}
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>
    </PageMotion>
  );
}
