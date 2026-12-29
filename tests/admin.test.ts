import assert from "node:assert/strict";
import { test } from "node:test";
import { readTutor, validateTutor, worksFromText, worksToText } from "../lib/admin.ts";

const base: Record<string, string> = {
  name: "홍길동", major: "Composition", specialty: "작곡", graduation_year: "2019", hourly_rate_krw: "90,000",
  bio: "소개", subjects: "작곡, 화성학", career: "a\n\nb", status: "approved", diploma_verified: "on",
  works: "https://youtu.be/abcdefghijk | 곡 | 작곡", target_students: "입시생",
};
const read = (o: Record<string, string> = {}) => {
  const d = new FormData();
  for (const [k, v] of Object.entries({ ...base, ...o })) if (v) d.set(k, v);
  return readTutor(d);
};

test("a complete profile can be published", () => {
  const t = read();
  assert.deepEqual(validateTutor(t, 2026), {});
  assert.equal(t.hourly_rate_krw, 90000);
  assert.deepEqual(t.career, ["a", "b"]);
  assert.equal(t.trial_lesson, false);
});

test("publishing needs a checked diploma and complete details; a draft does not", () => {
  const gaps = { diploma_verified: "", bio: "", hourly_rate_krw: "", subjects: "", target_students: "" };
  assert.deepEqual(Object.keys(validateTutor(read(gaps), 2026)).sort(), Object.keys(gaps).sort());
  assert.deepEqual(validateTutor(read({ ...gaps, status: "pending" }), 2026), {});
  assert.ok(validateTutor(read({ status: "toString" })).status);
});

test("works survive a round trip and bad links are refused", () => {
  const works = [{ url: "https://youtu.be/abcdefghijk", title: "곡", role: "작곡" }, { url: "https://soundcloud.com/a/b", title: "b", role: "" }];
  assert.deepEqual(worksFromText(worksToText(works)), works);
  assert.ok(validateTutor(read({ works: "https://evil.com | x" })).works);
});
