"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";

export function LanguageSwitch({
  target,
  label,
  ariaLabel,
}: {
  target: Locale;
  label: string;
  ariaLabel: string;
}) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");
  const href = `/${target}${rest ? `/${rest}` : ""}`;
  return (
    <Link
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={ariaLabel}
      className="text-sm font-semibold text-ink-soft underline decoration-line underline-offset-4 hover:text-ink"
    >
      {label}
    </Link>
  );
}
