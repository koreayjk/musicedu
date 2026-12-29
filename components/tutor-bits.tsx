import Link from "next/link";
import { initials } from "@/lib/initials";
import type { Tutor } from "@/lib/types";

export const formatWon = (n: number) => `${n.toLocaleString("ko-KR")}원`;

export function Avatar({ tutor, large }: { tutor: Tutor; large?: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full bg-ink font-bold text-white ${large ? "size-20 text-2xl" : "size-14 text-base"}`}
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

export function TutorCard({ tutor, heading: H = "h2" }: { tutor: Tutor; heading?: "h2" | "h3" }) {
  return (
    <article className="relative flex h-full flex-col rounded-xs border border-line bg-white p-5 transition-colors hover:border-ink">
      <div className="flex gap-4">
        <Avatar tutor={tutor} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2">
            <H className="text-lg font-bold">
              <Link href={`/tutors/${tutor.id}`} className="after:absolute after:inset-0 after:rounded-xs">
                {tutor.name}
              </Link>
            </H>
            {tutor.is_sample && <SampleBadge />}
          </div>
          <p className="font-medium text-ink">{tutor.specialty}</p>
          <p className="mt-0.5 text-sm text-muted">버클리음대 {tutor.graduation_year}년 졸업</p>
        </div>
      </div>
      <p className="mt-4 mb-4 text-[15px] leading-relaxed">{tutor.bio}</p>
      <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-3 border-t border-line pt-3.5">
        <p className="text-sm text-muted">{placeAndMode(tutor)}</p>
        <p className="font-bold tabular-nums">
          {formatWon(tutor.hourly_rate_krw)}
          <span className="text-sm font-normal text-muted"> / 시간</span>
        </p>
      </div>
    </article>
  );
}

/** "온라인(LA 거주)" already names the mode, so do not repeat it. */
export function placeAndMode(t: Tutor) {
  return t.location.startsWith("온라인")
    ? t.location
    : `${t.location}, ${t.lesson_mode.replace("+", "·")}`;
}
