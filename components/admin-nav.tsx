import Link from "next/link";
import { signOut } from "@/app/admin/actions";

const TABS = [["/admin", "레슨 신청"], ["/admin/applications", "튜터 지원"], ["/admin/tutors", "튜터"], ["/admin/news", "소식"]] as const;

export function AdminNav({ current }: { current: (typeof TABS)[number][0] }) {
  return (
    <div className="mb-8 flex items-center justify-between gap-3 border-b border-ink">
      <nav aria-label="운영자 메뉴" className="-ml-2.5 flex sm:-ml-3">
        {TABS.map(([href, label]) => (
          <Link
            key={href} href={href} aria-current={href === current ? "page" : undefined}
            className="border-b-4 border-transparent px-2.5 py-3 whitespace-nowrap sm:px-3 font-medium text-muted hover:text-ink aria-[current=page]:border-ink aria-[current=page]:font-bold aria-[current=page]:text-ink"
          >
            {label}
          </Link>
        ))}
      </nav>
      <form action={signOut}><button type="submit" className="min-h-11 text-sm whitespace-nowrap underline underline-offset-4">로그아웃</button></form>
    </div>
  );
}

export function Details({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="mt-3 space-y-1.5">
      {rows.filter(([, v]) => v).map(([k, v]) => (
        <div key={k} className="flex gap-3">
          <dt className="w-20 shrink-0 text-muted">{k}</dt>
          <dd className="min-w-0 whitespace-pre-line">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Seoul" }).format(new Date(iso));

export function Notice({ children }: { children: React.ReactNode }) {
  return <p className="panel text-muted">{children}</p>;
}
