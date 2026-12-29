"use client";

import { saveTutor } from "@/app/admin/actions";
import { TUTOR_STATUS, worksToText } from "@/lib/admin";
import { FIELDS } from "@/lib/fields";
import { TARGET_GROUPS } from "@/lib/filters";
import type { Tutor } from "@/lib/types";
import { Field, FieldError, useServerForm } from "./form-bits";

type Draft = Omit<Tutor, "graduation_year" | "hourly_rate_krw" | "bio"> & {
  status: string; graduation_year: number | null; hourly_rate_krw: number | null; bio: string | null;
};

export function TutorEditor({ tutor: t }: { tutor: Draft }) {
  const { state, pending, formProps } = useServerForm(saveTutor);
  const { errors } = state;
  // Keep a label that is not in the groups, so saving never drops it silently.
  const targets = [...new Set([...Object.values(TARGET_GROUPS).flat(), ...t.target_students])];
  return (
    <form {...formProps} className="mt-7 space-y-6">
      <input type="hidden" name="id" value={t.id} />
      <Field name="status" label="공개 상태" required errors={errors}>
        {(p) => (
          <select {...p} defaultValue={t.status}>
            {Object.entries(TUTOR_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        )}
      </Field>
      <div>
        <label className="flex min-h-11 items-center gap-3 font-semibold">
          <input
            type="checkbox" name="diploma_verified" defaultChecked={t.diploma_verified} className="size-5 shrink-0 accent-ink"
            aria-invalid={Boolean(errors.diploma_verified)} aria-describedby={errors.diploma_verified && "diploma_verified-error"}
          />
          졸업 서류를 확인했습니다
        </label>
        <FieldError name="diploma_verified" error={errors.diploma_verified} />
      </div>
      <Field name="name" label="이름" required errors={errors}>{(p) => <input {...p} defaultValue={t.name} maxLength={50} />}</Field>
      <Field name="name_en" label="영문 이름" errors={errors}>{(p) => <input {...p} defaultValue={t.name_en ?? ""} maxLength={100} />}</Field>
      <Field name="specialty" label="가르치는 분야" required errors={errors}>{(p) => <input {...p} defaultValue={t.specialty} maxLength={50} />}</Field>
      <Field name="major" label="버클리음대 전공" required errors={errors}>
        {(p) => (
          <select {...p} defaultValue={t.major}>
            {FIELDS.map((f) => (
              <optgroup key={f.id} label={f.label}>{f.majors.map((m) => <option key={m}>{m}</option>)}</optgroup>
            ))}
          </select>
        )}
      </Field>
      <Field name="graduation_year" label="졸업연도" required errors={errors}>
        {(p) => <input {...p} inputMode="numeric" maxLength={4} defaultValue={t.graduation_year ?? ""} />}
      </Field>
      <Field name="hourly_rate_krw" label="시간당 수업료 (원)" required errors={errors}>
        {(p) => <input {...p} inputMode="numeric" placeholder="예: 90000" defaultValue={t.hourly_rate_krw ?? ""} />}
      </Field>
      <Field name="trial_minutes" label="체험 레슨 시간 (분)" errors={errors} hint="체험 레슨이 없으면 비워 두세요.">
        {(p) => <input {...p} inputMode="numeric" defaultValue={t.trial_minutes ?? ""} />}
      </Field>
      <Field name="bio" label="소개" required errors={errors}>
        {(p) => <textarea {...p} rows={3} defaultValue={t.bio ?? ""} maxLength={1000} />}
      </Field>
      <Field name="subjects" label="수업 과목" required errors={errors} hint="쉼표로 나눠 적어 주세요.">
        {(p) => <input {...p} defaultValue={t.subjects.join(", ")} />}
      </Field>
      <fieldset>
        <legend className="mb-1.5 font-semibold">대상</legend>
        <div className="grid grid-cols-2 gap-x-3">
          {targets.map((v) => (
            <label key={v} className="flex min-h-11 items-center gap-2.5">
              <input type="checkbox" name="target_students" value={v} defaultChecked={t.target_students.includes(v)} className="size-5 shrink-0 accent-ink" />
              {v}
            </label>
          ))}
        </div>
        <FieldError name="target_students" error={errors.target_students} />
      </fieldset>
      <Field name="languages" label="수업 언어" errors={errors} hint="쉼표로 나눠 적어 주세요.">
        {(p) => <input {...p} defaultValue={t.languages.join(", ")} />}
      </Field>
      <Field name="career" label="경력" errors={errors} hint="한 줄에 하나씩 적어 주세요.">
        {(p) => <textarea {...p} rows={5} defaultValue={t.career.join("\n")} />}
      </Field>
      <Field name="works" label="작업물" errors={errors} hint="한 줄에 하나씩 “주소 | 제목 | 역할”로 적어 주세요.">
        {(p) => <textarea {...p} rows={4} defaultValue={worksToText(t.works)} />}
      </Field>
      <Field name="tags" label="검색 키워드" errors={errors} hint="화면에는 보이지 않고 검색에만 쓰입니다. 쉼표로 나눠 적어 주세요.">
        {(p) => <input {...p} defaultValue={t.tags.join(", ")} />}
      </Field>
      <div>
        <button type="submit" disabled={pending} className="btn w-full bg-ink text-white hover:bg-[#333]">{pending ? "저장 중" : "저장"}</button>
        <p role="status" className="mt-3 text-center font-medium">{!pending && state.message}</p>
      </div>
    </form>
  );
}
