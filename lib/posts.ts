import { FIELDS } from "./fields.ts";
import { text, type FormState } from "./validation.ts";

/** Ids match the check in schema.sql. */
export const CATEGORIES = { admissions: "입시·유학", school: "학교 소식", scene: "공연·음악계" };
export type CategoryId = keyof typeof CATEGORIES;
export const isCategory = (v: string): v is CategoryId => Object.hasOwn(CATEGORIES, v);

/** Photo ids an operator can choose; the images are in photos.ts. */
export const PHOTO_LABELS = {
  audition: "오디션장", hall: "강당 객석", laptop: "온라인 오디션", metronome: "메트로놈", mics: "무대 마이크",
  papers: "서류", suitcase: "여행 가방", trumpet: "트럼펫", vinyl: "레코드 가게", score: "악보", pads: "비트 패드",
};
export type PhotoId = keyof typeof PHOTO_LABELS;
const DEFAULT_PHOTOS: Record<CategoryId, PhotoId> = { admissions: "audition", school: "hall", scene: "trumpet" };
export const photoOf = (p: { photo: string | null; category: CategoryId }): PhotoId =>
  p.photo && Object.hasOwn(PHOTO_LABELS, p.photo) ? (p.photo as PhotoId) : DEFAULT_PHOTOS[p.category];

export const POST_STATUS = { draft: "비공개", published: "공개" };

export type Post = {
  id: string; is_sample: boolean; category: CategoryId; school: string | null;
  title: string; summary: string; body: string; field: string | null; photo: string | null;
  source_name: string | null; source_url: string | null;
  source_date: string | null; checked_on: string | null; published_at: string | null;
};

export type Block = { type: "p" | "h"; text: string } | { type: "ul"; items: string[] };

/**
 * Splits plain text into paragraphs, "- " lists, and short titles that introduce a list.
 * Posts never contain HTML, so nothing an editor pastes can run on the page.
 */
export function toBlocks(body: string): Block[] {
  const chunks = body.replaceAll("\r\n", "\n").split(/\n\s*\n/).map((c) => c.trim()).filter(Boolean);
  const isList = (c?: string) => c !== undefined && c.split("\n").every((l) => /^- /.test(l.trim()));
  return chunks.map((c, i): Block => {
    if (isList(c)) return { type: "ul", items: c.split("\n").map((l) => l.trim().slice(2).trim()) };
    const title = isList(chunks[i + 1]) && !c.includes("\n") && c.length <= 40 && !/[.?!]$/.test(c);
    return { type: title ? "h" : "p", text: c };
  });
}

/** "2026-11-09" -> "2026년 11월 9일", without shifting across time zones. */
export function formatDay(day: string) {
  const [y, m, d] = day.split("-").map(Number);
  return `${y}년 ${m}월 ${d}일`;
}

export function readPost(d: FormData) {
  const orNull = (key: string) => text(d, key) || null;
  return {
    status: text(d, "status"), category: text(d, "category"), school: orNull("school"),
    title: text(d, "title"), summary: text(d, "summary"), body: text(d, "body"), field: orNull("field"), photo: orNull("photo"),
    source_name: orNull("source_name"), source_url: orNull("source_url"),
    source_date: orNull("source_date"), checked_on: orNull("checked_on"),
  };
}

const isDay = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));

export function validatePost(p: ReturnType<typeof readPost>) {
  const errors: FormState["errors"] = {};
  const limit = (key: "title" | "summary" | "body", max: number, name: string) => {
    if (!p[key]) errors[key] = `${name} 적어 주세요.`;
    else if (p[key].length > max) errors[key] = `${max}자 이내로 적어 주세요.`;
  };
  limit("title", 100, "제목을");
  limit("summary", 200, "요약을");
  limit("body", 5000, "내용을");
  if (!Object.hasOwn(POST_STATUS, p.status)) errors.status = "공개 상태를 골라 주세요.";
  if (!isCategory(p.category)) errors.category = "분류를 골라 주세요.";
  if (p.field && !FIELDS.some((f) => f.id === p.field)) errors.field = "분야를 골라 주세요.";
  if (p.photo && !Object.hasOwn(PHOTO_LABELS, p.photo)) errors.photo = "사진을 골라 주세요.";
  if ((p.school?.length ?? 0) > 50) errors.school = "50자 이내로 적어 주세요.";
  if ((p.source_name?.length ?? 0) > 100) errors.source_name = "100자 이내로 적어 주세요.";
  if (p.source_url && !(URL.canParse(p.source_url) && p.source_url.startsWith("https://") && p.source_url.length <= 500))
    errors.source_url = "https://로 시작하는 원문 주소를 적어 주세요.";
  if (p.source_url && !p.source_name) errors.source_name = "출처 이름을 적어 주세요.";
  if (p.source_name && !p.source_url) errors.source_url = "원문 주소를 적어 주세요.";
  for (const key of ["source_date", "checked_on"] as const)
    if (p[key] && !isDay(p[key])) errors[key] = "날짜를 골라 주세요.";

  // Facts about a school change and get relied on, so readers must be able to check them.
  if (p.status === "published" && (p.category === "admissions" || p.category === "school")) {
    if (!p.source_url) errors.source_url ??= "학교·입시 소식을 공개하려면 원문 주소가 필요합니다.";
    if (!p.checked_on) errors.checked_on ??= "원문을 확인한 날짜를 골라 주세요.";
  }
  return errors;
}
