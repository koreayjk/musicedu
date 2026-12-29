import type { Metadata } from "next";
import { Suspense } from "react";
import { TutorFinder } from "@/components/tutor-finder";
import { getTutors } from "@/lib/tutors";

export const metadata: Metadata = { title: "튜터 찾기" };

export default async function TutorsPage() {
  const tutors = await getTutors();
  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight">튜터 찾기</h1>
      <Suspense fallback={<p className="mt-6 text-muted">튜터 목록을 불러오는 중입니다.</p>}>
        <TutorFinder tutors={tutors} />
      </Suspense>
    </>
  );
}
