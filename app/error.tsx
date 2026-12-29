"use client";

import { PageHeader } from "@/components/page-header";

export default function ErrorPage() {
  return (
    <>
      <PageHeader back={{ href: "/", label: "홈" }} title="화면을 불러오지 못했습니다" />
      <p className="mt-3 text-muted">잠시 후 다시 시도해 주세요.</p>
      <button type="button" onClick={() => window.location.reload()} className="btn btn-primary mt-6">다시 불러오기</button>
    </>
  );
}
