import { text, type FormState } from "./validation.ts";
import { MAJORS } from "./fields.ts";
import { playerFor, type Work } from "./works.ts";

export const REQUEST_STATUS = { new: "새 신청", contacted: "연락함", matched: "연결됨", closed: "종료" };
export const APPLICATION_STATUS = { new: "검토 전", approved: "승인", rejected: "거절" };
export const TUTOR_STATUS = { pending: "작성 중", approved: "공개", hidden: "숨김" };

export const ADMIN_MAX_WORKS = 6;

/** One entry per line, or separated by commas for short labels. */
export const lines = (s: string) => s.split("\n").map((v) => v.trim()).filter(Boolean);
export const list = (s: string) => s.split(/[,\n]/).map((v) => v.trim()).filter(Boolean);

/** Works are edited as "address | title | role", one per line. */
export const worksToText = (works: Work[]) =>
  works.map((w) => [w.url, w.title, w.role].filter(Boolean).join(" | ")).join("\n");
export const worksFromText = (s: string): Work[] =>
  lines(s).map((line) => {
    const [url = "", title = "", ...role] = line.split("|").map((v) => v.trim());
    return { url, title, role: role.join(" | ") };
  });

export function readTutor(d: FormData) {
  const trial = Number(text(d, "trial_minutes")) || null;
  return {
    name: text(d, "name"),
    name_en: text(d, "name_en") || null,
    major: text(d, "major"),
    specialty: text(d, "specialty"),
    graduation_year: Number(text(d, "graduation_year")) || null,
    hourly_rate_krw: Number(text(d, "hourly_rate_krw").replaceAll(",", "")) || null,
    trial_lesson: trial !== null,
    trial_minutes: trial,
    bio: text(d, "bio") || null,
    subjects: list(text(d, "subjects")),
    target_students: d.getAll("target_students").filter((v) => typeof v === "string"),
    languages: list(text(d, "languages")),
    career: lines(text(d, "career")),
    tags: list(text(d, "tags")),
    works: worksFromText(text(d, "works")),
    diploma_verified: d.get("diploma_verified") === "on",
    status: text(d, "status"),
  };
}

export function validateTutor(t: ReturnType<typeof readTutor>, thisYear = new Date().getFullYear()) {
  const errors: FormState["errors"] = {};
  const publish = t.status === "approved";
  if (!Object.hasOwn(TUTOR_STATUS, t.status)) errors.status = "공개 상태를 골라 주세요.";
  if (!t.name) errors.name = "이름을 적어 주세요.";
  if (!MAJORS.includes(t.major)) errors.major = "전공을 골라 주세요.";
  if (!t.specialty) errors.specialty = "가르치는 분야를 적어 주세요.";
  const year = t.graduation_year;
  if (year === null ? publish : !Number.isInteger(year) || year < 1950 || year > thisYear)
    errors.graduation_year = "졸업연도 네 자리를 적어 주세요.";
  const rate = t.hourly_rate_krw;
  if (rate === null ? publish : !Number.isInteger(rate) || rate < 1000 || rate > 10_000_000)
    errors.hourly_rate_krw = "시간당 수업료를 원 단위 숫자로 적어 주세요. (예: 90000)";
  const trial = t.trial_minutes;
  if (trial !== null && (!Number.isInteger(trial) || trial < 1 || trial > 180))
    errors.trial_minutes = "체험 시간을 분 단위 숫자로 적어 주세요.";
  if (publish && !t.bio) errors.bio = "공개하려면 소개가 필요합니다.";
  if (publish && t.subjects.length === 0) errors.subjects = "공개하려면 수업 과목이 필요합니다.";
  if (publish && t.target_students.length === 0) errors.target_students = "공개하려면 대상을 하나 이상 골라 주세요.";
  if (publish && !t.diploma_verified)
    errors.diploma_verified = "졸업 서류를 확인한 튜터만 공개할 수 있습니다.";
  if (t.works.length > ADMIN_MAX_WORKS) errors.works = `작업물은 ${ADMIN_MAX_WORKS}개까지 넣을 수 있습니다.`;
  else if (t.works.some((w) => !w.title || !playerFor(w.url)))
    errors.works = "한 줄에 하나씩 “주소 | 제목 | 역할”로 적어 주세요. 유튜브, 사운드클라우드, 스포티파이 주소만 됩니다.";
  return errors;
}
