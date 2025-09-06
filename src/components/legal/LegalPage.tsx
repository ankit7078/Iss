import { useState } from "react";

import { PrivacyPolicy } from "./PrivacyPolicy";
import { TermsAndCondition } from "./TermsAndCondition";
import { DisclaimerPage } from "./DisclaimerPage";
import { Cancelation } from "./CancelationPolicy"; // ✅ You missed this import

export function LegalPage() {
  const [activeTab, setActiveTab] = useState("all");

  const subNavItems = [
    { id: "all", label: "Privacy Policy" },
    { id: "add", label: "Terms And Conditions" },
    { id: "disclaimer", label: "Disclaimer" },
    { id: "cancelation", label: "Cancelation Policy" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Legal Management
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {/* Manage and track all your leads */}
          </p>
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

      {/* Tabs Content */}
      {activeTab === "all" && <PrivacyPolicy />}
      {activeTab === "add" && (
        <TermsAndCondition onClose={() => setActiveTab("all")} />
      )}
      {activeTab === "disclaimer" && (
        <DisclaimerPage onClose={() => setActiveTab("all")} />
      )}
      {activeTab === "cancelation" && (
        <Cancelation onClose={() => setActiveTab("all")} />
      )}
    </div>
  );
}
