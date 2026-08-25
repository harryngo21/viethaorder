import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyLinks } from "@/components/buy-links";
import { ProductGrid } from "@/components/product-card";
import { TikTokEmbed } from "@/components/tiktok-embed";
import { products } from "@/data/catalog";
import { getCategory, getProduct, relatedProducts } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Không tìm thấy" };
  return {
    title: product.name,
    description: product.excerpt,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = relatedProducts(product);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm text-[var(--muted)]">
        <Link href="/san-pham" className="hover:text-[var(--ink)]">
          Sản phẩm
        </Link>
        {category ? (
          <>
            {" / "}
            <Link href={`/danh-muc/${category.slug}`} className="hover:text-[var(--ink)]">
              {category.name}
            </Link>
          </>
        ) : null}
      </p>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-medium text-[var(--accent)]">{product.brand}</p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-lg text-[var(--muted)]">{product.excerpt}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full bg-[var(--sand)] px-3 py-1">
              Điểm {product.rating.toFixed(1)}/5
            </span>
            <span className="rounded-full bg-[var(--sand)] px-3 py-1">{product.priceNote}</span>
          </div>

          <div
            className="mt-8 h-56 rounded-[28px]"
            style={{ background: product.cover }}
          />

          <section className="mt-10">
            <h2 className="font-[family-name:var(--font-display)] text-2xl">Review của mình</h2>
            <p className="mt-3 leading-relaxed text-[var(--ink)]/85">{product.review}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 ring-1 ring-[var(--line)]">
                <p className="text-sm font-medium">Ưu</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">
                  {product.pros.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-white p-5 ring-1 ring-[var(--line)]">
                <p className="text-sm font-medium">Nhược</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">
                  {product.cons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <TikTokEmbed videoId={product.tiktokVideoId} url={product.tiktokUrl} />
          <div className="rounded-[28px] border border-[var(--line)] bg-white p-5">
            <h2 className="font-[family-name:var(--font-display)] text-xl">Mua ở đâu</h2>
            <p className="mt-2 mb-4 text-sm text-[var(--muted)]">
              Link mở tab mới. Giá trên sàn có thể khác ngày mình review.
            </p>
            <BuyLinks links={product.buyLinks} />
          </div>
        </aside>
      </div>

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="mb-6 font-[family-name:var(--font-display)] text-3xl">Cùng danh mục</h2>
          <ProductGrid products={related} />
        </section>
      ) : null}
    </main>
  );
}
