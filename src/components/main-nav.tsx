"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type NavItem = { href: string; label: string };

export function MainNav({
  items,
  cta,
  menuLabel,
  languageSwitch,
}: {
  items: NavItem[];
  cta: NavItem;
  menuLabel: string;
  languageSwitch: React.ReactNode;
}) {
  const pathname = usePathname();
  // The menu remembers the path it was opened on, so it closes itself after navigating.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav aria-label="Main" className="hidden lg:block">
        <ul className="flex items-center gap-7 text-[0.9375rem]">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="text-ink-soft hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-clay aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="hidden items-center gap-5 lg:flex">
        {languageSwitch}
        <Link href={cta.href} className="btn-primary py-2.5">
          {cta.label}
        </Link>
      </div>

      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-sm border border-line px-3 py-2 text-sm font-semibold lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpenedOn(open ? null : pathname)}
      >
        <span aria-hidden className="flex w-4 flex-col gap-[3px]">
          <span className="h-[2px] bg-ink" />
          <span className="h-[2px] bg-ink" />
          <span className="h-[2px] bg-ink" />
        </span>
        {menuLabel}
      </button>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full z-20 border-b border-line bg-paper lg:hidden">
          <nav aria-label="Main" className="container-page py-4">
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="block py-3 text-lg aria-[current=page]:font-semibold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-4 pt-4">
              {languageSwitch}
              <Link href={cta.href} className="btn-primary">
                {cta.label}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
