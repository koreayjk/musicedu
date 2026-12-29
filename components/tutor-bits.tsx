import Image from "next/image";
import Link from "next/link";
import { initials } from "@/lib/initials";
import { sampleRating } from "@/lib/sample-reviews";
import { tileOf } from "@/lib/tutor-photo";
import { TILES } from "@/lib/tutor-photos";
import type { Tutor } from "@/lib/types";
import { RatingLine } from "./reviews";

export const formatWon = (n: number) => `${n.toLocaleString("ko-KR")}원`;

/** Initials over a photo of the tutor's instrument; never a face. */
export function Avatar({ tutor, small }: { tutor: Tutor; small?: boolean }) {
  return (
    <span aria-hidden className={`relative block shrink-0 overflow-hidden rounded-xs bg-ink ${small ? "size-16" : "aspect-4/5 w-24 self-start sm:w-32"}`}>
      <Image
        src={TILES[tileOf(tutor)]} alt="" fill sizes={small ? "64px" : "(min-width: 640px) 128px, 96px"}
        className="object-cover transition-opacity duration-200 group-hover:opacity-80"
      />
      <span className="absolute inset-0 bg-linear-to-t from-black/85 via-black/15 to-transparent" />
      <span className={`absolute font-bold text-white ${small ? "bottom-1 left-2 text-sm" : "bottom-2 left-3 text-lg"}`}>{initials(tutor.name)}</span>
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
        {rating && <p className="mt-1 text-sm"><RatingLine rating={rating} /></p>}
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
