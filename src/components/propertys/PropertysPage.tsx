import { useState } from "react";
import {
  Download,
  Upload,
  Star,
  ThermometerSun,
  CheckCircle,
} from "lucide-react";
import { PropertysTable } from "./PropertysTable";
import { PropertyForm } from "./PropertyForm";
import { PropertyYour } from "./PropertyYour";

export function PropertysPage() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const stats = [
    { label: "Total Propertys", value: "5", icon: Star },
    { label: "Hot Propertys", value: "1", icon: ThermometerSun },
    { label: "Converted", value: "1", icon: CheckCircle },
    { label: "Avg Score", value: "80", icon: Star },
  ];

  const subNavItems = [
    { id: "all", label: "Property List" },
    { id: "your", label: "Your Propertys" },
    { id: "add", label: "Add New" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Propertys
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage and track all your Propertys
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center">
              <div
                className={`p-2 rounded-lg ${
                  index === 0
                    ? "bg-blue-100 dark:bg-blue-900/20"
                    : index === 1
                    ? "bg-red-100 dark:bg-red-900/20"
                    : index === 2
                    ? "bg-green-100 dark:bg-green-900/20"
                    : "bg-purple-100 dark:bg-purple-900/20"
                }`}
              >
                <stat.icon
                  className={`w-5 h-5 ${
                    index === 0
                      ? "text-blue-600 dark:text-blue-400"
                      : index === 1
                      ? "text-red-600 dark:text-red-400"
                      : index === 2
                      ? "text-green-600 dark:text-green-400"
                      : "text-purple-600 dark:text-purple-400"
                  }`}
                />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Content */}
      {activeTab === "all" && (
        <>
          {/* Propertys Table */}
          <PropertysTable />
        </>
      )}
      {activeTab === "your" && (
        <PropertyYour onClose={() => setActiveTab("add")} />
      )}
      {activeTab === "add" && (
        <PropertyForm onClose={() => setActiveTab("all")} />
      )}
      {/* Add Property Modal */}
      {/* {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <AddPropertyForm onClose={() => setShowAddForm(false)} />
          </div>
        </div>
      )} */}
    </div>
  );
}
