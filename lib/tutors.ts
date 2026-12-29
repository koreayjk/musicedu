import "server-only";
import seed from "@/seed/tutors.json";
import { DEMO_MODE } from "./env";
import { FIELDS, fieldOfMajor } from "./fields";
import type { Tutor } from "./types";

// Single data-access point: replace the bodies with Supabase queries later.
export async function getTutors(): Promise<Tutor[]> {
  const all = seed.tutors as Tutor[];
  return DEMO_MODE ? all : all.filter((t) => !t.is_sample);
}

export async function getTutor(id: string): Promise<Tutor | undefined> {
  return (await getTutors()).find((t) => t.id === id);
}

/** One tutor per field, so the home page shows the range of lessons. */
export async function getFeaturedTutors(limit = 4): Promise<Tutor[]> {
  const tutors = await getTutors();
  return FIELDS.flatMap(
    (f) => tutors.find((t) => fieldOfMajor(t.major)?.id === f.id) ?? [],
  ).slice(0, limit);
}
