import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Client that acts as the signed-in operator. Row level security decides what
 * it may read or change, so even a missing check in a page exposes nothing.
 */
export async function sessionClient() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key)
    throw new Error("Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY (see .env.example).");
  const store = await cookies();
  return createServerClient(url, key, {
    cookieOptions: { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" },
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) store.set(name, value, options);
        } catch {
          // Pages cannot write cookies while rendering; proxy.ts has already refreshed them.
        }
      },
    },
  });
}

/** Returns the operator's client, or sends anyone else to the sign-in page. */
export async function requireAdmin() {
  const db = await sessionClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data } = await db.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!data) redirect("/admin/login?denied=1");
  return db;
}
