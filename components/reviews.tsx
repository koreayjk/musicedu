import { MIN_REVIEWS, sampleRating, type Rating } from "@/lib/sample-reviews";
import type { Tutor } from "@/lib/types";

/** "★ 4.8 후기 5개", or a note for tutors with too few reviews. */
export function RatingLine({ rating }: { rating: Rating }) {
  if (rating.average === null) return <>새로 온 튜터</>;
  return (
    <>
      <span className="font-bold text-ink tabular-nums">
        <span aria-hidden>★ </span><span className="sr-only">별점 5점 만점에 </span>{rating.average.toFixed(1)}
      </span>{" "}
      후기 {rating.reviews.length}개
    </>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <span role="img" aria-label={`별점 5점 만점에 ${count}점`} className="tracking-wider">
      {"★".repeat(count)}<span className="text-[#bdbdbd]">{"★".repeat(5 - count)}</span>
    </span>
  );
}

export function Reviews({ tutor }: { tutor: Tutor }) {
  const rating = sampleRating(tutor);
  if (!rating) return null;
  return (
    <section id="reviews" className="mt-10 scroll-mt-20">
      <h2 className="text-xl font-bold">후기</h2>
      <p className="mt-3 rounded-xs bg-sample-soft p-4 text-sm font-medium text-sample">
        예시 별점과 후기입니다. 샘플 튜터라 실제 학생이 쓴 글이 아닙니다.
      </p>
      {rating.average === null ? (
        <p className="mt-5 text-muted">평균 별점은 후기가 {MIN_REVIEWS}개 이상일 때 표시합니다.</p>
      ) : (
        <p className="mt-5 flex items-baseline gap-3">
          <span className="text-4xl font-bold tabular-nums">{rating.average.toFixed(1)}</span>
          <span className="text-muted">5점 만점, 후기 {rating.reviews.length}개</span>
        </p>
      )}
      <ul className="mt-5 divide-y divide-line border-y border-line">
        {rating.reviews.map((r) => (
          <li key={r.text} className="py-5">
            <Stars count={r.stars} />
            <p className="mt-1.5 leading-relaxed">{r.text}</p>
            <p className="mt-2 text-sm text-muted">{[r.author, r.goal, `${r.period} 수강`].filter(Boolean).join(", ")}</p>
            {r.reply && (
              <div className="mt-3 rounded-xs bg-soft p-4">
                <p className="text-sm font-semibold">튜터 답글</p>
                <p className="mt-1 leading-relaxed">{r.reply}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted">후기는 뮤직에듀로 레슨을 마친 학생과 보호자만 쓸 수 있습니다.</p>
    </section>
  );
}
