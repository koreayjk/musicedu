"use client";

import { savePost } from "@/app/admin/actions";
import { FIELDS } from "@/lib/fields";
import { CATEGORIES, PHOTO_LABELS, POST_STATUS, type Post } from "@/lib/posts";
import { Field, useServerForm } from "./form-bits";

export function PostEditor({ post }: { post?: Post & { status: string } }) {
  const { state, pending, formProps } = useServerForm(savePost);
  const { errors } = state;
  return (
    <form {...formProps} className="mt-7 space-y-6">
      <input type="hidden" name="id" value={post?.id ?? ""} />
      <Field name="status" label="공개 상태" required errors={errors}>
        {(p) => <select {...p} defaultValue={post?.status ?? "draft"}>{Object.entries(POST_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>}
      </Field>
      <Field name="category" label="분류" required errors={errors}>
        {(p) => <select {...p} defaultValue={post?.category ?? "admissions"}>{Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>}
      </Field>
      <Field name="school" label="학교" errors={errors}>
        {(p) => <input {...p} defaultValue={post?.school ?? ""} placeholder="예: 버클리음대, 줄리아드" maxLength={50} />}
      </Field>
      <Field name="title" label="제목" required errors={errors}>{(p) => <input {...p} defaultValue={post?.title ?? ""} maxLength={100} />}</Field>
      <Field name="summary" label="한두 문장 요약" required errors={errors}>
        {(p) => <textarea {...p} rows={3} defaultValue={post?.summary ?? ""} maxLength={200} />}
      </Field>
      <Field name="body" label="내용" required errors={errors} hint="문단 사이는 한 줄 비워 주세요. “- ”로 시작하는 줄은 목록이 됩니다. 기사를 그대로 옮기지 말고 직접 요약해 주세요.">
        {(p) => <textarea {...p} rows={16} defaultValue={post?.body ?? ""} maxLength={5000} />}
      </Field>
      <Field name="field" label="관련 분야" errors={errors} hint="고르면 글 끝에서 그 분야 선생님 목록으로 연결합니다.">
        {(p) => (
          <select {...p} defaultValue={post?.field ?? ""}>
            <option value="">선택 안 함</option>
            {FIELDS.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
          </select>
        )}
      </Field>
      <Field name="photo" label="사진" errors={errors} hint="목록 카드와 글 배경에 쓰입니다. 고르지 않으면 분류에 맞는 사진이 들어갑니다.">
        {(p) => (
          <select {...p} defaultValue={post?.photo ?? ""}>
            <option value="">자동</option>
            {Object.entries(PHOTO_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        )}
      </Field>
      <Field name="source_name" label="출처 이름" errors={errors}>{(p) => <input {...p} defaultValue={post?.source_name ?? ""} maxLength={100} />}</Field>
      <Field name="source_url" label="원문 주소" errors={errors} hint="입시·유학과 학교 소식은 원문 주소와 확인한 날짜가 있어야 공개됩니다.">
        {(p) => <input {...p} type="url" inputMode="url" placeholder="https://" defaultValue={post?.source_url ?? ""} maxLength={500} />}
      </Field>
      <Field name="source_date" label="원문 발표일" errors={errors}>{(p) => <input {...p} type="date" defaultValue={post?.source_date ?? ""} />}</Field>
      <Field name="checked_on" label="원문 확인한 날짜" errors={errors}>{(p) => <input {...p} type="date" defaultValue={post?.checked_on ?? ""} />}</Field>
      <div>
        <button type="submit" disabled={pending} className="btn w-full bg-ink text-white hover:bg-[#333]">{pending ? "저장 중" : "저장"}</button>
        <p role="status" className="mt-3 text-center font-medium">{!pending && state.message}</p>
      </div>
    </form>
  );
}
