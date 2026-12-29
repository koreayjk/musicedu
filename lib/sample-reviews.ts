// Made-up reviews that show customers what the feature will look like.
// Only sample tutors get them, and sample tutors never appear outside demo mode.
// Delete this file together with the samples once real reviews exist.
import { fieldOfMajor, type FieldId } from "./fields.ts";
import type { Tutor } from "./types";

export type Review = { author: string; goal: string; period: string; stars: number; text: string; reply?: string };
export type Rating = { reviews: Review[]; average: number | null };

/** An average of one or two reviews says little, so it stays hidden until there are three. */
export const MIN_REVIEWS = 3;

const TEXTS: Record<FieldId, [stars: number, text: string][]> = {
  performance: [
    [5, "혼자 연습할 때 뭐가 문제인지 몰랐는데, 첫 시간에 바로 짚어 주셨어요. 매주 할 연습이 정해져서 좋습니다."],
    [5, "연주 영상을 보내면 어디를 고쳐야 하는지 자세히 알려 주세요. 온라인이라 걱정했는데 불편하지 않았어요."],
    [4, "설명이 꼼꼼하고 자료도 잘 챙겨 주십니다. 숙제가 조금 많은 편이라 시간을 넉넉히 잡으셔야 해요."],
    [5, "좋아하는 곡으로 기본기를 배우니 지루하지 않아요. 처음으로 한 곡을 끝까지 연주했습니다."],
    [5, "긴장을 많이 하는 편인데 무대에서 어떻게 해야 하는지까지 알려 주셔서 도움이 됐어요."],
    [4, "수업은 만족스러워요. 인기가 많으셔서 원하는 시간을 잡기 어려울 때가 있었습니다."],
  ],
  songwriting: [
    [5, "멜로디만 있던 곡을 완성까지 끌고 갈 수 있게 됐어요. 왜 이 코드가 어울리는지 이해가 됩니다."],
    [5, "제 스타일을 바꾸려 하지 않고 살릴 부분을 먼저 찾아 주세요."],
    [4, "이론 설명이 쉬워요. 처음에는 용어가 낯설어서 복습이 필요했습니다."],
    [5, "매주 한 곡씩 쓰고 피드백을 받으니 습관이 생겼어요."],
    [4, "피드백이 구체적입니다. 가끔 수업이 예정보다 길어져서 뒤 일정은 비워 두는 게 좋아요."],
    [5, "포트폴리오에 넣을 곡을 같이 고르고 다듬었어요. 방향을 잡는 데 큰 도움이 됐습니다."],
  ],
  scoring: [
    [5, "장면에 맞춰 음악을 넣는 순서를 실제 작업 방식 그대로 배웠어요."],
    [5, "제가 만든 악보를 줄마다 봐 주셨어요. 악기별로 무리한 부분을 바로 알게 됐습니다."],
    [4, "내용이 알찹니다. 화성학 기초가 없으면 조금 빠르게 느껴질 수 있어요."],
    [5, "가상 악기가 훨씬 자연스럽게 들리게 됐어요. 작업 파일을 같이 열어 보며 배워서 좋았습니다."],
    [5, "막연했던 작업 과정을 정리해 주셔서 혼자서도 시작할 수 있게 됐어요."],
  ],
  production: [
    [5, "프로그램 켜는 것부터 시작했는데 어느새 비트 하나를 완성했어요."],
    [5, "제 프로젝트 파일을 같이 보면서 바로 고쳐 주셔서 이해가 빨라요."],
    [4, "실습 위주라 재미있어요. 이론은 따로 공부해야 했습니다."],
    [5, "소리를 고르는 기준이 생겼어요. 이제 프리셋만 찾아다니지 않습니다."],
    [4, "수업 녹화본을 다시 볼 수 있어 좋았어요. 진도는 조금 빠른 편입니다."],
  ],
  engineering: [
    [5, "집에서 녹음한 소리가 왜 답답했는지 알게 됐어요. 장비를 새로 사지 않고도 좋아졌습니다."],
    [5, "제 곡으로 믹싱을 배우니 바로 써먹을 수 있어요. 전후를 비교해 들려주신 것이 특히 좋았어요."],
    [4, "전문적이고 정확합니다. 용어가 많아서 첫 수업 전에 기초를 보고 가면 좋아요."],
    [5, "작업 순서가 정리되니 시간이 절반으로 줄었어요."],
    [4, "질문에 성실하게 답해 주세요. 답장은 하루 정도 걸릴 때도 있습니다."],
  ],
  career: [
    [5, "무엇을 준비해야 할지 막막했는데 순서를 정해 주셨어요. 할 일이 분명해졌습니다."],
    [5, "제 상황을 먼저 자세히 물어봐 주시고, 어려운 점도 솔직하게 말씀해 주셨어요."],
    [4, "현실적인 조언이 많았어요. 더 많은 사례가 있었으면 좋겠습니다."],
    [5, "눈높이에 맞춰 천천히 설명해 주셔서 편하게 질문할 수 있었어요."],
  ],
};
const FAMILY = ["김", "이", "박", "최", "정", "강", "조", "윤", "장", "임", "한", "오"];
const PERIODS = ["1개월", "2개월", "3개월", "4개월", "6개월", "8개월"];
const COUNTS = [5, 4, 6, 3, 5, 1, 4, 3];

export function sampleRating(tutor: Pick<Tutor, "id" | "is_sample" | "major" | "target_students">): Rating | null {
  if (!tutor.is_sample) return null;
  const seed = [...tutor.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const texts = TEXTS[fieldOfMajor(tutor.major)?.id ?? "performance"];
  const goals = tutor.target_students.filter((t) => t !== "학부모 상담");
  const reviews = Array.from({ length: Math.min(COUNTS[seed % COUNTS.length], texts.length) }, (_, i): Review => {
    const [stars, text] = texts[(seed + i) % texts.length];
    return {
      author: `${FAMILY[(seed + i * 5) % FAMILY.length]}○○`,
      goal: goals[(seed + i) % goals.length] ?? "",
      period: PERIODS[(seed + i * 7) % PERIODS.length],
      stars, text,
      reply: i === 0 ? "꾸준히 연습해 주셔서 저도 즐거웠습니다. 다음 목표도 함께 준비해요." : undefined,
    };
  });
  const sum = reviews.reduce((n, r) => n + r.stars, 0);
  return { reviews, average: reviews.length < MIN_REVIEWS ? null : Math.round((sum / reviews.length) * 10) / 10 };
}
