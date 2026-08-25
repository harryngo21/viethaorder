import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-4xl">Không tìm thấy trang</h1>
      <p className="mt-3 text-[var(--muted)]">Link có thể cũ hoặc sản phẩm chưa được thêm.</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-[var(--ink)] px-6 py-3 text-sm text-[var(--paper)]"
      >
        Về trang chủ
      </Link>
    </main>
  );
}
