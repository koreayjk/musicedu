import Image, { type StaticImageData } from "next/image";

/** Dimmed photo that stays behind the whole page while the content scrolls over it. */
export function PhotoBackdrop({ photo }: { photo: StaticImageData }) {
  return (
    <div aria-hidden className="fixed inset-x-0 top-0 -z-10 h-lvh bg-[#060606]">
      <Image src={photo} alt="" fill preload sizes="(min-width: 640px) 100vw, 180vw" className="object-cover opacity-30" />
    </div>
  );
}
