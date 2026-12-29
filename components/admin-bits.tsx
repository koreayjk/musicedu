"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/validation";

type Action = (s: FormState, d: FormData) => Promise<FormState>;

/** A single button that runs an operator action, asking first when it cannot be undone. */
export function ActionButton({ action, fields, label, confirm, className = "btn bg-soft hover:bg-line" }: {
  action: Action; fields: Record<string, string>; label: string; confirm?: string; className?: string;
}) {
  const [state, run, pending] = useActionState(action, { errors: {} });
  return (
    <form action={run} onSubmit={(e) => { if (confirm && !window.confirm(confirm)) e.preventDefault(); }}>
      {Object.entries(fields).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <button type="submit" disabled={pending} className={className}>{pending ? "처리 중" : label}</button>
      {state.message && <p role="alert" className="mt-2 text-sm font-medium text-danger">{state.message}</p>}
    </form>
  );
}
