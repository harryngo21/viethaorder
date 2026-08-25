"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function SearchBox() {
  const router = useRouter();
  const params = useSearchParams();
  const [value, setValue] = useState(params.get("q") ?? "");

  return (
    <form
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const next = value.trim();
        router.push(next ? `/san-pham?q=${encodeURIComponent(next)}` : "/san-pham");
      }}
    >
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Tìm sản phẩm, ví dụ: hút bụi, serum..."
        className="h-12 flex-1 rounded-full border border-[var(--line)] bg-white px-5 text-sm outline-none focus:border-[var(--ink)]"
      />
      <button
        type="submit"
        className="h-12 rounded-full bg-[var(--ink)] px-5 text-sm font-medium text-[var(--paper)]"
      >
        Tìm
      </button>
    </form>
  );
}
