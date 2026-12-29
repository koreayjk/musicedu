import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { FIELDS, fieldOfMajor } from "../lib/fields.ts";
import {
  EMPTY_FILTERS, filterTutors, filtersFromParams, filtersToQuery, PRICE_BANDS, TARGET_GROUPS,
} from "../lib/filters.ts";
import { initials } from "../lib/initials.ts";
import type { Tutor } from "../lib/types.ts";

const tutors: Tutor[] = JSON.parse(
  readFileSync(new URL("../seed/tutors.json", import.meta.url), "utf8"),
).tutors;
const run = (f: Partial<typeof EMPTY_FILTERS>) => filterTutors(tutors, { ...EMPTY_FILTERS, ...f });

test("every seed tutor is a sample with a known field and known target groups", () => {
  const known = new Set(Object.values(TARGET_GROUPS).flat());
  for (const t of tutors) {
    assert.equal(t.is_sample, true);
    assert.ok(fieldOfMajor(t.major), t.major);
    for (const s of t.target_students) assert.ok(known.has(s), s);
  }
});

test("fields and price bands each split the list with no gap or overlap", () => {
  const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0);
  assert.equal(sum(FIELDS.map((f) => run({ field: f.id }).length)), tutors.length);
  assert.equal(sum(PRICE_BANDS.map((b) => run({ price: b.id }).length)), tutors.length);
});

test("a hybrid tutor matches both lesson modes", () => {
  const hybrid = tutors.filter((t) => t.lesson_mode === "대면+온라인").length;
  const only = (m: string) => tutors.filter((t) => t.lesson_mode === m).length;
  assert.equal(run({ mode: "대면" }).length, hybrid + only("대면"));
  assert.equal(run({ mode: "온라인" }).length, hybrid + only("온라인"));
});

test("search ignores case and spacing and requires every word", () => {
  assert.deepEqual(run({ q: "SEOYUN" }).map((t) => t.name), ["김서윤"]);
  assert.deepEqual(run({ q: "재즈피아노" }).map((t) => t.name), ["이하은"]);
  assert.ok(run({ q: "마포 믹싱" }).some((t) => t.name === "조성훈"));
  assert.equal(run({ q: "마포 없는단어" }).length, 0);
  assert.equal(run({ q: "   " }).length, tutors.length);
});

test("filters combine, and survive a round trip through the URL", () => {
  assert.deepEqual(run({ field: "performance", region: "광주" }).map((t) => t.name), ["고은채"]);
  const f = { ...EMPTY_FILTERS, q: "A&R 진로", target: "초·중·고 학생" };
  assert.deepEqual(filtersFromParams(new URLSearchParams(filtersToQuery(f))), f);
});

test("initials show the given name, including after a two-syllable surname", () => {
  assert.equal(initials("김서윤"), "서윤");
  assert.equal(initials("남궁현"), "현");
  assert.equal(initials("이솔"), "솔");
  assert.equal(initials("Jane Doe"), "JD");
});
