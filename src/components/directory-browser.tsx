"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { countries, venueCategories, venueFeatures, type Venue } from "@/lib/types";

type Labels = Pick<Dictionary, "directory" | "categories" | "features" | "countries">;

export function DirectoryBrowser({
  venues,
  locale,
  labels,
  applyHref,
}: {
  venues: Venue[];
  locale: Locale;
  labels: Labels;
  applyHref: string;
}) {
  const t = labels.directory;
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [feature, setFeature] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return venues.filter(
      (v) =>
        (!q || v.name.toLowerCase().includes(q) || v.city.toLowerCase().includes(q)) &&
        (!country || v.country === country) &&
        (!category || v.category === category) &&
        (!feature || v.features.includes(feature as Venue["features"][number])),
    );
  }, [venues, query, country, category, feature]);

  if (venues.length === 0) {
    return (
      <div className="grid gap-6 border border-dashed border-line bg-paper-deep/50 px-6 py-14 text-center sm:px-12">
        <h2 className="text-2xl sm:text-3xl">{t.emptyTitle}</h2>
        <p className="mx-auto max-w-xl text-ink-soft">{t.emptyBody}</p>
        <div>
          <Link href={applyHref} className="btn-primary">
            {t.emptyCta}
          </Link>
        </div>
      </div>
    );
  }

  const hasFilters = query || country || category || feature;
  const dateFormat = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });

  return (
    <div>
      <div role="search" className="grid gap-4 border-y border-line py-5 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <label htmlFor="dir-q" className="field-label">
            {t.search}
          </label>
          <input id="dir-q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} className="field" />
        </div>
        <FilterSelect id="dir-country" label={t.country} any={t.any} value={country} onChange={setCountry}
          options={countries.map((c) => ({ value: c, label: labels.countries[c] }))} />
        <FilterSelect id="dir-category" label={t.category} any={t.any} value={category} onChange={setCategory}
          options={venueCategories.map((c) => ({ value: c, label: labels.categories[c] }))} />
        <FilterSelect id="dir-feature" label={t.feature} any={t.any} value={feature} onChange={setFeature}
          options={venueFeatures.map((f) => ({ value: f, label: labels.features[f] }))} />
      </div>

      <div className="flex items-center justify-between py-4 text-sm text-ink-soft" aria-live="polite">
        <span>
          {filtered.length} {t.results}
        </span>
        {hasFilters && (
          <button
            type="button"
            className="font-semibold text-teal underline underline-offset-4"
            onClick={() => {
              setQuery("");
              setCountry("");
              setCategory("");
              setFeature("");
            }}
          >
            {t.clear}
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-ink-soft">{t.noMatch}</p>
      ) : (
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((venue) => {
            const summary = locale === "es" ? venue.summary_es || venue.summary_en : venue.summary_en;
            return (
              <li key={venue.id} className="flex flex-col gap-3 bg-paper p-6">
                <p className="eyebrow">{labels.categories[venue.category]}</p>
                <h2 className="text-2xl">{venue.name}</h2>
                <p className="text-sm text-ink-soft">
                  {venue.city}, {labels.countries[venue.country]}
                </p>
                {summary && <p className="text-[0.9375rem]">{summary}</p>}
                {venue.features.length > 0 && (
                  <ul className="mt-1 flex flex-wrap gap-1.5">
                    {venue.features.map((f) => (
                      <li key={f} className="rounded-sm bg-teal-wash px-2 py-1 text-xs font-semibold text-teal-deep">
                        {labels.features[f]}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex items-center justify-between pt-3 text-sm">
                  {venue.certified_on && (
                    <span className="text-ink-soft">
                      {t.certifiedSince} {dateFormat.format(new Date(venue.certified_on))}
                    </span>
                  )}
                  {venue.website && (
                    <a href={venue.website} target="_blank" rel="noopener noreferrer" className="link-arrow">
                      {t.website}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function FilterSelect({
  id,
  label,
  any,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  any: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="field">
        <option value="">{any}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
