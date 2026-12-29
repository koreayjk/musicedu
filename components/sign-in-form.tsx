"use client";

import { signIn } from "@/app/admin/actions";
import { Field, SubmitRow, useServerForm } from "./form-bits";

export function SignInForm() {
  const { state, pending, formProps } = useServerForm(signIn);
  return (
    <form {...formProps} className="mt-7 space-y-6">
      <Field name="email" label="이메일" required errors={state.errors}>
        {(p) => <input {...p} type="email" autoComplete="username" />}
      </Field>
      <Field name="password" label="비밀번호" required errors={state.errors}>
        {(p) => <input {...p} type="password" autoComplete="current-password" />}
      </Field>
      <SubmitRow pending={pending} message={state.message} label="로그인" />
    </form>
  );
}
