"use client";

import { useState } from "react";
import { submitLessonRequest } from "@/app/actions";
import { FIELDS } from "@/lib/fields";
import { EXPERIENCE } from "@/lib/validation";
import { Consent, Field, FieldError, SubmitRow, useServerForm } from "./form-bits";

export function ApplyForm({ tutorId, fieldId, trialMinutes, offerTrial, retention }: {
  tutorId?: string; fieldId?: string; trialMinutes?: number | null; offerTrial: boolean; retention?: string;
}) {
  const { state, pending, formProps } = useServerForm(submitLessonRequest);
  const [minor, setMinor] = useState(false);
  const { errors } = state;

  return (
    <form {...formProps} className="mt-7 space-y-6">
      {tutorId && <input type="hidden" name="tutor_id" value={tutorId} />}
      <Field name="student_name" label="학생 이름" required errors={errors}>
        {(p) => <input {...p} autoComplete="name" />}
      </Field>
      <div>
        <label className="flex min-h-11 items-center gap-3 font-medium">
          <input type="checkbox" name="is_minor" checked={minor} onChange={(e) => setMinor(e.target.checked)} className="size-5 shrink-0 accent-ink" />
          학생이 만 19세 미만입니다
        </label>
        {minor && (
          <div className="mt-3">
            <Field name="guardian_name" label="보호자 이름" required errors={errors} hint="미성년 학생은 보호자께 먼저 연락드립니다. 아래 연락처에 보호자 연락처를 적어 주세요.">
              {(p) => <input {...p} />}
            </Field>
          </div>
        )}
      </div>
      <Field name="contact" label={minor ? "보호자 연락처" : "연락처"} required errors={errors} hint="전화번호 또는 카카오톡 ID">
        {(p) => <input {...p} />}
      </Field>
      <Field name="field" label="희망 분야" required errors={errors}>
        {(p) => (
          <select {...p} defaultValue={fieldId ?? ""}>
            <option value="" disabled>분야 선택</option>
            {FIELDS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
          </select>
        )}
      </Field>
      <Field name="goal" label="목표" errors={errors}>
        {(p) => <input {...p} placeholder="예: 2028학년도 실용음악과 입시" />}
      </Field>
      <fieldset>
        <legend className="mb-2 font-semibold">배운 기간<span className="font-normal text-muted"> (선택)</span></legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {EXPERIENCE.map((e) => (
            <label key={e.id} className="flex min-h-12 cursor-pointer items-center justify-center rounded-xs bg-soft px-3 font-medium transition-colors hover:bg-line has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
              <input type="radio" name="experience" value={e.id} className="sr-only" />
              {e.label}
            </label>
          ))}
        </div>
        <FieldError name="experience" error={errors.experience} />
      </fieldset>
      {offerTrial && (
        <label className="flex min-h-11 items-center gap-3 font-medium">
          <input type="checkbox" name="trial_requested" className="size-5 shrink-0 accent-ink" />
          {trialMinutes ? `${trialMinutes}분 체험 레슨부터 받고 싶습니다` : "체험 레슨이 가능한 선생님이면 좋겠습니다"}
        </label>
      )}
      <Field name="preferred_time" label="희망 시간" errors={errors}>
        {(p) => <input {...p} placeholder="예: 평일 저녁 7시 이후" />}
      </Field>
      <Field name="message" label="더 알려 주실 내용" errors={errors}>
        {(p) => <textarea {...p} rows={4} />}
      </Field>
      <Consent
        items="학생 이름, 연락처, 희망 분야와 시간, 목표와 배운 기간, 보호자 이름(미성년자)"
        purpose="레슨 상담과 튜터 연결"
        retention={retention}
        error={errors.privacy_agreed}
      />
      <SubmitRow pending={pending} message={state.message} label="레슨 신청" />
    </form>
  );
}
