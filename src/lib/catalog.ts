import { categories, products, type Category, type Product } from "@/data/catalog";

export function getCategory(slug: string): Category | undefined {
  return categories.find((item) => item.slug === slug);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((item) => item.slug === slug);
}

export function productsByCategory(slug: string): Product[] {
  return products.filter((item) => item.category === slug);
}

export function featuredProducts(): Product[] {
  return products.filter((item) => item.featured);
}

export function relatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter((item) => item.slug !== product.slug && item.category === product.category)
    .slice(0, limit);
}

export function searchProducts(query: string, category?: string): Product[] {
  const q = query.trim().toLowerCase();
  return products.filter((item) => {
    const inCategory = !category || item.category === category;
    if (!inCategory) return false;
    if (!q) return true;
    const haystack = [item.name, item.brand, item.excerpt, ...item.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}
