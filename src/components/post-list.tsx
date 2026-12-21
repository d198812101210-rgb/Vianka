import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/lib/paths";
import type { Post } from "@/lib/types";

export function localizedPost(post: Post, locale: Locale) {
  const es = locale === "es";
  return {
    title: (es && post.title_es) || post.title_en,
    excerpt: (es && post.excerpt_es) || post.excerpt_en,
    body: (es && post.body_es) || post.body_en,
  };
}

export function formatDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(new Date(value));
}

export function PostList({
  posts,
  locale,
  readLabel,
  className = "",
  reveal = false,
}: {
  posts: Post[];
  locale: Locale;
  readLabel: string;
  className?: string;
  reveal?: boolean;
}) {
  return (
    <ul className={`grid gap-10 md:grid-cols-3 ${className}`}>
      {posts.map((post) => {
        const { title, excerpt } = localizedPost(post, locale);
        const href = localePath(locale, `/blog/${post.slug}`);
        return (
          <li key={post.id} data-reveal={reveal ? "post" : undefined} className="flex flex-col border-t border-line pt-5">
            <time dateTime={post.published_at} className="text-sm text-ink-soft">
              {formatDate(post.published_at, locale)}
            </time>
            <h3 className="mt-2 text-2xl">
              <Link href={href} className="hover:text-teal">
                {title}
              </Link>
            </h3>
            {excerpt && <p className="mt-3 flex-1 text-ink-soft">{excerpt}</p>}
            <Link href={href} className="link-arrow mt-4" aria-label={`${readLabel}: ${title}`}>
              {readLabel} <span aria-hidden>→</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
