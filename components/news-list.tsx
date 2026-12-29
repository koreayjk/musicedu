"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { POST_PHOTOS } from "@/lib/photos";
import { CATEGORIES, formatDay, isCategory, photoOf, type Post } from "@/lib/posts";
import { SampleBadge } from "./tutor-bits";

export type PostSummary = Omit<Post, "body">;

export function PostCard({ post, heading: H = "h2", lead }: { post: PostSummary; heading?: "h2" | "h3"; lead?: boolean }) {
  return (
    <article className={`group relative ${lead ? "md:grid md:grid-cols-[3fr_2fr] md:items-center md:gap-8" : ""}`}>
      <div className="relative aspect-3/2 overflow-hidden rounded-xs bg-[#060606]">
        <Image
          src={POST_PHOTOS[photoOf(post)]} alt="" fill
          sizes={lead ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 490px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-opacity duration-200 group-hover:opacity-80"
        />
      </div>
      <div>
        <p className="mt-4 flex flex-wrap items-center gap-x-2 text-sm text-muted">
          <span className="font-semibold text-ink">{CATEGORIES[post.category]}</span>
          {post.school && <span>{post.school}</span>}
          {post.source_date && <span className="tabular-nums">{formatDay(post.source_date)}</span>}
          {post.is_sample && <SampleBadge />}
        </p>
        <H className={`mt-1.5 leading-snug font-bold tracking-tight ${lead ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          <Link href={`/news/${post.id}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{post.title}</Link>
        </H>
        <p className="mt-2 leading-relaxed text-muted">{post.summary}</p>
      </div>
    </article>
  );
}

export function NewsList({ posts }: { posts: PostSummary[] }) {
  const param = useSearchParams().get("category") ?? "";
  const category = isCategory(param) ? param : "";
  const [first, ...rest] = category ? posts.filter((p) => p.category === category) : posts;
  return (
    <>
      <nav aria-label="소식 분류" className="mt-6 flex flex-wrap gap-2">
        {[["", "전체"], ...Object.entries(CATEGORIES)].map(([id, label]) => (
          <Link
            key={id} href={id ? `/news?category=${id}` : "/news"} replace scroll={false}
            aria-current={id === category ? "true" : undefined}
            className="flex min-h-11 items-center rounded-xs bg-white px-4 text-[15px] font-medium transition-colors hover:bg-line aria-[current]:bg-ink aria-[current]:text-paper"
          >
            {label}
          </Link>
        ))}
      </nav>
      {first ? (
        <div className="mt-8">
          <PostCard key={first.id} post={first} lead />
          <ul className="mt-12 grid gap-x-5 gap-y-11 sm:grid-cols-2">
            {rest.map((p) => <li key={p.id}><PostCard post={p} /></li>)}
          </ul>
        </div>
      ) : (
        <p className="panel mt-8 text-muted">아직 올라온 소식이 없습니다.</p>
      )}
    </>
  );
}
