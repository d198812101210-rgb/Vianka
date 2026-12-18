import type { Metadata } from "next";
import { DirectoryBrowser } from "@/components/directory-browser";
import { PageHeader } from "@/components/page-header";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { getVenues } from "@/lib/data";
import { localePath } from "@/lib/paths";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary();
  return { title: t.directory.title, description: t.directory.lead };
}

export default async function DirectoryPage() {
  const locale = await getLocale();
  const t = await getDictionary();
  const venues = await getVenues();

  return (
    <>
      <PageHeader eyebrow={t.nav.directory} title={t.directory.title} lead={t.directory.lead} />
      <div className="container-page py-12 sm:py-16">
        <DirectoryBrowser
          venues={venues}
          locale={locale}
          applyHref={localePath(locale, "/certification#apply")}
          labels={{
            directory: t.directory,
            categories: t.categories,
            features: t.features,
            countries: t.countries,
          }}
        />
      </div>
    </>
  );
}
