// Made-up student record for the "내 레슨" preview, shown only in demo mode.
export const TOTAL = 4;
export const DONE = 2;

export const PRACTICE = [
  "호흡 연습 10분: 4박 들이마시고 8박 내쉬기",
  "후렴 고음 부분을 한 키 낮춰 5번 부르기",
  "2절까지 녹음해서 수업 전날 올리기",
];

/** Newest first; `weeksAgo` counts back from the next lesson. */
export const PAST = [
  { n: 2, weeksAgo: 1, topic: "후렴 고음", note: "고음에서 턱이 올라가던 습관이 많이 줄었어요. 후렴은 힘을 빼고 한 키 낮춰 연습한 뒤 원래 키로 돌아오겠습니다." },
  { n: 1, weeksAgo: 2, topic: "목 상태 확인과 목표 정하기", note: "음정은 안정적입니다. 긴 구절에서 숨이 모자라니 호흡부터 잡고, 입시곡 두 곡 중 하나를 다음 달까지 정해요." },
];

const DAY = 86_400_000;
const KST = 9 * 3_600_000;

/** Saturday 4 pm in Korea: this week's until the lesson ends at 5, then next week's. */
export function nextLesson(now: Date): Date {
  const kst = new Date(now.getTime() + KST);
  const midnight = Date.UTC(kst.getUTCFullYear(), kst.getUTCMonth(), kst.getUTCDate());
  const saturday = midnight + ((6 - kst.getUTCDay() + 7) % 7) * DAY;
  const over = kst.getTime() >= saturday + 17 * 3_600_000;
  return new Date(saturday + (over ? 7 * DAY : 0) + 16 * 3_600_000 - KST);
}

export function formatLessonDay(d: Date, weeksAgo = 0) {
  return new Date(d.getTime() - weeksAgo * 7 * DAY)
    .toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul", month: "long", day: "numeric", weekday: "long" });
}
