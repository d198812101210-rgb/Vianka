"use client";

import { sampleVenues } from "@/lib/sample-venues";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { countries, venueCategories, venueFeatures, type Venue } from "@/lib/types";

const normalize = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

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
  const [preview, setPreview] = useState(false);
  const demo = preview && venues.length === 0;
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [feature, setFeature] = useState("");

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return (demo ? sampleVenues : venues).filter(
      (v) =>
        (!q || normalize(v.name).includes(q) || normalize(v.city).includes(q)) &&
        (!country || v.country === country) &&
        (!category || v.category === category) &&
        (!feature || v.features.includes(feature as Venue["features"][number])),
    );
  }, [venues, demo, query, country, category, feature]);

  if (!demo && venues.length === 0) {
    return (
      <div className="grid gap-6 rounded-3xl bg-paper-deep px-6 py-14 text-center sm:px-12">
        <h2 className="text-2xl sm:text-3xl">{t.emptyTitle}</h2>
        <p className="mx-auto max-w-xl text-ink-soft">{t.emptyBody}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button className="btn-primary" type="button" onClick={() => setPreview(true)}>
            {t.demo}
          </button>
          <Link href={applyHref} className="btn-outline">
            {t.emptyCta}
          </Link>
        </div>
      </div>
    );
  }

  function reset() {
    setQuery("");
    setCountry("");
    setCategory("");
    setFeature("");
  }

  const hasFilters = query || country || category || feature;
  const dateFormat = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <div>
      {demo && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-clay-wash p-5">
          <p role="status">{t.demoNotice}</p>
          <button
            type="button"
            className="font-semibold underline"
            onClick={() => {
              reset();
              setPreview(false);
            }}
          >
            {t.exitDemo}
          </button>
        </div>
      )}
      <div
        role="search"
        className="grid grid-cols-1 gap-4 border-y border-line py-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div>
          <label htmlFor="dir-q" className="field-label">
            {t.search}
          </label>
          <input
            id="dir-q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="field"
          />
        </div>
        <FilterSelect
          id="dir-country"
          label={t.country}
          any={t.any}
          value={country}
          onChange={setCountry}
          options={countries.map((c) => ({ value: c, label: labels.countries[c] }))}
        />
        <FilterSelect
          id="dir-category"
          label={t.category}
          any={t.any}
          value={category}
          onChange={setCategory}
          options={venueCategories.map((c) => ({ value: c, label: labels.categories[c] }))}
        />
        <FilterSelect
          id="dir-feature"
          label={t.feature}
          any={t.any}
          value={feature}
          onChange={setFeature}
          options={venueFeatures.map((f) => ({ value: f, label: labels.features[f] }))}
        />
      </div>

      <div className="flex items-center justify-between py-4 text-sm text-ink-soft" aria-live="polite">
        <span>
          {filtered.length} {filtered.length === 1 ? t.one : t.results}
        </span>
        {hasFilters && (
          <button
            type="button"
            className="font-semibold text-teal underline underline-offset-4"
            onClick={reset}
          >
            {t.clear}
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-ink-soft">{t.noMatch}</p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((venue) => {
            const summary = locale === "es" ? venue.summary_es || venue.summary_en : venue.summary_en;
            return (
              <li
                key={venue.id}
                className="flex min-w-0 flex-col gap-3 rounded-2xl border border-line bg-white p-6"
              >
                <p className="eyebrow">
                  {demo && t.demoLabel + " · "}
                  {labels.categories[venue.category]}
                </p>
                <h2 className="text-2xl">{venue.name}</h2>
                <p className="text-sm text-ink-soft">
                  {venue.city}, {labels.countries[venue.country]}
                </p>
                {summary && <p className="text-[0.9375rem]">{summary}</p>}
                {venue.features.length > 0 && (
                  <ul className="mt-1 flex flex-wrap gap-1.5">
                    {venue.features.map((f) => (
                      <li
                        key={f}
                        className="rounded-sm bg-teal-wash px-2 py-1 text-xs font-semibold text-teal-deep"
                      >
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
