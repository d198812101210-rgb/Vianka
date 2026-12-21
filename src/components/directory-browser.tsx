"use client";

import { sampleVenues } from "@/lib/sample-venues";
import Link from "next/link";
import { useMemo, useState } from "react";
import { VenueList, type VenueLabels } from "./venue-list";
import type { Locale } from "@/i18n/config";
import { countries, venueCategories, venueFeatures, type Venue } from "@/lib/types";

const normalize = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function DirectoryBrowser({
  venues,
  locale,
  labels,
  applyHref,
  showExamples,
}: {
  venues: Venue[];
  locale: Locale;
  labels: VenueLabels;
  applyHref: string;
  showExamples: boolean;
}) {
  const t = labels.directory;
  const [preview, setPreview] = useState(showExamples);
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
        {showExamples && <p className="mx-auto max-w-xl text-ink-soft">{t.emptyBody}</p>}
        <div className="flex flex-wrap justify-center gap-3">
          {showExamples && (
            <button className="btn-primary" type="button" onClick={() => setPreview(true)}>
              {t.demo}
            </button>
          )}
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
        <VenueList venues={filtered} demo={demo} labels={labels} locale={locale} />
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
