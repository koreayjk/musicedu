import type { Metadata } from "next";
import { Suspense } from "react";
import { NewsList } from "@/components/news-list";
import { getPosts } from "@/lib/news";

export const metadata: Metadata = {
  title: "소식",
  description: "버클리음대를 비롯한 해외 음대의 입시 일정과 학교 소식을 한국어로 정리합니다.",
};

export const revalidate = 60;

export default async function NewsPage() {
  // The list does not need the article text, so leave it out of what the browser downloads.
  const posts = (await getPosts()).map(({ body: _, ...rest }) => rest);
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">소식</h1>
      <p className="mt-3 leading-relaxed text-muted">
        해외 음대 입시와 학교 소식을 원문에서 확인해 한국어로 정리합니다. 학교가 운영하는 공식 안내는 아닙니다.
      </p>
      <Suspense fallback={<p className="mt-6 text-muted">소식을 불러오는 중입니다.</p>}>
        <NewsList posts={posts} />
      </Suspense>
    </div>
  );
}
