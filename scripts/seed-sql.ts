// Prints SQL that upserts the fictional sample tutors: npm run --silent seed:sql > seed.sql
// Run the output in the Supabase SQL editor. Needs no service key; safe to run again.
import { readFileSync } from "node:fs";

const { tutors } = JSON.parse(
  readFileSync(new URL("../seed/tutors.json", import.meta.url), "utf8"),
);

const COLUMNS = {
  name: "text", name_en: "text", school: "text", major: "text", specialty: "text",
  graduation_year: "int", location: "text", lesson_mode: "text", subjects: "text[]",
  target_students: "text[]", hourly_rate_krw: "int", trial_lesson: "boolean",
  trial_minutes: "int", career: "text[]", bio: "text", tags: "text[]", languages: "text[]",
};
const names = Object.keys(COLUMNS);

const rows = tutors.map((t: Record<string, unknown>) => {
  if (t.is_sample !== true) throw new Error(`${t.id} is not marked as a sample`);
  return JSON.stringify({ sample_key: t.id, ...Object.fromEntries(names.map((n) => [n, t[n]])) });
});

console.log(`insert into tutors (sample_key, is_sample, status, ${names.join(", ")})
select sample_key, true, 'approved', ${names.join(", ")}
from jsonb_to_recordset($seed$[
${rows.join(",\n")}
]$seed$) as t(sample_key text, ${names.map((n) => `${n} ${COLUMNS[n as keyof typeof COLUMNS]}`).join(", ")})
on conflict (sample_key) do update set
  ${names.map((n) => `${n} = excluded.${n}`).join(", ")};`);
