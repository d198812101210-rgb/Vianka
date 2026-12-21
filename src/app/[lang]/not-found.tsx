import Link from "next/link";
import { PageMotion } from "@/components/page-motion";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { localePath } from "@/lib/paths";

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getDictionary();
  return (
    <PageMotion>
      <div className="page-intro container-page py-24 text-center sm:py-32">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{t.notFound.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">{t.notFound.body}</p>
        <Link href={localePath(locale, "")} className="btn-primary mt-8">
          {t.notFound.home}
        </Link>
      </div>
    </PageMotion>
  );
}
