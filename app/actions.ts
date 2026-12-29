"use server";

import { redirect } from "next/navigation";
import { DEMO_MODE } from "@/lib/env";
import { validateLessonRequest, validateTutorApplication, type FormState } from "@/lib/validation";

// No database is connected yet. Demo builds simulate success (the done page says so);
// any other build must refuse rather than let someone believe they applied.
const NOT_OPEN: FormState = {
  errors: {},
  message: "아직 접수를 시작하지 않았습니다. 입력하신 내용은 저장되지 않았습니다.",
};

export async function submitLessonRequest(_: FormState, data: FormData): Promise<FormState> {
  const errors = validateLessonRequest(data);
  if (Object.keys(errors).length) return { errors };
  if (!DEMO_MODE) return NOT_OPEN;
  redirect("/apply/done");
}

export async function submitTutorApplication(_: FormState, data: FormData): Promise<FormState> {
  const errors = validateTutorApplication(data);
  if (Object.keys(errors).length) return { errors };
  if (!DEMO_MODE) return NOT_OPEN;
  redirect("/apply/done?type=tutor");
}
