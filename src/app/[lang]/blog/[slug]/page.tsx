import { alternates } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { PageMotion } from "@/components/page-motion";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatDate, localizedPost } from "@/components/post-list";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { getPost, getPosts } from "@/lib/data";
import { localePath } from "@/lib/paths";

// Cache Components needs at least one param at build time; a placeholder is used
// until the first post is published (it renders the 404 page).
const PLACEHOLDER = "__no-posts__";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts?.length ? posts.map((post) => ({ slug: post.slug })) : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const { title, excerpt } = localizedPost(post, await getLocale());
  return {
    alternates: alternates(await getLocale(), `/blog/${encodeURIComponent(slug)}`),
    title,
    description: excerpt ?? undefined,
  };
}

export default function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  return (
    <Suspense fallback={<div className="container-page min-h-[50vh] py-20" />}>
      <PostContent params={params} />
    </Suspense>
  );
}

async function PostContent({ params }: Pick<PageProps<"/[lang]/blog/[slug]">, "params">) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = await getDictionary();
  const post = await getPost(slug);
  if (post === undefined)
    return (
      <p className="container-page py-20" role="alert">
        {t.blog.unavailable}
      </p>
    );
  if (!post) notFound();
  const { title, body } = localizedPost(post, locale);

  return (
    <PageMotion>
      <article className="container-page max-w-3xl py-14 sm:py-20">
        <header className="page-intro">
          <Link href={localePath(locale, "/blog")} className="link-arrow">
            <span aria-hidden>←</span> {t.blog.back}
          </Link>
          <time dateTime={post.published_at} className="mt-10 block text-sm text-ink-soft">
            {formatDate(post.published_at, locale)}
          </time>
          <h1 className="mt-3 text-4xl sm:text-5xl">{title}</h1>
        </header>
        {post.cover_url && (
          <div data-reveal="sweep" className="relative mt-10 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element -- covers come from any host the client pastes in */}
            <img src={post.cover_url} alt="" className="aspect-[16/9] w-full object-cover" />
          </div>
        )}
        <div className="mt-10 space-y-6 text-lg leading-relaxed">
          <PostBody body={body} />
        </div>
      </article>
    </PageMotion>
  );
}

/** Plain-text body: blank lines separate paragraphs, lines starting with "## " are subheadings. */
function PostBody({ body }: { body: string }) {
  return body
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, i) =>
      block.startsWith("## ") ? (
        <h2 data-reveal="title" key={i} className="pt-4 text-2xl sm:text-3xl">
          {block.slice(3)}
        </h2>
      ) : (
        <p data-reveal="text" key={i}>{block}</p>
      ),
    );
}
