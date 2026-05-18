'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';

interface Props {
  totalPages: number;
  currentPage: number; // 0-indexed
}

export default function Pagination({ totalPages, currentPage }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  function goTo(page: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(page));
    router.push(`${pathname}?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Show at most 7 pages, windowed around current
  const window7 = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i);
    if (currentPage <= 3) return [0, 1, 2, 3, 4, 5, 6];
    if (currentPage >= totalPages - 4)
      return Array.from({ length: 7 }, (_, i) => totalPages - 7 + i);
    return Array.from({ length: 7 }, (_, i) => currentPage - 3 + i);
  };

  return (
    <div className="flex items-center justify-center gap-1 mt-8">
      <button
        onClick={() => goTo(currentPage - 1)}
        disabled={currentPage === 0}
        className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm hover:border-[#1B6978] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        ←
      </button>

      {window7().map((p) => (
        <button
          key={p}
          onClick={() => goTo(p)}
          className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
            p === currentPage
              ? 'bg-[#1B6978] text-white'
              : 'border border-gray-200 hover:border-[#1B6978] text-gray-700'
          }`}
        >
          {p + 1}
        </button>
      ))}

      <button
        onClick={() => goTo(currentPage + 1)}
        disabled={currentPage >= totalPages - 1}
        className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm hover:border-[#1B6978] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        →
      </button>
    </div>
  );
}
