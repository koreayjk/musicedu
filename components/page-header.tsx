import Link from "next/link";

export const PAGE_TITLE = "text-4xl leading-tight font-bold tracking-tight sm:text-5xl sm:leading-tight";

/** Heading of every page below the menu pages: link back, title, then details. */
export function PageHeader({ back, title, children }: {
  back: { href: string; label: string }; title: string; children?: React.ReactNode;
}) {
  return (
    <header className="sm:pt-8">
      <Link href={back.href} className="inline-block py-2 leading-6 font-medium underline underline-offset-4">{back.label}</Link>
      <h1 className={`mt-2 ${PAGE_TITLE}`}>{title}</h1>
      {children}
    </header>
  );
}
