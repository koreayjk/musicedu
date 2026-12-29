import Link from "next/link";
import { initials } from "@/lib/initials";
import { sampleRating } from "@/lib/sample-reviews";
import type { Tutor } from "@/lib/types";
import { RatingLine } from "./reviews";

export const formatWon = (n: number) => `${n.toLocaleString("ko-KR")}원`;

export function Avatar({ tutor }: { tutor: Tutor }) {
  return (
    <span
      aria-hidden
      className="grid size-16 shrink-0 place-items-center rounded-xs bg-soft text-lg font-semibold text-ink"
    >
      {initials(tutor.name)}
    </span>
  );
}

export function SampleBadge() {
  return (
    <span className="rounded bg-sample-soft px-1.5 py-0.5 text-xs font-bold text-sample">샘플</span>
  );
}

/** Shown only after an operator has checked the diploma; never on samples. */
export function VerifiedBadge() {
  return <span className="rounded bg-ink px-1.5 py-0.5 text-xs font-bold text-white">졸업 확인</span>;
}

export function TutorCard({ tutor, heading: H = "h2" }: { tutor: Tutor; heading?: "h2" | "h3" }) {
  const rating = sampleRating(tutor);
  return (
    <article className="group relative flex h-full gap-4 border-b border-line py-6 sm:gap-5 sm:py-7">
      <Avatar tutor={tutor} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-x-2">
          <H className="text-xl font-bold">
            <Link href={`/tutors/${tutor.id}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">
              {tutor.name}
            </Link>
          </H>
          {tutor.is_sample && <SampleBadge />}
          {tutor.diploma_verified && <VerifiedBadge />}
        </div>
        <p className="font-medium">{tutor.specialty}</p>
        <p className="text-sm text-muted">버클리음대 {tutor.graduation_year}년 졸업</p>
        {rating && <p className="mt-1 text-sm text-muted"><RatingLine rating={rating} /></p>}
        <p className="mt-2 mb-4 leading-relaxed text-muted">{tutor.bio}</p>
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3">
          <p className="font-bold tabular-nums">
            {formatWon(tutor.hourly_rate_krw)}
            <span className="text-sm font-normal text-muted"> / 시간</span>
          </p>
          {tutor.trial_lesson && <p className="text-sm font-medium">체험 {tutor.trial_minutes}분</p>}
        </div>
      </div>
    </article>
  );
}
