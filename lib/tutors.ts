import "server-only";
import { cache } from "react";
import { DEMO_MODE } from "./env";
import { FIELDS, fieldOfMajor } from "./fields";
import { supabase } from "./supabase";
import type { Tutor } from "./types";

const COLUMNS =
  "id, is_sample, name, name_en, major, specialty, graduation_year, location, lesson_mode, subjects, " +
  "target_students, hourly_rate_krw, trial_lesson, trial_minutes, career, bio, tags, languages, diploma_verified, works";

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

function publicTutors() {
  const query = supabase().from("tutors").select(COLUMNS).eq("status", "approved");
  return DEMO_MODE ? query : query.eq("is_sample", false);
}

export const getTutors = cache(async (): Promise<Tutor[]> => {
  const { data, error } = await publicTutors()
    .order("is_sample")
    .order("created_at", { ascending: false })
    .order("sample_key")
    .overrideTypes<Tutor[], { merge: false }>();
  if (error) throw new Error(`Could not load tutors: ${error.message}`);
  return data;
});

export const getTutor = cache(async (id: string): Promise<Tutor | undefined> => {
  if (!UUID.test(id)) return undefined;
  const { data, error } = await publicTutors()
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<Tutor, { merge: false }>();
  if (error) throw new Error(`Could not load tutor: ${error.message}`);
  return data ?? undefined;
});

/** One tutor per field, so the home page shows the range of lessons. */
export async function getFeaturedTutors(limit = 4): Promise<Tutor[]> {
  const tutors = await getTutors();
  return FIELDS.flatMap(
    (f) => tutors.find((t) => fieldOfMajor(t.major)?.id === f.id) ?? [],
  ).slice(0, limit);
}
