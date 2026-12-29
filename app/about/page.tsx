import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import practiceRoom from "@/public/photos/practice-room.jpg";

export const metadata: Metadata = { title: "서비스 소개" };

const STEPS = [
  ["신청", "원하는 튜터를 고르거나, 분야와 목표만 적어 신청합니다."],
  ["상담", "운영자가 신청 내용을 확인하고 연락드립니다."],
  ["연결", "목표와 일정이 맞는 튜터를 연결합니다."],
];
const CHECKS = [
  ["서류 제출", "지원자가 졸업장 또는 성적증명서 사본을 냅니다."],
  ["확인과 승인", "운영자가 서류를 확인한 뒤 프로필을 승인합니다."],
  ["졸업 확인 표시", "확인을 마친 튜터의 프로필에 졸업 확인 표시가 붙습니다."],
];
const FAQ = [
  ["어떤 선생님을 골라야 할지 모르겠어요.", "선생님을 고르지 않고 신청해 주세요. 분야, 목표, 배운 기간을 보고 맞는 선생님을 추천해 드립니다."],
  ["레슨은 어디서 하나요?", "온라인으로 진행합니다. 사는 지역과 관계없이 신청할 수 있습니다."],
  ["회원가입을 해야 하나요?", "아니요. 신청서만 보내면 됩니다."],
  ["수업료는 누가 정하나요?", "튜터가 직접 정합니다. 각 프로필에서 시간당 수업료를 볼 수 있습니다."],
  ["체험 레슨이 있나요?", "튜터마다 다릅니다. 프로필의 “체험 레슨” 항목에서 가능 여부와 시간을 확인해 주세요."],
  ["미성년자도 신청할 수 있나요?", "네. 신청서에 보호자 이름과 연락처를 적어 주시면 보호자께 먼저 연락드립니다."],
  ["경력도 확인하나요?", "서류로 확인하는 것은 졸업 여부입니다. 경력은 튜터 본인이 작성한 내용이며 프로필에도 그렇게 안내합니다."],
  ["버클리음대가 운영하나요?", "아니요. 졸업생 개인과 학생을 연결하는 서비스이며 학교와는 관계가 없습니다."],
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-4xl font-bold tracking-tight">서비스 소개</h1>
      <p className="mt-4 text-lg leading-relaxed">
        뮤직에듀는 버클리음대를 졸업한 한국인 음악인과 1:1 온라인 레슨을 받고 싶은 학생을 연결합니다.
      </p>
      <Image src={practiceRoom} alt="" sizes="(min-width: 672px) 672px, 100vw" className="mt-8 aspect-4/3 w-full rounded-xs object-cover" />
      <Steps title="레슨은 이렇게 연결됩니다" items={STEPS} />
      <Steps title="튜터는 이렇게 확인합니다" items={CHECKS} />
      <section className="mt-12">
        <h2 className="text-xl font-bold">자주 묻는 질문</h2>
        <div className="mt-4 divide-y divide-line border-y border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden className="text-2xl font-normal text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-4 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Link href="/apply" className="btn btn-primary mt-10 w-full">레슨 신청</Link>
    </div>
  );
}

function Steps({ title, items }: { title: string; items: string[][] }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold">{title}</h2>
      <ol className="mt-5 space-y-5">
        {items.map(([name, text], i) => (
          <li key={name} className="flex gap-4">
            <span aria-hidden className="w-6 shrink-0 pt-0.5 text-xl font-bold text-brand tabular-nums">{i + 1}</span>
            <div>
              <h3 className="pt-1 font-semibold">{name}</h3>
              <p className="mt-0.5 leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
