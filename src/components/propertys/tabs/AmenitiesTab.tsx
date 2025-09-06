import React, { useState } from "react";

const data = {
  Mandatory: [
    "Air Conditioning",
    "Laundry",
    "Newspaper",
    "Television",
    "Mobile Service",
    "Fire Safety Measures",
    "Parking",
  ],
  "Basic Facilities": ["WiFi", "Power Backup", "Elevator"],
  "General Services": [
    "Room Service",
    "Laundry Service",
    "Housekeeping",
    "Travel Desk",
    "Taxi Service",
    "Doctor on Call",
  ],
  "Yoga Facilities": [
    "Yoga Hall",
    "Meditation Room",
    "Personal Trainer",
    "Yoga Classes",
    "Spa",
    "Herbal Teas",
    "Aromatherapy",
    "Outdoor Garden",
    "Yoga Mats",
    "Wellness Programs",
    "Massage",
  ],
  "Common Area": ["Lounge", "Garden", "Terrace"],
};

export default function PropertyAmenities() {
  const [selectedCategory, setSelectedCategory] = useState("Mandatory");
  const [answers, setAnswers] = useState(() => {
    const initAnswers: Record<string, boolean> = {};
    Object.entries(data).forEach(([_, amenities]) => {
      amenities.forEach((amenity) => {
        initAnswers[amenity] = false;
      });
    });
    return initAnswers;
  });

  function handleSelectCategory(cat: string) {
    setSelectedCategory(cat);
  }

  function handleToggle(amenity: string) {
    setAnswers((prev) => ({ ...prev, [amenity]: !prev[amenity] }));
  }

  return (
    <div className="max-w-5xl mx-auto mt-6 sm:mt-10 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Mobile Tabs */}
      <div className="sm:hidden overflow-x-auto border-b border-gray-200 dark:border-gray-700">
        <div className="flex space-x-4 px-4 py-2">
          {Object.entries(data).map(([category, amenities]) => (
            <button
              key={category}
              onClick={() => handleSelectCategory(category)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                selectedCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {category}
              <span
                className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                  selectedCategory === category
                    ? "bg-white text-blue-600"
                    : "bg-orange-500 text-white"
                }`}
              >
                {amenities.length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Sidebar + Main */}
      <div className="flex flex-col sm:flex-row">
        {/* Sidebar (hidden on mobile) */}
        <aside className="hidden sm:block w-64 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
          <h2 className="px-5 py-4 text-lg font-semibold text-gray-900 dark:text-gray-100 border-b border-gray-200 dark:border-gray-700">
            Add Property Amenities
          </h2>
          <ul>
            {Object.entries(data).map(([category, amenities]) => (
              <li
                key={category}
                onClick={() => handleSelectCategory(category)}
                className={`flex justify-between items-center px-5 py-3 cursor-pointer transition-all duration-200 
                ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                    selectedCategory === category
                      ? "bg-white text-blue-600"
                      : "bg-orange-500 text-white"
                  }`}
                >
                  {amenities.length}
                </span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {selectedCategory}
          </h3>
          <ul className="space-y-3 sm:space-y-4">
            {data[selectedCategory].map((amenity) => (
              <li
                key={amenity}
                className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-2"
              >
                <span className="font-medium text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                  {amenity}
                </span>
                {/* Toggle Switch */}
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={answers[amenity]}
                    onChange={() => handleToggle(amenity)}
                    className="sr-only peer"
                  />
                  <div className="w-10 sm:w-11 h-5 sm:h-6 bg-gray-300 peer-focus:outline-none rounded-full peer dark:bg-gray-600 peer-checked:bg-green-500 dark:peer-checked:bg-green-400 transition-all duration-300"></div>
                  <div className="absolute left-1 top-0.5 sm:top-1 bg-white w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full transition-transform duration-300 peer-checked:translate-x-4 sm:peer-checked:translate-x-5"></div>
                </label>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </div>
  );
}
