import type { Metadata } from "next";
import { Suspense } from "react";
import { TutorFinder } from "@/components/tutor-finder";
import { getTutors } from "@/lib/tutors";

export const metadata: Metadata = { title: "튜터 찾기" };

// Pick up tutor changes within a minute, without a new deployment.
export const revalidate = 60;

export default async function TutorsPage() {
  const tutors = await getTutors();
  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">튜터 찾기</h1>
      <p className="mt-3 text-muted">모든 레슨은 온라인으로 진행합니다.</p>
      <Suspense fallback={<p className="mt-6 text-muted">튜터 목록을 불러오는 중입니다.</p>}>
        <TutorFinder tutors={tutors} />
      </Suspense>
    </>
  );
}
