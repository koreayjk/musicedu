"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { SUBMISSIONS } from "@/lib/env";
import { supabase } from "@/lib/supabase";
import { getTutor } from "@/lib/tutors";
import {
  PROOF_EXTENSIONS, readWorks, text, validateLessonRequest, validateProof, validateTutorApplication,
  type FormState,
} from "@/lib/validation";

const NOT_OPEN: FormState = {
  errors: {},
  message: "아직 접수를 시작하지 않았습니다. 입력하신 내용은 저장되지 않았습니다.",
};
const FAILED: FormState = {
  errors: {},
  message: "접수하지 못했습니다. 잠시 후 다시 시도해 주세요.",
};

// Log the code only: database error details can contain the submitted personal data.
const logFailure = (what: string, code?: string) =>
  console.error(`${what} failed (${code ?? "unknown"})`);

const orNull = (d: FormData, key: string) => text(d, key) || null;

export async function submitLessonRequest(_: FormState, data: FormData): Promise<FormState> {
  const errors = validateLessonRequest(data);
  if (Object.keys(errors).length) return { errors };
  if (SUBMISSIONS === "closed") return NOT_OPEN;
  if (SUBMISSIONS === "simulate") redirect("/apply/done");

  const tutorId = orNull(data, "tutor_id");
  if (tutorId && !(await getTutor(tutorId)))
    return { errors: {}, message: "선택한 튜터가 지금은 신청을 받지 않습니다. 다른 튜터를 골라 주세요." };

  const isMinor = data.get("is_minor") === "on";
  const { error } = await supabase().from("lesson_requests").insert({
    tutor_id: tutorId,
    student_name: text(data, "student_name"),
    contact: text(data, "contact"),
    is_minor: isMinor,
    guardian_name: isMinor ? text(data, "guardian_name") : null,
    field: text(data, "field"),
    goal: orNull(data, "goal"),
    experience: orNull(data, "experience"),
    trial_requested: data.get("trial_requested") === "on",
    preferred_time: orNull(data, "preferred_time"),
    message: orNull(data, "message"),
    privacy_agreed: true,
  });
  if (error) {
    logFailure("lesson request insert", error.code);
    return FAILED;
  }
  redirect("/apply/done");
}

/** Issues a one-time URL so the browser can put the file into the private bucket. */
export async function createProofUpload(
  file: { size: number; type: string },
): Promise<{ url: string; path: string } | { simulated: true } | { state: FormState }> {
  const problem = validateProof(file);
  if (problem) return { state: { errors: { proof: problem } } };
  if (SUBMISSIONS === "closed") return { state: NOT_OPEN };
  if (SUBMISSIONS === "simulate") return { simulated: true };

  const path = `applications/${randomUUID()}.${PROOF_EXTENSIONS[file.type]}`;
  const { data, error } = await supabase().storage.from("proofs").createSignedUploadUrl(path);
  if (error) {
    logFailure("proof upload URL", error.name);
    return { state: FAILED };
  }
  return { url: data.signedUrl, path };
}

export async function submitTutorApplication(_: FormState, data: FormData): Promise<FormState> {
  const errors = validateTutorApplication(data);
  if (Object.keys(errors).length) return { errors };
  if (SUBMISSIONS === "closed") return NOT_OPEN;
  if (SUBMISSIONS === "simulate") redirect("/apply/done?type=tutor");

  // Row level security also rejects a path that has no uploaded file behind it.
  const { error } = await supabase().from("tutor_applications").insert({
    name: text(data, "name"),
    email: text(data, "email"),
    phone: orNull(data, "phone"),
    major: text(data, "major"),
    graduation_year: Number(text(data, "graduation_year")),
    specialty: text(data, "specialty"),
    career: orNull(data, "career"),
    bio: orNull(data, "bio"),
    works: readWorks(data).map(({ title, role, url }) => ({ title, role, url })),
    proof_file_path: orNull(data, "proof_path"),
    privacy_agreed: true,
  });
  if (error) {
    logFailure("tutor application insert", error.code);
    return FAILED;
  }
  redirect("/apply/done?type=tutor");
}
