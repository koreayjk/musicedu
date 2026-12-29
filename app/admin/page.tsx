import type { Metadata } from "next";

export const metadata: Metadata = { title: "운영자", robots: { index: false } };

// Placeholder: sign-in and management need Supabase Auth. Show no data before that exists.
export default function AdminPage() {
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-4xl font-extrabold tracking-tight">운영자</h1>
      <p className="mt-4 leading-relaxed text-muted">
        운영자 화면은 준비 중입니다. 로그인 기능을 연결한 뒤 신청 목록과 튜터 관리를 열겠습니다.
      </p>
    </div>
  );
}
