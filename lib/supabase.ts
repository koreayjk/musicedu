import "server-only";
import { createClient } from "@supabase/supabase-js";

/** Anonymous client: row level security limits it to what any visitor may do. */
export function supabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key)
    throw new Error("Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY (see .env.example).");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
