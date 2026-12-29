import type { Metadata } from "next";
import { JoinForm } from "@/components/join-form";
import { PageHeader } from "@/components/page-header";
import { PRIVACY_RETENTION } from "@/lib/env";

export const metadata: Metadata = { title: "튜터 지원" };

export default function JoinPage() {
  return (
    <div>
      <PageHeader back={{ href: "/about", label: "서비스 소개" }} title="튜터 지원">
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          버클리음대를 졸업하고 레슨 학생을 찾는 음악인이라면 지원할 수 있습니다. 졸업 서류를 확인한 뒤 프로필을 공개합니다.
        </p>
      </PageHeader>
      <div className="max-w-2xl">
      <JoinForm retention={PRIVACY_RETENTION} />
      </div>
    </div>
  );
}
