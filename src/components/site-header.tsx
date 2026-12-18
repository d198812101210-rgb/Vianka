import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { localePath } from "@/lib/paths";
import { BrandMark } from "./brand-mark";
import { LanguageSwitch } from "./language-switch";
import { MainNav } from "./main-nav";

export async function SiteHeader() {
  const locale = await getLocale();
  const t = await getDictionary();
  const p = (path: string) => localePath(locale, path);

  const items = [
    { href: p("/directory"), label: t.nav.directory },
    { href: p("/certification"), label: t.nav.certification },
    { href: p("/first-responders"), label: t.nav.firstResponders },
    { href: p("/courses"), label: t.nav.courses },
    { href: p("/blog"), label: t.nav.blog },
    { href: p("/about"), label: t.nav.about },
  ];

  return (
    <header className="relative border-b border-line bg-paper">
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <BrandMark href={p("")} name={t.brand.name} suffix={t.brand.suffix} />
        <MainNav
          items={items}
          cta={{ href: p("/certification#apply"), label: t.nav.getCertified }}
          menuLabel={t.nav.menu}
          languageSwitch={
            <LanguageSwitch
              target={locale === "en" ? "es" : "en"}
              label={t.nav.switchLabel}
              ariaLabel={t.nav.switchLang}
            />
          }
        />
      </div>
    </header>
  );
}
