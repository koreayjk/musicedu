"use client";

import { submitTutorApplication } from "@/app/actions";
import { FIELDS } from "@/lib/fields";
import { validateProof, validateTutorApplication } from "@/lib/validation";
import { Consent, Field, SubmitRow, useServerForm } from "./form-bits";

// The file is checked here and stays in the browser: there is no private bucket to
// receive it yet. Upload it straight to Supabase Storage once that exists.
function prepare(data: FormData) {
  const file = data.get("proof");
  data.delete("proof");
  const errors = validateTutorApplication(data);
  const proof = validateProof(file instanceof File ? file : null);
  if (proof) errors.proof = proof;
  return errors;
}

export function JoinForm() {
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
        error={errors.privacy_agreed}
      />
      <SubmitRow pending={pending} message={state.message} label="튜터 지원" />
    </form>
  );
}
