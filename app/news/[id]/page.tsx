import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { PhotoBackdrop } from "@/components/photo-backdrop";
import { SampleBadge } from "@/components/tutor-bits";
import { FIELDS } from "@/lib/fields";
import { getPost } from "@/lib/news";
import { POST_PHOTOS } from "@/lib/photos";
import { CATEGORIES, formatDay, photoOf, toBlocks } from "@/lib/posts";

type Props = { params: Promise<{ id: string }> };

export const revalidate = 60;
export const generateStaticParams = () => [];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).id);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).id);
  if (!post) notFound();
  const field = FIELDS.find((f) => f.id === post.field);

  return (
    <article>
      <PhotoBackdrop photo={POST_PHOTOS[photoOf(post)]} />
      <PageHeader back={{ href: "/news", label: "소식 목록" }} title={post.title}>
        <p className="mt-3 flex flex-wrap items-center gap-x-2">
          <span className="font-semibold">{CATEGORIES[post.category]}</span>
          {post.school && <span>{post.school}</span>}
          {post.is_sample && <SampleBadge />}
        </p>
        <div aria-hidden className="staff mt-6 opacity-50" />
      </PageHeader>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-14">
      <div>
      <p className="mt-7 text-lg leading-relaxed text-muted">{post.summary}</p>

      <div className="mt-7 space-y-5 border-t border-line pt-7 text-[17px] leading-relaxed">
        {toBlocks(post.body).map((b, i) =>
          b.type === "ul" ? (
            <ul key={i} className="list-disc space-y-1.5 pl-5 marker:text-muted">{b.items.map((t, j) => <li key={j}>{t}</li>)}</ul>
          ) : b.type === "h" ? (
            <h2 key={i} className="pt-2 text-xl font-bold">{b.text}</h2>
          ) : (
            <p key={i} className="whitespace-pre-line">{b.text}</p>
          ),
        )}
      </div>

      </div>
      <div>
      {post.source_url && (
        <aside className="panel mt-9 lg:mt-8">
          <p>
            출처:{" "}
            <a href={post.source_url} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">{post.source_name}</a>
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {post.source_date && `${formatDay(post.source_date)} 발표. `}
            {post.checked_on && `${formatDay(post.checked_on)}에 원문을 확인해 요약했습니다. `}
            이후 바뀌었을 수 있으니 지원하기 전에 원문을 확인해 주세요.
          </p>
        </aside>
      )}

      <div className="mt-10 border-t border-line pt-8 lg:mt-8 lg:pt-6">
        <h2 className="text-xl font-bold">버클리음대 졸업생에게 직접 물어보세요</h2>
        <p className="mt-1.5 leading-relaxed text-muted">목표와 준비 상황을 알려 주시면 맞는 선생님을 연결해 드립니다.</p>
        <Link href="/apply" className="btn btn-primary mt-5 w-full">레슨 신청</Link>
        <p className="mt-2 text-center">
          <Link href={field ? `/tutors?field=${field.id}` : "/tutors"} className="inline-block py-2.5 font-medium underline underline-offset-4">
            {field ? `${field.label} 선생님 보기` : "선생님 보기"}
          </Link>
        </p>
      </div>
      </div>
      </div>
    </article>
  );
}
