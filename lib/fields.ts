// Berklee major -> student-facing field (PRD section 6).
export const FIELDS = [
  {
    id: "performance",
    label: "보컬·악기",
    hint: "노래, 피아노, 기타, 드럼, 현악, 관악",
    majors: ["Performance", "Performance in Global Jazz", "Professional Music"],
  },
  {
    id: "songwriting",
    label: "작곡·송라이팅",
    hint: "작사, 탑라인, 화성학, 재즈 작곡",
    majors: ["Songwriting", "Composition", "Jazz Composition"],
  },
  {
    id: "scoring",
    label: "편곡·영상음악",
    hint: "스트링 편곡, 영화, 게임 음악",
    majors: [
      "Contemporary Writing and Production",
      "Film and Media Scoring",
      "Game and Interactive Media Scoring",
    ],
  },
  {
    id: "production",
    label: "프로듀싱·미디",
    hint: "에이블톤, 비트메이킹, 음원 발매",
    majors: ["Electronic Production and Design", "Independent Recording and Production"],
  },
  {
    id: "engineering",
    label: "믹싱·레코딩",
    hint: "프로툴스, 홈레코딩, 보컬 녹음",
    majors: ["Music Production and Engineering"],
  },
  {
    id: "career",
    label: "진로·교육",
    hint: "음악 산업, 음악교육, 음악치료",
    majors: ["Music Business/Management", "Music Education", "Music Therapy"],
  },
] as const;

export type FieldId = (typeof FIELDS)[number]["id"];

export function fieldOfMajor(major: string) {
  return FIELDS.find((f) => (f.majors as readonly string[]).includes(major));
}

export const MAJORS: string[] = FIELDS.flatMap((f) => [...f.majors]);
