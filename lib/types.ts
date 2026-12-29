import type { Work } from "./works";

export type LessonMode = "대면" | "온라인" | "대면+온라인";

/** Public view of an approved row in the tutors table (see supabase/schema.sql). */
export type Tutor = {
  id: string;
  is_sample: boolean;
  name: string;
  name_en: string | null;
  major: string;
  specialty: string;
  graduation_year: number;
  location: string;
  lesson_mode: LessonMode;
  subjects: string[];
  target_students: string[];
  hourly_rate_krw: number;
  trial_lesson: boolean;
  trial_minutes: number | null;
  career: string[];
  bio: string;
  tags: string[];
  languages: string[];
  diploma_verified: boolean;
  works: Work[];
};
