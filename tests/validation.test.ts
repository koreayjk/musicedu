import assert from "node:assert/strict";
import { test } from "node:test";
import { PROOF_MAX_BYTES, validateLessonRequest, validateProof, validateTutorApplication } from "../lib/validation.ts";

const form = (o: Record<string, string>) => {
  const d = new FormData();
  for (const [k, v] of Object.entries(o)) d.set(k, v);
  return d;
};
const lesson = { student_name: "홍길동", contact: "kakao-id", field: "career", privacy_agreed: "on" };
const tutor = {
  name: "홍길동", email: "a@example.com", major: "Composition",
  graduation_year: "2019", specialty: "작곡", privacy_agreed: "on",
};

test("lesson request: consent is required, and a guardian when a minor", () => {
  assert.deepEqual(validateLessonRequest(form(lesson)), {});
  assert.ok(validateLessonRequest(form({ ...lesson, privacy_agreed: "" })).privacy_agreed);
  assert.ok(validateLessonRequest(form({ ...lesson, is_minor: "on", guardian_name: " " })).guardian_name);
  assert.deepEqual(validateLessonRequest(form({ ...lesson, is_minor: "on", guardian_name: "보호자" })), {});
  assert.deepEqual(validateLessonRequest(form({ ...lesson, experience: "1to3" })), {});
  assert.ok(validateLessonRequest(form({ ...lesson, experience: "zzz" })).experience);
  assert.ok(validateLessonRequest(form({ ...lesson, student_name: "가".repeat(51) })).student_name);
});

test("tutor application: required fields and graduation year range", () => {
  assert.deepEqual(validateTutorApplication(form(tutor), 2026), {});
  for (const bad of ["", "19", "2027", "20a9"])
    assert.ok(validateTutorApplication(form({ ...tutor, graduation_year: bad }), 2026).graduation_year);
  assert.ok(validateTutorApplication(form({ ...tutor, major: "Physics" })).major);
});

test("proof file: presence, type and size", () => {
  assert.ok(validateProof(null));
  assert.ok(validateProof({ size: 10, type: "text/html" }));
  assert.ok(validateProof({ size: PROOF_MAX_BYTES + 1, type: "application/pdf" }));
  assert.equal(validateProof({ size: PROOF_MAX_BYTES, type: "application/pdf" }), undefined);
});
