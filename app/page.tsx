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
      <section className="on-dark relative mx-[calc(50%-50vw)] -mt-8 overflow-hidden bg-ink text-white sm:-mt-12">
        <div className="mx-auto max-w-5xl px-5 pt-14 sm:pt-24">
          <h1 className="text-[2.75rem] leading-[1.1] font-extrabold tracking-tighter sm:text-7xl lg:text-8xl">
            버클리음대를 졸업한 선생님과 1:1 레슨
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#d0d0d0]">
            배우고 싶은 분야와 목표를 알려 주시면 맞는 선생님을 연결해 드립니다. 회원가입은 필요 없습니다.
          </p>
          <Link href="/apply" className="btn btn-primary mt-8 w-full sm:w-auto sm:px-14">레슨 신청</Link>
        </div>
        <Staff />
      </section>

      <section className="mt-14 sm:mt-20">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">어떤 걸 배우고 싶으세요?</h2>
        <ul className="mt-6 border-t-2 border-ink">
          {FIELDS.map((f) => (
            <li key={f.id} className="border-b border-line">
              <Link href={`/tutors?field=${f.id}`} className="group flex flex-col justify-between gap-x-6 py-4 sm:flex-row sm:items-baseline sm:py-5">
                <span className="text-2xl font-bold tracking-tight transition-colors group-hover:text-brand sm:text-3xl">{f.label}</span>
                <span className="mt-0.5 text-[15px] text-muted">{f.hint}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {featured.length > 0 && (
        <section className="mt-14 sm:mt-20">
          <div className="flex items-baseline justify-between">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">추천 튜터</h2>
            <Link href="/tutors" className="py-2 font-medium text-ink underline underline-offset-4">전체 보기</Link>
          </div>
          <ul className="mt-3 grid gap-4 md:grid-cols-2">
            {featured.map((t) => <li key={t.id}><TutorCard tutor={t} heading="h3" /></li>)}
          </ul>
        </section>
      )}
    </>
  );
}

/** Five staff lines with a rising phrase; the last note is the accent. */
function Staff() {
  const notes = [[70, 92], [190, 76], [310, 84], [430, 68], [550, 52], [670, 44], [790, 28]];
  return (
    <svg aria-hidden viewBox="0 0 860 120" overflow="visible" preserveAspectRatio="xMaxYMid slice" className="mt-10 block h-32 w-full sm:mt-14 sm:h-52">
      {[28, 44, 60, 76, 92].map((y) => (
        <line key={y} x1="-2000" x2="3000" y1={y} y2={y} stroke="#5c5c5c" strokeWidth="1" />
      ))}
      {notes.map(([x, y], i) => (
        <ellipse
          key={x} cx={x} cy={y} rx="11" ry="8" transform={`rotate(-20 ${x} ${y})`}
          fill={i === notes.length - 1 ? "#e11d3a" : "#fff"}
        />
      ))}
    </svg>
  );
}
