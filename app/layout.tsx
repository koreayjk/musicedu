import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { BottomBar } from "@/components/bottom-bar";
import { DEMO_MODE, SUBMISSIONS } from "@/lib/env";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "뮤직에듀 | 1:1 음악 레슨", template: "%s | 뮤직에듀" },
  description: "버클리음대를 졸업한 한국인 음악인에게 받는 1:1 온라인 레슨. 분야와 목표에 맞는 선생님을 찾아 신청하세요.",
  // Fictional tutors must not end up in search results.
  robots: DEMO_MODE ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#0d0d0d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="flex min-h-dvh flex-col pb-[calc(5rem+env(safe-area-inset-bottom))] font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:p-3">본문으로 건너뛰기</a>
        <header className="on-dark sticky top-0 z-20 bg-ink text-white">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
            <Link href="/" className="py-2 text-lg font-bold tracking-tight">뮤직에듀</Link>
            <nav aria-label="주 메뉴" className="-mr-3 flex text-[15px] font-medium">
              <Link href="/tutors" className="px-3 py-3 underline-offset-8 hover:underline">튜터 찾기</Link>
              <Link href="/news" className="px-3 py-3 underline-offset-8 hover:underline">소식</Link>
              <Link href="/about" className="px-3 py-3 underline-offset-8 hover:underline">서비스 소개</Link>
            </nav>
          </div>
        </header>
        {DEMO_MODE && (
          <p className="bg-sample-soft px-5 py-2 text-center text-[13px] font-medium text-sample">
            시연용 화면입니다. 튜터는 모두 가상 인물{SUBMISSIONS === "simulate" ? "이며 신청 내용은 저장되지 않습니다." : "입니다."}{" "}
            <Link href="/lessons" className="font-bold underline underline-offset-2">내 레슨 예시</Link>
          </p>
        )}
        <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 sm:py-12">{children}</main>
        <footer className="border-t border-line bg-paper shadow-[0_6rem_0_0_var(--color-paper)]">
          <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted">
            <p>뮤직에듀는 졸업생 개인과 학생을 연결하는 서비스이며, 버클리음대가 운영하거나 보증하지 않습니다.</p>
            <p className="mt-3">
              <Link href="/join" className="inline-block py-2 font-semibold text-ink underline underline-offset-4">튜터로 지원하기</Link>
            </p>
          </div>
        </footer>
        <BottomBar kakaoUrl={process.env.NEXT_PUBLIC_KAKAO_CHANNEL_URL} />
      </body>
    </html>
  );
}
