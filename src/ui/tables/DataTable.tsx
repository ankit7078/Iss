import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Download, Filter, ChevronDown } from "lucide-react";
import * as XLSX from "xlsx";
import { Table } from "./Table";
import type { Column } from "../../types/types";
import DatePicker from "react-datepicker";

export interface TabFilterConfig<T> {
  label: string;
  columns: string[];
  filterField: keyof T;
  options?: string[];
}

interface DataTableProps<T extends Record<string, unknown>> {
  data: T[];
  columns: Column<T>[];
  tabFilters?: TabFilterConfig<T>[];
  rowsPerPageOptions?: number[];
  defaultRowsPerPage?: number;
  title?: string;
  excludeExportFields?: (keyof T)[];
}

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  tabFilters,
  rowsPerPageOptions = [5, 10, 15, 20],
  defaultRowsPerPage = 10,
  title,
  excludeExportFields = [],
}: DataTableProps<T>) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || ""
  );
  const [currentPage, setCurrentPage] = useState(
    Number(searchParams.get("page") || 1)
  );
  const [rowsPerPage, setRowsPerPage] = useState(
    Number(searchParams.get("rows") || defaultRowsPerPage)
  );
  const [showExportDropdown, setShowExportDropdown] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  // Sorting state
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc" | null>(
    null
  );

  // Default date range: last month → today
  const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

  const [datePickerStartDate, setDatePickerStartDate] = useState<Date | null>(
    oneMonthAgo
  );
  const [datePickerEndDate, setDatePickerEndDate] = useState<Date | null>(
    new Date()
  );

  // Filters
  const [appliedFilters, setAppliedFilters] = useState<Record<string, string>>(
    tabFilters?.reduce(
      (acc, f) => ({ ...acc, [String(f.filterField)]: "" }),
      {}
    ) || {}
  );
  const [tempFilters, setTempFilters] = useState<Record<string, string>>(
    tabFilters?.reduce(
      (acc, f) => ({ ...acc, [String(f.filterField)]: "" }),
      {}
    ) || {}
  );
  const [appliedStartDate, setAppliedStartDate] = useState<Date | null>(null);
  const [appliedEndDate, setAppliedEndDate] = useState<Date | null>(null);

  // Sync URL params
  useEffect(() => {
    const params: Record<string, string> = {};
    if (searchTerm) params.search = searchTerm;
    if (currentPage !== 1) params.page = String(currentPage);
    if (rowsPerPage !== defaultRowsPerPage) params.rows = String(rowsPerPage);
    setSearchParams(params);
  }, [
    searchTerm,
    currentPage,
    rowsPerPage,
    defaultRowsPerPage,
    setSearchParams,
  ]);

  const handleApplyFilters = () => {
    setAppliedFilters({ ...tempFilters });
    setAppliedStartDate(datePickerStartDate);
    setAppliedEndDate(datePickerEndDate);
  };

  const handleClearFilters = () => {
    const cleared = tabFilters?.reduce(
      (acc, f) => ({ ...acc, [String(f.filterField)]: "" }),
      {}
    );
    setTempFilters(cleared || {});
    setAppliedFilters(cleared || {});
    setDatePickerStartDate(null);
    setDatePickerEndDate(null);
    setAppliedStartDate(null);
    setAppliedEndDate(null);
  };

  // Sort handler
  const handleSort = (colKey: string) => {
    if (sortColumn === colKey) {
      // toggle asc → desc → none
      if (sortDirection === "asc") {
        setSortDirection("desc");
      } else if (sortDirection === "desc") {
        setSortColumn(null);
        setSortDirection(null);
      }
    } else {
      setSortColumn(colKey);
      setSortDirection("asc");
    }
  };

  // 🔹 Sorted data (DataTable does sorting, not Table)
  const sortedData = useMemo(() => {
    if (!sortColumn || !sortDirection) return data;

    const col = columns.find(
      (c, idx) =>
        (typeof c.value === "string"
          ? c.value
          : c.key || String(idx)) === sortColumn
    );
    if (!col) return data;

    const keyToSort =
      (col as any).sortingKey || (typeof col.value === "string" ? col.value : null);
    if (!keyToSort) return data;

    return [...data].sort((a, b) => {
      const valA = a[keyToSort as keyof T];
      const valB = b[keyToSort as keyof T];

      if (valA == null) return 1;
      if (valB == null) return -1;

      if (typeof valA === "number" && typeof valB === "number") {
        return sortDirection === "asc" ? valA - valB : valB - valA;
      }

      return sortDirection === "asc"
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });
  }, [data, sortColumn, sortDirection, columns]);

  // Filter rows
  const filteredData = useMemo(() => {
    return sortedData.filter((row) => {
      // Text search
      const searchMatch = searchTerm
        ? columns.some((col) => {
            if (typeof col.value === "string") {
              const val = row[col.value as keyof T];
              return val
                ?.toString?.()
                .toLowerCase()
                .includes(searchTerm.toLowerCase());
            }
            return false;
          })
        : true;

      // Select filters
      const dynamicMatch = Object.keys(appliedFilters).every((key) => {
        if (!appliedFilters[key]) return true;
        return String(row[key as keyof T]) === appliedFilters[key];
      });

      // Date range
      const dateMatch =
        appliedStartDate || appliedEndDate
          ? (() => {
              const createdAt = row["createdAt" as keyof T];
              if (!createdAt || typeof createdAt !== "string") return false;
              const createdAtDate = new Date(createdAt);
              if (isNaN(createdAtDate.getTime())) return false;

              if (appliedStartDate) {
                const start = new Date(appliedStartDate);
                start.setHours(0, 0, 0, 0);
                if (createdAtDate < start) return false;
              }
              if (appliedEndDate) {
                const end = new Date(appliedEndDate);
                end.setHours(23, 59, 59, 999);
                if (createdAtDate > end) return false;
              }
              return true;
            })()
          : true;

      return searchMatch && dynamicMatch && dateMatch;
    });
  }, [
    sortedData,
    searchTerm,
    appliedFilters,
    appliedStartDate,
    appliedEndDate,
    columns,
  ]);

  // Export (CSV + Excel)
  const handleExport = (format: "csv" | "excel") => {
    if (!filteredData.length) {
      alert("No data to export.");
      return;
    }

    const excludeKeys = excludeExportFields.map(String);
    const keys = Object.keys(filteredData[0]).filter(
      (k) => !excludeKeys.includes(k)
    );

    const exportData = filteredData.map((row) => {
      const obj: Record<string, string> = {};
      keys.forEach((k) => {
        obj[k] = String(row[k] ?? "");
      });
      return obj;
    });

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    XLSX.writeFile(wb, `data.${format === "csv" ? "csv" : "xlsx"}`);
  };

  // FilterBar component
  const FilterBar = () => (
    <div
      className={`bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex flex-col md:flex-row md:items-end gap-4 shadow-sm ${
        showFilter ? "flex" : "hidden"
      }`}
    >
      {tabFilters?.map((filter) => (
        <div key={String(filter.filterField)} className="flex flex-col flex-1">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {filter.label}
          </label>
          <select
            value={tempFilters[String(filter.filterField)]}
            onChange={(e) =>
              setTempFilters((prev) => ({
                ...prev,
                [String(filter.filterField)]: e.target.value,
              }))
            }
            className="border border-gray-200 dark:border-gray-700 rounded-lg p-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="">All</option>
            {(
              filter.options ||
              Array.from(
                new Set(
                  data.map((item) => String(item[filter.filterField] ?? ""))
                )
              ).filter(Boolean)
            ).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      ))}

      {/* Date Range */}
      <div className="flex flex-col flex-1">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Time Range
        </label>
        <div className="flex gap-2">
          <DatePicker
            selected={datePickerStartDate}
            onChange={(date: Date | null) => setDatePickerStartDate(date)}
            selectsStart
            startDate={datePickerStartDate}
            endDate={datePickerEndDate}
            className="border border-gray-200 dark:border-gray-700 rounded-lg p-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            dateFormat="dd/MM/yyyy"
            placeholderText="Start Date"
          />
          <DatePicker
            selected={datePickerEndDate}
            onChange={(date: Date | null) => setDatePickerEndDate(date)}
            selectsEnd
            startDate={datePickerStartDate}
            endDate={datePickerEndDate}
            minDate={datePickerStartDate || undefined}
            className="border border-gray-200 dark:border-gray-700 rounded-lg p-2 w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            dateFormat="dd/MM/yyyy"
            placeholderText="End Date"
          />
        </div>
      </div>

      <div className="flex gap-2 mt-4 md:mt-0">
        <button
          onClick={handleApplyFilters}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Apply
        </button>
        <button
          onClick={handleClearFilters}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition-colors"
        >
          Clear
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4 relative">
      {title && (
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          {title}
        </h2>
      )}

      {/* Search + Filter + Export */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="inline-flex items-center px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
          >
            <Filter className="w-4 h-4 mr-2" /> Filter
          </button>

          <div className="relative">
            <button
              onClick={() => setShowExportDropdown(!showExportDropdown)}
              className="inline-flex items-center px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
            >
              <Download className="w-4 h-4 mr-2" /> Export
              <ChevronDown className="w-4 h-4 ml-2" />
            </button>
            {showExportDropdown && (
              <div
                className="absolute right-0 mt-2 w-36 bg-white dark:bg-gray-800 rounded-lg border z-50 shadow-lg text-gray-700 dark:text-gray-200"
                onMouseLeave={() => setShowExportDropdown(false)}
              >
                {["csv", "excel"].map((f) => (
                  <button
                    key={f}
                    onClick={() => {
                      handleExport(f as "csv" | "excel");
                      setShowExportDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    {f.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <FilterBar />

      {/* Table */}
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <Table
          data={filteredData}
          columns={columns}
          currentPage={currentPage}
          rowsPerPage={rowsPerPage}
          setCurrentPage={setCurrentPage}
          rowsPerPageOptions={rowsPerPageOptions}
          setRowsPerPage={setRowsPerPage}
          sortColumn={sortColumn}
          sortDirection={sortDirection}
          onSort={handleSort}
        />
      </div>
    </div>
  );
}
