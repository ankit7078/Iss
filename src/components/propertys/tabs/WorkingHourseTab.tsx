import React, { useState } from "react";
import { Pencil, Check, X, Clock } from "lucide-react";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function LocationTable() {
  const [isEditing, setIsEditing] = useState(false);
  const [formState, setFormState] = useState(
    days.reduce((acc, day) => {
      acc[day] = { open: "", close: "" };
      return acc;
    }, {} as Record<string, { open: string; close: string }>)
  );

  const [checkboxes, setCheckboxes] = useState(
    days.reduce((acc, day) => {
      acc[day] = false;
      return acc;
    }, {} as Record<string, boolean>)
  );

  const handleTimeChange = (
    day: string,
    field: "open" | "close",
    value: string
  ) => {
    setFormState((prev) => ({
      ...prev,
      [day]: { ...prev[day], [field]: value },
    }));

    if (value !== "") {
      setCheckboxes((prev) => ({ ...prev, [day]: true }));
    }
  };

  const handleCopyDay = (day: string, checked: boolean) => {
    setCheckboxes((prev) => ({ ...prev, [day]: checked }));
    setFormState((prev) => ({
      ...prev,
      [day]: checked ? { ...prev["Monday"] } : { open: "", close: "" },
    }));
  };

  const handleSelectAll = () => {
    const mondayTimes = formState["Monday"];
    setFormState((prev) => {
      const updated = { ...prev };
      days.forEach((day) => {
        if (day !== "Sunday") {
          updated[day] = { ...mondayTimes };
        }
      });
      return updated;
    });
    setCheckboxes((prev) => {
      const updated = { ...prev };
      days.forEach((day) => {
        if (day !== "Sunday") updated[day] = true;
      });
      return updated;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted data:", formState);
    setIsEditing(false);
  };

  return (
    <div className=" bg-white dark:bg-gray-800 rounded-2xl  p-4 sm:p-2  space-y-8 transition-colors duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-6 border-b pb-4 border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl sm:text-1x1 font-extrabold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
          Working Hours
        </h2>

        {!isEditing ? (
          <button
            className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg flex items-center justify-center gap-2 shadow transition"
            onClick={() => setIsEditing(true)}
          >
            <Pencil className="w-4 h-4" />
            Edit
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg flex items-center justify-center gap-2 shadow transition"
          >
            <X className="w-4 h-4" /> Cancel
          </button>
        )}
      </div>

      {/* Table View */}
      {!isEditing ? (
        <div className="overflow-x-auto">
          <table className="w-full   rounded-lg overflow-hidden text-sm sm:text-base">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-800 text-left">
                <th className="p-3 sm:p-4 font-semibold text-gray-700 dark:text-gray-200 border-b">
                  Day
                </th>
                <th className="p-3 sm:p-4 font-semibold text-gray-700 dark:text-gray-200 border-b">
                  Opening Time
                </th>
                <th className="p-3 sm:p-4 font-semibold text-gray-700 dark:text-gray-200 border-b">
                  Closing Time
                </th>
              </tr>
            </thead>
            <tbody>
              {days.map((day, idx) => (
                <tr
                  key={day}
                  className={`${
                    idx % 2 === 0
                      ? "bg-gray-50 dark:bg-gray-800/60"
                      : "bg-white dark:bg-gray-900"
                  } hover:bg-gray-100 dark:hover:bg-gray-700 transition`}
                >
                  <td className="p-3 sm:p-4 text-gray-900 dark:text-gray-100 font-medium">
                    {day}
                  </td>
                  <td className="p-3 sm:p-4 text-gray-700 dark:text-gray-300">
                    {formState[day].open || "Closed"}
                  </td>
                  <td className="p-3 sm:p-4 text-gray-700 dark:text-gray-300">
                    {formState[day].close || "Closed"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* Edit Form */
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Select All */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSelectAll}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm shadow transition"
            >
              Copy Monday → Saturday
            </button>
          </div>

          {/* Days Form */}
          <div className="space-y-3">
            {days.map((day) => (
              <div
                key={day}
                className="flex flex-col sm:grid sm:grid-cols-12 items-start sm:items-center gap-3 sm:gap-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50"
              >
                <label className="w-full sm:col-span-2 text-gray-900 dark:text-gray-100 font-medium">
                  {day}
                </label>
                <input
                  type="checkbox"
                  checked={checkboxes[day]}
                  onChange={(e) => handleCopyDay(day, e.target.checked)}
                  className="w-5 h-5 sm:col-span-1 text-green-600 border-gray-300 rounded focus:ring-green-500"
                />
                <input
                  type="time"
                  value={formState[day].open}
                  onChange={(e) => handleTimeChange(day, "open", e.target.value)}
                  className="w-full sm:col-span-4 border rounded-lg p-2 dark:bg-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="time"
                  value={formState[day].close}
                  onChange={(e) =>
                    handleTimeChange(day, "close", e.target.value)
                  }
                  className="w-full sm:col-span-4 border rounded-lg p-2 dark:bg-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500"
                />
              </div>
            ))}
          </div>

          {/* Save Button at Bottom */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 pt-5 border-t border-gray-200 dark:border-gray-700">
            <button
              type="submit"
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg flex items-center justify-center gap-2 shadow transition"
            >
              <Check className="w-4 h-4" /> Save Changes
            </button>
            <p className="text-sm text-red-500 italic">
              Note: If no time is selected, that day will be considered Closed.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
