"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, formatDay, isCategory, type CategoryId, type Post } from "@/lib/posts";
import { CATEGORY_PHOTOS, NEWS_PHOTO } from "@/lib/photos";
import { PhotoHeader } from "./photo-header";
import { SampleBadge } from "./tutor-bits";

export type PostSummary = Omit<Post, "body">;

export function PostItem({ post, heading: H = "h2" }: { post: PostSummary; heading?: "h2" | "h3" }) {
  return (
    <article className="group relative h-full border-b border-line py-6">
      <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
        <span className="font-semibold text-ink">{CATEGORIES[post.category]}</span>
        {post.school && <span>{post.school}</span>}
        {post.source_date && <span className="tabular-nums">{formatDay(post.source_date)}</span>}
        {post.is_sample && <SampleBadge />}
      </p>
      <H className="mt-1.5 text-xl leading-snug font-bold">
        <Link href={`/news/${post.id}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{post.title}</Link>
      </H>
      <p className="mt-1.5 leading-relaxed text-muted">{post.summary}</p>
    </article>
  );
}

export function NewsHeader({ category }: { category: CategoryId | "" }) {
  return (
    <PhotoHeader photo={category ? CATEGORY_PHOTOS[category] : NEWS_PHOTO} width="max-w-[44.5rem]">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">소식</h1>
      <p className="mt-3 leading-relaxed">
        해외 음대 입시와 학교 소식을 원문에서 확인해 한국어로 정리합니다. 학교가 운영하는 공식 안내는 아닙니다.
      </p>
    </PhotoHeader>
  );
}

export function NewsList({ posts }: { posts: PostSummary[] }) {
  const param = useSearchParams().get("category") ?? "";
  const category = isCategory(param) ? param : "";
  const shown = category ? posts.filter((p) => p.category === category) : posts;
  return (
    <>
      <NewsHeader category={category} />
      <nav aria-label="소식 분류" className="mt-6 flex flex-wrap gap-2">
        {[["", "전체"], ...Object.entries(CATEGORIES)].map(([id, label]) => (
          <Link
            key={id} href={id ? `/news?category=${id}` : "/news"} replace scroll={false}
            aria-current={id === category ? "true" : undefined}
            className="flex min-h-11 items-center rounded-xs bg-soft px-4 text-[15px] font-medium transition-colors hover:bg-line aria-[current]:bg-ink aria-[current]:text-white"
          >
            {label}
          </Link>
        ))}
      </nav>
      {shown.length > 0 ? (
        <ul className="mt-6 border-t border-ink">
          {shown.map((p) => <li key={p.id}><PostItem post={p} /></li>)}
        </ul>
      ) : (
        <p className="panel mt-6 text-muted">아직 올라온 소식이 없습니다.</p>
      )}
    </>
  );
}
