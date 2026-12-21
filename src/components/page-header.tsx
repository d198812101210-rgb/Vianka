import Image from "next/image";
import type { ReactNode } from "react";
import { Icon } from "./icons";

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
  photo,
  icon,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
  photo?: { src: string; alt: string };
  icon?: "book" | "pin";
}) {
  return (
    <section className="bg-teal-wash">
      <div
        className={`container-page grid items-center gap-8 py-12 md:py-16 ${photo ? "md:grid-cols-2" : ""}`}
      >
        <div>
          {icon && (
            <div className="mb-5 grid size-14 place-items-center rounded-full bg-white text-teal">
              <Icon name={icon} size={28} />
            </div>
          )}
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="mt-3 max-w-4xl text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
          {lead && <p className="mt-5 max-w-2xl text-lg text-ink-soft sm:text-xl">{lead}</p>}
          {children}
        </div>
        {photo && (
          <Image
            src={photo.src}
            alt={photo.alt}
            width={1200}
            height={800}
            sizes="(min-width:768px) 46vw, 100vw"
            className="rounded-3xl"
            preload
          />
        )}
      </div>
    </section>
  );
}
