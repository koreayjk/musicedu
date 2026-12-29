import Link from "next/link";
import { TutorCard } from "@/components/tutor-bits";
import { FIELDS } from "@/lib/fields";
import { getFeaturedTutors } from "@/lib/tutors";

// Pick up tutor changes within a minute, without a new deployment.
export const revalidate = 60;

export default async function Home() {
  const featured = await getFeaturedTutors();
  return (
    <>
      <section className="max-w-2xl">
        <h1 className="text-[2rem] leading-tight font-extrabold tracking-tight sm:text-5xl sm:leading-tight">
          버클리음대를 졸업한 선생님과 1:1 레슨
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          배우고 싶은 분야와 목표를 알려 주시면 맞는 선생님을 연결해 드립니다. 회원가입은 필요 없습니다.
        </p>
        <Link href="/apply" className="btn btn-primary mt-6 w-full sm:w-auto sm:px-10">레슨 신청</Link>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-bold">어떤 걸 배우고 싶으세요?</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {FIELDS.map((f) => (
            <li key={f.id}>
              <Link href={`/tutors?field=${f.id}`} className="block h-full rounded-xl border border-line bg-white p-4 transition-colors hover:border-pine sm:p-5">
                <span className="font-bold">{f.label}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">{f.hint}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {featured.length > 0 && (
        <section className="mt-14">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-bold">추천 튜터</h2>
            <Link href="/tutors" className="py-2 font-medium text-pine underline underline-offset-4">전체 보기</Link>
          </div>
          <ul className="mt-3 grid gap-4 md:grid-cols-2">
            {featured.map((t) => <li key={t.id}><TutorCard tutor={t} heading="h3" /></li>)}
          </ul>
        </section>
      )}
    </>
  );
}
