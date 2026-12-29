import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminNav } from "@/components/admin-nav";
import { TutorEditor } from "@/components/tutor-editor";
import { requireAdmin } from "@/lib/session";

export default async function EditTutorPage({ params }: { params: Promise<{ id: string }> }) {
  const db = await requireAdmin();
  const { data } = await db.from("tutors").select("*").eq("id", (await params).id).eq("is_sample", false).maybeSingle();
  if (!data) notFound();
  return (
    <>
      <AdminNav current="/admin/tutors" />
      <h1 className="text-3xl font-bold tracking-tight">{data.name}</h1>
      {data.status === "approved" && (
        <Link href={`/tutors/${data.id}`} className="mt-1 inline-block py-2 underline underline-offset-4">공개 페이지 보기</Link>
      )}
      <TutorEditor tutor={data} />
    </>
  );
}
