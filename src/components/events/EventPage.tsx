import { useState } from "react";
import { EventTable } from "./EventTable";
import { EventForm } from "./EventForm";

export function EventPage() {
  const [activeTab, setActiveTab] = useState("all");

  const subNavItems = [
    { id: "all", label: "Events List" },
    { id: "add", label: "Add New Event" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Events
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Manage and track all your Events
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

      {/* Content */}
      {activeTab === "all" && (
        <>
          {/* Leads Table */}
          <EventTable />
        </>
      )}

      {activeTab === "add" && <EventForm onClose={() => setActiveTab("all")} />}
    </div>
  );
}
