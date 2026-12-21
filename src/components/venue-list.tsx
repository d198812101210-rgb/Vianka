import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import type { Venue } from "@/lib/types";
import { Icon } from "./icons";

export type VenueLabels = Pick<Dictionary, "directory" | "categories" | "features" | "countries">;

const images: Record<string, string> = {
  "demo-hotel": "/images/stay.webp",
  "demo-restaurant": "/images/cafe.webp",
  "demo-museum": "/images/museum.webp",
};

export function VenueList({
  venues,
  labels,
  locale,
  demo,
  heading: Heading = "h2",
}: {
  venues: Venue[];
  labels: VenueLabels;
  locale: Locale;
  demo: boolean;
  heading?: "h2" | "h3";
}) {
  const format = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {venues.map((venue) => {
        const summary = locale === "es" ? venue.summary_es || venue.summary_en : venue.summary_en;
        const photo = demo && images[venue.slug];
        return (
          <li
            data-reveal="place"
            key={venue.id}
            className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-line bg-white"
          >
            {photo && (
              <Image
                src={photo}
                alt=""
                width={840}
                height={560}
                className="aspect-[1.9] w-full object-cover"
                sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
              />
            )}
            <div className="flex flex-1 flex-col items-start gap-3 p-6">
              <p className="eyebrow">
                {demo && labels.directory.demoLabel + " · "}
                {labels.categories[venue.category]}
              </p>
              <Heading className="text-2xl">{venue.name}</Heading>
              <p className="flex items-center gap-1 text-sm text-ink-soft">
                <Icon name="pin" size={16} />
                {venue.city}, {labels.countries[venue.country]}
              </p>
              {summary && <p className="text-base text-ink-soft">{summary}</p>}
              {venue.features.length > 0 && (
                <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                  {venue.features.map((f) => (
                    <li
                      key={f}
                      className="rounded-full bg-teal-wash px-3 py-1 text-xs font-semibold text-teal-deep"
                    >
                      {labels.features[f]}
                    </li>
                  ))}
                </ul>
              )}
              {venue.certified_on && (
                <p className="text-sm text-ink-soft">
                  {labels.directory.certifiedSince} {format.format(new Date(venue.certified_on))}
                </p>
              )}
              {venue.website && /^https?:\/\//i.test(venue.website) && (
                <a
                  className="link-arrow text-sm"
                  href={venue.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {labels.directory.website}
                  <Icon name="arrow" size={16} />
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
