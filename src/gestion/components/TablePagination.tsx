interface Props {
  currentPage: number;
  totalPages: number;
  firstItem: number;
  lastItem: number;
  total: number;
  onPageChange: (page: number) => void;
}

const btnClass =
  "flex items-center justify-center rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:bg-transparent dark:text-gray-400 dark:hover:bg-gray-800";

export default function TablePagination({ currentPage, totalPages, firstItem, lastItem, total, onPageChange }: Props) {
  return (
    <div className="flex flex-col gap-3 border-t border-gray-200 px-5 py-4 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between md:px-6">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Mostrando{" "}
        <span className="font-medium text-gray-700 dark:text-gray-200">
          {total === 0 ? 0 : `${firstItem}–${lastItem}`}
        </span>{" "}
        de{" "}
        <span className="font-medium text-gray-700 dark:text-gray-200">{total}</span>{" "}
        resultados
      </p>
      <div className="flex items-center gap-1">
        <button onClick={() => onPageChange(1)} disabled={currentPage === 1} className={btnClass}>
          «
        </button>
        <button onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1} className={btnClass}>
          ‹
        </button>
        <span className="px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400">
          {currentPage} / {totalPages}
        </span>
        <button onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage >= totalPages} className={btnClass}>
          ›
        </button>
        <button onClick={() => onPageChange(totalPages)} disabled={currentPage >= totalPages} className={btnClass}>
          »
        </button>
      </div>
    </div>
  );
}
