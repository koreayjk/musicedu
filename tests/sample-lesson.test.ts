import assert from "node:assert/strict";
import { test } from "node:test";
import { formatLessonDay, nextLesson } from "../lib/sample-lesson.ts";

test("the next lesson is Saturday 4 pm in Korea", () => {
  const at = (iso: string) => nextLesson(new Date(iso)).toISOString();
  assert.equal(at("2026-12-29T03:00:00+09:00"), "2027-01-02T07:00:00.000Z"); // Tuesday, over new year
  assert.equal(at("2027-01-02T16:30:00+09:00"), "2027-01-02T07:00:00.000Z"); // during the lesson
  assert.equal(at("2027-01-02T17:00:00+09:00"), "2027-01-09T07:00:00.000Z"); // just finished
  assert.equal(at("2027-01-03T08:00:00+09:00"), "2027-01-09T07:00:00.000Z"); // Sunday in Korea, Saturday in UTC
});

test("past lessons count back in weeks", () => {
  assert.equal(formatLessonDay(new Date("2027-01-02T07:00:00Z"), 1), "12월 26일 토요일");
});
