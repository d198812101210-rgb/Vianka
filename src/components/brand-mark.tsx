import Link from "next/link";

/** Text wordmark placeholder until the logo is designed. */
export function BrandMark({ href, name, suffix }: { href: string; name: string; suffix: string }) {
  return (
    <Link href={href} className="group inline-flex items-baseline gap-2">
      <span className="font-serif text-[1.375rem] font-semibold tracking-tight text-ink">{name}</span>
      <span className="rounded-[2px] border border-teal/50 px-1.5 py-px text-[0.625rem] font-bold uppercase tracking-[0.18em] text-teal">
        {suffix}
      </span>
    </Link>
  );
}
