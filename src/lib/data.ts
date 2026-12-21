import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getSupabase } from "./supabase";
import type { Post, Venue } from "./types";

const VENUE_COLUMNS =
  "id, slug, name, category, city, country, summary_en, summary_es, features, website, certified_on";
const POST_COLUMNS =
  "id, slug, title_en, title_es, excerpt_en, excerpt_es, body_en, body_es, cover_url, published_at";

export async function getVenues(limit?: number): Promise<Venue[] | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("venues");
  const db = getSupabase();
  if (!db) return null;
  let query = db.from("venues").select(VENUE_COLUMNS).eq("published", true).order("name");
  if (limit) query = query.limit(limit);
  const { data, error } = await query;
  if (error) {
    console.error("getVenues", error.message);
    return null;
  }
  return data as Venue[];
}

export async function getPosts(limit?: number): Promise<Post[] | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");
  const db = getSupabase();
  if (!db) return null;
  let query = db
    .from("posts")
    .select(POST_COLUMNS)
    .eq("published", true)
    .order("published_at", { ascending: false });
  if (limit) query = query.limit(limit);
  const { data, error } = await query;
  if (error) {
    console.error("getPosts", error.message);
    return null;
  }
  return data as Post[];
}

export async function getPost(slug: string): Promise<Post | null | undefined> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");
  const db = getSupabase();
  if (!db) return undefined;
  const { data, error } = await db
    .from("posts")
    .select(POST_COLUMNS)
    .eq("published", true)
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    console.error("getPost", error.message);
    return undefined;
  }
  return data as Post | null;
}
