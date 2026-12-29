import type { Metadata } from "next";
import { Suspense } from "react";
import { NewsList } from "@/components/news-list";
import { PhotoHeader } from "@/components/photo-header";
import { PhotoBackdrop } from "@/components/photo-backdrop";
import { getPosts } from "@/lib/news";
import turntable from "@/public/photos/news/turntable.jpg";

export const metadata: Metadata = {
  title: "소식",
  description: "버클리음대를 비롯한 해외 음대의 입시 일정과 학교 소식을 한국어로 정리합니다.",
};

export const revalidate = 60;

export default async function NewsPage() {
  // The list does not need the article text, so leave it out of what the browser downloads.
  const posts = (await getPosts()).map(({ body: _, ...rest }) => rest);
  return (
    <div>
      <PhotoBackdrop photo={turntable} />
      <PhotoHeader
        photo={turntable} title="소식"
        description="해외 음대 입시와 학교 소식을 원문에서 확인해 한국어로 정리합니다. 학교가 운영하는 공식 안내는 아닙니다."
      />
      <Suspense fallback={<p className="mt-6 text-muted">소식을 불러오는 중입니다.</p>}>
        <NewsList posts={posts} />
      </Suspense>
    </div>
  );
}
