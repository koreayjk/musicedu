import type { Metadata } from "next";

export const metadata: Metadata = { title: "운영자", robots: { index: false, follow: false } };

// Each page checks the session itself: a layout is not re-run on every navigation.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-2xl">{children}</div>;
}
