"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import type { FormState } from "@/lib/validation";

/**
 * Submits through a server action without React's automatic form reset,
 * so nothing the person typed is lost when a field needs fixing.
 */
export function useServerForm(
  action: (s: FormState, d: FormData) => Promise<FormState>,
  /** Client-side work before the action. Returning a state stops the submission. */
  prepare?: (d: FormData) => Promise<FormState | undefined>,
) {
  const ref = useRef<HTMLFormElement>(null);
  const [state, dispatch, pending] = useActionState(
    async (prev: FormState, data: FormData) => {
      const stopped = await prepare?.(data);
      return stopped ?? action(prev, data);
    },
    { errors: {} },
  );

  useEffect(() => {
    if (Object.keys(state.errors).length)
      ref.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => dispatch(data));
  }
  return { ref, state, pending, formProps: { ref, onSubmit, noValidate: true } };
}

type FieldProps = {
  name: string; label: string; errors: Record<string, string>;
  required?: boolean; hint?: string;
  children: (props: {
    id: string; name: string; className: string; "aria-invalid": boolean;
    "aria-describedby"?: string; "aria-required"?: boolean;
  }) => React.ReactNode;
};

export function Field({ name, label, errors, required, hint, children }: FieldProps) {
  const error = errors[name];
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ");
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-semibold">
        {label}
        {!required && <span className="font-normal text-muted"> (선택)</span>}
      </label>
      {hint && <p id={`${name}-hint`} className="mb-2 text-sm text-muted">{hint}</p>}
      {children({
        id: name, name, className: "control", "aria-invalid": Boolean(error),
        "aria-describedby": describedBy || undefined, "aria-required": required,
      })}
      <FieldError name={name} error={error} />
    </div>
  );
}

export function FieldError({ name, error }: { name: string; error?: string }) {
  return error ? <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-danger">{error}</p> : null;
}

export function Consent({ items, purpose, retention, error }: {
  items: string; purpose: string; retention?: string; error?: string;
}) {
  return (
    <div className="panel">
      <h2 className="font-bold">개인정보 수집 안내</h2>
      <dl className="mt-3 space-y-1.5 text-sm leading-relaxed">
        <div><dt className="inline font-semibold">항목: </dt><dd className="inline text-muted">{items}</dd></div>
        <div><dt className="inline font-semibold">목적: </dt><dd className="inline text-muted">{purpose}</dd></div>
        <div><dt className="inline font-semibold">보유 기간: </dt><dd className="inline text-muted">{retention ?? "정식 접수 전에 확정해 안내합니다."}</dd></div>
        <div><dd className="text-muted">동의하지 않을 수 있으며, 이 경우 접수가 되지 않습니다.</dd></div>
      </dl>
      <label className="mt-3 flex min-h-11 items-center gap-3 font-semibold">
        <input
          type="checkbox" name="privacy_agreed" className="size-5 shrink-0 accent-pine"
          aria-required aria-invalid={Boolean(error)} aria-describedby={error ? "privacy_agreed-error" : undefined}
        />
        개인정보 수집에 동의합니다
      </label>
      <FieldError name="privacy_agreed" error={error} />
    </div>
  );
}

export function SubmitRow({ pending, message, label }: { pending: boolean; message?: string; label: string }) {
  return (
    <div>
      {message && <p role="alert" className="mb-3 font-medium text-danger">{message}</p>}
      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? "보내는 중" : label}
      </button>
    </div>
  );
}
