import { fieldOfMajor } from "./fields.ts";
import type { Tutor } from "./types.ts";

export type Filters = {
  q: string;
  field: string;
  region: string;
  mode: string;
  target: string;
  price: string;
};

export const EMPTY_FILTERS: Filters = {
  q: "",
  field: "",
  region: "",
  mode: "",
  target: "",
  price: "",
};

export const MODES = ["대면", "온라인"];

// The profiles use many specific labels; group them into choices a student recognises.
export const TARGET_GROUPS: Record<string, string[]> = {
  입시생: ["입시생"],
  "유학 준비생": ["유학 준비생"],
  전공생: ["전공생", "클래식 전공자"],
  "성인 취미": ["성인 취미", "직장인", "홈레코딩 입문자", "교회 반주자"],
  "초·중·고 학생": ["초등학생", "중학생", "중고등학생", "학부모 상담"],
  "활동 중·지망 음악인": [
    "싱어송라이터 지망생",
    "프로듀서 지망생",
    "인디 뮤지션",
    "현직 연주자",
    "현직 작곡가",
    "현직 엔지니어",
    "게임 개발자",
  ],
  "진로 탐색": ["진로 탐색"],
};

export const PRICE_BANDS = [
  { id: "low", label: "8만 원 미만", min: 0, max: 80000 },
  { id: "mid", label: "8만~10만 원 미만", min: 80000, max: 100000 },
  { id: "high", label: "10만 원 이상", min: 100000, max: Infinity },
];

export function regionOf(location: string) {
  return location.startsWith("온라인") ? "해외 거주" : location.split(" ")[0];
}

const normalize = (s: string) => s.normalize("NFC").toLowerCase().replace(/\s+/g, "");

export function filterTutors(tutors: Tutor[], f: Filters): Tutor[] {
  const words = f.q.trim().split(/\s+/).filter(Boolean).map(normalize);
  const band = PRICE_BANDS.find((b) => b.id === f.price);

  return tutors.filter((t) => {
    const field = fieldOfMajor(t.major);
    if (f.field && field?.id !== f.field) return false;
    if (f.region && regionOf(t.location) !== f.region) return false;
    if (f.mode && !t.lesson_mode.includes(f.mode)) return false;
    if (f.target && !t.target_students.some((s) => TARGET_GROUPS[f.target]?.includes(s)))
      return false;
    if (band && !(t.hourly_rate_krw >= band.min && t.hourly_rate_krw < band.max)) return false;
    if (words.length === 0) return true;

    // Join with a separator so a word cannot match across two values.
    const haystack = [
      t.name, t.name_en ?? "", t.major, t.specialty, t.location, t.bio, field?.label ?? "",
      ...t.subjects, ...t.tags, ...t.career, ...t.target_students,
    ].map(normalize).join("|");
    return words.every((w) => haystack.includes(w));
  });
}

export function filtersFromParams(params: URLSearchParams): Filters {
  const f = { ...EMPTY_FILTERS };
  for (const key of Object.keys(f) as (keyof Filters)[]) f[key] = params.get(key) ?? "";
  return f;
}

export function filtersToQuery(f: Filters): string {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) if (v.trim()) p.set(k, v);
  return p.toString();
}
