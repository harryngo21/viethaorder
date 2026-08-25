import { Suspense } from "react";
import { CategoryPills } from "@/components/categories";
import { ProductGrid } from "@/components/product-card";
import { SearchBox } from "@/components/search-box";
import { searchProducts } from "@/lib/catalog";

export const metadata = {
  title: "Sản phẩm",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const items = searchProducts(q);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-4xl">Sản phẩm đã review</h1>
      <p className="mt-3 max-w-2xl text-[var(--muted)]">
        Lọc theo danh mục hoặc tìm theo tên. Video TikTok và link sàn nằm trong từng sản phẩm.
      </p>
      <div className="mt-8 max-w-xl">
        <Suspense>
          <SearchBox />
        </Suspense>
      </div>
      <div className="mt-6">
        <CategoryPills />
      </div>
      {q ? (
        <p className="mt-8 text-sm text-[var(--muted)]">
          Kết quả cho “{q}”: {items.length} sản phẩm
        </p>
      ) : (
        <div className="mt-8" />
      )}
      <ProductGrid products={items} />
    </main>
  );
}
