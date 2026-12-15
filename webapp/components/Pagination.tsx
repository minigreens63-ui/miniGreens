"use client";

import { CaretLeft, CaretRight } from "@phosphor-icons/react";

/** Page numbers to show: always first/last, the current page and one neighbour each side. */
function pageList(page: number, total: number): (number | "gap")[] {
  const keep = new Set([1, total, page - 1, page, page + 1]);
  const nums = [...keep].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push("gap");
    out.push(n);
  });
  return out;
}

export function Pagination({
  page,
  totalPages,
  onChange,
  className = "",
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
}) {
  if (totalPages <= 1) return null;

  const base =
    "flex size-10 items-center justify-center rounded-full border text-sm font-semibold transition-colors";
  const idle = "border-(--color-forest)/20 bg-white text-(--color-forest) hover:border-(--color-forest)";
  const current = "border-(--color-forest) bg-(--color-forest) text-white";
  const disabled = "cursor-not-allowed opacity-40";

  return (
    <nav aria-label="Pagination" className={`flex flex-wrap items-center justify-center gap-2 ${className}`}>
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className={`${base} ${idle} ${page <= 1 ? disabled : ""}`}
      >
        <CaretLeft size={16} weight="bold" />
      </button>
      {pageList(page, totalPages).map((n, i) =>
        n === "gap" ? (
          <span key={`gap-${i}`} className="px-1 text-(--color-forest)/50" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={n}
            type="button"
            aria-label={`Page ${n}`}
            aria-current={n === page ? "page" : undefined}
            onClick={() => onChange(n)}
            className={`${base} ${n === page ? current : idle}`}
          >
            {n}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        className={`${base} ${idle} ${page >= totalPages ? disabled : ""}`}
      >
        <CaretRight size={16} weight="bold" />
      </button>
    </nav>
  );
}
