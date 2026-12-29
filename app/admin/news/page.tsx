import Link from "next/link";
import { AdminNav, Notice } from "@/components/admin-nav";
import { SampleBadge } from "@/components/tutor-bits";
import { CATEGORIES, POST_STATUS, type CategoryId } from "@/lib/posts";
import { requireAdmin } from "@/lib/session";

type Row = { id: string; title: string; category: CategoryId; school: string | null; status: keyof typeof POST_STATUS; is_sample: boolean };

export default async function AdminNewsPage() {
  const db = await requireAdmin();
  const { data, error } = await db.from("posts").select("id, title, category, school, status, is_sample")
    .order("status").order("created_at", { ascending: false }).limit(200).overrideTypes<Row[], { merge: false }>();
  if (error) throw new Error(`Could not load posts: ${error.message}`);
  return (
    <>
      <AdminNav current="/admin/news" />
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-bold tracking-tight">소식</h1>
        <Link href="/admin/news/new" className="btn bg-ink text-white hover:bg-[#333]">새 글 쓰기</Link>
      </div>
      <p className="mt-2 mb-6 text-muted">공개 {data.filter((p) => p.status === "published").length}건, 비공개 {data.filter((p) => p.status === "draft").length}건</p>
      {data.length === 0 ? <Notice>쓴 글이 없습니다.</Notice> : (
        <ul className="border-t border-ink">
          {data.map((p) => (
            <li key={p.id} className="border-b border-line">
              <Link href={`/admin/news/${p.id}`} className="group flex items-baseline justify-between gap-4 py-4">
                <span>
                  <span className="block font-semibold group-hover:underline">{p.title}</span>
                  <span className="text-sm text-muted">{[CATEGORIES[p.category], p.school].filter(Boolean).join(", ")} {p.is_sample && <SampleBadge />}</span>
                </span>
                <span className={`shrink-0 ${p.status === "draft" ? "font-bold text-brand" : "text-muted"}`}>{POST_STATUS[p.status]}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
