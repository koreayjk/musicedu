import type { Metadata } from "next";
import { JoinForm } from "@/components/join-form";
import { PRIVACY_RETENTION } from "@/lib/env";

export const metadata: Metadata = { title: "튜터 지원" };

export default function JoinPage() {
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-3xl font-extrabold tracking-tight">튜터 지원</h1>
      <p className="mt-3 leading-relaxed text-muted">
        버클리음대를 졸업하고 레슨 학생을 찾는 음악인이라면 지원할 수 있습니다. 졸업 서류를 확인한 뒤 프로필을 공개합니다.
      </p>
      <JoinForm retention={PRIVACY_RETENTION} />
    </div>
  );
}
