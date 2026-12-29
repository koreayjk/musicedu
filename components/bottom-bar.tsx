"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { KakaoButton } from "./kakao-button";

export function BottomBar({ kakaoUrl }: { kakaoUrl?: string }) {
  const pathname = usePathname();
  const { id } = useParams<{ id?: string }>();
  if (pathname.startsWith("/admin")) return null;
  const onTutorPage = pathname.startsWith("/tutors/") && id;

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-xl gap-2.5 px-5 py-3">
        <KakaoButton url={kakaoUrl} />
        {onTutorPage && (
          <Link href={`/apply?tutor=${encodeURIComponent(id)}`} className="btn btn-primary flex-1">레슨 신청</Link>
        )}
      </div>
    </div>
  );
}
