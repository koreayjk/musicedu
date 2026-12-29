import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { tileOf } from "../lib/tutor-photo.ts";

test("picks the instrument named in the specialty", () => {
  const seen = JSON.parse(readFileSync("seed/tutors.json", "utf8"));
  const tutors: { specialty: string; major: string }[] = Array.isArray(seen) ? seen : seen.tutors;
  const tile = (s: string) => tileOf(tutors.find((t) => t.specialty === s)!);
  assert.equal(tile("드럼"), "drums");
  assert.equal(tile("현악(바이올린)"), "violin");
  assert.equal(tile("작곡·보컬"), "mics");
  assert.equal(tile("음악 비즈니스"), "vinyl");
});

test("falls back to the field for an unknown specialty", () => {
  assert.equal(tileOf({ specialty: "하프", major: "Performance" }), "stage");
  assert.equal(tileOf({ specialty: "", major: "Music Education" }), "classroom");
});
