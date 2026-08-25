import Link from "next/link";
import { CategoryGrid } from "@/components/categories";
import { ProductGrid } from "@/components/product-card";
import { site } from "@/data/site";
import { featuredProducts } from "@/lib/catalog";

export default function Home() {
  const featured = featuredProducts();

  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 sm:pt-20">
        <p className="text-sm font-medium tracking-wide text-[var(--accent)] uppercase">
          {site.creator.handle} · review thật
        </p>
        <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-4xl leading-[1.15] sm:text-6xl">
          Những món mình đã dùng,
          <span className="text-[var(--accent)]"> có video,</span> có chỗ mua.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
          {site.name} gom sản phẩm từ kênh TikTok {site.creator.handle}: chia danh mục, xem
          review, rồi nhảy sang Shopee, Lazada hoặc TikTok Shop khi bạn muốn mua.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/san-pham"
            className="rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-medium text-[var(--paper)]"
          >
            Xem sản phẩm
          </Link>
          <a
            href={site.creator.tiktok}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[var(--ink)] px-6 py-3 text-sm font-medium"
          >
            Mở TikTok
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-[family-name:var(--font-display)] text-3xl">Đáng xem trước</h2>
          <Link href="/san-pham" className="text-sm text-[var(--accent)]">
            Tất cả →
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="mb-6 font-[family-name:var(--font-display)] text-3xl">Danh mục</h2>
        <CategoryGrid />
      </section>
    </main>
  );
}
