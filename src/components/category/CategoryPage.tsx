import { useState } from "react";
import {
  // Plus,
  // Download,
  // Upload,
  Star,
  ThermometerSun,
  CheckCircle,
} from "lucide-react";

import { CategroyTable } from "./CategroyTable";
import { CategroyForm } from "./CategoryForm";

export function CategoryPage() {
  // const [showAddForm, setShowAddForm] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const stats = [
    { label: "Total Categroy", value: "5", icon: Star },
    { label: "Hot Leads", value: "1", icon: ThermometerSun },
    { label: "Converted", value: "1", icon: CheckCircle },
    { label: "Avg Score", value: "80", icon: Star },
  ];

  const subNavItems = [
    { id: "all", label: "Categroy List  " },
    { id: "add", label: "Add New" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Categroy
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage and track all your Categroy
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3"></div>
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
          {/* statusTable */}
          <CategroyTable />
        </>
      )}

      {activeTab === "add" && (
        <CategroyForm onClose={() => setActiveTab("all")} />
      )}
    </div>
  );
}
