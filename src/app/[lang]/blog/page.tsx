import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PostList } from "@/components/post-list";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { getPosts } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.blog.title, description: t.blog.lead };
}

export default async function BlogPage() {
  const locale = await getLocale();
  const t = await getDictionary();
  const posts = await getPosts();

  return (
    <>
      <PageHeader title={t.blog.title} lead={t.blog.lead} />
      <div className="container-page py-14 sm:py-20">
        {posts.length === 0 ? (
          <p className="border border-dashed border-line px-6 py-14 text-center text-lg text-ink-soft">{t.blog.empty}</p>
        ) : (
          <PostList posts={posts} locale={locale} readLabel={t.blog.read} />
        )}
      </div>
    </>
  );
}
