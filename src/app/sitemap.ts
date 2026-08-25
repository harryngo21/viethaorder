import type { MetadataRoute } from "next";
import { categories, products } from "@/data/catalog";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/san-pham", "/gioi-thieu"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
  }));

  const cats = categories.map((category) => ({
    url: `${site.url}/danh-muc/${category.slug}`,
    lastModified: new Date(),
  }));

  const items = products.map((product) => ({
    url: `${site.url}/san-pham/${product.slug}`,
    lastModified: new Date(),
  }));

  return [...pages, ...cats, ...items];
}
