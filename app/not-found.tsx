import { PageHeader } from "@/components/page-header";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <PageHeader back={{ href: "/", label: "홈" }} title="페이지를 찾을 수 없습니다" />
      <p className="mt-3 text-muted">주소가 바뀌었거나 더 이상 공개되지 않는 프로필입니다.</p>
      <Link href="/tutors" className="btn btn-primary mt-6">튜터 찾기</Link>
    </>
  );
}
