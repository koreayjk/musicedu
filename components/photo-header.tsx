import Image, { type StaticImageData } from "next/image";

/** Full-width page heading over a dimmed photo. `width` is the page column plus its 1.25rem side padding. */
export function PhotoHeader({ photo, width = "max-w-5xl", children }: {
  photo: StaticImageData; width?: string; children: React.ReactNode;
}) {
  return (
    <div className="on-dark relative mx-[calc(50%-50vw)] -mt-8 overflow-hidden bg-[#060606] text-white sm:-mt-12">
      <Image
        key={photo.src} src={photo} alt="" fill preload sizes="100vw"
        className="object-cover opacity-45 transition-opacity duration-300 starting:opacity-0 motion-reduce:transition-none"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
      <div className={`relative mx-auto px-5 pt-20 pb-7 sm:pt-32 sm:pb-10 ${width}`}>{children}</div>
    </div>
  );
}
