import "server-only";
import { cache } from "react";
import { DEMO_MODE } from "./env";
import type { Post } from "./posts";
import { supabase } from "./supabase";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

function publicPosts() {
  const query = supabase().from("posts")
    .select("id, is_sample, category, school, title, summary, body, field, photo, source_name, source_url, source_date, checked_on, published_at")
    .eq("status", "published");
  return DEMO_MODE ? query : query.eq("is_sample", false);
}

export const getPosts = cache(async (): Promise<Post[]> => {
  const { data, error } = await publicPosts().order("is_sample").order("published_at", { ascending: false })
    .limit(100).overrideTypes<Post[], { merge: false }>();
  if (error) throw new Error(`Could not load posts: ${error.message}`);
  return data;
});

export const getPost = cache(async (id: string): Promise<Post | undefined> => {
  if (!UUID.test(id)) return undefined;
  const { data, error } = await publicPosts().eq("id", id).maybeSingle().overrideTypes<Post, { merge: false }>();
  if (error) throw new Error(`Could not load post: ${error.message}`);
  return data ?? undefined;
});
