import { fieldOfMajor, type FieldId } from "./fields.ts";

export type TileId =
  | "vocal" | "mics" | "piano" | "guitar" | "bass" | "drums" | "sax" | "trumpet" | "violin" | "score" | "metronome"
  | "strings" | "laptop" | "pads" | "headphones" | "mixer" | "vinyl" | "classroom" | "stage";

// Specialty is free text, so look for the instrument or subject it mentions. First match wins.
const BY_SPECIALTY: [RegExp, TileId][] = [
  [/보컬.*작곡|작곡.*보컬/, "mics"],
  [/색소폰/, "sax"], [/트럼펫|트롬본|관악/, "trumpet"], [/바이올린|비올라|첼로|현악/, "violin"],
  [/드럼|퍼커션/, "drums"], [/베이스/, "bass"], [/기타/, "guitar"], [/피아노|건반|키보드/, "piano"],
  [/게임/, "laptop"], [/영상|영화/, "strings"], [/믹싱|레코딩|녹음|마스터링/, "mixer"],
  [/전자/, "headphones"], [/프로듀싱|미디|비트/, "pads"],
  [/비즈니스|산업/, "vinyl"], [/교육/, "classroom"], [/치료/, "stage"],
  [/편곡/, "strings"], [/작사/, "score"], [/작곡/, "metronome"], [/보컬|노래/, "vocal"],
];
const BY_FIELD: Record<FieldId, TileId> = {
  performance: "stage", songwriting: "score", scoring: "strings", production: "pads", engineering: "mixer", career: "classroom",
};

export const tileOf = (t: { specialty: string; major: string }): TileId =>
  BY_SPECIALTY.find(([re]) => re.test(t.specialty))?.[1] ?? BY_FIELD[fieldOfMajor(t.major)?.id ?? "performance"];
