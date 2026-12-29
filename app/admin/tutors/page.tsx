import Link from "next/link";
import { AdminNav, Notice } from "@/components/admin-nav";
import { SampleBadge } from "@/components/tutor-bits";
import { TUTOR_STATUS } from "@/lib/admin";
import { requireAdmin } from "@/lib/session";

type Row = { id: string; name: string; specialty: string; status: keyof typeof TUTOR_STATUS; is_sample: boolean };

export default async function AdminTutorsPage() {
  const db = await requireAdmin();
  const { data, error } = await db.from("tutors").select("id, name, specialty, status, is_sample")
    .order("is_sample").order("created_at", { ascending: false }).overrideTypes<Row[], { merge: false }>();
  if (error) throw new Error(`Could not load tutors: ${error.message}`);
  const real = data.filter((t) => !t.is_sample);
  const samples = data.filter((t) => t.is_sample);

  return (
    <>
      <AdminNav current="/admin/tutors" />
      <h1 className="text-3xl font-bold tracking-tight">튜터</h1>
      <p className="mt-2 mb-6 text-muted">공개 중 {real.filter((t) => t.status === "approved").length}명</p>
      {real.length === 0 ? (
        <Notice>등록된 튜터가 없습니다. 튜터 지원에서 승인하면 이곳에 나타납니다.</Notice>
      ) : (
        <ul className="border-t border-ink">
          {real.map((t) => (
            <li key={t.id} className="border-b border-line">
              <Link href={`/admin/tutors/${t.id}`} className="flex items-baseline justify-between gap-3 py-4 hover:underline">
                <span><b className="text-lg">{t.name}</b> {t.specialty}</span>
                <span className={t.status === "approved" ? "font-bold" : "text-muted"}>{TUTOR_STATUS[t.status]}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {samples.length > 0 && (
        <details className="mt-10">
          <summary className="py-2 font-semibold">샘플 튜터 {samples.length}명</summary>
          <p className="mt-1 mb-3 text-muted">시연용 가상 인물이라 편집할 수 없고, 정식 사이트에는 나오지 않습니다.</p>
          <ul className="space-y-2">{samples.map((t) => <li key={t.id}>{t.name} {t.specialty} <SampleBadge /></li>)}</ul>
        </details>
      )}
    </>
  );
}
