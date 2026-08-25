import type { BuyLink, Marketplace } from "@/data/catalog";

const labels: Record<Marketplace, string> = {
  shopee: "Shopee",
  lazada: "Lazada",
  tiktok: "TikTok Shop",
  tiki: "Tiki",
};

export function MarketplacePills({ links }: { links: BuyLink[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={`${link.marketplace}-${link.url}`}
          href={link.url}
          target="_blank"
          rel="noreferrer sponsored"
          className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-medium text-[var(--ink)] transition hover:border-[var(--ink)]"
        >
          {labels[link.marketplace]}
        </a>
      ))}
    </div>
  );
}

export function BuyLinks({ links }: { links: BuyLink[] }) {
  return (
    <div className="grid gap-3">
      {links.map((link) => (
        <a
          key={`${link.marketplace}-${link.url}`}
          href={link.url}
          target="_blank"
          rel="noreferrer sponsored"
          className="flex items-center justify-between rounded-2xl bg-[var(--ink)] px-5 py-4 text-[var(--paper)] transition hover:bg-[#2e2924]"
        >
          <span className="font-medium">Mua trên {labels[link.marketplace]}</span>
          <span aria-hidden>→</span>
        </a>
      ))}
    </div>
  );
}
