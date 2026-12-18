"use server";

import { getSupabase } from "@/lib/supabase";
import { countries, inquiryTypes, venueCategories, type InquiryType } from "@/lib/types";
import { isLocale } from "@/i18n/config";

export type InquiryState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; reason: "required" | "email" | "server" };

const REQUIRED: Record<InquiryType, string[]> = {
  certification: ["name", "email", "organization", "category", "country"],
  training: ["name", "email", "organization", "country"],
  course_waitlist: ["email"],
  contact: ["name", "email", "message"],
};

const text = (formData: FormData, key: string, max = 2000) =>
  String(formData.get(key) ?? "").trim().slice(0, max);

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  // Honeypot: real visitors never see or fill this field.
  if (text(formData, "company_site")) return { status: "success" };

  const type = text(formData, "type") as InquiryType;
  if (!inquiryTypes.includes(type)) return { status: "error", reason: "server" };

  const values = {
    name: text(formData, "name", 200),
    email: text(formData, "email", 320).toLowerCase(),
    organization: text(formData, "organization", 200),
    category: text(formData, "category", 40),
    country: text(formData, "country", 10),
    message: text(formData, "message"),
  };

  if (REQUIRED[type].some((key) => !values[key as keyof typeof values])) {
    return { status: "error", reason: "required" };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return { status: "error", reason: "email" };
  }
  if (values.category && !(venueCategories as readonly string[]).includes(values.category)) {
    return { status: "error", reason: "required" };
  }
  if (values.country && !(countries as readonly string[]).includes(values.country)) {
    return { status: "error", reason: "required" };
  }

  const locale = text(formData, "locale", 5);
  const db = getSupabase();
  if (!db) {
    console.error("submitInquiry: Supabase is not configured (SUPABASE_URL / SUPABASE_ANON_KEY).");
    return { status: "error", reason: "server" };
  }

  const { error } = await db.from("inquiries").insert({
    type,
    name: values.name || null,
    email: values.email,
    organization: values.organization || null,
    category: values.category || null,
    country: values.country || null,
    message: values.message || null,
    locale: isLocale(locale) ? locale : null,
  });
  if (error) {
    console.error("submitInquiry", error.message);
    return { status: "error", reason: "server" };
  }
  return { status: "success" };
}
