import Link from "next/link";
import type { Product } from "@/data/catalog";
import { getCategory } from "@/lib/catalog";
import { MarketplacePills } from "@/components/buy-links";

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-white shadow-[0_1px_0_rgba(28,25,21,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(28,25,21,0.08)]">
      <Link href={`/san-pham/${product.slug}`} className="block">
        <div
          className="relative flex h-44 items-end p-5"
          style={{ background: product.cover }}
        >
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-[var(--ink)] backdrop-blur">
            {category?.name}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-[family-name:var(--font-display)] text-xl leading-snug text-[var(--ink)]">
              {product.name}
            </h3>
            <span className="shrink-0 rounded-full bg-[var(--sand)] px-2 py-1 text-xs font-medium">
              {product.rating.toFixed(1)}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--muted)]">{product.excerpt}</p>
          <p className="text-sm font-medium text-[var(--accent)]">{product.priceNote}</p>
        </div>
      </Link>
      <div className="mt-auto border-t border-[var(--line)] px-5 py-4">
        <MarketplacePills links={product.buyLinks} />
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-[var(--line)] px-6 py-16 text-center text-[var(--muted)]">
        Chưa có sản phẩm trong mục này. Thêm item trong <code>src/data/catalog.ts</code>.
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
