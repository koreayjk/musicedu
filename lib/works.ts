/** A recording or video that shows what a tutor can do. */
export type Work = { title: string; role: string; url: string };

export const MAX_WORKS = 3;

export type Player = { kind: "video" | "audio"; service: string; embed: string; link: string };

/**
 * Turns a link into an embeddable player. Only known services are accepted and
 * the addresses are rebuilt here, so a stored value can never inject another site.
 */
export function playerFor(url: string): Player | undefined {
  let u: URL;
  try {
    u = new URL(url.trim());
  } catch {
    return;
  }
  if (u.protocol !== "https:") return;
  const host = u.hostname.replace(/^(www|m|music)\./, "");
  const path = u.pathname.split("/").filter(Boolean);

  if (host === "youtube.com" || host === "youtu.be") {
    const id = host === "youtu.be" ? path[0]
      : path[0] === "watch" ? u.searchParams.get("v")
      : ["shorts", "live", "embed"].includes(path[0]) ? path[1] : undefined;
    if (!id || !/^[\w-]{11}$/.test(id)) return;
    return {
      kind: "video", service: "유튜브",
      embed: `https://www.youtube-nocookie.com/embed/${id}`, link: `https://www.youtube.com/watch?v=${id}`,
    };
  }
  if (host === "soundcloud.com") {
    if (path.length < 2 || !path.every((p) => /^[\w-]+$/.test(p))) return;
    const link = `https://soundcloud.com/${path.join("/")}`;
    return {
      kind: "audio", service: "사운드클라우드", link,
      embed: `https://w.soundcloud.com/player/?url=${encodeURIComponent(link)}&color=%230d0d0d&show_teaser=false`,
    };
  }
  if (host === "open.spotify.com") {
    const [type, id] = path[0]?.startsWith("intl-") ? path.slice(1) : path;
    if (!["track", "album"].includes(type) || !/^[A-Za-z0-9]{22}$/.test(id ?? "")) return;
    return {
      kind: "audio", service: "스포티파이",
      embed: `https://open.spotify.com/embed/${type}/${id}`, link: `https://open.spotify.com/${type}/${id}`,
    };
  }
}
