import { deleteRequest } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin-bits";
import { AdminNav, Details, formatDate, Notice } from "@/components/admin-nav";
import { RequestEditor } from "@/components/request-editor";
import { REQUEST_STATUS } from "@/lib/admin";
import { FIELDS } from "@/lib/fields";
import { requireAdmin } from "@/lib/session";
import { EXPERIENCE } from "@/lib/validation";

type Row = {
  id: string; student_name: string; contact: string; is_minor: boolean; guardian_name: string | null;
  field: string | null; goal: string | null; experience: string | null; trial_requested: boolean;
  preferred_time: string | null; message: string | null; status: keyof typeof REQUEST_STATUS;
  admin_note: string | null; created_at: string; tutors: { name: string } | null;
};

export default async function RequestsPage() {
  const db = await requireAdmin();
  const { data, error } = await db.from("lesson_requests").select("*, tutors(name)")
    .order("created_at", { ascending: false }).limit(200).overrideTypes<Row[], { merge: false }>();
  if (error) throw new Error(`Could not load requests: ${error.message}`);
  const waiting = data.filter((r) => r.status === "new").length;

  return (
    <>
      <AdminNav current="/admin" />
      <h1 className="text-3xl font-bold tracking-tight">레슨 신청</h1>
      <p className="mt-2 mb-6 text-muted">
        새 신청 {waiting}건{data.length === 200 && ", 최근 200건만 표시합니다"}
      </p>
      {data.length === 0 && <Notice>들어온 신청이 없습니다.</Notice>}
      <ul className="space-y-4">
        {data.map((r) => (
          <li key={r.id} className="panel">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h2 className="text-xl font-bold">{r.student_name}</h2>
              <p className={r.status === "new" ? "font-bold text-brand" : "text-muted"}>{REQUEST_STATUS[r.status]}</p>
            </div>
            <Details rows={[
              ["신청일", formatDate(r.created_at)],
              ["연락처", r.contact],
              ["보호자", r.is_minor && `${r.guardian_name} (학생이 미성년자)`],
              ["튜터", r.tutors?.name ?? "추천 요청"],
              ["분야", FIELDS.find((f) => f.id === r.field)?.label ?? r.field],
              ["목표", r.goal],
              ["배운 기간", EXPERIENCE.find((e) => e.id === r.experience)?.label],
              ["체험", r.trial_requested && "체험 레슨 희망"],
              ["희망 시간", r.preferred_time],
              ["내용", r.message],
            ]} />
            <RequestEditor id={r.id} status={r.status} note={r.admin_note} />
            <div className="mt-4 border-t border-line pt-2">
              <ActionButton
                action={deleteRequest} fields={{ id: r.id }} label="신청 삭제"
                confirm={`${r.student_name} 님의 신청을 삭제할까요? 되돌릴 수 없습니다.`}
                className="min-h-11 text-sm text-danger underline underline-offset-4"
              />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
