import Image, { type StaticImageData } from "next/image";
import type { Tutor } from "@/lib/types";
import { playerFor } from "@/lib/works";

/** What the tutor has played or made. Samples show where works will go, never a recording. */
export function Works({ tutor, photo }: { tutor: Tutor; photo?: StaticImageData }) {
  if (tutor.is_sample) return <ExampleSlots photo={photo} />;

  const works = tutor.works.flatMap((w) => {
    const player = playerFor(w.url);
    return player ? [{ ...w, player }] : [];
  });
  if (works.length === 0) return null;
  return (
    <WorksSection>
      <ul className="space-y-8">
        {works.map(({ title, role, player }) => (
          <li key={player.embed}>
            <iframe
              src={player.embed} title={`${title} (${player.service})`} loading="lazy" allowFullScreen
              allow="encrypted-media; fullscreen; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              className={`w-full rounded-xs bg-soft ${player.kind === "video" ? "aspect-video" : "h-[166px]"}`}
            />
            <Caption title={title} role={role} />
            <a href={player.link} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 text-sm underline underline-offset-4">
              {player.service}에서 열기
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">작업물과 맡은 역할은 튜터 본인이 등록한 내용입니다.</p>
    </WorksSection>
  );
}

function WorksSection({ children }: { children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-xl font-bold">작업물</h2>
      {children}
    </section>
  );
}

function Caption({ title, role }: { title: string; role: string }) {
  return (
    <>
      <p className="mt-3 font-semibold">{title}</p>
      {role && <p className="text-muted">{role}</p>}
    </>
  );
}

function ExampleSlots({ photo }: { photo?: StaticImageData }) {
  return (
    <WorksSection>
      <p className="mb-4 text-muted">
        샘플 튜터라 실제 작업물은 없습니다. 등록된 튜터는 아래처럼 영상과 음원을 보여 드립니다.
      </p>
      <div className="relative aspect-video overflow-hidden rounded-xs bg-ink">
        {photo && <Image src={photo} alt="" fill sizes="(min-width: 672px) 672px, 100vw" className="object-cover opacity-45" />}
        <p className="absolute inset-0 grid place-items-center p-6 text-center text-lg font-semibold text-white">
          연주·공연 영상이 재생되는 자리
        </p>
      </div>
      <Caption title="예시: 영상 제목" role="맡은 역할 (연주, 작곡, 편곡 등)" />
      <div className="mt-6 grid h-28 place-items-center rounded-xs bg-soft p-6 text-center font-semibold">
        발매곡·참여 음원이 재생되는 자리
      </div>
      <Caption title="예시: 곡 제목" role="맡은 역할 (믹싱, 프로듀싱 등)" />
    </WorksSection>
  );
}
