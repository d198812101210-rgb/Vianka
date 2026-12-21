"use client";

import { Suspense, useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { submitInquiry, type InquiryState } from "@/app/actions";
import type { formLabels } from "@/lib/form-labels";
import type { Locale } from "@/i18n/config";
import { countries, venueCategories, type InquiryType } from "@/lib/types";

type Field = "name" | "email" | "organization" | "agency" | "category" | "country" | "message";

const FIELDS: Record<InquiryType, { field: Field; required: boolean }[]> = {
  certification: [
    { field: "name", required: true },
    { field: "email", required: true },
    { field: "organization", required: true },
    { field: "category", required: true },
    { field: "country", required: true },
    { field: "message", required: false },
  ],
  training: [
    { field: "name", required: true },
    { field: "email", required: true },
    { field: "agency", required: true },
    { field: "country", required: true },
    { field: "message", required: false },
  ],
  course_waitlist: [
    { field: "name", required: false },
    { field: "email", required: true },
  ],
  contact: [
    { field: "name", required: true },
    { field: "email", required: true },
    { field: "message", required: true },
  ],
};

const initialState: InquiryState = { status: "idle" };

export function InquiryForm({
  type,
  locale,
  labels,
  submitLabel,
}: {
  type: InquiryType;
  locale: Locale;
  labels: ReturnType<typeof formLabels>;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);
  const t = labels.form;

  if (state.status === "success") {
    return (
      <p
        role="status"
        className="rounded-sm border border-teal/30 bg-teal-wash px-5 py-4 font-semibold text-teal-deep"
      >
        {type === "course_waitlist" ? t.waitlistThanks : t.success}
      </p>
    );
  }

  const errorText =
    state.status === "error"
      ? state.reason === "email"
        ? t.invalidEmail
        : state.reason === "required"
          ? t.required
          : t.error
      : null;

  return (
    <form
      action={formAction}
      onReset={(event) => event.preventDefault()}
      className="relative grid grid-cols-1 gap-5 sm:grid-cols-2"
    >
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="locale" value={locale} />
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website
          <input type="text" name="company_site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {FIELDS[type].map(({ field, required }) => {
        const id = `${type}-${field}`;
        const name = field === "agency" ? "organization" : field;
        const wide = field === "message" || type === "course_waitlist";
        const label = (
          <label htmlFor={id} className="field-label">
            {t[field]}
            {!required && <span className="ml-1 font-normal text-ink-soft">({t.optional})</span>}
          </label>
        );

        if (field === "category" || field === "country") {
          const options =
            field === "category"
              ? venueCategories.map((v) => ({ value: v, label: labels.categories[v] }))
              : countries.map((v) => ({ value: v, label: labels.countries[v] }));
          return (
            <div key={field}>
              {label}
              <select id={id} name={name} required={required} defaultValue="" className="field">
                <option value="" disabled>
                  {t.select}
                </option>
                {options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          );
        }

        if (field === "message") {
          return (
            <div key={field} className="sm:col-span-2">
              {label}
              <Suspense
                fallback={
                  <textarea
                    id={id}
                    name="message"
                    required={required}
                    maxLength={2000}
                    rows={5}
                    className="field"
                  />
                }
              >
                <InquiryMessage id={id} type={type} required={required} messages={labels.messages} />
              </Suspense>
            </div>
          );
        }

        return (
          <div key={field} className={wide ? "sm:col-span-2" : undefined}>
            {label}
            <input
              id={id}
              name={name}
              type={field === "email" ? "email" : "text"}
              maxLength={field === "email" ? 320 : 200}
              autoComplete={field === "email" ? "email" : field === "name" ? "name" : "organization"}
              required={required}
              className="field"
            />
          </div>
        );
      })}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
          {pending ? t.sending : submitLabel}
        </button>
        {errorText && (
          <p role="alert" className="text-sm font-semibold text-clay">
            {errorText}
          </p>
        )}
      </div>
    </form>
  );
}

function InquiryMessage({
  id,
  type,
  required,
  messages,
}: {
  id: string;
  type: InquiryType;
  required: boolean;
  messages: ReturnType<typeof formLabels>["messages"];
}) {
  const plan = useSearchParams().get("plan");
  const text = messages.find((message) => message.id === plan && message.type === type)?.text ?? "";
  return (
    <textarea
      key={text}
      id={id}
      name="message"
      required={required}
      maxLength={2000}
      rows={5}
      className="field"
      defaultValue={text}
    />
  );
}
