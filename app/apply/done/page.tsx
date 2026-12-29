import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { DEMO_MODE, SUBMISSIONS } from "@/lib/env";

export const metadata: Metadata = { title: "신청 완료", robots: { index: false } };

export default async function DonePage({ searchParams }: {
  searchParams: Promise<{ type?: string }>;
}) {
  const isTutor = (await searchParams).type === "tutor";
  return (
    <div className="max-w-2xl">
      <PageHeader back={{ href: "/", label: "홈" }} title={isTutor ? "지원서를 보냈습니다" : "레슨을 신청했습니다"} />
      {DEMO_MODE && (
        <p className="mt-5 rounded-xs bg-sample-soft p-4 font-medium text-sample">
          {SUBMISSIONS === "save"
            ? "시험 접수로 저장했습니다. 시연용 화면이라 실제 상담이나 심사로 이어지지는 않습니다."
            : "시연용 화면이라 입력하신 내용은 저장되거나 전달되지 않았습니다. 실제 서비스에서는 아래처럼 안내합니다."}
        </p>
      )}
      <p className="mt-5 text-lg leading-relaxed">
        {isTutor
          ? "졸업 서류를 확인한 뒤 이메일로 결과를 알려 드립니다. 승인되면 프로필이 공개됩니다."
          : "신청 내용을 확인한 뒤 적어 주신 연락처로 연락드립니다. 급한 문의는 아래 카카오톡 상담을 이용해 주세요."}
      </p>
      <Link href="/tutors" className="mt-6 inline-block py-2 font-semibold text-ink underline underline-offset-4">튜터 더 둘러보기</Link>
      {DEMO_MODE && !isTutor && (
        <p><Link href="/lessons" className="inline-block py-2 font-semibold underline underline-offset-4">결제 후 보게 될 내 레슨 예시</Link></p>
      )}
    </div>
  );
}
