"use client";

import { updateRequest } from "@/app/admin/actions";
import { REQUEST_STATUS } from "@/lib/admin";
import { useServerForm } from "./form-bits";

export function RequestEditor({ id, status, note }: { id: string; status: string; note: string | null }) {
  const { state, pending, formProps } = useServerForm(updateRequest);
  return (
    <form {...formProps} className="mt-4 space-y-3">
      <input type="hidden" name="id" value={id} />
      <select name="status" aria-label="상태" defaultValue={status} className="control">
        {Object.entries(REQUEST_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select>
      <textarea name="admin_note" aria-label="운영자 메모" placeholder="운영자 메모" rows={2} defaultValue={note ?? ""} maxLength={2000} className="control" />
      <div className="flex items-center gap-4">
        <button type="submit" disabled={pending} className="btn bg-ink text-white hover:bg-[#333]">{pending ? "저장 중" : "저장"}</button>
        <p role="status" className="text-sm font-medium">{!pending && state.message}</p>
      </div>
    </form>
  );
}
