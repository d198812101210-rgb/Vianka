import { PageMotion } from "@/components/page-motion";
import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PostList } from "@/components/post-list";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { getPosts } from "@/lib/data";
import { alternates } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return {
    alternates: alternates(await getLocale(), "/blog"),
    title: t.blog.title,
    description: t.blog.lead,
  };
}

export default async function BlogPage() {
  const locale = await getLocale();
  const t = await getDictionary();
  const posts = await getPosts();

  return (
    <PageMotion>
      <PageHeader icon="book" title={t.blog.title} lead={t.blog.lead} />
      <div className="container-page py-14 sm:py-20">
        {posts === null ? (
          <p role="alert">{t.blog.unavailable}</p>
        ) : posts.length === 0 ? (
          <section className="grid gap-8 md:grid-cols-2 md:gap-16">
            <div data-reveal="heading">
              <p className="eyebrow">{t.blog.guide}</p>
              <h2 className="section-title">{t.blog.guideTitle}</h2>
            </div>
            <ol className="space-y-5">
              {t.blog.questions.map((question, index) => (
                <li data-reveal="number" className="flex items-start gap-5 rounded-2xl bg-paper-deep p-5" key={question}>
                  <span className="font-serif text-2xl text-teal">0{index + 1}</span>
                  <p>{question}</p>
                </li>
              ))}
            </ol>
          </section>
        ) : (
          <PostList posts={posts} locale={locale} readLabel={t.blog.read} reveal />
        )}
      </div>
    </PageMotion>
  );
}
