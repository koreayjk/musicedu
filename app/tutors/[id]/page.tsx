import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { RatingLine, Reviews } from "@/components/reviews";
import { Avatar, formatWon, SampleBadge, VerifiedBadge } from "@/components/tutor-bits";
import { Works } from "@/components/works";
import { fieldOfMajor } from "@/lib/fields";
import { FIELD_PHOTOS } from "@/lib/photos";
import { sampleRating } from "@/lib/sample-reviews";
import { getTutor } from "@/lib/tutors";

type Props = { params: Promise<{ id: string }> };

// Render each profile on first visit, then refresh it at most once a minute.
export const revalidate = 60;
export const generateStaticParams = () => [];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tutor = await getTutor((await params).id);
  return tutor ? { title: `${tutor.name} (${tutor.specialty})`, description: tutor.bio } : {};
}

export default async function TutorPage({ params }: Props) {
  const tutor = await getTutor((await params).id);
  if (!tutor) notFound();

  const rating = sampleRating(tutor);
  const field = fieldOfMajor(tutor.major);
  const facts: [string, string][] = [
    ["시간당 수업료", formatWon(tutor.hourly_rate_krw)],
    ["체험 레슨", tutor.trial_lesson ? `${tutor.trial_minutes}분 가능` : "없음"],
    ["수업 방식", "온라인"],
    ["대상", tutor.target_students.join(", ")],
    ["언어", tutor.languages.join(", ")],
  ];

  return (
    <div>
      <PageHeader back={{ href: "/tutors", label: "튜터 목록" }} title={tutor.name}>
        <div className="mt-4 flex items-center gap-4">
          <Avatar tutor={tutor} />
          <div>
            <p className="flex flex-wrap items-center gap-x-2 text-lg font-medium">
              {tutor.specialty}
              {tutor.is_sample && <SampleBadge />}
              {tutor.diploma_verified && <VerifiedBadge />}
            </p>
            <p className="text-sm text-muted">{field?.label}</p>
            {rating && (
              <p className="text-sm text-muted">
                <a href="#reviews" className="inline-block py-1 underline-offset-4 hover:underline"><RatingLine rating={rating} /></a>
              </p>
            )}
          </div>
        </div>
      </PageHeader>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-x-14">
      <p className="mt-6 text-lg leading-relaxed">{tutor.bio}</p>

      <dl className="mt-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-6 divide-y divide-line border-y border-t-ink border-b-line">
        {facts.map(([k, v]) => (
          <div key={k} className="flex gap-4 py-3.5">
            <dt className="w-24 shrink-0 text-muted">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>

      <div>
      <Works tutor={tutor} photo={field && FIELD_PHOTOS[field.id]} />
      <Reviews tutor={tutor} />

      <Section title="수업 과목">
        <ul className="flex flex-wrap gap-2">
          {tutor.subjects.map((s) => (
            <li key={s} className="rounded-xs bg-soft px-3 py-1.5 font-medium text-ink">{s}</li>
          ))}
        </ul>
      </Section>

      <Section title="학력">
        <p className="font-medium">버클리음대 졸업, {tutor.graduation_year}년</p>
        <p className="text-muted">{tutor.major}</p>
        <p className="mt-2 text-sm font-semibold">
          {tutor.diploma_verified ? "졸업 확인" : "졸업 서류 확인 전"}
        </p>
      </Section>

      <Section title="경력">
        <ul className="list-disc space-y-1.5 pl-5 marker:text-brand">
          {tutor.career.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <p className="mt-3 text-sm text-muted">경력은 튜터 본인이 작성한 내용입니다.</p>
      </Section>
      </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
