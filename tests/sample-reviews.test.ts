import assert from "node:assert/strict";
import { test } from "node:test";
import { MAJORS } from "../lib/fields.ts";
import { MIN_REVIEWS, sampleRating } from "../lib/sample-reviews.ts";

const tutor = (id: string, major: string, is_sample = true) => ({ id, major, is_sample, target_students: ["입시생", "성인 취미"] });

test("real tutors never get made-up reviews", () => {
  assert.equal(sampleRating(tutor("a", "Performance", false)), null);
});

test("sample averages match the reviews shown", () => {
  for (const major of MAJORS) for (let i = 0; i < 40; i++) {
    const { reviews, average } = sampleRating(tutor(`id-${i}`, major))!;
    assert.ok(reviews.length > 0);
    assert.equal(new Set(reviews.map((r) => r.text)).size, reviews.length);
    const mean = reviews.reduce((n, r) => n + r.stars, 0) / reviews.length;
    if (reviews.length < MIN_REVIEWS) assert.equal(average, null);
    else assert.ok(Math.abs(average! - mean) <= 0.051);
  }
});
