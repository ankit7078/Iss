import { useState } from "react";
import {
  Search,
  Download,
  FileText,
  FileSpreadsheet,
  ChevronDown,
  Plus,
} from "lucide-react";
import Swal from "sweetalert2";

export default function EnquiryTab({ onNavigate }) {
  const [showRowsDropdown, setShowRowsDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleExport = (format) => {
    Swal.fire({
      title: "Export Started",
      text: `Exporting users data as ${format.toUpperCase()}...`,
      icon: "info",
      timer: 2000,
      showConfirmButton: false,
    });
    setShowRowsDropdown(false);
  };

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        {/* Search */}
        <div className="w-full sm:w-1/3 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by Name, Email, City, or Role"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Export + Create */}
        <div className="flex gap-2">
          {/* Export Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowRowsDropdown(!showRowsDropdown)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
              <ChevronDown className="w-4 h-4 ml-2" />
            </button>
            {showRowsDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                <div className="p-2">
                  <button
                    onClick={() => handleExport("csv")}
                    className="w-full flex items-center px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                  >
                    <FileText className="w-4 h-4 mr-3" />
                    Export as CSV
                  </button>
                  <button
                    onClick={() => handleExport("excel")}
                    className="w-full flex items-center px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                  >
                    <FileSpreadsheet className="w-4 h-4 mr-3" />
                    Export as Excel
                  </button>
                  <button
                    onClick={() => handleExport("pdf")}
                    className="w-full flex items-center px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                  >
                    <FileText className="w-4 h-4 mr-3" />
                    Export as PDF
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Create Button */}
          <button
            onClick={() => onNavigate?.("user-create")}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create User
          </button>
        </div>
      </div>
    </div>
  );
}
