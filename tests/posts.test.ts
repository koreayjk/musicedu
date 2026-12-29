import assert from "node:assert/strict";
import { test } from "node:test";
import { formatDay, readPost, toBlocks, validatePost } from "../lib/posts.ts";

const base: Record<string, string> = {
  status: "published", category: "admissions", title: "제목", summary: "요약", body: "내용",
  source_name: "학교", source_url: "https://example.com/a", checked_on: "2026-12-29",
};
const check = (o: Record<string, string> = {}) => {
  const d = new FormData();
  for (const [k, v] of Object.entries({ ...base, ...o })) d.set(k, v);
  return Object.keys(validatePost(readPost(d))).sort();
};

test("school and admissions news need a checked source before going public", () => {
  assert.deepEqual(check(), []);
  const none = { source_name: "", source_url: "", checked_on: "" };
  assert.deepEqual(check(none), ["checked_on", "source_url"]);
  assert.deepEqual(check({ ...none, status: "draft" }), []);
  assert.deepEqual(check({ ...none, category: "scene" }), []);
});

test("bad links, dates and categories are refused", () => {
  for (const url of ["javascript:alert(1)", "http://example.com", "https://"]) assert.deepEqual(check({ source_url: url }), ["source_url"]);
  assert.deepEqual(check({ checked_on: "2026-13-40" }), ["checked_on"]);
  assert.deepEqual(check({ category: "toString", field: "x" }), ["category", "field"]);
});

test("plain text becomes paragraphs, list titles and lists", () => {
  assert.deepEqual(toBlocks("문장입니다.\r\n\r\n준비물\n\n- 하나\n- 둘\n\n끝"), [
    { type: "p", text: "문장입니다." }, { type: "h", text: "준비물" },
    { type: "ul", items: ["하나", "둘"] }, { type: "p", text: "끝" },
  ]);
  assert.equal(formatDay("2026-11-09"), "2026년 11월 9일");
});
