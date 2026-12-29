import Image, { type StaticImageData } from "next/image";
import { PAGE_TITLE } from "./page-header";

/** Heading of a menu page: full-width band over a dimmed photo. The title lands where PageHeader puts it. */
export function PhotoHeader({ photo, title, description }: { photo: StaticImageData; title: string; description: string }) {
  return (
    <div className="on-dark relative mx-[calc(50%-50vw)] -mt-8 overflow-hidden bg-[#060606] text-white sm:-mt-12">
      <Image
        key={photo.src} src={photo} alt="" fill preload sizes="100vw"
        className="object-cover opacity-45 transition-opacity duration-300 starting:opacity-0 motion-reduce:transition-none"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
      <div className="relative mx-auto max-w-5xl px-5 pt-20 pb-7 sm:pt-32 sm:pb-10">
        <h1 className={PAGE_TITLE}>{title}</h1>
        {/* Two lines are reserved on a phone so the band is equally tall on every page. */}
        <p className="mt-3 min-h-[2lh] leading-relaxed sm:min-h-0">{description}</p>
      </div>
    </div>
  );
}
