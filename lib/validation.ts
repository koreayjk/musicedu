import { FIELDS, MAJORS } from "./fields.ts";
import { MAX_WORKS, playerFor, type Work } from "./works.ts";

/** How long the student has been learning; ids match the check in schema.sql. */
export const EXPERIENCE = [
  { id: "none", label: "처음 배워요" },
  { id: "under1", label: "1년 미만" },
  { id: "1to3", label: "1~3년" },
  { id: "over3", label: "3년 이상" },
];

export type FormState = { errors: Record<string, string>; message?: string };

export const PROOF_MAX_BYTES = 10 * 1024 * 1024;
export const PROOF_EXTENSIONS: Record<string, string> = {
  "application/pdf": "pdf",
  "image/jpeg": "jpg",
  "image/png": "png",
};

export const text = (d: FormData, key: string) => {
  const v = d.get(key);
  return typeof v === "string" ? v.trim() : "";
};

/** Reads the numbered work rows of the tutor form, skipping rows left empty. */
export function readWorks(d: FormData): (Work & { row: number })[] {
  return Array.from({ length: MAX_WORKS }, (_, row) => ({
    row,
    title: text(d, `work_title_${row}`),
    role: text(d, `work_role_${row}`),
    url: text(d, `work_url_${row}`),
  })).filter((w) => w.title || w.role || w.url);
}

function checkLengths(d: FormData, limits: Record<string, number>) {
  const errors: Record<string, string> = {};
  for (const [key, max] of Object.entries(limits))
    if (text(d, key).length > max) errors[key] = `${max}자 이내로 적어 주세요.`;
  return errors;
}

export function validateLessonRequest(d: FormData) {
  const errors = checkLengths(d, {
    student_name: 50, contact: 100, guardian_name: 50, goal: 200, preferred_time: 200, message: 1000,
  });
  if (!text(d, "student_name")) errors.student_name = "이름을 적어 주세요.";
  if (!text(d, "contact")) errors.contact = "전화번호나 카카오톡 ID를 적어 주세요.";
  if (!FIELDS.some((f) => f.id === text(d, "field"))) errors.field = "희망 분야를 골라 주세요.";
  const experience = text(d, "experience");
  if (experience && !EXPERIENCE.some((e) => e.id === experience))
    errors.experience = "배운 기간을 다시 골라 주세요.";
  if (d.get("is_minor") === "on" && !text(d, "guardian_name"))
    errors.guardian_name = "미성년 학생은 보호자 이름이 필요합니다.";
  if (d.get("privacy_agreed") !== "on")
    errors.privacy_agreed = "개인정보 수집에 동의해야 신청할 수 있습니다.";
  return errors;
}

export function validateTutorApplication(d: FormData, thisYear = new Date().getFullYear()) {
  const errors = checkLengths(d, {
    name: 50, email: 200, phone: 30, specialty: 50, career: 2000, bio: 1000,
  });
  if (!text(d, "name")) errors.name = "이름을 적어 주세요.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(d, "email")))
    errors.email = "이메일 주소를 확인해 주세요.";
  if (!MAJORS.includes(text(d, "major"))) errors.major = "전공을 골라 주세요.";
  const year = text(d, "graduation_year");
  if (!/^\d{4}$/.test(year) || +year < 1950 || +year > thisYear)
    errors.graduation_year = "졸업연도 네 자리를 적어 주세요. (예: 2019)";
  if (!text(d, "specialty")) errors.specialty = "가르칠 분야를 적어 주세요.";
  for (const w of readWorks(d)) {
    if (!playerFor(w.url))
      errors[`work_url_${w.row}`] = "유튜브, 사운드클라우드, 스포티파이의 영상이나 곡 주소를 넣어 주세요.";
    else if (w.url.length > 300) errors[`work_url_${w.row}`] = "300자 이내로 적어 주세요.";
    if (!w.title) errors[`work_title_${w.row}`] = "제목을 적어 주세요.";
    else if (w.title.length > 100) errors[`work_title_${w.row}`] = "100자 이내로 적어 주세요.";
    if (w.role.length > 100) errors[`work_role_${w.row}`] = "100자 이내로 적어 주세요.";
  }
  if (d.get("privacy_agreed") !== "on")
    errors.privacy_agreed = "개인정보 수집에 동의해야 지원할 수 있습니다.";
  return errors;
}

export function validateProof(file: { size: number; type: string } | null): string | undefined {
  if (!file || file.size === 0) return "졸업장 또는 성적증명서 사본을 첨부해 주세요.";
  if (!Object.hasOwn(PROOF_EXTENSIONS, file.type)) return "PDF, JPG, PNG 파일만 첨부할 수 있습니다.";
  if (file.size > PROOF_MAX_BYTES) return "10MB 이하 파일만 첨부할 수 있습니다.";
}
