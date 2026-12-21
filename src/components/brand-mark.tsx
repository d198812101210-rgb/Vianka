import Link from "next/link";
import Image from "next/image";
import mark from "@/app/icon.svg";

export function BrandMark({ href, name, suffix }: { href: string; name: string; suffix: string }) {
  return (
    <Link href={href} className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap">
      <Image src={mark} width={47} height={47} alt="" className="w-10 sm:w-12" unoptimized />
      <span className="grid gap-1">
        <span className="font-serif text-[1.4rem] leading-none font-semibold tracking-[-.045em] sm:text-[1.65rem]">
          {name}
        </span>
        <span className="pl-0.5 text-[.59rem] leading-none font-bold tracking-[.34em] text-teal uppercase">
          {suffix}
        </span>
      </span>
    </Link>
  );
}
