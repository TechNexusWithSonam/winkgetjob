"use client";

interface ListPaginationProps {
  page: number;
  totalPages: number;
  total: number;
  itemLabel: string;
  loading?: boolean;
  onPageChange: (page: number) => void;
}

function buildPageItems(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const items: (number | "ellipsis")[] = [1];

  if (current > 3) items.push("ellipsis");

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) items.push(i);

  if (current < total - 2) items.push("ellipsis");

  if (total > 1) items.push(total);

  return items;
}

export default function ListPagination({
  page,
  totalPages,
  total,
  itemLabel,
  loading = false,
  onPageChange,
}: ListPaginationProps) {
  if (totalPages <= 1) return null;

  const pageItems = buildPageItems(page, totalPages);

  return (
    <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-gray-100 px-4 sm:px-5 py-4">
      <p className="text-xs sm:text-sm text-gray-500 order-2 sm:order-1">
        Page <span className="font-semibold text-gray-700">{page}</span> of{" "}
        <span className="font-semibold text-gray-700">{totalPages}</span>
        <span className="hidden sm:inline">
          {" "}
          · {total} {itemLabel}
        </span>
      </p>

      <div className="flex items-center gap-1.5 sm:gap-2 order-1 sm:order-2 w-full sm:w-auto justify-center sm:justify-end">
        <button
          type="button"
          disabled={page <= 1 || loading}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
          className="text-xs sm:text-sm font-semibold px-2.5 sm:px-3 py-2 rounded-xl border border-gray-200 text-gray-700 disabled:opacity-40 hover:bg-gray-50 transition-colors shrink-0"
        >
          ‹
        </button>

        <div className="flex items-center gap-1">
          {pageItems.map((item, idx) =>
            item === "ellipsis" ? (
              <span key={`ellipsis-${idx}`} className="px-1 text-sm text-gray-400 select-none">
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                disabled={loading}
                onClick={() => onPageChange(item)}
                aria-label={`Page ${item}`}
                aria-current={page === item ? "page" : undefined}
                className={`min-w-[2rem] sm:min-w-[2.25rem] h-8 sm:h-9 px-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors ${
                  page === item
                    ? "bg-green-600 text-white border border-green-600 shadow-sm"
                    : "text-gray-700 border border-gray-200 hover:bg-gray-50"
                } disabled:opacity-40`}
              >
                {item}
              </button>
            ),
          )}
        </div>

        <button
          type="button"
          disabled={page >= totalPages || loading}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
          className="text-xs sm:text-sm font-semibold px-2.5 sm:px-3 py-2 rounded-xl border border-gray-200 text-gray-700 disabled:opacity-40 hover:bg-gray-50 transition-colors shrink-0"
        >
          ›
        </button>
      </div>
    </div>
  );
}
