import Link from "next/link";
import { notFound } from "next/navigation";
import { deletePost } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin-bits";
import { AdminNav } from "@/components/admin-nav";
import { PostEditor } from "@/components/post-editor";
import { requireAdmin } from "@/lib/session";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const db = await requireAdmin();
  const { id } = await params;
  const { data } = id === "new" ? { data: null } : await db.from("posts").select("*").eq("id", id).maybeSingle();
  if (!data && id !== "new") notFound();
  return (
    <>
      <AdminNav current="/admin/news" />
      <h1 className="text-3xl font-bold tracking-tight">{data ? "글 편집" : "새 글"}</h1>
      {data?.status === "published" && (
        <Link href={`/news/${data.id}`} className="mt-1 inline-block py-2 underline underline-offset-4">공개 페이지 보기</Link>
      )}
      <PostEditor post={data ?? undefined} />
      {data && (
        <div className="mt-8 border-t border-line pt-2">
          <ActionButton
            action={deletePost} fields={{ id: data.id }} label="글 삭제" confirm="이 글을 삭제할까요? 되돌릴 수 없습니다."
            className="min-h-11 text-sm text-danger underline underline-offset-4"
          />
        </div>
      )}
    </>
  );
}
