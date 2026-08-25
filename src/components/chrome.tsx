import Link from "next/link";
import { site } from "@/data/site";

const nav = [
  { href: "/san-pham", label: "Sản phẩm" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--paper)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-[family-name:var(--font-display)] text-xl tracking-tight text-[var(--ink)]">
            Việt Hà
          </span>
          <span className="text-sm font-medium text-[var(--muted)]">Order</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm sm:gap-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-[var(--ink)]/80 transition hover:bg-[var(--sand)] hover:text-[var(--ink)]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.creator.tiktok}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[var(--ink)] px-3 py-2 text-xs font-medium text-[var(--paper)] sm:text-sm"
          >
            {site.creator.handle}
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--line)] bg-[var(--sand)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:justify-between">
        <div>
          <p className="font-[family-name:var(--font-display)] text-lg">Việt Hà Order</p>
          <p className="mt-2 max-w-sm text-sm text-[var(--muted)]">
            Trang giới thiệu sản phẩm đã dùng và review trên TikTok. Không phải gian hàng tự bán.
          </p>
        </div>
        <div className="text-sm text-[var(--muted)]">
          <p>
            Kênh:{" "}
            <a className="underline decoration-[var(--accent)] underline-offset-4" href={site.creator.tiktok}>
              {site.creator.handle}
            </a>
          </p>
          <p className="mt-3 max-w-xs leading-relaxed">
            Một số liên kết mua hàng có thể là affiliate. Giá và tồn kho thay đổi theo sàn. Review là trải nghiệm cá nhân.
          </p>
        </div>
      </div>
    </footer>
  );
}
