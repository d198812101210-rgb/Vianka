"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { Icon } from "./icons";

export function LanguageSwitch({ target, ariaLabel }: { target: Locale; ariaLabel: string }) {
  const pathname = usePathname();
  return (
    <div className="flex items-center gap-2 text-sm font-semibold">
      <Icon name="globe" size={18} />
      {(["en", "es"] as const).map((lang) =>
        lang === target ? (
          <Link
            key={lang}
            href={pathname.replace(/^\/(en|es)/, "/" + target)}
            hrefLang={target}
            lang={target}
            aria-label={ariaLabel}
            className="py-3 text-ink-soft hover:underline"
          >
            {lang.toUpperCase()}
          </Link>
        ) : (
          <span key={lang} className="text-teal underline decoration-2 underline-offset-4">
            {lang.toUpperCase()}
          </span>
        ),
      )}
    </div>
  );
}
