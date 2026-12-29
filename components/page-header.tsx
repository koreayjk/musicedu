import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export const PAGE_TITLE = "text-4xl leading-tight font-bold tracking-tight sm:text-5xl sm:leading-tight";

/** Heading of every page below the menu pages: link back, title, then details. */
export function PageHeader({ back, title, photo, children }: {
  back: { href: string; label: string }; title: string; photo?: { photo: StaticImageData; y: number }; children?: React.ReactNode;
}) {
  const content = (
    <>
      <Link href={back.href} className="inline-block py-2 leading-6 font-medium underline underline-offset-4">{back.label}</Link>
      <h1 className={`mt-2 ${PAGE_TITLE}`}>{title}</h1>
      {children}
    </>
  );
  if (!photo) return <header className="sm:pt-8">{content}</header>;
  // Same padding as the page itself, so the title stays where it is on pages without a photo.
  return (
    <header className="on-dark relative mx-[calc(50%-50vw)] -mt-8 overflow-hidden bg-[#060606] text-white sm:-mt-12">
      <Image src={photo.photo} alt="" fill preload sizes="100vw" className="object-cover opacity-50" style={{ objectPosition: `50% ${photo.y}%` }} />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 to-black/20" />
      <div className="relative mx-auto max-w-5xl px-5 pt-8 pb-8 sm:pt-20 sm:pb-10">{content}</div>
    </header>
  );
}
