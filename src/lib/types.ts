export const venueCategories = [
  "hotel",
  "restaurant",
  "airport",
  "attraction",
  "transport",
  "tour",
  "other",
] as const;
export type VenueCategory = (typeof venueCategories)[number];

export const venueFeatures = [
  "quiet_space",
  "sensory_kit",
  "trained_staff",
  "visual_guides",
  "flexible_queue",
  "low_sensory_hours",
] as const;
export type VenueFeature = (typeof venueFeatures)[number];

export const countries = ["CO", "PA", "MX", "BR", "CL", "AR", "US", "OTHER"] as const;
export type Country = (typeof countries)[number];

export type Venue = {
  id: string;
  slug: string;
  name: string;
  category: VenueCategory;
  city: string;
  country: Country;
  summary_en: string | null;
  summary_es: string | null;
  features: VenueFeature[];
  website: string | null;
  certified_on: string | null;
};

export type Post = {
  id: string;
  slug: string;
  title_en: string;
  title_es: string | null;
  excerpt_en: string | null;
  excerpt_es: string | null;
  body_en: string;
  body_es: string | null;
  cover_url: string | null;
  published_at: string;
};

export const inquiryTypes = ["certification", "training", "course_waitlist", "contact"] as const;
export type InquiryType = (typeof inquiryTypes)[number];
