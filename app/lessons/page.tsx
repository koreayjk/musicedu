import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonActions } from "@/components/lesson-actions";
import { PhotoHeader } from "@/components/photo-header";
import { Avatar, formatWon, SampleBadge } from "@/components/tutor-bits";
import { DEMO_MODE } from "@/lib/env";
import { DONE, formatLessonDay, nextLesson, PAST, PRACTICE, TOTAL } from "@/lib/sample-lesson";
import { getTutors } from "@/lib/tutors";
import stage from "@/public/photos/news/audition.jpg";

export const metadata: Metadata = { title: "내 레슨 예시", robots: { index: false } };
export const revalidate = 60;

/** Shows customers what a student would see after paying. Nothing here is a real record. */
export default async function LessonsPage() {
  if (!DEMO_MODE) notFound();
  const tutor = (await getTutors()).find((t) => t.is_sample && t.specialty === "보컬");
  if (!tutor) notFound();
  const next = nextLesson(new Date());

  return (
    <div>
      <PhotoHeader photo={stage} title="내 레슨" description="다음 수업과 연습할 내용, 선생님의 메모를 한곳에서 봅니다." />
      <p className="mt-6 rounded-xs bg-sample-soft p-4 text-sm font-medium text-sample">
        예시 화면입니다. 레슨을 결제한 학생에게 이렇게 보입니다. 학생과 수업 기록은 모두 가상입니다.
      </p>

      <div className="mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-14">
        <div>
          <section>
            <h2 className="text-xl font-bold">다음 수업</h2>
            <div className="panel mt-4">
              <p className="text-2xl leading-snug font-bold tracking-tight sm:text-3xl">{formatLessonDay(next)}<br />오후 4시</p>
              <p className="mt-2 text-muted">{DONE + 1}회차, 60분, 온라인</p>
              <div className="mt-5 flex items-center gap-4 border-t border-line pt-5">
                <Avatar tutor={tutor} small />
                <div>
                  <p className="flex flex-wrap items-center gap-x-2 font-bold">{tutor.name} 선생님 <SampleBadge /></p>
                  <p className="text-sm text-muted">{tutor.specialty}</p>
                </div>
              </div>
              <LessonActions />
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-bold">이번 주 연습</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {PRACTICE.map((p, i) => (
                <li key={p}>
                  <label className="flex min-h-14 cursor-pointer items-center gap-3 py-3">
                    <input type="checkbox" defaultChecked={i === 0} className="peer size-5 shrink-0 accent-ink" />
                    <span className="peer-checked:text-muted peer-checked:line-through">{p}</span>
                  </label>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-bold">지난 수업</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {PAST.map((l) => (
                <li key={l.n} className="py-5">
                  <p className="text-sm text-muted">{l.n}회차, {formatLessonDay(next, l.weeksAgo)}</p>
                  <h3 className="mt-1 font-semibold">{l.topic}</h3>
                  <p className="mt-3 text-sm font-semibold">선생님 메모</p>
                  <p className="mt-1 leading-relaxed">{l.note}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="mt-10 lg:mt-0">
          <section>
            <h2 className="text-xl font-bold">{TOTAL}회권</h2>
            <div aria-hidden className="mt-4 flex gap-1.5">
              {Array.from({ length: TOTAL }, (_, i) => (
                <span key={i} className={`h-2 flex-1 rounded-xs ${i < DONE ? "bg-ink" : "bg-line"}`} />
              ))}
            </div>
            <p className="mt-3 font-semibold">{DONE}회 완료, {TOTAL - DONE}회 남음</p>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {[["결제 금액", formatWon(tutor.hourly_rate_krw * TOTAL)], ["1회 수업료", formatWon(tutor.hourly_rate_krw)]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3.5">
                  <dt className="text-muted">{k}</dt><dd className="font-semibold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              수업료는 뮤직에듀가 보관하고, 수업을 마친 만큼 선생님께 전달합니다. {TOTAL}회를 마치면 이어서 신청하고 후기를 쓸 수 있습니다.
            </p>
          </section>
          <section className="mt-10">
            <h2 className="text-xl font-bold">수업 전 준비</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-brand">
              <li>이어폰을 연결해 주세요.</li>
              <li>줌에서 원음 설정을 켜 주세요.</li>
              <li>악보나 가사를 미리 준비해 주세요.</li>
            </ul>
          </section>
          <section className="mt-10 border-t border-line pt-6">
            <h2 className="text-xl font-bold">도움이 필요하세요?</h2>
            <p className="mt-1.5 leading-relaxed text-muted">일정 변경, 환불, 선생님 교체는 뮤직에듀에 말씀해 주세요.</p>
            <Link href={`/tutors/${tutor.id}`} className="mt-2 inline-block py-2 font-medium underline underline-offset-4">선생님 소개 보기</Link>
          </section>
        </div>
      </div>
    </div>
  );
}
