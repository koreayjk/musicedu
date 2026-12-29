import type { Metadata } from "next";
import Link from "next/link";
import { ApplyForm } from "@/components/apply-form";
import { Avatar, formatWon, SampleBadge } from "@/components/tutor-bits";
import { PRIVACY_RETENTION } from "@/lib/env";
import { fieldOfMajor } from "@/lib/fields";
import { getTutor } from "@/lib/tutors";

export const metadata: Metadata = { title: "레슨 신청" };

export default async function ApplyPage({ searchParams }: {
  searchParams: Promise<{ tutor?: string | string[] }>;
}) {
  const { tutor: id } = await searchParams;
  const tutor = typeof id === "string" ? await getTutor(id) : undefined;

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-3xl font-extrabold tracking-tight">레슨 신청</h1>
      <p className="mt-3 text-muted">신청서를 확인한 뒤 적어 주신 연락처로 연락드립니다.</p>

      {tutor ? (
        <div className="panel mt-6 flex items-center gap-4">
          <Avatar tutor={tutor} />
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-x-2 font-bold">
              {tutor.name} {tutor.is_sample && <SampleBadge />}
            </p>
            <p className="text-sm text-muted">{tutor.specialty}, 시간당 {formatWon(tutor.hourly_rate_krw)}</p>
          </div>
          <Link href="/tutors" className="shrink-0 py-2 font-medium text-pine underline underline-offset-4">변경</Link>
        </div>
      ) : (
        <p className="panel mt-6">
          선생님을 정하지 않아도 신청할 수 있습니다. 직접 고르려면{" "}
          <Link href="/tutors" className="font-semibold text-pine underline underline-offset-4">튜터 찾기</Link>에서 선택해 주세요.
        </p>
      )}
      <ApplyForm tutorId={tutor?.id} fieldId={tutor && fieldOfMajor(tutor.major)?.id} retention={PRIVACY_RETENTION} />
    </div>
  );
}
