import { showExamples } from "@/lib/preview";
import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { localePath } from "@/lib/paths";
import { BrandMark } from "./brand-mark";

export async function SiteFooter() {
  const locale = await getLocale();
  const t = await getDictionary();
  const p = (path: string) => localePath(locale, path);

  const explore = [
    { href: p("/directory"), label: t.nav.directory },
    { href: p("/courses"), label: t.nav.courses },
    { href: p("/blog"), label: t.nav.blog },
    { href: p("/about"), label: t.nav.about },
    ...(showExamples ? [{ href: p("#kit"), label: t.highlights.kit }] : []),
  ];
  const business = [
    { href: p("/certification"), label: t.nav.certification },
    { href: p("/first-responders"), label: t.nav.firstResponders },
    ...(showExamples ? [{ href: p("#plans"), label: t.plans.label }] : []),
    { href: p("#faq"), label: t.highlights.faqLabel },
    { href: p("/about#contact"), label: t.about.contactTitle },
  ];

  return (
    <footer className="mt-auto border-t border-line bg-paper-deep">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <BrandMark href={p("")} name={t.brand.name} suffix={t.brand.suffix} />
          <p className="mt-4 text-ink-soft">{t.brand.tagline}</p>
        </div>
        <FooterColumn title={t.footer.explore} links={explore} />
        <FooterColumn title={t.footer.forBusiness} links={business} />
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-ink-soft md:flex-row md:justify-between">
          <p>
            © {/* Static year keeps the footer prerenderable; update yearly or on launch. */}2026{" "}
            {t.brand.name} {t.brand.suffix}. {t.footer.rights}
          </p>
          <p className="max-w-xl md:text-right">{t.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-ink">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-ink-soft hover:text-ink">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
