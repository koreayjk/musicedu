import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { TutorCard } from "@/components/tutor-bits";
import { FIELDS, type FieldId } from "@/lib/fields";
import { getFeaturedTutors } from "@/lib/tutors";
import career from "@/public/photos/career.jpg";
import engineering from "@/public/photos/engineering.jpg";
import hero from "@/public/photos/hero.jpg";
import performance from "@/public/photos/performance.jpg";
import production from "@/public/photos/production.jpg";
import scoring from "@/public/photos/scoring.jpg";
import songwriting from "@/public/photos/songwriting.jpg";

const STEPS = [
  ["신청서 쓰기", "분야와 목표, 배운 기간을 적습니다. 선생님은 직접 골라도 되고, 추천을 받아도 됩니다."],
  ["상담하고 연결", "운영자가 내용을 확인하고 연락드린 뒤, 목표와 일정이 맞는 선생님을 연결합니다."],
  ["온라인 레슨 시작", "체험 레슨이 가능한 선생님이라면 먼저 만나 보고 정할 수 있습니다."],
];

const PHOTOS: Record<FieldId, StaticImageData> = { performance, songwriting, scoring, production, engineering, career };

// Pick up tutor changes within a minute, without a new deployment.
export const revalidate = 60;

export default async function Home() {
  const featured = await getFeaturedTutors();
  return (
    <>
      <section className="on-dark relative mx-[calc(50%-50vw)] -mt-8 overflow-hidden bg-[#060606] text-white sm:-mt-12">
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col px-5 pt-12 sm:pt-16 lg:min-h-[min(40rem,calc(100svh-9rem))] lg:justify-center lg:py-16">
          <h1 className="text-[2.5rem] leading-[1.18] font-bold tracking-[-0.02em] sm:text-5xl lg:max-w-[9em] lg:text-[2.75rem] xl:text-5xl sm:leading-[1.2]">
            버클리음대 졸업생에게 1:1로 배우는 음악
          </h1>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-[#d0d0d0]">
            분야와 목표를 알려 주시면 맞는 선생님을 연결해 드립니다. 레슨은 온라인으로 진행합니다.
          </p>
          <Link href="/apply" className="btn btn-primary mt-8 w-full sm:w-auto sm:self-start sm:px-12">레슨 신청</Link>
          <Link href="/tutors" className="mt-2 self-center py-2.5 font-medium underline underline-offset-4 sm:self-start">선생님 직접 고르기</Link>
        </div>
        {/* Below the text on a phone, behind it on wider screens. */}
        <Image
          src={hero} alt="" preload sizes="(min-width: 640px) 100vw, 150vw"
          className="mt-8 aspect-5/4 w-full object-cover object-[78%_50%] sm:aspect-video lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto lg:h-full lg:object-right"
        />
      </section>

      <section className="mt-14 sm:mt-24">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">무엇을 배우고 싶으세요?</h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 sm:mt-8 sm:grid-cols-4 sm:gap-x-5 sm:gap-y-10">
          {FIELDS.map((f, i) => {
            const wide = i === 0 || i === FIELDS.length - 1;
            return (
              <li key={f.id} className={wide ? "col-span-2" : ""}>
                <Link href={`/tutors?field=${f.id}`} className="group block">
                  <span className={`relative block overflow-hidden rounded-xs bg-ink sm:h-72 ${wide ? "h-52" : "h-44"}`}>
                    <Image
                      src={PHOTOS[f.id]} alt="" fill
                      sizes={wide ? "(min-width: 1024px) 500px, 100vw" : "(min-width: 1024px) 400px, 60vw"}
                      className="object-cover transition-opacity duration-200 group-hover:opacity-80"
                    />
                  </span>
                  <span className="mt-3 block text-xl font-bold tracking-tight underline-offset-4 group-hover:underline">{f.label}</span>
                  <span className="mt-0.5 block text-[15px] leading-snug text-muted">{f.hint}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {featured.length > 0 && (
        <section className="mt-16 sm:mt-24">
          <div className="flex items-baseline justify-between">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">추천 튜터</h2>
            <Link href="/tutors" className="py-2 font-medium text-ink underline underline-offset-4">전체 보기</Link>
          </div>
          <ul className="mt-4 grid gap-x-10 border-t border-ink md:grid-cols-2">
            {featured.map((t) => <li key={t.id}><TutorCard tutor={t} heading="h3" /></li>)}
          </ul>
        </section>
      )}

      <section className="mt-16 sm:mt-24">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">신청부터 첫 레슨까지</h2>
        <ol className="mt-6 grid gap-7 md:grid-cols-3 md:gap-10">
          {STEPS.map(([name, text], i) => (
            <li key={name} className="flex gap-4 md:block">
              <span aria-hidden className="w-6 shrink-0 text-2xl font-bold text-brand tabular-nums">{i + 1}</span>
              <div>
                <h3 className="text-xl font-bold md:mt-2">{name}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
