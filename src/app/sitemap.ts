import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getPosts } from "@/lib/data";
import { siteUrl } from "@/lib/metadata";
import { localePath } from "@/lib/paths";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const paths = [
    "",
    "/directory",
    "/certification",
    "/first-responders",
    "/courses",
    "/blog",
    "/about",
    ...(posts ?? []).map((post) => "/blog/" + encodeURIComponent(post.slug)),
  ];
  return paths.flatMap((path) => {
    const url = (lang: (typeof locales)[number]) => new URL(localePath(lang, path), siteUrl).href;
    return locales.map((lang) => ({
      url: url(lang),
      alternates: { languages: { en: url("en"), es: url("es") } },
    }));
  });
}
