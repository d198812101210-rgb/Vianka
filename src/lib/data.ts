import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getSupabase } from "./supabase";
import type { Post, Venue } from "./types";

const VENUE_COLUMNS =
  "id, slug, name, category, city, country, summary_en, summary_es, features, website, certified_on";
const POST_COLUMNS =
  "id, slug, title_en, title_es, excerpt_en, excerpt_es, body_en, body_es, cover_url, published_at";

export async function getVenues(): Promise<Venue[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("venues");
  const db = getSupabase();
  if (!db) return [];
  const { data, error } = await db
    .from("venues")
    .select(VENUE_COLUMNS)
    .eq("published", true)
    .order("name");
  if (error) {
    console.error("getVenues", error.message);
    return [];
  }
  return data as Venue[];
}

export async function getPosts(limit?: number): Promise<Post[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");
  const db = getSupabase();
  if (!db) return [];
  let query = db
    .from("posts")
    .select(POST_COLUMNS)
    .eq("published", true)
    .order("published_at", { ascending: false });
  if (limit) query = query.limit(limit);
  const { data, error } = await query;
  if (error) {
    console.error("getPosts", error.message);
    return [];
  }
  return data as Post[];
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");
  const db = getSupabase();
  if (!db) return null;
  const { data, error } = await db
    .from("posts")
    .select(POST_COLUMNS)
    .eq("published", true)
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    console.error("getPost", error.message);
    return null;
  }
  return data as Post | null;
}
