import Image, { type StaticImageData } from "next/image";

/** Faint photo on a light page that stays behind the whole page while the content scrolls over it. */
export function PhotoBackdrop({ photo }: { photo: StaticImageData }) {
  return (
    <div aria-hidden className="fixed inset-x-0 top-0 -z-10 h-lvh bg-white">
      <Image src={photo} alt="" fill preload sizes="(min-width: 640px) 100vw, 180vw" className="object-cover opacity-[0.13]" />
    </div>
  );
}
