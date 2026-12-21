"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Icon } from "./icons";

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
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <nav
      aria-label={menuLabel}
      className="flex items-center gap-3 min-[1240px]:flex-1"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="min-[1240px]:hidden">{languageSwitch}</div>
      <button
        ref={toggle}
        type="button"
        aria-label={menuLabel}
        aria-expanded={open}
        aria-controls="site-menu"
        className="grid size-10 place-items-center rounded-full bg-teal text-white min-[1240px]:hidden"
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <div id="site-menu" className={`site-menu ${open ? "flex" : "hidden"} min-[1240px]:flex`}>
        <ul className="flex flex-col min-[1240px]:mx-auto min-[1240px]:flex-row min-[1240px]:gap-[clamp(1rem,2vw,2.2rem)]">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={
                  pathname === item.href || pathname.startsWith(item.href + "/") ? "page" : undefined
                }
                className="block border-b border-line py-3 font-medium hover:text-teal aria-[current=page]:text-teal aria-[current=page]:underline aria-[current=page]:underline-offset-8 min-[1240px]:border-0 min-[1240px]:text-[.94rem]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden min-[1240px]:block">{languageSwitch}</div>
        <Link
          href={cta.href}
          className="btn-primary shrink-0 whitespace-nowrap py-3"
          onClick={() => setOpen(false)}
        >
          {cta.label} <Icon name="arrow" size={18} />
        </Link>
      </div>
    </nav>
  );
}
