import { useState } from "react";
import { Plus, Download, Upload } from "lucide-react";
import { BlogTable } from "./BlogTable"; // Adjust the import path as necessary
import { BlogForm } from "./BlogForm";
import { BlogCategory } from "./BlogCategory"; // Adjust the import path as necessary


export function BlogsPage() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const subNavItems = [
    { id: "all", label: "Blog List" },
    { id: "add", label: "Add New Blog" },
    { id: "BlogCategory", label: "Blog Category" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Blog
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage and track all your Blog
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
            <Upload className="w-4 h-4 mr-2" />
            Import
          </button>
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Lead
          </button>
        </div>
      </div>

      {/* Sub Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8">
          {subNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === item.id
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      {activeTab === "all" && (
        <>
          {/* Leads Table */}
          <BlogTable />
        </>
      )}

      {activeTab === "add" && <BlogForm onClose={() => setActiveTab("all")} />}
      {activeTab === "BlogCategory" && <BlogCategory onClose={() => setActiveTab("all")} />}

      {/* Add Lead Modal */}
      {/* {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <AddLeadForm onClose={() => setShowAddForm(false)} />
          </div>
        </div>
      )} */}
    </div>
  );
}
