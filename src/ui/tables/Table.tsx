import React, { useMemo, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import type { Column } from "../../types/types";

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  currentPage: number;
  rowsPerPage: number;
  setCurrentPage: (page: number) => void;
  rowsPerPageOptions?: number[];
  setRowsPerPage?: (rows: number) => void;
  sortColumn?: string | null;
  sortDirection?: "asc" | "desc" | null;
  onSort?: (colKey: string) => void;
}

const classNames = (...classes: string[]) => classes.filter(Boolean).join(" ");

export function Table<T>({
  data,
  columns,
  currentPage,
  rowsPerPage = 10,
  setCurrentPage,
  rowsPerPageOptions = [5, 10, 15, 20],
  setRowsPerPage,
  sortColumn,
  sortDirection,
  onSort,
}: TableProps<T>) {
  const totalPages = Math.max(1, Math.ceil(data.length / rowsPerPage));

  // ✅ Clamp currentPage into [1, totalPages]
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    } else if (currentPage < 1) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages, setCurrentPage]);

  // ✅ Sorting logic (supports sortingKey or fallback to string column)
  const sortedData = useMemo(() => {
    if (!sortColumn || !sortDirection) return data;

    const col = columns.find((c, idx) => {
      const colKey =
        typeof c.value === "string" ? c.value : c.key || String(idx);
      return colKey === sortColumn;
    });

    if (!col) return data;

    const keyToSort =
      (col as any).sortingKey ||
      (typeof col.value === "string" ? col.value : null);

    if (!keyToSort) return data;

    return [...data].sort((a: any, b: any) => {
      const aVal = a[keyToSort];
      const bVal = b[keyToSort];

      if (aVal == null) return 1;
      if (bVal == null) return -1;

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      }

      return sortDirection === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
  }, [data, sortColumn, sortDirection, columns]);

  // ✅ Paginate after sorting
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return sortedData.slice(start, start + rowsPerPage);
  }, [sortedData, currentPage, rowsPerPage]);

  // Generate pagination numbers with ellipses
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 10) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages
        );
      }
    }
    return pages;
  };

  return (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-900">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              #
            </th>
            {columns.map((col, idx) => {
              const colKey =
                typeof col.value === "string" ? col.value : col.key || String(idx);
              const isSorted = sortColumn === colKey;

              return (
                <th
                  key={idx}
                  onClick={() => onSort?.(colKey)}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer select-none"
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    {isSorted && (
                      <span>{sortDirection === "asc" ? "▲" : "▼"}</span>
                    )}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {paginatedData.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-700">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-200">
                {(currentPage - 1) * rowsPerPage + idx + 1}
              </td>
              {columns.map((col, cidx) => (
                <td
                  key={cidx}
                  className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-200"
                >
                  {typeof col.value === "function"
                    ? col.value(row)
                    : (row[col.value] as React.ReactNode)}
                </td>
              ))}
            </tr>
          ))}
          {paginatedData.length === 0 && (
            <tr>
              <td
                colSpan={columns.length + 1}
                className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
              >
                No data found
              </td>
            </tr>
          )}
        </tbody>
        <tfoot className="bg-gray-50 dark:bg-gray-900">
          <tr>
            <td colSpan={columns.length + 1} className="px-6 py-3">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Showing {(currentPage - 1) * rowsPerPage + 1} -{" "}
                  {Math.min(currentPage * rowsPerPage, data.length)} of{" "}
                  {data.length} results
                </p>

                {setRowsPerPage && (
                  <div className="flex items-center space-x-4">
                    {/* Rows per page selector */}
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        Rows per page:
                      </span>
                      <select
                        value={rowsPerPage}
                        onChange={(e) => {
                          setRowsPerPage(Number(e.target.value));
                          setCurrentPage(1);
                        }}
                        className="px-2 py-1 border rounded-md text-sm bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300"
                      >
                        {rowsPerPageOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Pagination */}
                    <div className="inline-flex rounded-md shadow-sm">
                      {/* First Page */}
                      <button
                        onClick={() => setCurrentPage(1)}
                        disabled={currentPage === 1}
                        className="px-2 py-2 rounded-l-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronsLeft className="w-5 h-5" />
                      </button>

                      {/* Prev */}
                      <button
                        onClick={() =>
                          setCurrentPage(Math.max(1, currentPage - 1))
                        }
                        disabled={currentPage === 1}
                        className="px-2 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      {getPageNumbers().map((p, idx) =>
                        p === "..." ? (
                          <span
                            key={idx}
                            className="px-3 py-2 border-t border-b border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-500 dark:text-gray-400"
                          >
                            ...
                          </span>
                        ) : (
                          <button
                            key={idx}
                            onClick={() => setCurrentPage(p as number)}
                            className={classNames(
                              "px-4 py-2 border-t border-b text-sm font-medium",
                              currentPage === p
                                ? "bg-blue-50 dark:bg-blue-900/20 border-blue-500 text-blue-600 dark:text-blue-400"
                                : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                            )}
                          >
                            {p}
                          </button>
                        )
                      )}

                      {/* Next */}
                      <button
                        onClick={() =>
                          setCurrentPage(Math.min(totalPages, currentPage + 1))
                        }
                        disabled={currentPage === totalPages}
                        className="px-2 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      {/* Last Page */}
                      <button
                        onClick={() => setCurrentPage(totalPages)}
                        disabled={currentPage === totalPages}
                        className="px-2 py-2 rounded-r-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronsRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
