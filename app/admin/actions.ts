"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { APPLICATION_STATUS, lines, readTutor, REQUEST_STATUS, validateTutor } from "@/lib/admin";
import { readPost, validatePost } from "@/lib/posts";
import { requireAdmin, sessionClient } from "@/lib/session";
import { text, type FormState } from "@/lib/validation";

const failed = (what: string, code?: string): FormState => {
  console.error(`${what} failed (${code ?? "unknown"})`);
  return { errors: {}, message: "저장하지 못했습니다. 잠시 후 다시 시도해 주세요." };
};

export async function signIn(_: FormState, data: FormData): Promise<FormState> {
  const db = await sessionClient();
  const password = data.get("password");
  const { error } = await db.auth.signInWithPassword({
    email: text(data, "email"),
    password: typeof password === "string" ? password : "",
  });
  if (error) {
    const busy = error.status === 429;
    return { errors: {}, message: busy
      ? "로그인 시도가 너무 많습니다. 잠시 후 다시 시도해 주세요."
      : "이메일 또는 비밀번호가 맞지 않습니다." };
  }
  redirect("/admin");
}

export async function signOut() {
  const db = await sessionClient();
  await db.auth.signOut({ scope: "local" });
  redirect("/admin/login");
}

export async function updateRequest(_: FormState, data: FormData): Promise<FormState> {
  const db = await requireAdmin();
  const status = text(data, "status");
  if (!Object.hasOwn(REQUEST_STATUS, status)) return { errors: {}, message: "상태를 골라 주세요." };
  const { data: row, error } = await db.from("lesson_requests")
    .update({ status, admin_note: text(data, "admin_note") || null })
    .eq("id", text(data, "id")).select("id").maybeSingle();
  if (error || !row) return failed("request update", error?.code);
  revalidatePath("/admin");
  return { errors: {}, message: "저장했습니다." };
}

export async function deleteRequest(_: FormState, data: FormData): Promise<FormState> {
  const db = await requireAdmin();
  const { error } = await db.from("lesson_requests").delete().eq("id", text(data, "id"));
  if (error) return failed("request delete", error.code);
  revalidatePath("/admin");
  return { errors: {} };
}

/** Starts a hidden profile from the application; it goes public only after editing. */
export async function approveApplication(_: FormState, data: FormData): Promise<FormState> {
  const db = await requireAdmin();
  const { data: a, error } = await db.from("tutor_applications").select("*").eq("id", text(data, "id")).maybeSingle();
  if (error || !a) return failed("application read", error?.code);

  // application_id is unique, so pressing twice cannot create two tutors.
  const { error: insertError } = await db.from("tutors").upsert({
    application_id: a.id, status: "pending", name: a.name, major: a.major,
    specialty: a.specialty ?? a.major, graduation_year: a.graduation_year, bio: a.bio,
    career: lines(a.career ?? ""), works: a.works, diploma_verified: true,
    location: "온라인", lesson_mode: "온라인", languages: ["한국어"],
  }, { onConflict: "application_id", ignoreDuplicates: true });
  if (insertError) return failed("tutor insert", insertError.code);

  const { error: updateError } = await db.from("tutor_applications").update({ status: "approved" }).eq("id", a.id);
  if (updateError) return failed("application update", updateError.code);
  const { data: tutor } = await db.from("tutors").select("id").eq("application_id", a.id).single();
  revalidatePath("/admin", "layout");
  redirect(tutor ? `/admin/tutors/${tutor.id}` : "/admin/tutors");
}

export async function setApplicationStatus(_: FormState, data: FormData): Promise<FormState> {
  const db = await requireAdmin();
  const status = text(data, "status");
  if (status === "approved" || !Object.hasOwn(APPLICATION_STATUS, status)) return failed("application status");
  const { error } = await db.from("tutor_applications").update({ status }).eq("id", text(data, "id"));
  if (error) return failed("application status", error.code);
  revalidatePath("/admin/applications");
  return { errors: {} };
}

/** Removes the application and the diploma copy; the file goes first so it is never orphaned. */
export async function deleteApplication(_: FormState, data: FormData): Promise<FormState> {
  const db = await requireAdmin();
  const id = text(data, "id");
  const { data: a, error } = await db.from("tutor_applications").select("proof_file_path").eq("id", id).maybeSingle();
  if (error || !a) return failed("application read", error?.code);
  if (a.proof_file_path) {
    const { error: fileError } = await db.storage.from("proofs").remove([a.proof_file_path]);
    if (fileError) return failed("proof delete", fileError.name);
  }
  const { error: deleteError } = await db.from("tutor_applications").delete().eq("id", id);
  if (deleteError) return failed("application delete", deleteError.code);
  revalidatePath("/admin/applications");
  return { errors: {} };
}

export async function saveTutor(_: FormState, data: FormData): Promise<FormState> {
  const db = await requireAdmin();
  const tutor = readTutor(data);
  const errors = validateTutor(tutor);
  if (Object.keys(errors).length) return { errors, message: "표시된 항목을 확인해 주세요." };
  const { data: row, error } = await db.from("tutors").update(tutor)
    .eq("id", text(data, "id")).eq("is_sample", false).select("id").maybeSingle();
  if (error || !row) return failed("tutor update", error?.code);
  revalidatePath("/", "layout"); // Show the change on the public pages at once.
  return { errors: {}, message: tutor.status === "approved" ? "저장했습니다. 지금 공개 중입니다." : "저장했습니다. 아직 공개되지 않았습니다." };
}

export async function savePost(_: FormState, data: FormData): Promise<FormState> {
  const db = await requireAdmin();
  const post = readPost(data);
  const errors = validatePost(post);
  if (Object.keys(errors).length) return { errors, message: "표시된 항목을 확인해 주세요." };
  const id = text(data, "id");
  if (!id) {
    const created = crypto.randomUUID();
    const { error } = await db.from("posts").insert({ id: created, ...post });
    if (error) return failed("post insert", error.code);
    revalidatePath("/", "layout");
    redirect(`/admin/news/${created}`);
  }
  const { data: row, error } = await db.from("posts").update(post).eq("id", id).select("id").maybeSingle();
  if (error || !row) return failed("post update", error?.code);
  revalidatePath("/", "layout");
  return { errors: {}, message: post.status === "published" ? "저장했습니다. 지금 공개 중입니다." : "저장했습니다. 아직 공개되지 않았습니다." };
}

export async function deletePost(_: FormState, data: FormData): Promise<FormState> {
  const db = await requireAdmin();
  const { error } = await db.from("posts").delete().eq("id", text(data, "id"));
  if (error) return failed("post delete", error.code);
  revalidatePath("/", "layout");
  redirect("/admin/news");
}
