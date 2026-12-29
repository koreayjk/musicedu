export function KakaoButton({ url }: { url?: string }) {
  if (!url)
    return (
      <button type="button" disabled className="btn flex-1 bg-[#eceeed] px-3 text-muted">
        카톡 상담 준비 중
      </button>
    );
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-kakao flex-1 px-3">
      카카오톡 상담
    </a>
  );
}
