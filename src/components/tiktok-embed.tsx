import { site } from "@/data/site";

export function TikTokEmbed({
  videoId,
  url,
}: {
  videoId: string;
  url: string;
}) {
  if (!videoId) {
    return (
      <a
        href={url || site.creator.tiktok}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-[420px] flex-col items-center justify-center rounded-[28px] bg-[#111] px-6 text-center text-white"
      >
        <p className="text-sm uppercase tracking-[0.2em] text-white/50">TikTok</p>
        <p className="mt-4 font-[family-name:var(--font-display)] text-2xl">
          Xem review trên {site.creator.handle}
        </p>
        <p className="mt-2 max-w-xs text-sm text-white/60">
          Gắn video ID vào catalog để nhúng video ngay trên trang.
        </p>
      </a>
    );
  }

  return (
    <iframe
      title="TikTok review"
      src={`https://www.tiktok.com/embed/v2/${videoId}`}
      className="h-[740px] w-full max-w-[340px] rounded-[28px] border-0 bg-black"
      allow="encrypted-media;"
      loading="lazy"
    />
  );
}
