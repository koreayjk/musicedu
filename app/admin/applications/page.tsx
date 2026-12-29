import Link from "next/link";
import { approveApplication, deleteApplication, setApplicationStatus } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin-bits";
import { AdminNav, Details, formatDate, Notice } from "@/components/admin-nav";
import { APPLICATION_STATUS } from "@/lib/admin";
import { requireAdmin } from "@/lib/session";
import { playerFor, type Work } from "@/lib/works";

type Row = {
  id: string; name: string; email: string; phone: string | null; major: string; graduation_year: number | null;
  specialty: string | null; career: string | null; bio: string | null; works: Work[]; proof_file_path: string | null;
  status: keyof typeof APPLICATION_STATUS; created_at: string; tutors: { id: string } | null;
};

export default async function ApplicationsPage() {
  const db = await requireAdmin();
  const { data, error } = await db.from("tutor_applications").select("*, tutors(id)")
    .order("created_at", { ascending: false }).limit(200).overrideTypes<Row[], { merge: false }>();
  if (error) throw new Error(`Could not load applications: ${error.message}`);

  return (
    <>
      <AdminNav current="/admin/applications" />
      <h1 className="text-3xl font-bold tracking-tight">튜터 지원</h1>
      <p className="mt-2 mb-6 text-muted">
        검토 전 {data.filter((a) => a.status === "new").length}건. 승인하면 튜터 프로필 초안이 만들어지고, 내용을 채운 뒤 공개할 수 있습니다.
      </p>
      {data.length === 0 && <Notice>들어온 지원서가 없습니다.</Notice>}
      <ul className="space-y-4">
        {data.map((a) => (
          <li key={a.id} className="panel">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h2 className="text-xl font-bold">{a.name}</h2>
              <p className={a.status === "new" ? "font-bold text-brand" : "text-muted"}>{APPLICATION_STATUS[a.status]}</p>
            </div>
            <Details rows={[
              ["지원일", formatDate(a.created_at)],
              ["이메일", a.email],
              ["전화번호", a.phone],
              ["전공", a.major],
              ["졸업연도", a.graduation_year],
              ["분야", a.specialty],
              ["경력", a.career],
              ["소개", a.bio],
              ["작업물", a.works.length > 0 && a.works.map((w, i) => {
                const link = playerFor(w.url)?.link; // Rebuilt address, never the raw submitted one.
                return (
                  <span key={i} className="block">
                    {link ? <a href={link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{w.title}</a> : w.title}
                    {w.role && ` (${w.role})`}
                  </span>
                );
              })],
              ["졸업 증빙", a.proof_file_path && (
                <a href={`/admin/proof/${a.id}`} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">파일 열기</a>
              )],
            ]} />
            <div className="mt-5 flex flex-wrap items-start gap-2.5">
              {a.tutors ? (
                <Link href={`/admin/tutors/${a.tutors.id}`} className="btn bg-ink text-white hover:bg-[#333]">튜터 프로필 편집</Link>
              ) : (
                <ActionButton
                  action={approveApplication} fields={{ id: a.id }} label="졸업 확인하고 승인"
                  confirm="졸업 증빙 파일을 확인하셨나요? 승인하면 졸업 확인 상태로 프로필 초안이 만들어집니다."
                  className="btn bg-ink text-white hover:bg-[#333]"
                />
              )}
              {a.status === "new" && <ActionButton action={setApplicationStatus} fields={{ id: a.id, status: "rejected" }} label="거절" />}
              {a.status === "rejected" && <ActionButton action={setApplicationStatus} fields={{ id: a.id, status: "new" }} label="검토 전으로 되돌리기" />}
            </div>
            <div className="mt-4 border-t border-line pt-2">
              <ActionButton
                action={deleteApplication} fields={{ id: a.id }} label="지원서와 증빙 파일 삭제"
                confirm={`${a.name} 님의 지원서와 증빙 파일을 삭제할까요? 되돌릴 수 없습니다. 이미 만든 튜터 프로필은 남습니다.`}
                className="min-h-11 text-sm text-danger underline underline-offset-4"
              />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
