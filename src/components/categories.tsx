import Link from "next/link";
import { categories } from "@/data/catalog";

export function CategoryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/danh-muc/${category.slug}`}
          className="rounded-3xl border border-[var(--line)] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[var(--ink)]"
        >
          <span className="text-2xl">{category.emoji}</span>
          <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg">{category.name}</h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{category.description}</p>
        </Link>
      ))}
    </div>
  );
}

export function CategoryPills({ active }: { active?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href="/san-pham"
        className={`rounded-full px-4 py-2 text-sm ${
          !active
            ? "bg-[var(--ink)] text-[var(--paper)]"
            : "border border-[var(--line)] bg-white text-[var(--ink)]"
        }`}
      >
        Tất cả
      </Link>
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/danh-muc/${category.slug}`}
          className={`rounded-full px-4 py-2 text-sm ${
            active === category.slug
              ? "bg-[var(--ink)] text-[var(--paper)]"
              : "border border-[var(--line)] bg-white text-[var(--ink)]"
          }`}
        >
          {category.name}
        </Link>
      ))}
    </div>
  );
}
