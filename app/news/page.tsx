import type { Metadata } from "next";
import { Suspense } from "react";
import { NewsHeader, NewsList } from "@/components/news-list";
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
      <Suspense fallback={<><NewsHeader category="" /><p className="mt-6 text-muted">소식을 불러오는 중입니다.</p></>}>
        <NewsList posts={posts} />
      </Suspense>
    </div>
  );
}
