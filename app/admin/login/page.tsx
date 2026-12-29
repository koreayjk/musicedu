import { signOut } from "@/app/admin/actions";
import { SignInForm } from "@/components/sign-in-form";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const denied = (await searchParams).denied !== undefined;
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-4xl font-bold tracking-tight">운영자 로그인</h1>
      {denied && (
        <form action={signOut} className="panel mt-6">
          <p>로그인한 계정에 운영자 권한이 없습니다.</p>
          <button type="submit" className="mt-1 py-2 font-medium underline underline-offset-4">로그아웃하고 다른 계정으로 로그인</button>
        </form>
      )}
      {!denied && <SignInForm />}
    </div>
  );
}
