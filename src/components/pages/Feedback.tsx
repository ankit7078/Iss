import React, { useState } from "react";
import { Frown, Meh, Smile, Laugh, Angry } from "lucide-react";

export default function FeedbackForm() {
  const [selectedRating, setSelectedRating] = useState("");
  const [feedback, setFeedback] = useState("");

  const ratings = [
    {
      icon: Angry,
      label: "Very Dissatisfied",
      color: "text-red-500",
      bg: "bg-red-100 dark:bg-red-900",
      active: "bg-red-200 dark:bg-red-800 text-red-600 dark:text-red-400",
    },
    {
      icon: Frown,
      label: "Dissatisfied",
      color: "text-orange-500",
      bg: "bg-orange-100 dark:bg-orange-900",
      active: "bg-orange-200 dark:bg-orange-800 text-orange-600 dark:text-orange-400",
    },
    {
      icon: Meh,
      label: "Neutral",
      color: "text-yellow-500",
      bg: "bg-yellow-100 dark:bg-yellow-900",
      active: "bg-yellow-200 dark:bg-yellow-800 text-yellow-600 dark:text-yellow-400",
    },
    {
      icon: Smile,
      label: "Satisfied",
      color: "text-green-500",
      bg: "bg-green-100 dark:bg-green-900",
      active: "bg-green-200 dark:bg-green-800 text-green-600 dark:text-green-400",
    },
    {
      icon: Laugh,
      label: "Very Satisfied",
      color: "text-blue-500",
      bg: "bg-blue-100 dark:bg-blue-900",
      active: "bg-blue-200 dark:bg-blue-800 text-blue-600 dark:text-blue-400",
    },
  ];

  const handleSubmit = () => {
    if (!selectedRating) {
      alert("⚠️ Please select a rating!");
      return;
    }
    if (!feedback.trim()) {
      alert("⚠️ Please enter your feedback!");
      return;
    }

    alert(`✅ Thank you for your feedback!
Rating: ${selectedRating}
Message: ${feedback}`);

    setSelectedRating("");
    setFeedback("");
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl w-full ">
        {/* Header */}
        <div className="border-b border-gray-200 dark:border-gray-700 px-4 sm:px-6 py-4">
          <h2 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">
            Give Feedback
          </h2>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6">
          <div className="text-center mb-6">
            <h6 className="font-semibold text-gray-700 dark:text-gray-300 mb-4 text-sm sm:text-base">
              How was your experience?
            </h6>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {ratings.map((rate) => {
                const Icon = rate.icon;
                const isSelected = selectedRating === rate.label;
                return (
                  <div
                    key={rate.label}
                    className="flex flex-col items-center cursor-pointer w-20 sm:w-auto"
                    onClick={() => setSelectedRating(rate.label)}
                  >
                    <span
                      className={`p-2 sm:p-3 rounded-full transition-all duration-200 
                        ${isSelected ? rate.active : `${rate.bg} ${rate.color} hover:scale-110`}
                        ${isSelected ? "scale-110 sm:scale-125" : ""}
                      `}
                    >
                      <Icon size={28} className="sm:w-9 sm:h-9" />
                    </span>
                    <small
                      className={`mt-2 text-xs sm:text-sm text-center leading-tight ${
                        isSelected
                          ? "font-semibold " + rate.color
                          : "text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {rate.label}
                    </small>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Textarea */}
          <div className="mb-4">
            <label className="block font-medium text-gray-700 dark:text-gray-300 mb-2 text-sm sm:text-base">
              Your Feedback
            </label>
            <textarea
              className="w-full p-2 sm:p-3 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
              rows={4}
              placeholder="Write your feedback here..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
          </div>

          {/* Button */}
          <div className="text-right">
            <button
              onClick={handleSubmit}
              className="w-full sm:w-auto px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 dark:hover:bg-blue-500 transition text-sm sm:text-base"
            >
              Submit Feedback
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
