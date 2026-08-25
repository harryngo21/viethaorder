import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPills } from "@/components/categories";
import { ProductGrid } from "@/components/product-card";
import { categories } from "@/data/catalog";
import { getCategory, productsByCategory } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Danh mục" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const items = productsByCategory(slug);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-3xl">{category.emoji}</p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl">{category.name}</h1>
      <p className="mt-3 max-w-2xl text-[var(--muted)]">{category.description}</p>
      <div className="mt-8">
        <CategoryPills active={slug} />
      </div>
      <div className="mt-8">
        <ProductGrid products={items} />
      </div>
    </main>
  );
}
