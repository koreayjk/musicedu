"use client";

import { useRef } from "react";
import { createProofUpload, submitTutorApplication } from "@/app/actions";
import { FIELDS } from "@/lib/fields";
import { validateProof, validateTutorApplication, type FormState } from "@/lib/validation";
import { Consent, Field, SubmitRow, useServerForm } from "./form-bits";

export function JoinForm({ retention }: { retention?: string }) {
  // Remember a finished upload, so a retry after an error does not send the file again.
  const uploaded = useRef<{ file: File; path: string }>(null);

  async function prepare(data: FormData): Promise<FormState | undefined> {
    const value = data.get("proof");
    const file = value instanceof File ? value : null;
    data.delete("proof"); // The file goes straight to private storage, not through the action.

    const errors = validateTutorApplication(data);
    const proofError = validateProof(file);
    if (proofError) errors.proof = proofError;
    if (!file || Object.keys(errors).length) return { errors };

    const last = uploaded.current?.file;
    const same = last?.name === file.name && last.size === file.size && last.lastModified === file.lastModified;
    if (!same) {
      const ticket = await createProofUpload({ size: file.size, type: file.type });
      if ("state" in ticket) return ticket.state;
      if ("simulated" in ticket) return;
      const ok = await fetch(ticket.url, {
        method: "PUT", body: file, headers: { "content-type": file.type },
      }).then((r) => r.ok, () => false);
      if (!ok) return { errors: { proof: "파일을 올리지 못했습니다. 잠시 후 다시 시도해 주세요." } };
      uploaded.current = { file, path: ticket.path };
    }
    data.set("proof_path", uploaded.current!.path);
  }

  const { state, pending, formProps } = useServerForm(submitTutorApplication, prepare);
  const { errors } = state;
  return (
    <form {...formProps} className="mt-7 space-y-6">
      <Field name="name" label="이름" required errors={errors}>
        {(p) => <input {...p} autoComplete="name" />}
      </Field>
      <Field name="email" label="이메일" required errors={errors}>
        {(p) => <input {...p} type="email" autoComplete="email" />}
      </Field>
      <Field name="phone" label="전화번호" errors={errors}>
        {(p) => <input {...p} type="tel" autoComplete="tel" />}
      </Field>
      <Field name="major" label="버클리음대 전공" required errors={errors}>
        {(p) => (
          <select {...p} defaultValue="">
            <option value="" disabled>전공 선택</option>
            {FIELDS.map((f) => (
              <optgroup key={f.id} label={f.label}>
                {f.majors.map((m) => <option key={m}>{m}</option>)}
              </optgroup>
            ))}
          </select>
        )}
      </Field>
      <Field name="graduation_year" label="졸업연도" required errors={errors}>
        {(p) => <input {...p} inputMode="numeric" maxLength={4} />}
      </Field>
      <Field name="specialty" label="가르칠 분야" required errors={errors}>
        {(p) => <input {...p} placeholder="예: 재즈피아노" />}
      </Field>
      <Field name="career" label="주요 경력" errors={errors} hint="한 줄에 하나씩 적어 주세요. 프로필에 본인 작성 내용으로 표시됩니다.">
        {(p) => <textarea {...p} rows={4} />}
      </Field>
      <Field name="bio" label="소개" errors={errors}>
        {(p) => <textarea {...p} rows={3} />}
      </Field>
      <Field name="proof" label="졸업 증빙" required errors={errors} hint="졸업장 또는 성적증명서 사본. PDF, JPG, PNG, 10MB 이하">
        {(p) => <input {...p} type="file" accept=".pdf,.jpg,.jpeg,.png" />}
      </Field>
      <Consent
        items="이름, 이메일, 전화번호, 전공과 졸업연도, 경력, 졸업 증빙 서류"
        purpose="졸업 여부 확인과 튜터 등록. 증빙 서류는 운영자만 봅니다."
        retention={retention}
        error={errors.privacy_agreed}
      />
      <SubmitRow pending={pending} message={state.message} label="튜터 지원" />
    </form>
  );
}
